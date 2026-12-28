(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tu=0,bl=1,Eu=2;var Sl=1,Ra=2,zn=3,fn=0,zt=1,qt=2,ii=0,Ri=1,wl=2,Tl=3,El=4,Au=5,pi=100,Ru=101,Cu=102,Iu=103,Pu=104,Du=200,Lu=201,Nu=202,Fu=203,ca=204,ua=205,Uu=206,Ou=207,Bu=208,Hu=209,zu=210,ku=211,Vu=212,Wu=213,Gu=214,Ca=0,Ia=1,Pa=2,Ci=3,Da=4,La=5,Na=6,Fa=7,Al=0,Xu=1,qu=2,si=0,Yu=1,Zu=2,Ku=3,Ua=4,$u=5,Ju=6,ju=7,ul="attached",Qu="detached",Rl=300,Hi=301,zi=302,Oa=303,Ba=304,Ar=306,xn=1e3,Dn=1001,fs=1002,Bt=1003,Ha=1004;var ki=1005;var Ct=1006,Ps=1007;var jt=1008;var Pn=1009,Cl=1010,Il=1011,Ds=1012,za=1013,xi=1014,vn=1015,Ls=1016,ka=1017,Va=1018,Ns=1020,Pl=35902,Dl=35899,Ll=1021,Nl=1022,Qt=1023,ps=1026,Fs=1027,Wa=1028,Ga=1029,Fl=1030,Xa=1031;var qa=1033,Rr=33776,Cr=33777,Ir=33778,Pr=33779,Ya=35840,Za=35841,Ka=35842,$a=35843,Ja=36196,ja=37492,Qa=37496,eo=37808,to=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,uo=37818,ho=37819,fo=37820,po=37821,mo=36492,go=36494,_o=36495,xo=36283,yo=36284,vo=36285,Mo=36286;var Ii=2300,Pi=2301,la=2302,hl=2400,dl=2401,fl=2402,eh=2500;var Ul=0,Dr=1,Us=2,th=3200,nh=3201;var Ol=0,ih=1,ri="",At="srgb",Ht="srgb-linear",tr="linear",at="srgb";var Ai=7680;var pl=519,sh=512,rh=513,ah=514,Bl=515,oh=516,lh=517,ch=518,uh=519,ha=35044;var Hl="300 es",An=2e3,nr=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=1234567,Qs=Math.PI/180,Di=180/Math.PI;function Rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[s&255]+kt[s>>8&255]+kt[s>>16&255]+kt[s>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function zl(s,e){return(s%e+e)%e}function dd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function fd(s,e,t){return s!==e?(t-s)/(e-s):0}function er(s,e,t){return(1-t)*s+t*e}function pd(s,e,t,n){return er(s,e,1-Math.exp(-t*n))}function md(s,e=1){return e-Math.abs(zl(s,e*2)-e)}function gd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function _d(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function xd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function yd(s,e){return s+Math.random()*(e-s)}function vd(s){return s*(.5-Math.random())}function Md(s){s!==void 0&&(kc=s);let e=kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bd(s){return s*Qs}function Sd(s){return s*Di}function wd(s){return(s&s-1)===0&&s!==0}function Td(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ed(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ad(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var yi={DEG2RAD:Qs,RAD2DEG:Di,generateUUID:Rn,clamp:$e,euclideanModulo:zl,mapLinear:dd,inverseLerp:fd,lerp:er,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:xd,randFloat:yd,randFloatSpread:vd,seededRandom:Md,degToRad:bd,radToDeg:Sd,isPowerOfTwo:wd,ceilPowerOfTwo:Td,floorPowerOfTwo:Ed,setQuaternionFromProperEuler:Ad,normalize:rt,denormalize:En},Pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-o,p=l*d+c*f+u*g+h*x,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let C=Math.sqrt(S),E=Math.atan2(C,p*w);m=Math.sin(m*E)/C,o=Math.sin(o*E)/C}let M=o*w;if(l=l*m+d*M,c=c*m+f*M,u=u*m+g*M,h=h*m+x*M,m===1-o){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new N,Vc=new Jt,We=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],w=i[1],S=i[4],M=i[7],C=i[2],E=i[5],P=i[8];return r[0]=a*x+o*w+l*C,r[3]=a*m+o*S+l*E,r[6]=a*p+o*M+l*P,r[1]=c*x+u*w+h*C,r[4]=c*m+u*S+h*E,r[7]=c*p+u*M+h*P,r[2]=d*x+f*w+g*C,r[5]=d*m+f*S+g*E,r[8]=d*p+f*M+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bo.makeScale(e,t)),this}rotate(e){return this.premultiply(Bo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new We;function kl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hh(){let s=ms("canvas");return s.style.display="block",s}var Wc={};function gs(s){s in Wc||(Wc[s]=!0,console.warn(s))}function dh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let s={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ht]:{primaries:e,whitePoint:n,transfer:tr,toXYZ:Gc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Gc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),s}var Qe=Rd();function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ji,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=ms("canvas")),ji.width=e.width,ji.height=e.height;let i=ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cd=0,_s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ho(i[a].image)):r.push(Ho(i[a]))}else r=Ho(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?da.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,zo=new N,It=class s extends Nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=Ct,a=jt,o=Qt,l=Pn,c=s.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Rn(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zo).x}get height(){return this.source.getSize(zo).y}get depth(){return this.source.getSize(zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Rl;It.DEFAULT_ANISOTROPY=1;var et=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(f+1)/2,C=(p+1)/2,E=(u+d)/4,P=(h+x)/4,F=(g+m)/4;return S>M&&S>C?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=P/n):M>C?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=F/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=P/r,i=F/r),this.set(n,i,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-x)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new It(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Hr.subVectors(this.max,Xs),Qi.subVectors(e.a,Xs),es.subVectors(e.b,Xs),ts.subVectors(e.c,Xs),oi.subVectors(es,Qi),li.subVectors(ts,es),Si.subVectors(Qi,ts);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Si.z,Si.y,oi.z,0,-oi.x,li.z,0,-li.x,Si.z,0,-Si.x,-oi.y,oi.x,0,-li.y,li.x,0,-Si.y,Si.x,0];return!ko(t,Qi,es,ts,Hr)||(t=[1,0,0,0,1,0,0,0,1],!ko(t,Qi,es,ts,Hr))?!1:(zr.crossVectors(oi,li),t=[zr.x,zr.y,zr.z],ko(t,Qi,es,ts,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new N,new N,new N,new N,new N,new N,new N,new N],Sn=new N,Br=new Wt,Qi=new N,es=new N,ts=new N,oi=new N,li=new N,Si=new N,Xs=new N,Hr=new N,zr=new N,wi=new N;function ko(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wi.fromArray(s,r);let o=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Pd=new Wt,qs=new N,Vo=new N,Gt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Vo)),this.expandByPoint(qs.copy(e.center).sub(Vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xn=new N,Wo=new N,kr=new N,ci=new N,Go=new N,Vr=new N,Xo=new N,Fn=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Wo.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Wo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=ci.dot(this.direction),l=-ci.dot(kr),c=ci.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Wo).addScaledVector(kr,d),f}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,i,r){Go.subVectors(t,e),Vr.subVectors(n,e),Xo.crossVectors(Go,Vr);let a=this.direction.dot(Xo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,e);let l=o*this.direction.dot(Vr.crossVectors(ci,Vr));if(l<0)return null;let c=o*this.direction.dot(Go.cross(ci));if(c<0||l+c>a)return null;let u=-o*ci.dot(Xo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class s{constructor(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,m)}set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Ld)}lookAt(e,t,n){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ui.crossVectors(n,un),ui.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ui.crossVectors(n,un)),ui.normalize(),Wr.crossVectors(un,ui),i[0]=ui.x,i[4]=Wr.x,i[8]=un.x,i[1]=ui.y,i[5]=Wr.y,i[9]=un.y,i[2]=ui.z,i[6]=Wr.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],S=n[7],M=n[11],C=n[15],E=i[0],P=i[4],F=i[8],b=i[12],y=i[1],D=i[5],O=i[9],k=i[13],X=i[2],H=i[6],V=i[10],J=i[14],G=i[3],ee=i[7],oe=i[11],pe=i[15];return r[0]=a*E+o*y+l*X+c*G,r[4]=a*P+o*D+l*H+c*ee,r[8]=a*F+o*O+l*V+c*oe,r[12]=a*b+o*k+l*J+c*pe,r[1]=u*E+h*y+d*X+f*G,r[5]=u*P+h*D+d*H+f*ee,r[9]=u*F+h*O+d*V+f*oe,r[13]=u*b+h*k+d*J+f*pe,r[2]=g*E+x*y+m*X+p*G,r[6]=g*P+x*D+m*H+p*ee,r[10]=g*F+x*O+m*V+p*oe,r[14]=g*b+x*k+m*J+p*pe,r[3]=w*E+S*y+M*X+C*G,r[7]=w*P+S*D+M*H+C*ee,r[11]=w*F+S*O+M*V+C*oe,r[15]=w*b+S*k+M*J+C*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*u-r*l*u)+m*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-i*o*u-t*l*h+t*o*d+i*a*h-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=h*m*c-x*d*c+x*l*f-o*m*f-h*l*p+o*d*p,S=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,M=u*x*c-g*h*c+g*o*f-a*x*f-u*o*p+a*h*p,C=g*h*l-u*x*l-g*o*d+a*x*d+u*o*m-a*h*m,E=t*w+n*S+i*M+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=w*P,e[1]=(x*d*r-h*m*r-x*i*f+n*m*f+h*i*p-n*d*p)*P,e[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*P,e[3]=(h*l*r-o*d*r-h*i*c+n*d*c+o*i*f-n*l*f)*P,e[4]=S*P,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*P,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*P,e[7]=(a*d*r-u*l*r+u*i*c-t*d*c-a*i*f+t*l*f)*P,e[8]=M*P,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*P,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*P,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*f-t*o*f)*P,e[12]=C*P,e[13]=(u*x*i-g*h*i+g*n*d-t*x*d-u*n*m+t*h*m)*P,e[14]=(g*o*i-a*x*i-g*n*l+t*x*l+a*n*m-t*o*m)*P,e[15]=(a*h*i-u*o*i+u*n*l-t*h*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,x=a*u,m=a*h,p=o*h,w=l*c,S=l*u,M=l*h,C=n.x,E=n.y,P=n.z;return i[0]=(1-(x+p))*C,i[1]=(f+M)*C,i[2]=(g-S)*C,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(d+p))*E,i[6]=(m+w)*E,i[7]=0,i[8]=(g+S)*P,i[9]=(m-w)*P,i[10]=(1-(d+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ns.set(i[0],i[1],i[2]).length(),a=ns.set(i[4],i[5],i[6]).length(),o=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],wn.copy(this);let c=1/r,u=1/a,h=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,t.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=An,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===An)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=An,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===An)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===nr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new N,wn=new Le,Dd=new N(0,0,0),Ld=new N(1,1,1),ui=new N,Wr=new N,un=new N,qc=new Le,Yc=new Jt,Cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nd=0,Zc=new N,is=new Jt,qn=new Le,Gr=new N,Ys=new N,Fd=new N,Ud=new Jt,Kc=new N(1,0,0),$c=new N(0,1,0),Jc=new N(0,0,1),jc={type:"added"},Od={type:"removed"},ss={type:"childadded",child:null},qo={type:"childremoved",child:null},yt=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new Cn,n=new Jt,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new We}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis($c,e)}rotateZ(e){return this.rotateOnAxis(Jc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis($c,e)}translateZ(e){return this.translateOnAxis(Jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ys,Gr,this.up):qn.lookAt(Gr,Ys,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(qn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),qo.child=e,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new N(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new N,Yn=new N,Yo=new N,Zn=new N,rs=new N,as=new N,Qc=new N,Zo=new N,Ko=new N,$o=new N,Jo=new et,jo=new et,Qo=new et,fi=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tn.subVectors(e,t),i.cross(Tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Tn.subVectors(i,t),Yn.subVectors(n,t),Yo.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(Yn),l=Tn.dot(Yo),c=Yn.dot(Yn),u=Yn.dot(Yo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Jo.setScalar(0),jo.setScalar(0),Qo.setScalar(0),Jo.fromBufferAttribute(e,t),jo.fromBufferAttribute(e,n),Qo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Jo,r.x),a.addScaledVector(jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(e,t,n,i){return Tn.subVectors(n,t),Yn.subVectors(e,t),Tn.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;rs.subVectors(i,n),as.subVectors(r,n),Zo.subVectors(e,n);let l=rs.dot(Zo),c=as.dot(Zo);if(l<=0&&c<=0)return t.copy(n);Ko.subVectors(e,i);let u=rs.dot(Ko),h=as.dot(Ko);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(rs,a);$o.subVectors(e,r);let f=rs.dot($o),g=as.dot($o);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(as,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Qc.subVectors(r,i),o=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(Qc,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function el(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=zl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=el(a,r,e+1/3),this.g=el(a,r,e),this.b=el(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Qe.workingToColorSpace(Vt.copy(this),e),Math.round($e(Vt.r*255,0,255))*65536+Math.round($e(Vt.g*255,0,255))*256+Math.round($e(Vt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,i=Vt.g,r=Vt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=At){Qe.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,i=Vt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Xr);let n=er(hi.h,Xr.h,t),i=er(hi.s,Xr.s,t),r=er(hi.l,Xr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Se;Se.NAMES=fh;var Bd=0,nn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ri,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=ua,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},In=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new N,qr=new Pe,Hd=0,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ha,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ha&&(e.usage=this.usage),e}};var sr=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zd=0,_n=new Le,tl=new yt,os=new N,hn=new Wt,Zs=new Wt,Ot=new N,Pt=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kl(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return tl.lookAt(e),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(hn.min,Zs.min),hn.expandByPoint(Ot),Ot.addVectors(hn.max,Zs.max),hn.expandByPoint(Ot)):(hn.expandByPoint(Zs.min),hn.expandByPoint(Zs.max))}hn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ot.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Ot.add(os)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<n.count;F++)o[F]=new N,l[F]=new N;let c=new N,u=new N,h=new N,d=new Pe,f=new Pe,g=new Pe,x=new N,m=new N;function p(F,b,y){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(D),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),o[F].add(x),o[b].add(x),o[y].add(x),l[F].add(m),l[b].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,b=w.length;F<b;++F){let y=w[F],D=y.start,O=y.count;for(let k=D,X=D+O;k<X;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new N,M=new N,C=new N,E=new N;function P(F){C.fromBufferAttribute(i,F),E.copy(C);let b=o[F];S.copy(b),S.sub(C.multiplyScalar(C.dot(b))).normalize(),M.crossVectors(E,b);let D=M.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,D)}for(let F=0,b=w.length;F<b;++F){let y=w[F],D=y.start,O=y.count;for(let k=D,X=D+O;k<X;k+=3)P(e.getX(k+0)),P(e.getX(k+1)),P(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new dt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new Le,Ti=new Fn,Yr=new Gt,tu=new N,Zr=new N,Kr=new N,$r=new N,nl=new N,Jr=new N,nu=new N,jr=new N,vt=class extends yt{constructor(e=new Pt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(nl.fromBufferAttribute(h,e),a?Jr.addScaledVector(nl,u):Jr.addScaledVector(nl.sub(t),u))}t.add(Jr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Yr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Yr,tu)===null||Ti.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,C=S;M<C;M+=3){let E=o.getX(M),P=o.getX(M+1),F=o.getX(M+2);i=Qr(this,p,e,n,c,u,h,E,P,F),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=Qr(this,a,e,n,c,u,h,w,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,C=S;M<C;M+=3){let E=M,P=M+1,F=M+2;i=Qr(this,p,e,n,c,u,h,E,P,F),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=m,S=m+1,M=m+2;i=Qr(this,a,e,n,c,u,h,w,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function kd(s,e,t,n,i,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===fn,o),l===null)return null;jr.copy(o),jr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(jr);return c<t.near||c>t.far?null:{distance:c,point:jr.clone(),object:s}}function Qr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Zr),s.getVertexPosition(l,Kr),s.getVertexPosition(c,$r);let u=kd(s,e,t,n,Zr,Kr,$r,nu);if(u){let h=new N;fi.getBarycoord(nu,Zr,Kr,$r,h),i&&(u.uv=fi.getInterpolatedAttribute(i,o,l,c,h,new Pe)),r&&(u.uv1=fi.getInterpolatedAttribute(r,o,l,c,h,new Pe)),a&&(u.normal=fi.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};fi.getNormal(Zr,Kr,$r,d.normal),u.face=d,u.barycoord=h}return u}var ys=class s extends Pt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function g(x,m,p,w,S,M,C,E,P,F,b){let y=M/P,D=C/F,O=M/2,k=C/2,X=E/2,H=P+1,V=F+1,J=0,G=0,ee=new N;for(let oe=0;oe<V;oe++){let pe=oe*D-k;for(let Ce=0;Ce<H;Ce++){let Xe=Ce*y-O;ee[x]=Xe*w,ee[m]=pe*S,ee[p]=X,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[m]=0,ee[p]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Ce/P),h.push(1-oe/F),J+=1}}for(let oe=0;oe<F;oe++)for(let pe=0;pe<P;pe++){let Ce=d+pe+H*oe,Xe=d+pe+H*(oe+1),tt=d+(pe+1)+H*(oe+1),Ze=d+(pe+1)+H*oe;l.push(Ce,Xe,Ze),l.push(Xe,tt,Ze),G+=6}o.addGroup(f,G,b),f+=G,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Yt(s){let e={};for(let t=0;t<s.length;t++){let n=Vi(s[t]);for(let i in n)e[i]=n[i]}return e}function Vd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Wi={clone:Vi,merge:Yt},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=Vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new N,iu=new Pe,su=new Pe,St=class extends ar{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Di*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,iu,su),t.subVectors(su,iu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,ma=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St(ls,cs,e,t);i.layers=this.layers,this.add(i);let r=new St(ls,cs,e,t);r.layers=this.layers,this.add(r);let a=new St(ls,cs,e,t);a.layers=this.layers,this.add(a);let o=new St(ls,cs,e,t);o.layers=this.layers,this.add(o);let l=new St(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new St(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},or=class extends It{constructor(e=[],t=Hi,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new or(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ys(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:ii});r.uniforms.tEquirect.value=t;let a=new vt(i,r),o=t.minFilter;return t.minFilter===jt&&(t.minFilter=Ct),new ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},dn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Li=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ha,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new N,bs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ru=new N,au=new et,ou=new et,qd=new N,lu=new Le,ea=new N,il=new Gt,cu=new Le,sl=new Fn,cr=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ul,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingSphere.expandByPoint(ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(i),e.ray.intersectsSphere(il)!==!1&&(cu.copy(i).invert(),sl.copy(e.ray).applyMatrix4(cu),!(this.boundingBox!==null&&sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;au.fromBufferAttribute(i.attributes.skinIndex,e),ou.fromBufferAttribute(i.attributes.skinWeight,e),ru.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ou.getComponent(r);if(a!==0){let o=au.getComponent(r);lu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qd.copy(ru).applyMatrix4(lu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ss=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jn=class extends It{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Bt,u=Bt,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uu=new Le,Yd=new Le,ur=class s{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Yd;uu.multiplyMatrices(o,t[r]),uu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Jn(t,e,e,Qt,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ss),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},mi=class extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new Le,hu=new Le,ta=[],du=new Wt,Zd=new Le,Ks=new vt,$s=new Gt,Ni=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),du.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),$s.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),e.ray.intersectsSphere($s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),hu.multiplyMatrices(n,us),Ks.matrixWorld=hu,Ks.raycast(e,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=r,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(i*this.count),i,this.count,Wa,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rl=new N,Kd=new N,$d=new We,tn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=rl.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$d.getNormalMatrix(e),i=this.coplanarPoint(rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new Gt,Jd=new Pe(.5,.5),na=new N,ws=class{constructor(e=new tn,t=new tn,n=new tn,i=new tn,r=new tn,a=new tn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],w=r[12],S=r[13],M=r[14],C=r[15];if(i[0].setComponents(c-a,f-u,p-g,C-w).normalize(),i[1].setComponents(c+a,f+u,p+g,C+w).normalize(),i[2].setComponents(c+o,f+h,p+x,C+S).normalize(),i[3].setComponents(c-o,f-h,p-x,C-S).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,p-m,C-M).normalize();else if(i[4].setComponents(c-l,f-d,p-m,C-M).normalize(),t===An)i[5].setComponents(c+l,f+d,p+m,C+M).normalize();else if(t===nr)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=Jd.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(na.x=i.normal.x>0?e.max.x:e.min.x,na.y=i.normal.y>0?e.max.y:e.min.y,na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ts=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new N,xa=new N,fu=new Le,Js=new Fn,ia=new Gt,al=new N,pu=new N,Fi=class extends yt{constructor(e=new Pt,t=new Ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)_a.fromBufferAttribute(t,i-1),xa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_a.distanceTo(xa);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;fu.copy(i).invert(),Js.copy(e.ray).applyMatrix4(fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=u.getX(x),w=u.getX(x+1),S=sa(this,e,Js,l,p,w,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=sa(this,e,Js,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=sa(this,e,Js,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=sa(this,e,Js,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sa(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(_a.fromBufferAttribute(o,i),xa.fromBufferAttribute(o,r),t.distanceSqToSegment(_a,xa,al,pu)>n)return;al.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(al);if(!(c<e.near||c>e.far))return{distance:c,point:pu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var mu=new N,gu=new N,hr=class extends Fi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)mu.fromBufferAttribute(t,i),gu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mu.distanceTo(gu);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dr=class extends Fi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Es=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_u=new Le,ml=new Fn,ra=new Gt,aa=new N,fr=class extends yt{constructor(e=new Pt,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;_u.copy(i).invert(),ml.copy(e.ray).applyMatrix4(_u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);aa.fromBufferAttribute(h,m),xu(aa,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)aa.fromBufferAttribute(h,g),xu(aa,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xu(s,e,t,n,i,r,a){let o=ml.distanceSqToPoint(s);if(o<t){let l=new N;ml.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var As=class extends It{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pr=class extends It{constructor(e,t,n=xi,i,r,a,o=Bt,l=Bt,c,u=ps,h=1){if(u!==ps&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mr=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gr=class s extends Pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let w=p*d-a;for(let S=0;S<c;S++){let M=S*h-r;g.push(M,-w,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let S=w+c*p,M=w+c*(p+1),C=w+1+c*(p+1),E=w+1+c*p;f.push(S,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class s extends Pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new N,d=new N,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let w=[],S=p/n,M=0;p===0&&a===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let E=C/t;h.x=-e*Math.cos(i+E*r)*Math.sin(a+S*o),h.y=e*Math.cos(a+S*o),h.z=e*Math.sin(i+E*r)*Math.sin(a+S*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(E+M,1-S),w.push(c++)}u.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let S=u[p][w+1],M=u[p][w],C=u[p+1][w],E=u[p+1][w+1];(p!==0||a>0)&&f.push(S,M,E),(p!==n-1||l<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ui=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends Ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ya=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},va=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function jd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function ph(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var jn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ma=class extends jn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case dl:r=e,o=2*t-n;break;case fl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dl:a=e,l=2*n-t;break;case fl:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let C=0;C!==o;++C)r[C]=p*a[u+C]+w*a[c+C]+S*a[l+C]+M*a[h+C];return r}},ba=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Sa=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ma(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ii:t=this.InterpolantFactoryMethodDiscrete;break;case Pi:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ii;case this.InterpolantFactoryMethodLinear:return Pi;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&jd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Pi;var Qn=class extends rn{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Ii;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};_r.prototype.ValueTypeName="color";var Un=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Un.prototype.ValueTypeName="number";var wa=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},On=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};On.prototype.ValueTypeName="quaternion";On.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends rn{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ii;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Bn.prototype.ValueTypeName="vector";var xr=class{constructor(e="",t=-1,n=[],i=eh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(tf(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Qd(l);l=yu(l,1,u),c=yu(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Un(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];ph(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let w=0;w!==d[g].morphTargets.length;++w){let S=d[g];m.push(S.time),p.push(S.morphTarget===x?1:0)}i.push(new Un(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{let f=".bones["+t[h].name+"]";n(Bn,f+".position",d,"pos",i),n(On,f+".quaternion",d,"rot",i),n(Bn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ef(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Un;case"vector":case"vector2":case"vector3":case"vector4":return Bn;case"color":return _r;case"quaternion":return On;case"bool":case"boolean":return Qn;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function tf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ef(s.type);if(s.times===void 0){let t=[],n=[];ph(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ln={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ta=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mh=new Ta,Hn=class{constructor(e){this.manager=e!==void 0?e:mh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn={},gl=class extends Error{constructor(e,t){super(e),this.response=t}},Cs=class extends Hn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ln.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Kn[e]!==void 0){Kn[e].push({onLoad:t,onProgress:n,onError:i});return}Kn[e]=[],Kn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Kn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){w();function w(){h.read().then(({done:S,value:M})=>{if(S)p.close();else{x+=M.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,P=u.length;E<P;E++){let F=u[E];F.onProgress&&F.onProgress(C)}p.enqueue(M),w()}},S=>{p.error(S)})}}});return new Response(m)}else throw new gl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ln.add(`file:${e}`,c);let u=Kn[e];delete Kn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Kn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Kn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hs=new WeakMap,Ea=class extends Hn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ln.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=hs.get(a);h===void 0&&(h=[],hs.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=ms("img");function l(){u(),t&&t(this);let h=hs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}hs.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ln.remove(`image:${e}`);let d=hs.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ln.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var yr=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=new It,a=new Ea(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Oi=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vr=class extends Oi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ol=new Le,vu=new N,Mu=new N,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),Mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mu),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_l=class extends Mr{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Di*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},br=class extends Oi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _l}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bu=new Le,js=new N,ll=new N,xl=class extends Mr{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),js.setFromMatrixPosition(e.matrixWorld),n.position.copy(js),ll.copy(n.position),ll.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ll),n.updateMatrixWorld(),i.makeTranslation(-js.x,-js.y,-js.z),bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bu,n.coordinateSystem,n.reversedDepth)}},Sr=class extends Oi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ti=class extends ar{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yl=class extends Mr{constructor(){super(new ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Oi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ni=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var cl=new WeakMap,wr=class extends Hn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ln.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(cl.has(a)===!0)i&&i(cl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ln.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),cl.set(l,c),Ln.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ln.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Aa=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wl="\\[\\]\\.:\\/",nf=new RegExp("["+Wl+"]","g"),Gl="[^"+Wl+"]",sf="[^"+Wl.replace("\\.","")+"]",rf=/((?:WC+[\/:])*)/.source.replace("WC",Gl),af=/(WCOD+)?/.source.replace("WCOD",sf),of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),cf=new RegExp("^"+rf+af+of+lf+"$"),uf=["material","materials","bones","map"],vl=class{constructor(e,t,n){let i=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nf,"")}static parseTrackName(e){let t=cf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=vl;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);var Su=new Le,Tr=class{constructor(e,t,n=0,i=1/0){this.ray=new Fn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(e,t=!0,n=[]){return Ml(e,this,n,t),n.sort(wu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ml(e[i],this,n,t);return n.sort(wu),n}};function wu(s,e){return s.distance-e.distance}function Ml(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Ml(r[a],e,t,!0)}}var Is=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Er=class extends Nn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xl(s,e,t,n){let i=hf(n);switch(t){case Ll:return s*e;case Wa:return s*e/i.components*i.byteLength;case Ga:return s*e/i.components*i.byteLength;case Fl:return s*e*2/i.components*i.byteLength;case Xa:return s*e*2/i.components*i.byteLength;case Nl:return s*e*3/i.components*i.byteLength;case Qt:return s*e*4/i.components*i.byteLength;case qa:return s*e*4/i.components*i.byteLength;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Pr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:case $a:return Math.max(s,16)*Math.max(e,8)/4;case Ya:case Ka:return Math.max(s,8)*Math.max(e,8)/2;case Ja:case ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case so:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ro:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case uo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ho:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case fo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case mo:case go:case _o:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xo:case yo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vo:case Mo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hf(s){switch(s){case Pn:case Cl:return{byteLength:1,components:1};case Ds:case Il:case Ls:return{byteLength:2,components:1};case ka:case Va:return{byteLength:2,components:4};case xi:case za:case vn:return{byteLength:4,components:1};case Pl:case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hh(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ff(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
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
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Af=`#ifdef USE_IRIDESCENCE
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
#endif`,Rf=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Of=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,ap=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,jp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fm=`#define PHONG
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
}`,Um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Hm=`#define TOON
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
}`,zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,km=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Gm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:_f,alphatest_fragment:xf,alphatest_pars_fragment:yf,aomap_fragment:vf,aomap_pars_fragment:Mf,batching_pars_vertex:bf,batching_vertex:Sf,begin_vertex:wf,beginnormal_vertex:Tf,bsdfs:Ef,iridescence_fragment:Af,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Df,color_fragment:Lf,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:Uf,common:Of,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:zf,displacementmap_vertex:kf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Wf,colorspace_fragment:Gf,colorspace_pars_fragment:Xf,envmap_fragment:qf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:Zf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:ap,envmap_vertex:$f,fog_vertex:Jf,fog_pars_vertex:jf,fog_fragment:Qf,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:op,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:up,lights_physical_fragment:hp,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:yp,map_fragment:vp,map_pars_fragment:Mp,map_particle_fragment:bp,map_particle_pars_fragment:Sp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Tp,morphinstance_vertex:Ep,morphcolor_vertex:Ap,morphnormal_vertex:Rp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Ip,normal_fragment_begin:Pp,normal_fragment_maps:Dp,normal_pars_fragment:Lp,normal_pars_vertex:Np,normal_vertex:Fp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Vp,premultiplied_alpha_fragment:Wp,project_vertex:Gp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:$p,shadowmap_vertex:Jp,shadowmask_pars_fragment:jp,skinbase_vertex:Qp,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:um,uv_vertex:hm,worldpos_vertex:dm,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:_m,cube_frag:xm,depth_vert:ym,depth_frag:vm,distanceRGBA_vert:Mm,distanceRGBA_frag:bm,equirect_vert:Sm,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:Em,meshbasic_vert:Am,meshbasic_frag:Rm,meshlambert_vert:Cm,meshlambert_frag:Im,meshmatcap_vert:Pm,meshmatcap_frag:Dm,meshnormal_vert:Lm,meshnormal_frag:Nm,meshphong_vert:Fm,meshphong_frag:Um,meshphysical_vert:Om,meshphysical_frag:Bm,meshtoon_vert:Hm,meshtoon_frag:zm,points_vert:km,points_frag:Vm,shadow_vert:Wm,shadow_frag:Gm,sprite_vert:Xm,sprite_frag:qm},ce={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},kn={basic:{uniforms:Yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Yt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Yt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Yt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Yt([ce.points,ce.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Yt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Yt([ce.common,ce.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Yt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Yt([ce.sprite,ce.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Yt([ce.common,ce.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Yt([ce.lights,ce.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};kn.physical={uniforms:Yt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var bo={r:0,b:0,g:0},Gi=new Cn,Ym=new Le;function Zm(s,e,t,n,i,r,a){let o=new Se(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,C=g(S);C===null?p(o,l):C&&C.isColor&&(p(C,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,M){let C=g(M);C&&(C.isCubeTexture||C.mapping===Ar)?(u===void 0&&(u=new vt(new ys(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Vi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Gi.copy(M.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(Gi)),u.material.toneMapped=Qe.getTransfer(C.colorSpace)!==at,(h!==C||d!==C.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new vt(new gr(2,2),new Xt({name:"BackgroundMaterial",uniforms:Vi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(C.colorSpace)!==at,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(bo,Vl(s)),n.buffers.color.setClear(bo.r,bo.g,bo.b,M,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:x,addToRenderList:m,dispose:w}}function Km(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(y,D,O,k,X){let H=!1,V=h(k,O,D);r!==V&&(r=V,c(r.object)),H=f(y,k,O,X),H&&g(y,k,O,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(y,D,O,k),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,D,O){let k=O.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let H=X[D.id];H===void 0&&(H={},X[D.id]=H);let V=H[k];return V===void 0&&(V=d(l()),H[k]=V),V}function d(y){let D=[],O=[],k=[];for(let X=0;X<t;X++)D[X]=0,O[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,D,O,k){let X=r.attributes,H=D.attributes,V=0,J=O.getAttributes();for(let G in J)if(J[G].location>=0){let oe=X[G],pe=H[G];if(pe===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),oe===void 0||oe.attribute!==pe||pe&&oe.data!==pe.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function g(y,D,O,k){let X={},H=D.attributes,V=0,J=O.getAttributes();for(let G in J)if(J[G].location>=0){let oe=H[G];oe===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor));let pe={};pe.attribute=oe,oe&&oe.data&&(pe.data=oe.data),X[G]=pe,V++}r.attributes=X,r.attributesNum=V,r.index=k}function x(){let y=r.newAttributes;for(let D=0,O=y.length;D<O;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){let O=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;O[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),X[y]!==D&&(s.vertexAttribDivisor(y,D),X[y]=D)}function w(){let y=r.newAttributes,D=r.enabledAttributes;for(let O=0,k=D.length;O<k;O++)D[O]!==y[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function S(y,D,O,k,X,H,V){V===!0?s.vertexAttribIPointer(y,D,O,X,H):s.vertexAttribPointer(y,D,O,k,X,H)}function M(y,D,O,k){x();let X=k.attributes,H=O.getAttributes(),V=D.defaultAttributeValues;for(let J in H){let G=H[J];if(G.location>=0){let ee=X[J];if(ee===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){let oe=ee.normalized,pe=ee.itemSize,Ce=e.get(ee);if(Ce===void 0)continue;let Xe=Ce.buffer,tt=Ce.type,Ze=Ce.bytesPerElement,$=tt===s.INT||tt===s.UNSIGNED_INT||ee.gpuType===za;if(ee.isInterleavedBufferAttribute){let Q=ee.data,he=Q.stride,Ue=ee.offset;if(Q.isInstancedInterleavedBuffer){for(let _e=0;_e<G.locationSize;_e++)p(G.location+_e,Q.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<G.locationSize;_e++)m(G.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Xe);for(let _e=0;_e<G.locationSize;_e++)S(G.location+_e,pe/G.locationSize,tt,oe,he*Ze,(Ue+pe/G.locationSize*_e)*Ze,$)}else{if(ee.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q,ee.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);s.bindBuffer(s.ARRAY_BUFFER,Xe);for(let Q=0;Q<G.locationSize;Q++)S(G.location+Q,pe/G.locationSize,tt,oe,pe*Ze,pe/G.locationSize*Q*Ze,$)}}else if(V!==void 0){let oe=V[J];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(G.location,oe);break;case 3:s.vertexAttrib3fv(G.location,oe);break;case 4:s.vertexAttrib4fv(G.location,oe);break;default:s.vertexAttrib1fv(G.location,oe)}}}}w()}function C(){F();for(let y in n){let D=n[y];for(let O in D){let k=D[O];for(let X in k)u(k[X].object),delete k[X];delete D[O]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let O in D){let k=D[O];for(let X in k)u(k[X].object),delete k[X];delete D[O]}delete n[y.id]}function P(y){for(let D in n){let O=n[D];if(O[y.id]===void 0)continue;let k=O[y.id];for(let X in k)u(k[X].object),delete k[X];delete O[y.id]}}function F(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:F,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function $m(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==Qt&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let F=P===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Pn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==vn&&!F)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:C,maxSamples:E}}function jm(s){let e=this,t=null,n=0,i=!1,r=!1,a=new tn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let w=r?0:n,S=w*4,M=p.clippingState||null;l.value=M,M=u(g,d,S,f);for(let C=0;C!==S;++C)M[C]=t[C];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)a.copy(h[S]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Qm(s){let e=new WeakMap;function t(a,o){return o===Oa?a.mapping=Hi:o===Ba&&(a.mapping=zi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oa||o===Ba)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ga(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bs=4,gh=[.125,.215,.35,.446,.526,.582],Yi=20,ql=new ti,_h=new Se,Yl=null,Zl=0,Kl=0,$l=!1,qi=(1+Math.sqrt(5))/2,Os=1/qi,xh=[new N(-qi,Os,0),new N(qi,Os,0),new N(-Os,0,qi),new N(Os,0,qi),new N(0,qi,-Os),new N(0,qi,Os),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],e0=new N,zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=e0}=r;Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Zl,Kl),this._renderer.xr.enabled=$l,e.scissorTest=!1,So(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:Ls,format:Qt,colorSpace:Ht,depthBuffer:!1},i=yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(r)),this._blurMaterial=n0(r,e,t)}return i}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,ql)}_sceneToCubeUV(e,t,n,i,r){let l=new St(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(_h),h.toneMapping=si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let x=new In({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),m=new vt(new ys,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(_h),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let C=this._cubeSize;So(i,M*C,S>2?C:0,C,C),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Hi||e.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;So(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ql)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xh[(i-r-1)%xh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new vt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],w=0;for(let P=0;P<Yi;++P){let F=P/x,b=Math.exp(-F*F/2);p.push(b),P===0?w+=b:P<m&&(w+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let M=this._sizeLods[i],C=3*M*(i>S-Bs?i-S+Bs:0),E=4*(this._cubeSize-M);So(t,C,E,3*M,2*M),l.setRenderTarget(t),l.render(h,ql)}};function t0(s){let e=[],t=[],n=[],i=s,r=s-Bs+1+gh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Bs?l=gh[a-s+Bs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let E=0;E<f;E++){let P=E%3*2/3-1,F=E>2?0:-1,b=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];w.set(b,x*g*E),S.set(d,m*g*E);let y=[E,E,E,E,E,E];M.set(y,p*g*E)}let C=new Pt;C.setAttribute("position",new dt(w,x)),C.setAttribute("uv",new dt(S,m)),C.setAttribute("faceIndex",new dt(M,p)),e.push(C),i>Bs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yh(s,e,t){let n=new yn(s,e,t);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function n0(s,e,t){let n=new Float32Array(Yi),i=new N(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function vh(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Mh(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ac(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function i0(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Oa||l===Ba,u=l===Hi||l===zi;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new zs(s)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new zs(s)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function s0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function r0(s,e,t,n){let i={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let S=0,M=w.length;S<M;S+=3){let C=w[S+0],E=w[S+1],P=w[S+2];d.push(C,E,E,P,P,C)}}else if(g!==void 0){let w=g.array;x=g.version;for(let S=0,M=w.length/3-1;S<M;S+=3){let C=S+0,E=S+1,P=S+2;d.push(C,E,E,P,P,C)}}else return;let m=new(kl(d)?rr:sr)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function a0(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*x[w];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function o0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function l0(s,e,t){let n=new WeakMap,i=new et;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*C*4*h),P=new ir(E,M,C,h);P.type=vn,P.needsUpdate=!0;let F=S*4;for(let y=0;y<h;y++){let D=m[y],O=p[y],k=w[y],X=M*C*4*y;for(let H=0;H<D.count;H++){let V=H*F;f===!0&&(i.fromBufferAttribute(D,H),E[X+V+0]=i.x,E[X+V+1]=i.y,E[X+V+2]=i.z,E[X+V+3]=0),g===!0&&(i.fromBufferAttribute(O,H),E[X+V+4]=i.x,E[X+V+5]=i.y,E[X+V+6]=i.z,E[X+V+7]=0),x===!0&&(i.fromBufferAttribute(k,H),E[X+V+8]=i.x,E[X+V+9]=i.y,E[X+V+10]=i.z,E[X+V+11]=k.itemSize===4?i.w:1)}}d={count:h,texture:P,size:new Pe(M,C)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function c0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var zh=new It,bh=new pr(1,1),kh=new ir,Vh=new pa,Wh=new or,Sh=[],wh=[],Th=new Float32Array(16),Eh=new Float32Array(9),Ah=new Float32Array(4);function ks(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Sh[i];if(r===void 0&&(r=new Float32Array(i),Sh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Dt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Lt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Eo(s,e){let t=wh[e];t===void 0&&(t=new Int32Array(e),wh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function u0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function h0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2fv(this.addr,e),Lt(t,e)}}function d0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;s.uniform3fv(this.addr,e),Lt(t,e)}}function f0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4fv(this.addr,e),Lt(t,e)}}function p0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Ah.set(n),s.uniformMatrix2fv(this.addr,!1,Ah),Lt(t,n)}}function m0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Eh.set(n),s.uniformMatrix3fv(this.addr,!1,Eh),Lt(t,n)}}function g0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Th.set(n),s.uniformMatrix4fv(this.addr,!1,Th),Lt(t,n)}}function _0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2iv(this.addr,e),Lt(t,e)}}function y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3iv(this.addr,e),Lt(t,e)}}function v0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4iv(this.addr,e),Lt(t,e)}}function M0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function b0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2uiv(this.addr,e),Lt(t,e)}}function S0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3uiv(this.addr,e),Lt(t,e)}}function w0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4uiv(this.addr,e),Lt(t,e)}}function T0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bh.compareFunction=Bl,r=bh):r=zh,t.setTexture2D(e||r,i)}function E0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Vh,i)}function A0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Wh,i)}function R0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kh,i)}function C0(s){switch(s){case 5126:return u0;case 35664:return h0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return x0;case 35668:case 35672:return y0;case 35669:case 35673:return v0;case 5125:return M0;case 36294:return b0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return R0}}function I0(s,e){s.uniform1fv(this.addr,e)}function P0(s,e){let t=ks(e,this.size,2);s.uniform2fv(this.addr,t)}function D0(s,e){let t=ks(e,this.size,3);s.uniform3fv(this.addr,t)}function L0(s,e){let t=ks(e,this.size,4);s.uniform4fv(this.addr,t)}function N0(s,e){let t=ks(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function F0(s,e){let t=ks(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function U0(s,e){let t=ks(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function O0(s,e){s.uniform1iv(this.addr,e)}function B0(s,e){s.uniform2iv(this.addr,e)}function H0(s,e){s.uniform3iv(this.addr,e)}function z0(s,e){s.uniform4iv(this.addr,e)}function k0(s,e){s.uniform1uiv(this.addr,e)}function V0(s,e){s.uniform2uiv(this.addr,e)}function W0(s,e){s.uniform3uiv(this.addr,e)}function G0(s,e){s.uniform4uiv(this.addr,e)}function X0(s,e,t){let n=this.cache,i=e.length,r=Eo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||zh,r[a])}function q0(s,e,t){let n=this.cache,i=e.length,r=Eo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Vh,r[a])}function Y0(s,e,t){let n=this.cache,i=e.length,r=Eo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Wh,r[a])}function Z0(s,e,t){let n=this.cache,i=e.length,r=Eo(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||kh,r[a])}function K0(s){switch(s){case 5126:return I0;case 35664:return P0;case 35665:return D0;case 35666:return L0;case 35674:return N0;case 35675:return F0;case 35676:return U0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return H0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return V0;case 36295:return W0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return Z0}}var jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C0(t.type)}},Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K0(t.type)}},ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function Rh(s,e){s.seq.push(e),s.map[e.id]=e}function $0(s,e,t){let n=s.name,i=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),a=Jl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Rh(t,c===void 0?new jl(o,s,e):new Ql(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new ec(o),Rh(t,h)),t=h}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);$0(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ch(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var J0=37297,j0=0;function Q0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ih=new We;function eg(s){Qe._getMatrix(Ih,Qe.workingColorSpace,s);let e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case tr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ph(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Q0(s.getShaderSource(e),o)}else return r}function tg(s,e){let t=eg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ng(s,e){let t;switch(e){case Yu:t="Linear";break;case Zu:t="Reinhard";break;case Ku:t="Cineon";break;case Ua:t="ACESFilmic";break;case Ju:t="AgX";break;case ju:t="Neutral";break;case $u:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wo=new N;function ig(){Qe.getLuminanceCoefficients(wo);let s=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function rg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ag(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Lr(s){return s!==""}function Dh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(s){return s.replace(og,cg)}var lg=new Map;function cg(s,e){let t=Ke[e];if(t===void 0){let n=lg.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tc(t)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(s){return s.replace(ug,hg)}function hg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function fg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hi:case zi:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zi:e="ENVMAP_MODE_REFRACTION";break}return e}function mg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Al:e="ENVMAP_BLENDING_MULTIPLY";break;case Xu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function gg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _g(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dg(t),c=fg(t),u=pg(t),h=mg(t),d=gg(t),f=sg(t),g=rg(r),x=i.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),p.length>0&&(p+=`
`)):(m=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),p=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Ke.tonemapping_pars_fragment:"",t.toneMapping!==si?ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,tg("linearToOutputTexel",t.outputColorSpace),ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=tc(a),a=Dh(a,t),a=Lh(a,t),o=tc(o),o=Dh(o,t),o=Lh(o,t),a=Nh(a),o=Nh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=w+m+a,M=w+p+o,C=Ch(i,i.VERTEX_SHADER,S),E=Ch(i,i.FRAGMENT_SHADER,M);i.attachShader(x,C),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(D){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(C)||"",X=i.getShaderInfoLog(E)||"",H=O.trim(),V=k.trim(),J=X.trim(),G=!0,ee=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,E);else{let oe=Ph(i,C,"vertex"),pe=Ph(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+oe+`
`+pe)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||J==="")&&(ee=!1);ee&&(D.diagnostics={runnable:G,programLog:H,vertexShader:{log:V,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(C),i.deleteShader(E),F=new Hs(i,x),b=ag(i,x)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,J0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var xg=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ic(e),t.set(e,n)),n}},ic=class{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}};function yg(s,e,t,n,i,r,a){let o=new xs,l=new nc,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,D,O,k){let X=O.fog,H=k.geometry,V=b.isMeshStandardMaterial?O.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),G=J&&J.mapping===Ar?J.image.height:null,ee=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=oe!==void 0?oe.length:0,Ce=0;H.morphAttributes.position!==void 0&&(Ce=1),H.morphAttributes.normal!==void 0&&(Ce=2),H.morphAttributes.color!==void 0&&(Ce=3);let Xe,tt,Ze,$;if(ee){let ye=kn[ee];Xe=ye.vertexShader,tt=ye.fragmentShader}else Xe=b.vertexShader,tt=b.fragmentShader,l.update(b),Ze=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let Q=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,_e=k.isBatchedMesh===!0,qe=!!b.map,pt=!!b.matcap,L=!!J,nt=!!b.aoMap,Oe=!!b.lightMap,De=!!b.bumpMap,ve=!!b.normalMap,Be=!!b.displacementMap,Me=!!b.emissiveMap,ze=!!b.metalnessMap,xt=!!b.roughnessMap,ft=b.anisotropy>0,I=b.clearcoat>0,v=b.dispersion>0,W=b.iridescence>0,K=b.sheen>0,te=b.transmission>0,Z=ft&&!!b.anisotropyMap,Te=I&&!!b.clearcoatMap,re=I&&!!b.clearcoatNormalMap,xe=I&&!!b.clearcoatRoughnessMap,Ee=W&&!!b.iridescenceMap,ie=W&&!!b.iridescenceThicknessMap,de=K&&!!b.sheenColorMap,Ae=K&&!!b.sheenRoughnessMap,we=!!b.specularMap,ue=!!b.specularColorMap,Ve=!!b.specularIntensityMap,U=te&&!!b.transmissionMap,ne=te&&!!b.thicknessMap,ae=!!b.gradientMap,me=!!b.alphaMap,A=b.alphaTest>0,R=!!b.alphaHash,_=!!b.extensions,j=si;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(j=s.toneMapping);let le={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:Xe,fragmentShader:tt,defines:b.defines,customVertexShaderID:Ze,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:_e,batchingColor:_e&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ht,alphaToCoverage:!!b.alphaToCoverage,map:qe,matcap:pt,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:G,aoMap:nt,lightMap:Oe,bumpMap:De,normalMap:ve,displacementMap:d&&Be,emissiveMap:Me,normalMapObjectSpace:ve&&b.normalMapType===ih,normalMapTangentSpace:ve&&b.normalMapType===Ol,metalnessMap:ze,roughnessMap:xt,anisotropy:ft,anisotropyMap:Z,clearcoat:I,clearcoatMap:Te,clearcoatNormalMap:re,clearcoatRoughnessMap:xe,dispersion:v,iridescence:W,iridescenceMap:Ee,iridescenceThicknessMap:ie,sheen:K,sheenColorMap:de,sheenRoughnessMap:Ae,specularMap:we,specularColorMap:ue,specularIntensityMap:Ve,transmission:te,transmissionMap:U,thicknessMap:ne,gradientMap:ae,opaque:b.transparent===!1&&b.blending===Ri&&b.alphaToCoverage===!1,alphaMap:me,alphaTest:A,alphaHash:R,combine:b.combine,mapUv:qe&&x(b.map.channel),aoMapUv:nt&&x(b.aoMap.channel),lightMapUv:Oe&&x(b.lightMap.channel),bumpMapUv:De&&x(b.bumpMap.channel),normalMapUv:ve&&x(b.normalMap.channel),displacementMapUv:Be&&x(b.displacementMap.channel),emissiveMapUv:Me&&x(b.emissiveMap.channel),metalnessMapUv:ze&&x(b.metalnessMap.channel),roughnessMapUv:xt&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:Te&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(b.sheenRoughnessMap.channel),specularMapUv:we&&x(b.specularMap.channel),specularColorMapUv:ue&&x(b.specularColorMap.channel),specularIntensityMapUv:Ve&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:ne&&x(b.thicknessMap.channel),alphaMapUv:me&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ve||ft),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(qe||me),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:j,decodeVideoTexture:qe&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:Me&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qt,flipSided:b.side===zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_&&b.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)y.push(D),y.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(w(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){let y=g[b.type],D;if(y){let O=kn[y];D=Wi.clone(O.uniforms)}else D=b.uniforms;return D}function C(b,y){let D;for(let O=0,k=u.length;O<k;O++){let X=u[O];if(X.cacheKey===y){D=X,++D.usedTimes;break}}return D===void 0&&(D=new _g(s,y,b,r),u.push(D)),D}function E(b){if(--b.usedTimes===0){let y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function P(b){l.remove(b)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:C,releaseProgram:E,releaseShaderCache:P,programs:u,dispose:F}}function vg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Mg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Uh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Oh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Mg),n.length>1&&n.sort(d||Uh),i.length>1&&i.sort(d||Uh)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function bg(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Oh,s.set(n,[a])):i>=r.length?(a=new Oh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Sg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Se};break;case"SpotLight":t={position:new N,direction:new N,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function wg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Tg=0;function Eg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ag(s){let e=new Sg,t=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new Le,a=new Le;function o(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,w=0,S=0,M=0,C=0,E=0,P=0;c.sort(Eg);for(let b=0,y=c.length;b<y;b++){let D=c[b],O=D.color,k=D.intensity,X=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*k,h+=O.g*k,d+=O.b*k;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],k);P++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=D.shadow.matrix,w++}n.directional[f]=V,f++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(O).multiplyScalar(k),V.distance=X,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[x]=V;let J=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,J.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=J.matrix,D.castShadow){let G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=H,M++}x++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(O).multiplyScalar(k),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=V,m++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let J=D.shadow,G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=V,g++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(k),V.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==w||F.numPointShadows!==S||F.numSpotShadows!==M||F.numSpotMaps!==C||F.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,F.directionalLength=f,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=w,F.numPointShadows=S,F.numSpotShadows=M,F.numSpotMaps=C,F.numLightProbes=P,n.version=Tg++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let S=c[p];if(S.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(S.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Bh(s){let e=new Ag(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Rg(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Bh(s),e.set(i,[o])):r>=a.length?(o=new Bh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Pg(s,e,t){let n=new ws,i=new Pe,r=new Pe,a=new et,o=new ya({depthPacking:nh}),l=new va,c={},u=t.maxTextureSize,h={[fn]:zt,[zt]:fn,[qt]:qt},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Cg,fragmentShader:Ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let p=this.type;this.render=function(E,P,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),y=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ii),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==zn&&this.type===zn,X=p===zn&&this.type!==zn;for(let H=0,V=E.length;H<V;H++){let J=E[H],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ee=G.getFrameExtents();if(i.multiply(ee),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ee.x),i.x=r.x*ee.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ee.y),i.y=r.y*ee.y,G.mapSize.y=r.y)),G.map===null||k===!0||X===!0){let pe=this.type!==zn?{minFilter:Bt,magFilter:Bt}:{};G.map!==null&&G.map.dispose(),G.map=new yn(i.x,i.y,pe),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let oe=G.getViewportCount();for(let pe=0;pe<oe;pe++){let Ce=G.getViewport(pe);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),O.viewport(a),G.updateMatrices(J,pe),n=G.getFrustum(),M(P,F,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===zn&&w(G,F),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,y,D)};function w(E,P){let F=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new yn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(P,null,F,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(P,null,F,f,x,null)}function S(E,P,F,b){let y=null,D=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)y=D;else if(y=F.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=y.uuid,k=P.uuid,X=c[O];X===void 0&&(X={},c[O]=X);let H=X[k];H===void 0&&(H=y.clone(),X[k]=H,P.addEventListener("dispose",C)),y=H}if(y.visible=P.visible,y.wireframe=P.wireframe,b===zn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:h[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=s.properties.get(y);O.light=F}return y}function M(E,P,F,b,y){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);let k=e.update(E),X=E.material;if(Array.isArray(X)){let H=k.groups;for(let V=0,J=H.length;V<J;V++){let G=H[V],ee=X[G.materialIndex];if(ee&&ee.visible){let oe=S(E,ee,b,y);E.onBeforeShadow(s,E,P,F,k,oe,G),s.renderBufferDirect(F,null,k,oe,E,G),E.onAfterShadow(s,E,P,F,k,oe,G)}}}else if(X.visible){let H=S(E,X,b,y);E.onBeforeShadow(s,E,P,F,k,H,null),s.renderBufferDirect(F,null,k,H,E,null),E.onAfterShadow(s,E,P,F,k,H,null)}}let O=E.children;for(let k=0,X=O.length;k<X;k++)M(O[k],P,F,b,y)}function C(E){E.target.removeEventListener("dispose",C);for(let F in c){let b=c[F],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Dg={[Ca]:Ia,[Pa]:Na,[Da]:Fa,[Ci]:La,[Ia]:Ca,[Na]:Pa,[Fa]:Da,[La]:Ci};function Lg(s,e){function t(){let U=!1,ne=new et,ae=null,me=new et(0,0,0,0);return{setMask:function(A){ae!==A&&!U&&(s.colorMask(A,A,A,A),ae=A)},setLocked:function(A){U=A},setClear:function(A,R,_,j,le){le===!0&&(A*=j,R*=j,_*=j),ne.set(A,R,_,j),me.equals(ne)===!1&&(s.clearColor(A,R,_,j),me.copy(ne))},reset:function(){U=!1,ae=null,me.set(-1,0,0,0)}}}function n(){let U=!1,ne=!1,ae=null,me=null,A=null;return{setReversed:function(R){if(ne!==R){let _=e.get("EXT_clip_control");R?_.clipControlEXT(_.LOWER_LEFT_EXT,_.ZERO_TO_ONE_EXT):_.clipControlEXT(_.LOWER_LEFT_EXT,_.NEGATIVE_ONE_TO_ONE_EXT),ne=R;let j=A;A=null,this.setClear(j)}},getReversed:function(){return ne},setTest:function(R){R?Q(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(R){ae!==R&&!U&&(s.depthMask(R),ae=R)},setFunc:function(R){if(ne&&(R=Dg[R]),me!==R){switch(R){case Ca:s.depthFunc(s.NEVER);break;case Ia:s.depthFunc(s.ALWAYS);break;case Pa:s.depthFunc(s.LESS);break;case Ci:s.depthFunc(s.LEQUAL);break;case Da:s.depthFunc(s.EQUAL);break;case La:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=R}},setLocked:function(R){U=R},setClear:function(R){A!==R&&(ne&&(R=1-R),s.clearDepth(R),A=R)},reset:function(){U=!1,ae=null,me=null,A=null,ne=!1}}}function i(){let U=!1,ne=null,ae=null,me=null,A=null,R=null,_=null,j=null,le=null;return{setTest:function(ye){U||(ye?Q(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function(ye){ne!==ye&&!U&&(s.stencilMask(ye),ne=ye)},setFunc:function(ye,it,Fe){(ae!==ye||me!==it||A!==Fe)&&(s.stencilFunc(ye,it,Fe),ae=ye,me=it,A=Fe)},setOp:function(ye,it,Fe){(R!==ye||_!==it||j!==Fe)&&(s.stencilOp(ye,it,Fe),R=ye,_=it,j=Fe)},setLocked:function(ye){U=ye},setClear:function(ye){le!==ye&&(s.clearStencil(ye),le=ye)},reset:function(){U=!1,ne=null,ae=null,me=null,A=null,R=null,_=null,j=null,le=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,S=null,M=null,C=null,E=null,P=new Se(0,0,0),F=0,b=!1,y=null,D=null,O=null,k=null,X=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=J>=2);let ee=null,oe={},pe=s.getParameter(s.SCISSOR_BOX),Ce=s.getParameter(s.VIEWPORT),Xe=new et().fromArray(pe),tt=new et().fromArray(Ce);function Ze(U,ne,ae,me){let A=new Uint8Array(4),R=s.createTexture();s.bindTexture(U,R),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _=0;_<ae;_++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,A):s.texImage2D(ne+_,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,A);return R}let $={};$[s.TEXTURE_2D]=Ze(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=Ze(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=Ze(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=Ze(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(s.DEPTH_TEST),a.setFunc(Ci),De(!1),ve(bl),Q(s.CULL_FACE),nt(ii);function Q(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function he(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function Ue(U,ne){return h[U]!==ne?(s.bindFramebuffer(U,ne),h[U]=ne,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ne),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function _e(U,ne){let ae=f,me=!1;if(U){ae=d.get(ne),ae===void 0&&(ae=[],d.set(ne,ae));let A=U.textures;if(ae.length!==A.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let R=0,_=A.length;R<_;R++)ae[R]=s.COLOR_ATTACHMENT0+R;ae.length=A.length,me=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,me=!0);me&&s.drawBuffers(ae)}function qe(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let pt={[pi]:s.FUNC_ADD,[Ru]:s.FUNC_SUBTRACT,[Cu]:s.FUNC_REVERSE_SUBTRACT};pt[Iu]=s.MIN,pt[Pu]=s.MAX;let L={[Du]:s.ZERO,[Lu]:s.ONE,[Nu]:s.SRC_COLOR,[ca]:s.SRC_ALPHA,[zu]:s.SRC_ALPHA_SATURATE,[Bu]:s.DST_COLOR,[Uu]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[ua]:s.ONE_MINUS_SRC_ALPHA,[Hu]:s.ONE_MINUS_DST_COLOR,[Ou]:s.ONE_MINUS_DST_ALPHA,[ku]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[Gu]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(U,ne,ae,me,A,R,_,j,le,ye){if(U===ii){x===!0&&(he(s.BLEND),x=!1);return}if(x===!1&&(Q(s.BLEND),x=!0),U!==Au){if(U!==m||ye!==b){if((p!==pi||M!==pi)&&(s.blendEquation(s.FUNC_ADD),p=pi,M=pi),ye)switch(U){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wl:s.blendFunc(s.ONE,s.ONE);break;case Tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case El:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,S=null,C=null,E=null,P.set(0,0,0),F=0,m=U,b=ye}return}A=A||ne,R=R||ae,_=_||me,(ne!==p||A!==M)&&(s.blendEquationSeparate(pt[ne],pt[A]),p=ne,M=A),(ae!==w||me!==S||R!==C||_!==E)&&(s.blendFuncSeparate(L[ae],L[me],L[R],L[_]),w=ae,S=me,C=R,E=_),(j.equals(P)===!1||le!==F)&&(s.blendColor(j.r,j.g,j.b,le),P.copy(j),F=le),m=U,b=!1}function Oe(U,ne){U.side===qt?he(s.CULL_FACE):Q(s.CULL_FACE);let ae=U.side===zt;ne&&(ae=!ae),De(ae),U.blending===Ri&&U.transparent===!1?nt(ii):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let me=U.stencilWrite;o.setTest(me),me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function ve(U){U!==Tu?(Q(s.CULL_FACE),U!==D&&(U===bl?s.cullFace(s.BACK):U===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),D=U}function Be(U){U!==O&&(V&&s.lineWidth(U),O=U)}function Me(U,ne,ae){U?(Q(s.POLYGON_OFFSET_FILL),(k!==ne||X!==ae)&&(s.polygonOffset(ne,ae),k=ne,X=ae)):he(s.POLYGON_OFFSET_FILL)}function ze(U){U?Q(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function xt(U){U===void 0&&(U=s.TEXTURE0+H-1),ee!==U&&(s.activeTexture(U),ee=U)}function ft(U,ne,ae){ae===void 0&&(ee===null?ae=s.TEXTURE0+H-1:ae=ee);let me=oe[ae];me===void 0&&(me={type:void 0,texture:void 0},oe[ae]=me),(me.type!==U||me.texture!==ne)&&(ee!==ae&&(s.activeTexture(ae),ee=ae),s.bindTexture(U,ne||$[U]),me.type=U,me.texture=ne)}function I(){let U=oe[ee];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(U){Xe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Xe.copy(U))}function Ae(U){tt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),tt.copy(U))}function we(U,ne){let ae=c.get(ne);ae===void 0&&(ae=new WeakMap,c.set(ne,ae));let me=ae.get(U);me===void 0&&(me=s.getUniformBlockIndex(ne,U.name),ae.set(U,me))}function ue(U,ne){let me=c.get(ne).get(U);l.get(ne)!==me&&(s.uniformBlockBinding(ne,me,U.__bindingPointIndex),l.set(ne,me))}function Ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ee=null,oe={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,S=null,M=null,C=null,E=null,P=new Se(0,0,0),F=0,b=!1,y=null,D=null,O=null,k=null,X=null,Xe.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:he,bindFramebuffer:Ue,drawBuffers:_e,useProgram:qe,setBlending:nt,setMaterial:Oe,setFlipSided:De,setCullFace:ve,setLineWidth:Be,setPolygonOffset:Me,setScissorTest:ze,activeTexture:xt,bindTexture:ft,unbindTexture:I,compressedTexImage2D:v,compressedTexImage3D:W,texImage2D:Ee,texImage3D:ie,updateUBOMapping:we,uniformBlockBinding:ue,texStorage2D:re,texStorage3D:xe,texSubImage2D:K,texSubImage3D:te,compressedTexSubImage2D:Z,compressedTexSubImage3D:Te,scissor:de,viewport:Ae,reset:Ve}}function Ng(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,v){return f?new OffscreenCanvas(I,v):ms("canvas")}function x(I,v,W){let K=1,te=ft(I);if((te.width>W||te.height>W)&&(K=W/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(K*te.width),Te=Math.floor(K*te.height);h===void 0&&(h=g(Z,Te));let re=v?g(Z,Te):h;return re.width=Z,re.height=Te,re.getContext("2d").drawImage(I,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+Te+")."),re}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,v,W,K,te=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=v;if(v===s.RED&&(W===s.FLOAT&&(Z=s.R32F),W===s.HALF_FLOAT&&(Z=s.R16F),W===s.UNSIGNED_BYTE&&(Z=s.R8)),v===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.R8UI),W===s.UNSIGNED_SHORT&&(Z=s.R16UI),W===s.UNSIGNED_INT&&(Z=s.R32UI),W===s.BYTE&&(Z=s.R8I),W===s.SHORT&&(Z=s.R16I),W===s.INT&&(Z=s.R32I)),v===s.RG&&(W===s.FLOAT&&(Z=s.RG32F),W===s.HALF_FLOAT&&(Z=s.RG16F),W===s.UNSIGNED_BYTE&&(Z=s.RG8)),v===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RG8UI),W===s.UNSIGNED_SHORT&&(Z=s.RG16UI),W===s.UNSIGNED_INT&&(Z=s.RG32UI),W===s.BYTE&&(Z=s.RG8I),W===s.SHORT&&(Z=s.RG16I),W===s.INT&&(Z=s.RG32I)),v===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),W===s.UNSIGNED_INT&&(Z=s.RGB32UI),W===s.BYTE&&(Z=s.RGB8I),W===s.SHORT&&(Z=s.RGB16I),W===s.INT&&(Z=s.RGB32I)),v===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),W===s.UNSIGNED_INT&&(Z=s.RGBA32UI),W===s.BYTE&&(Z=s.RGBA8I),W===s.SHORT&&(Z=s.RGBA16I),W===s.INT&&(Z=s.RGBA32I)),v===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),v===s.RGBA){let Te=te?tr:Qe.getTransfer(K);W===s.FLOAT&&(Z=s.RGBA32F),W===s.HALF_FLOAT&&(Z=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Z=Te===at?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(I,v){let W;return I?v===null||v===xi||v===Ns?W=s.DEPTH24_STENCIL8:v===vn?W=s.DEPTH32F_STENCIL8:v===Ds&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===xi||v===Ns?W=s.DEPTH_COMPONENT24:v===vn?W=s.DEPTH_COMPONENT32F:v===Ds&&(W=s.DEPTH_COMPONENT16),W}function C(I,v){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bt&&I.minFilter!==Ct?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function E(I){let v=I.target;v.removeEventListener("dispose",E),F(v),v.isVideoTexture&&u.delete(v)}function P(I){let v=I.target;v.removeEventListener("dispose",P),y(v)}function F(I){let v=n.get(I);if(v.__webglInit===void 0)return;let W=I.source,K=d.get(W);if(K){let te=K[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(I),Object.keys(K).length===0&&d.delete(W)}n.remove(I)}function b(I){let v=n.get(I);s.deleteTexture(v.__webglTexture);let W=I.source,K=d.get(W);delete K[v.__cacheKey],a.memory.textures--}function y(I){let v=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let te=0;te<v.__webglFramebuffer[K].length;te++)s.deleteFramebuffer(v.__webglFramebuffer[K][te]);else s.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)s.deleteFramebuffer(v.__webglFramebuffer[K]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let W=I.textures;for(let K=0,te=W.length;K<te;K++){let Z=n.get(W[K]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(I)}let D=0;function O(){D=0}function k(){let I=D;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),D+=1,I}function X(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function H(I,v){let W=n.get(I);if(I.isVideoTexture&&ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,I,v);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+v)}function V(I,v){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){$(W,I,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+v)}function J(I,v){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){$(W,I,v);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+v)}function G(I,v){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Q(W,I,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+v)}let ee={[xn]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[fs]:s.MIRRORED_REPEAT},oe={[Bt]:s.NEAREST,[Ha]:s.NEAREST_MIPMAP_NEAREST,[ki]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[Ps]:s.LINEAR_MIPMAP_NEAREST,[jt]:s.LINEAR_MIPMAP_LINEAR},pe={[sh]:s.NEVER,[uh]:s.ALWAYS,[rh]:s.LESS,[Bl]:s.LEQUAL,[ah]:s.EQUAL,[ch]:s.GEQUAL,[oh]:s.GREATER,[lh]:s.NOTEQUAL};function Ce(I,v){if(v.type===vn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ct||v.magFilter===Ps||v.magFilter===ki||v.magFilter===jt||v.minFilter===Ct||v.minFilter===Ps||v.minFilter===ki||v.minFilter===jt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ee[v.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ee[v.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ee[v.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,oe[v.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,oe[v.minFilter]),v.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Bt||v.minFilter!==ki&&v.minFilter!==jt||v.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(I,v){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",E));let K=v.source,te=d.get(K);te===void 0&&(te={},d.set(K,te));let Z=X(v);if(Z!==I.__cacheKey){te[Z]===void 0&&(te[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[Z].usedTimes++;let Te=te[I.__cacheKey];Te!==void 0&&(te[I.__cacheKey].usedTimes--,Te.usedTimes===0&&b(v)),I.__cacheKey=Z,I.__webglTexture=te[Z].texture}return W}function tt(I,v,W){return Math.floor(Math.floor(I/W)/v)}function Ze(I,v,W,K){let Z=I.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,W,K,v.data);else{Z.sort((ie,de)=>ie.start-de.start);let Te=0;for(let ie=1;ie<Z.length;ie++){let de=Z[Te],Ae=Z[ie],we=de.start+de.count,ue=tt(Ae.start,v.width,4),Ve=tt(de.start,v.width,4);Ae.start<=we+1&&ue===Ve&&tt(Ae.start+Ae.count-1,v.width,4)===ue?de.count=Math.max(de.count,Ae.start+Ae.count-de.start):(++Te,Z[Te]=Ae)}Z.length=Te+1;let re=s.getParameter(s.UNPACK_ROW_LENGTH),xe=s.getParameter(s.UNPACK_SKIP_PIXELS),Ee=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let ie=0,de=Z.length;ie<de;ie++){let Ae=Z[ie],we=Math.floor(Ae.start/4),ue=Math.ceil(Ae.count/4),Ve=we%v.width,U=Math.floor(we/v.width),ne=ue,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ve),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,Ve,U,ne,ae,W,K,v.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,re),s.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ee)}}function $(I,v,W){let K=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=s.TEXTURE_3D);let te=Xe(I,v),Z=v.source;t.bindTexture(K,I.__webglTexture,s.TEXTURE0+W);let Te=n.get(Z);if(Z.version!==Te.__version||te===!0){t.activeTexture(s.TEXTURE0+W);let re=Qe.getPrimaries(Qe.workingColorSpace),xe=v.colorSpace===ri?null:Qe.getPrimaries(v.colorSpace),Ee=v.colorSpace===ri||re===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ie=x(v.image,!1,i.maxTextureSize);ie=xt(v,ie);let de=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),we=S(v.internalFormat,de,Ae,v.colorSpace,v.isVideoTexture);Ce(K,v);let ue,Ve=v.mipmaps,U=v.isVideoTexture!==!0,ne=Te.__version===void 0||te===!0,ae=Z.dataReady,me=C(v,ie);if(v.isDepthTexture)we=M(v.format===Fs,v.type),ne&&(U?t.texStorage2D(s.TEXTURE_2D,1,we,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,we,ie.width,ie.height,0,de,Ae,null));else if(v.isDataTexture)if(Ve.length>0){U&&ne&&t.texStorage2D(s.TEXTURE_2D,me,we,Ve[0].width,Ve[0].height);for(let A=0,R=Ve.length;A<R;A++)ue=Ve[A],U?ae&&t.texSubImage2D(s.TEXTURE_2D,A,0,0,ue.width,ue.height,de,Ae,ue.data):t.texImage2D(s.TEXTURE_2D,A,we,ue.width,ue.height,0,de,Ae,ue.data);v.generateMipmaps=!1}else U?(ne&&t.texStorage2D(s.TEXTURE_2D,me,we,ie.width,ie.height),ae&&Ze(v,ie,de,Ae)):t.texImage2D(s.TEXTURE_2D,0,we,ie.width,ie.height,0,de,Ae,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,we,Ve[0].width,Ve[0].height,ie.depth);for(let A=0,R=Ve.length;A<R;A++)if(ue=Ve[A],v.format!==Qt)if(de!==null)if(U){if(ae)if(v.layerUpdates.size>0){let _=Xl(ue.width,ue.height,v.format,v.type);for(let j of v.layerUpdates){let le=ue.data.subarray(j*_/ue.data.BYTES_PER_ELEMENT,(j+1)*_/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,A,0,0,j,ue.width,ue.height,1,de,le)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,A,0,0,0,ue.width,ue.height,ie.depth,de,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,A,we,ue.width,ue.height,ie.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,A,0,0,0,ue.width,ue.height,ie.depth,de,Ae,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,A,we,ue.width,ue.height,ie.depth,0,de,Ae,ue.data)}else{U&&ne&&t.texStorage2D(s.TEXTURE_2D,me,we,Ve[0].width,Ve[0].height);for(let A=0,R=Ve.length;A<R;A++)ue=Ve[A],v.format!==Qt?de!==null?U?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,A,0,0,ue.width,ue.height,de,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,A,we,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ae&&t.texSubImage2D(s.TEXTURE_2D,A,0,0,ue.width,ue.height,de,Ae,ue.data):t.texImage2D(s.TEXTURE_2D,A,we,ue.width,ue.height,0,de,Ae,ue.data)}else if(v.isDataArrayTexture)if(U){if(ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,we,ie.width,ie.height,ie.depth),ae)if(v.layerUpdates.size>0){let A=Xl(ie.width,ie.height,v.format,v.type);for(let R of v.layerUpdates){let _=ie.data.subarray(R*A/ie.data.BYTES_PER_ELEMENT,(R+1)*A/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,R,ie.width,ie.height,1,de,Ae,_)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,Ae,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,ie.width,ie.height,ie.depth,0,de,Ae,ie.data);else if(v.isData3DTexture)U?(ne&&t.texStorage3D(s.TEXTURE_3D,me,we,ie.width,ie.height,ie.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,Ae,ie.data)):t.texImage3D(s.TEXTURE_3D,0,we,ie.width,ie.height,ie.depth,0,de,Ae,ie.data);else if(v.isFramebufferTexture){if(ne)if(U)t.texStorage2D(s.TEXTURE_2D,me,we,ie.width,ie.height);else{let A=ie.width,R=ie.height;for(let _=0;_<me;_++)t.texImage2D(s.TEXTURE_2D,_,we,A,R,0,de,Ae,null),A>>=1,R>>=1}}else if(Ve.length>0){if(U&&ne){let A=ft(Ve[0]);t.texStorage2D(s.TEXTURE_2D,me,we,A.width,A.height)}for(let A=0,R=Ve.length;A<R;A++)ue=Ve[A],U?ae&&t.texSubImage2D(s.TEXTURE_2D,A,0,0,de,Ae,ue):t.texImage2D(s.TEXTURE_2D,A,we,de,Ae,ue);v.generateMipmaps=!1}else if(U){if(ne){let A=ft(ie);t.texStorage2D(s.TEXTURE_2D,me,we,A.width,A.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,Ae,ie)}else t.texImage2D(s.TEXTURE_2D,0,we,de,Ae,ie);m(v)&&p(K),Te.__version=Z.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Q(I,v,W){if(v.image.length!==6)return;let K=Xe(I,v),te=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let Z=n.get(te);if(te.version!==Z.__version||K===!0){t.activeTexture(s.TEXTURE0+W);let Te=Qe.getPrimaries(Qe.workingColorSpace),re=v.colorSpace===ri?null:Qe.getPrimaries(v.colorSpace),xe=v.colorSpace===ri||Te===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ee=v.isCompressedTexture||v.image[0].isCompressedTexture,ie=v.image[0]&&v.image[0].isDataTexture,de=[];for(let R=0;R<6;R++)!Ee&&!ie?de[R]=x(v.image[R],!0,i.maxCubemapSize):de[R]=ie?v.image[R].image:v.image[R],de[R]=xt(v,de[R]);let Ae=de[0],we=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),Ve=S(v.internalFormat,we,ue,v.colorSpace),U=v.isVideoTexture!==!0,ne=Z.__version===void 0||K===!0,ae=te.dataReady,me=C(v,Ae);Ce(s.TEXTURE_CUBE_MAP,v);let A;if(Ee){U&&ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,me,Ve,Ae.width,Ae.height);for(let R=0;R<6;R++){A=de[R].mipmaps;for(let _=0;_<A.length;_++){let j=A[_];v.format!==Qt?we!==null?U?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_,0,0,j.width,j.height,we,j.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_,Ve,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_,0,0,j.width,j.height,we,ue,j.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_,Ve,j.width,j.height,0,we,ue,j.data)}}}else{if(A=v.mipmaps,U&&ne){A.length>0&&me++;let R=ft(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,me,Ve,R.width,R.height)}for(let R=0;R<6;R++)if(ie){U?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,de[R].width,de[R].height,we,ue,de[R].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,Ve,de[R].width,de[R].height,0,we,ue,de[R].data);for(let _=0;_<A.length;_++){let le=A[_].image[R].image;U?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_+1,0,0,le.width,le.height,we,ue,le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_+1,Ve,le.width,le.height,0,we,ue,le.data)}}else{U?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,we,ue,de[R]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,Ve,we,ue,de[R]);for(let _=0;_<A.length;_++){let j=A[_];U?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_+1,0,0,we,ue,j.image[R]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,_+1,Ve,we,ue,j.image[R])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),Z.__version=te.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function he(I,v,W,K,te,Z){let Te=r.convert(W.format,W.colorSpace),re=r.convert(W.type),xe=S(W.internalFormat,Te,re,W.colorSpace),Ee=n.get(v),ie=n.get(W);if(ie.__renderTarget=v,!Ee.__hasExternalTextures){let de=Math.max(1,v.width>>Z),Ae=Math.max(1,v.height>>Z);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,xe,de,Ae,v.depth,0,Te,re,null):t.texImage2D(te,Z,xe,de,Ae,0,Te,re,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Me(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,te,ie.__webglTexture,0,Be(v)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,te,ie.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(I,v,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),v.depthBuffer){let K=v.depthTexture,te=K&&K.isDepthTexture?K.type:null,Z=M(v.stencilBuffer,te),Te=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=Be(v);Me(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,Z,v.width,v.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,Z,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Z,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,I)}else{let K=v.textures;for(let te=0;te<K.length;te++){let Z=K[te],Te=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),xe=S(Z.internalFormat,Te,re,Z.colorSpace),Ee=Be(v);W&&Me(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,xe,v.width,v.height):Me(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee,xe,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,xe,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);let te=K.__webglTexture,Z=Be(v);if(v.depthTexture.format===ps)Me(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(v.depthTexture.format===Fs)Me(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function qe(I){let v=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=K}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?_e(v.__webglFramebuffer[0],I):_e(v.__webglFramebuffer,I)}else if(W){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=s.createRenderbuffer(),Ue(v.__webglDepthbuffer[K],I,!1);else{let te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,Z)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Ue(v.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(I,v,W){let K=n.get(I);v!==void 0&&he(K.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&qe(I)}function L(I){let v=I.texture,W=n.get(I),K=n.get(v);I.addEventListener("dispose",P);let te=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=v.version,a.memory.textures++),Z){W.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer[re]=[];for(let xe=0;xe<v.mipmaps.length;xe++)W.__webglFramebuffer[re][xe]=s.createFramebuffer()}else W.__webglFramebuffer[re]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)W.__webglFramebuffer[re]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Te)for(let re=0,xe=te.length;re<xe;re++){let Ee=n.get(te[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&Me(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let re=0;re<te.length;re++){let xe=te[re];W.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[re]);let Ee=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),de=S(xe.internalFormat,Ee,ie,xe.colorSpace,I.isXRRenderTarget===!0),Ae=Be(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,de,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,W.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)he(W.__webglFramebuffer[re][xe],I,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe);else he(W.__webglFramebuffer[re],I,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(v)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,xe=te.length;re<xe;re++){let Ee=te[re],ie=n.get(Ee),de=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,ie.__webglTexture),Ce(de,Ee),he(W.__webglFramebuffer,I,Ee,s.COLOR_ATTACHMENT0+re,de,0),m(Ee)&&p(de)}t.unbindTexture()}else{let re=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),Ce(re,v),v.mipmaps&&v.mipmaps.length>0)for(let xe=0;xe<v.mipmaps.length;xe++)he(W.__webglFramebuffer[xe],I,v,s.COLOR_ATTACHMENT0,re,xe);else he(W.__webglFramebuffer,I,v,s.COLOR_ATTACHMENT0,re,0);m(v)&&p(re),t.unbindTexture()}I.depthBuffer&&qe(I)}function nt(I){let v=I.textures;for(let W=0,K=v.length;W<K;W++){let te=v[W];if(m(te)){let Z=w(I),Te=n.get(te).__webglTexture;t.bindTexture(Z,Te),p(Z),t.unbindTexture()}}}let Oe=[],De=[];function ve(I){if(I.samples>0){if(Me(I)===!1){let v=I.textures,W=I.width,K=I.height,te=s.COLOR_BUFFER_BIT,Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(I),re=v.length>1;if(re)for(let Ee=0;Ee<v.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let xe=I.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<v.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let ie=n.get(v[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,W,K,0,0,W,K,te,s.NEAREST),l===!0&&(Oe.length=0,De.length=0,Oe.push(s.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Oe.push(Z),De.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,De)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<v.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let ie=n.get(v[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let v=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Be(I){return Math.min(i.maxSamples,I.samples)}function Me(I){let v=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ze(I){let v=a.render.frame;u.get(I)!==v&&(u.set(I,v),I.update())}function xt(I,v){let W=I.colorSpace,K=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Ht&&W!==ri&&(Qe.getTransfer(W)===at?(K!==Qt||te!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),v}function ft(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=pt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Me}function Fg(s,e){function t(n,i=ri){let r,a=Qe.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===ka)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return s.BYTE;if(n===Il)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===za)return s.INT;if(n===xi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Ls)return s.HALF_FLOAT;if(n===Ll)return s.ALPHA;if(n===Nl)return s.RGB;if(n===Qt)return s.RGBA;if(n===ps)return s.DEPTH_COMPONENT;if(n===Fs)return s.DEPTH_STENCIL;if(n===Wa)return s.RED;if(n===Ga)return s.RED_INTEGER;if(n===Fl)return s.RG;if(n===Xa)return s.RG_INTEGER;if(n===qa)return s.RGBA_INTEGER;if(n===Rr||n===Cr||n===Ir||n===Pr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ka||n===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===ja)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===go||n===_o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xo||n===yo||n===vo||n===Mo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:Ug,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends Nn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new sc,p={},w=t.getContextAttributes(),S=null,M=null,C=[],E=[],P=new Pe,F=null,b=new St;b.viewport=new et;let y=new St;y.viewport=new et;let D=[b,y],O=new Aa,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=C[$];return Q===void 0&&(Q=new vs,C[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=C[$];return Q===void 0&&(Q=new vs,C[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=C[$];return Q===void 0&&(Q=new vs,C[$]=Q),Q.getHandSpace()};function H($){let Q=E.indexOf($.inputSource);if(Q===-1)return;let he=C[Q];he!==void 0&&(he.update($.inputSource,$.frame,c||a),he.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",J);for(let $=0;$<C.length;$++){let Q=E[$];Q!==null&&(E[$]=null,C[$].disconnect(Q))}k=null,X=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(S),f=null,d=null,h=null,i=null,M=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",V),i.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ue=null,_e=null;w.depth&&(_e=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=w.stencil?Fs:ps,Ue=w.stencil?Ns:xi);let qe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new yn(d.textureWidth,d.textureHeight,{format:Qt,type:Pn,depthTexture:new pr(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new yn(f.framebufferWidth,f.framebufferHeight,{format:Qt,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ze.setContext(i),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let Q=0;Q<$.removed.length;Q++){let he=$.removed[Q],Ue=E.indexOf(he);Ue>=0&&(E[Ue]=null,C[Ue].disconnect(he))}for(let Q=0;Q<$.added.length;Q++){let he=$.added[Q],Ue=E.indexOf(he);if(Ue===-1){for(let qe=0;qe<C.length;qe++)if(qe>=E.length){E.push(he),Ue=qe;break}else if(E[qe]===null){E[qe]=he,Ue=qe;break}if(Ue===-1)break}let _e=C[Ue];_e&&_e.connect(he)}}let G=new N,ee=new N;function oe($,Q,he){G.setFromMatrixPosition(Q.matrixWorld),ee.setFromMatrixPosition(he.matrixWorld);let Ue=G.distanceTo(ee),_e=Q.projectionMatrix.elements,qe=he.projectionMatrix.elements,pt=_e[14]/(_e[10]-1),L=_e[14]/(_e[10]+1),nt=(_e[9]+1)/_e[5],Oe=(_e[9]-1)/_e[5],De=(_e[8]-1)/_e[0],ve=(qe[8]+1)/qe[0],Be=pt*De,Me=pt*ve,ze=Ue/(-De+ve),xt=ze*-De;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(xt),$.translateZ(ze),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),_e[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ft=pt+ze,I=L+ze,v=Be-xt,W=Me+(Ue-xt),K=nt*L/I*ft,te=Oe*L/I*ft;$.projectionMatrix.makePerspective(v,W,K,te,ft,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function pe($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Q=$.near,he=$.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(he=m.depthFar)),O.near=y.near=b.near=Q,O.far=y.far=b.far=he,(k!==O.near||X!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,X=O.far),O.layers.mask=$.layers.mask|6,b.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;let Ue=$.parent,_e=O.cameras;pe(O,Ue);for(let qe=0;qe<_e.length;qe++)pe(_e[qe],Ue);_e.length===2?oe(O,b,y):O.projectionMatrix.copy(b.projectionMatrix),Ce($,O,Ue)};function Ce($,Q,he){he===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(he.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Di*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return p[$]};let Xe=null;function tt($,Q){if(u=Q.getViewerPose(c||a),g=Q,u!==null){let he=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;he.length!==O.cameras.length&&(O.cameras.length=0,Ue=!0);for(let L=0;L<he.length;L++){let nt=he[L],Oe=null;if(f!==null)Oe=f.getViewport(nt);else{let ve=h.getViewSubImage(d,nt);Oe=ve.viewport,L===0&&(e.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(M))}let De=D[L];De===void 0&&(De=new St,De.layers.enable(L),De.viewport=new et,D[L]=De),De.matrix.fromArray(nt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(nt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),L===0&&(O.matrix.copy(De.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ue===!0&&O.cameras.push(De)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let L=h.getDepthInformation(he[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<he.length;L++){let nt=he[L].camera;if(nt){let Oe=p[nt];Oe||(Oe=new mr,p[nt]=Oe);let De=h.getCameraImage(nt);Oe.sourceTexture=De}}}}for(let he=0;he<C.length;he++){let Ue=E[he],_e=C[he];Ue!==null&&_e!==void 0&&_e.update(Ue,Q,c||a)}Xe&&Xe($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Ze=new Hh;Ze.setAnimationLoop(tt),this.setAnimationLoop=function($){Xe=$},this.dispose=function(){}}},Xi=new Cn,Bg=new Le;function Hg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),S=w.envMap,M=w.envMapRotation;S&&(m.envMap.value=S,Xi.copy(M),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Xi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zg(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let M=S.program;n.uniformBlockBinding(w,M)}function c(w,S){let M=i[w.id];M===void 0&&(g(w),M=u(w),i[w.id]=M,w.addEventListener("dispose",m));let C=S.program;n.updateUBOMapping(w,C);let E=e.render.frame;r[w.id]!==E&&(d(w),r[w.id]=E)}function u(w){let S=h();w.__bindingPointIndex=S;let M=s.createBuffer(),C=w.__size,E=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,C,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=i[w.id],M=w.uniforms,C=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,P=M.length;E<P;E++){let F=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,y=F.length;b<y;b++){let D=F[b];if(f(D,E,b,C)===!0){let O=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],X=0;for(let H=0;H<k.length;H++){let V=k[H],J=x(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,O+X,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,S,M,C){let E=w.value,P=S+"_"+M;if(C[P]===void 0)return typeof E=="number"||typeof E=="boolean"?C[P]=E:C[P]=E.clone(),!0;{let F=C[P];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return C[P]=E,!0}else if(F.equals(E)===!1)return F.copy(E),!0}return!1}function g(w){let S=w.uniforms,M=0,C=16;for(let P=0,F=S.length;P<F;P++){let b=Array.isArray(S[P])?S[P]:[S[P]];for(let y=0,D=b.length;y<D;y++){let O=b[y],k=Array.isArray(O.value)?O.value:[O.value];for(let X=0,H=k.length;X<H;X++){let V=k[X],J=x(V),G=M%C,ee=G%J.boundary,oe=G+ee;M+=ee,oe!==0&&C-oe<J.storage&&(M+=C-oe),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=J.storage}}}let E=M%C;return E>0&&(M+=C-E),w.__size=M,w.__cache={},this}function x(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var To=class{constructor(e={}){let{canvas:t=hh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=At;let E=0,P=0,F=null,b=-1,y=null,D=new et,O=new et,k=null,X=new Se(0),H=0,V=t.width,J=t.height,G=1,ee=null,oe=null,pe=new et(0,0,V,J),Ce=new et(0,0,V,J),Xe=!1,tt=new ws,Ze=!1,$=!1,Q=new Le,he=new N,Ue=new et,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function pt(){return F===null?G:1}let L=n;function nt(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",A,!1),L===null){let B="webgl2";if(L=nt(B,T),L===null)throw nt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Oe,De,ve,Be,Me,ze,xt,ft,I,v,W,K,te,Z,Te,re,xe,Ee,ie,de,Ae,we,ue,Ve;function U(){Oe=new s0(L),Oe.init(),we=new Fg(L,Oe),De=new Jm(L,Oe,e,we),ve=new Lg(L,Oe),De.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),Be=new o0(L),Me=new vg,ze=new Ng(L,Oe,ve,Me,De,we,Be),xt=new Qm(M),ft=new i0(M),I=new ff(L),ue=new Km(L,I),v=new r0(L,I,Be,ue),W=new c0(L,v,I,Be),ie=new l0(L,De,ze),re=new jm(Me),K=new yg(M,xt,ft,Oe,De,ue,re),te=new Hg(M,Me),Z=new bg,Te=new Rg(Oe),Ee=new Zm(M,xt,ft,ve,W,f,l),xe=new Pg(M,W,De),Ve=new zg(L,Be,De,ve),de=new $m(L,Oe,Be),Ae=new a0(L,Oe,Be),Be.programs=K.programs,M.capabilities=De,M.extensions=Oe,M.properties=Me,M.renderLists=Z,M.shadowMap=xe,M.state=ve,M.info=Be}U();let ne=new rc(M,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(V,J,!1))},this.getSize=function(T){return T.set(V,J)},this.setSize=function(T,B,q=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,J=B,t.width=Math.floor(T*G),t.height=Math.floor(B*G),q===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(V*G,J*G).floor()},this.setDrawingBufferSize=function(T,B,q){V=T,J=B,G=q,t.width=Math.floor(T*q),t.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,B,q,Y){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,B,q,Y),ve.viewport(D.copy(pe).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,B,q,Y){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,B,q,Y),ve.scissor(O.copy(Ce).multiplyScalar(G).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){ve.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){oe=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,q=!0){let Y=0;if(T){let z=!1;if(F!==null){let se=F.texture.format;z=se===qa||se===Xa||se===Ga}if(z){let se=F.texture.type,fe=se===Pn||se===xi||se===Ds||se===Ns||se===ka||se===Va,be=Ee.getClearColor(),ge=Ee.getClearAlpha(),Ne=be.r,He=be.g,Re=be.b;fe?(g[0]=Ne,g[1]=He,g[2]=Re,g[3]=ge,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ne,x[1]=He,x[2]=Re,x[3]=ge,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}B&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",A,!1),Ee.dispose(),Z.dispose(),Te.dispose(),Me.dispose(),xt.dispose(),ft.dispose(),W.dispose(),ue.dispose(),Ve.dispose(),K.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Fe),ne.removeEventListener("sessionend",mt),Et.stop()};function ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=Be.autoReset,B=xe.enabled,q=xe.autoUpdate,Y=xe.needsUpdate,z=xe.type;U(),Be.autoReset=T,xe.enabled=B,xe.autoUpdate=q,xe.needsUpdate=Y,xe.type=z}function A(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function R(T){let B=T.target;B.removeEventListener("dispose",R),_(B)}function _(T){j(T),Me.remove(T)}function j(T){let B=Me.get(T).programs;B!==void 0&&(B.forEach(function(q){K.releaseProgram(q)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,Y,z,se){B===null&&(B=_e);let fe=z.isMesh&&z.matrixWorld.determinant()<0,be=Mi(T,B,q,Y,z);ve.setMaterial(Y,fe);let ge=q.index,Ne=1;if(Y.wireframe===!0){if(ge=v.getWireframeAttribute(q),ge===void 0)return;Ne=2}let He=q.drawRange,Re=q.attributes.position,je=He.start*Ne,ot=(He.start+He.count)*Ne;se!==null&&(je=Math.max(je,se.start*Ne),ot=Math.min(ot,(se.start+se.count)*Ne)),ge!==null?(je=Math.max(je,0),ot=Math.min(ot,ge.count)):Re!=null&&(je=Math.max(je,0),ot=Math.min(ot,Re.count));let Tt=ot-je;if(Tt<0||Tt===1/0)return;ue.setup(z,Y,be,q,ge);let gt,ut=de;if(ge!==null&&(gt=I.get(ge),ut=Ae,ut.setIndex(gt)),z.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*pt()),ut.setMode(L.LINES)):ut.setMode(L.TRIANGLES);else if(z.isLine){let Ie=Y.linewidth;Ie===void 0&&(Ie=1),ve.setLineWidth(Ie*pt()),z.isLineSegments?ut.setMode(L.LINES):z.isLineLoop?ut.setMode(L.LINE_LOOP):ut.setMode(L.LINE_STRIP)}else z.isPoints?ut.setMode(L.POINTS):z.isSprite&&ut.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))ut.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ie=z._multiDrawStarts,Mt=z._multiDrawCounts,st=z._multiDrawCount,ln=ge?I.get(ge).bytesPerElement:1,Ji=Me.get(Y).currentProgram.getUniforms();for(let cn=0;cn<st;cn++)Ji.setValue(L,"_gl_DrawID",cn),ut.render(Ie[cn]/ln,Mt[cn])}else if(z.isInstancedMesh)ut.renderInstances(je,Tt,z.count);else if(q.isInstancedBufferGeometry){let Ie=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Mt=Math.min(q.instanceCount,Ie);ut.renderInstances(je,Tt,Mt)}else ut.render(je,Tt)};function le(T,B,q){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=zt,T.needsUpdate=!0,Ft(T,B,q),T.side=fn,T.needsUpdate=!0,Ft(T,B,q),T.side=qt):Ft(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),p=Te.get(q),p.init(B),S.push(p),q.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==q&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let se=z.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let be=se[fe];le(be,q,z),Y.add(be)}else le(se,q,z),Y.add(se)}),p=S.pop(),Y},this.compileAsync=function(T,B,q=null){let Y=this.compile(T,B,q);return new Promise(z=>{function se(){if(Y.forEach(function(fe){Me.get(fe).currentProgram.isReady()&&Y.delete(fe)}),Y.size===0){z(T);return}setTimeout(se,10)}Oe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ye=null;function it(T){ye&&ye(T)}function Fe(){Et.stop()}function mt(){Et.start()}let Et=new Hh;Et.setAnimationLoop(it),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(T){ye=T,ne.setAnimationLoop(T),T===null?Et.stop():Et.start()},ne.addEventListener("sessionstart",Fe),ne.addEventListener("sessionend",mt),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(B),B=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,B,F),p=Te.get(T,S.length),p.init(B),S.push(p),Q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),tt.setFromProjectionMatrix(Q,An,B.reversedDepth),$=this.localClippingEnabled,Ze=re.init(this.clippingPlanes,$),m=Z.get(T,w.length),m.init(),w.push(m),ne.enabled===!0&&ne.isPresenting===!0){let se=M.xr.getDepthSensingMesh();se!==null&&bn(se,B,-1/0,M.sortObjects)}bn(T,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ee,oe),qe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,qe&&Ee.addToRenderList(m,T),this.info.render.frame++,Ze===!0&&re.beginShadows();let q=p.state.shadowsArray;xe.render(q,T,B),Ze===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let se=B.cameras;if(z.length>0)for(let fe=0,be=se.length;fe<be;fe++){let ge=se[fe];Wn(Y,z,T,ge)}qe&&Ee.render(T);for(let fe=0,be=se.length;fe<be;fe++){let ge=se[fe];on(m,T,ge,ge.viewport)}}else z.length>0&&Wn(Y,z,T,B),qe&&Ee.render(T),on(m,T,B);F!==null&&P===0&&(ze.updateMultisampleRenderTarget(F),ze.updateRenderTargetMipmap(F)),T.isScene===!0&&T.onAfterRender(M,T,B),ue.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Ze===!0&&re.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function bn(T,B,q,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||tt.intersectsSprite(T)){Y&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);let fe=W.update(T),be=T.material;be.visible&&m.push(T,fe,be,q,Ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||tt.intersectsObject(T))){let fe=W.update(T),be=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ue.copy(fe.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(be)){let ge=fe.groups;for(let Ne=0,He=ge.length;Ne<He;Ne++){let Re=ge[Ne],je=be[Re.materialIndex];je&&je.visible&&m.push(T,fe,je,q,Ue.z,Re)}}else be.visible&&m.push(T,fe,be,q,Ue.z,null)}}let se=T.children;for(let fe=0,be=se.length;fe<be;fe++)bn(se[fe],B,q,Y)}function on(T,B,q,Y){let z=T.opaque,se=T.transmissive,fe=T.transparent;p.setupLightsView(q),Ze===!0&&re.setGlobalState(M.clippingPlanes,q),Y&&ve.viewport(D.copy(Y)),z.length>0&&ai(z,B,q),se.length>0&&ai(se,B,q),fe.length>0&&ai(fe,B,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Wn(T,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new yn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Ls:Pn,minFilter:jt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let se=p.state.transmissionRenderTarget[Y.id],fe=Y.viewport||D;se.setSize(fe.z*M.transmissionResolutionScale,fe.w*M.transmissionResolutionScale);let be=M.getRenderTarget(),ge=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(se),M.getClearColor(X),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),qe&&Ee.render(q);let He=M.toneMapping;M.toneMapping=si;let Re=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Ze===!0&&re.setGlobalState(M.clippingPlanes,Y),ai(T,q,Y),ze.updateMultisampleRenderTarget(se),ze.updateRenderTargetMipmap(se),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ot=0,Tt=B.length;ot<Tt;ot++){let gt=B[ot],ut=gt.object,Ie=gt.geometry,Mt=gt.material,st=gt.group;if(Mt.side===qt&&ut.layers.test(Y.layers)){let ln=Mt.side;Mt.side=zt,Mt.needsUpdate=!0,Ye(ut,q,Y,Ie,Mt,st),Mt.side=ln,Mt.needsUpdate=!0,je=!0}}je===!0&&(ze.updateMultisampleRenderTarget(se),ze.updateRenderTargetMipmap(se))}M.setRenderTarget(be,ge,Ne),M.setClearColor(X,H),Re!==void 0&&(Y.viewport=Re),M.toneMapping=He}function ai(T,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let z=0,se=T.length;z<se;z++){let fe=T[z],be=fe.object,ge=fe.geometry,Ne=fe.group,He=fe.material;He.allowOverride===!0&&Y!==null&&(He=Y),be.layers.test(q.layers)&&Ye(be,B,q,ge,He,Ne)}}function Ye(T,B,q,Y,z,se){T.onBeforeRender(M,B,q,Y,z,se),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(M,B,q,Y,T,se),z.transparent===!0&&z.side===qt&&z.forceSinglePass===!1?(z.side=zt,z.needsUpdate=!0,M.renderBufferDirect(q,B,Y,z,T,se),z.side=fn,z.needsUpdate=!0,M.renderBufferDirect(q,B,Y,z,T,se),z.side=qt):M.renderBufferDirect(q,B,Y,z,T,se),T.onAfterRender(M,B,q,Y,z,se)}function Ft(T,B,q){B.isScene!==!0&&(B=_e);let Y=Me.get(T),z=p.state.lights,se=p.state.shadowsArray,fe=z.state.version,be=K.getParameters(T,z.state,se,B,q),ge=K.getProgramCacheKey(be),Ne=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?ft:xt).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",R),Ne=new Map,Y.programs=Ne);let He=Ne.get(ge);if(He!==void 0){if(Y.currentProgram===He&&Y.lightsStateVersion===fe)return Zt(T,be),He}else be.uniforms=K.getUniforms(T),T.onBeforeCompile(be,M),He=K.acquireProgram(be,ge),Ne.set(ge,He),Y.uniforms=be.uniforms;let Re=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=re.uniform),Zt(T,be),Y.needsLights=Lo(T),Y.lightsStateVersion=fe,Y.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.directionalShadowMap.value=z.state.directionalShadowMap,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotShadowMap.value=z.state.spotShadowMap,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMap.value=z.state.pointShadowMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=He,Y.uniformsList=null,He}function Ut(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Hs.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Zt(T,B){let q=Me.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Mi(T,B,q,Y,z){B.isScene!==!0&&(B=_e),ze.resetTextureUnits();let se=B.fog,fe=Y.isMeshStandardMaterial?B.environment:null,be=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ht,ge=(Y.isMeshStandardMaterial?ft:xt).get(Y.envMap||fe),Ne=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Re=!!q.morphAttributes.position,je=!!q.morphAttributes.normal,ot=!!q.morphAttributes.color,Tt=si;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Tt=M.toneMapping);let gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ut=gt!==void 0?gt.length:0,Ie=Me.get(Y),Mt=p.state.lights;if(Ze===!0&&($===!0||T!==y)){let Kt=T===y&&Y.id===b;re.setState(Y,T,Kt)}let st=!1;Y.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Mt.state.version||Ie.outputColorSpace!==be||z.isBatchedMesh&&Ie.batching===!1||!z.isBatchedMesh&&Ie.batching===!0||z.isBatchedMesh&&Ie.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ie.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ie.instancing===!1||!z.isInstancedMesh&&Ie.instancing===!0||z.isSkinnedMesh&&Ie.skinning===!1||!z.isSkinnedMesh&&Ie.skinning===!0||z.isInstancedMesh&&Ie.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ie.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ie.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ie.instancingMorph===!1&&z.morphTexture!==null||Ie.envMap!==ge||Y.fog===!0&&Ie.fog!==se||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==re.numPlanes||Ie.numIntersection!==re.numIntersection)||Ie.vertexAlphas!==Ne||Ie.vertexTangents!==He||Ie.morphTargets!==Re||Ie.morphNormals!==je||Ie.morphColors!==ot||Ie.toneMapping!==Tt||Ie.morphTargetsCount!==ut)&&(st=!0):(st=!0,Ie.__version=Y.version);let ln=Ie.currentProgram;st===!0&&(ln=Ft(Y,B,z));let Ji=!1,cn=!1,Gs=!1,bt=ln.getUniforms(),mn=Ie.uniforms;if(ve.useProgram(ln.program)&&(Ji=!0,cn=!0,Gs=!0),Y.id!==b&&(b=Y.id,cn=!0),Ji||y!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),bt.setValue(L,"projectionMatrix",T.projectionMatrix),bt.setValue(L,"viewMatrix",T.matrixWorldInverse);let en=bt.map.cameraPosition;en!==void 0&&en.setValue(L,he.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&bt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,cn=!0,Gs=!0)}if(z.isSkinnedMesh){bt.setOptional(L,z,"bindMatrix"),bt.setOptional(L,z,"bindMatrixInverse");let Kt=z.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),bt.setValue(L,"boneTexture",Kt.boneTexture,ze))}z.isBatchedMesh&&(bt.setOptional(L,z,"batchingTexture"),bt.setValue(L,"batchingTexture",z._matricesTexture,ze),bt.setOptional(L,z,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",z._indirectTexture,ze),bt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",z._colorsTexture,ze));let gn=q.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ie.update(z,q,ln),(cn||Ie.receiveShadow!==z.receiveShadow)&&(Ie.receiveShadow=z.receiveShadow,bt.setValue(L,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(mn.envMap.value=ge,mn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(mn.envMapIntensity.value=B.environmentIntensity),cn&&(bt.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ie.needsLights&&Ws(mn,Gs),se&&Y.fog===!0&&te.refreshFogUniforms(mn,se),te.refreshMaterialUniforms(mn,Y,G,J,p.state.transmissionRenderTarget[T.id]),Hs.upload(L,Ut(Ie),mn,ze)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hs.upload(L,Ut(Ie),mn,ze),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&bt.setValue(L,"center",z.center),bt.setValue(L,"modelViewMatrix",z.modelViewMatrix),bt.setValue(L,"normalMatrix",z.normalMatrix),bt.setValue(L,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Kt=Y.uniformsGroups;for(let en=0,Uo=Kt.length;en<Uo;en++){let bi=Kt[en];Ve.update(bi,ln),Ve.bind(bi,ln)}}return ln}function Ws(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Lo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,B,q){let Y=Me.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Me.get(T.texture).__webglTexture=B,Me.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let q=Me.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let No=L.createFramebuffer();this.setRenderTarget=function(T,B=0,q=0){F=T,E=B,P=q;let Y=!0,z=null,se=!1,fe=!1;if(T){let ge=Me.get(T);if(ge.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(ge.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(ge.__hasExternalTextures)ze.rebindTextures(T,Me.get(T.texture).__webglTexture,Me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Re=T.depthTexture;if(ge.__boundDepthTexture!==Re){if(Re!==null&&Me.has(Re)&&(T.width!==Re.image.width||T.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);let He=Me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[B])?z=He[B][q]:z=He[B],se=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?z=Me.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[q]:z=He,D.copy(T.viewport),O.copy(T.scissor),k=T.scissorTest}else D.copy(pe).multiplyScalar(G).floor(),O.copy(Ce).multiplyScalar(G).floor(),k=Xe;if(q!==0&&(z=No),ve.bindFramebuffer(L.FRAMEBUFFER,z)&&Y&&ve.drawBuffers(T,z),ve.viewport(D),ve.scissor(O),ve.setScissorTest(k),se){let ge=Me.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,ge.__webglTexture,q)}else if(fe){let ge=B;for(let Ne=0;Ne<T.textures.length;Ne++){let He=Me.get(T.textures[Ne]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ne,He.__webglTexture,q,ge)}}else if(T!==null&&q!==0){let ge=Me.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(T,B,q,Y,z,se,fe,be=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge){ve.bindFramebuffer(L.FRAMEBUFFER,ge);try{let Ne=T.textures[be],He=Ne.format,Re=Ne.type;if(!De.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-z&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be),L.readPixels(B,q,Y,z,we.convert(He),we.convert(Re),se))}finally{let Ne=F!==null?Me.get(F).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,Y,z,se,fe,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge)if(B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-z){ve.bindFramebuffer(L.FRAMEBUFFER,ge);let Ne=T.textures[be],He=Ne.format,Re=Ne.type;if(!De.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be),L.readPixels(B,q,Y,z,we.convert(He),we.convert(Re),0);let ot=F!==null?Me.get(F).__webglFramebuffer:null;ve.bindFramebuffer(L.FRAMEBUFFER,ot);let Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await dh(L,Tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(je),L.deleteSync(Tt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,q=0){let Y=Math.pow(2,-q),z=Math.floor(T.image.width*Y),se=Math.floor(T.image.height*Y),fe=B!==null?B.x:0,be=B!==null?B.y:0;ze.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,fe,be,z,se),ve.unbindTexture()};let Fo=L.createFramebuffer(),hd=L.createFramebuffer();this.copyTextureToTexture=function(T,B,q=null,Y=null,z=0,se=null){se===null&&(z!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=z,z=0):se=0);let fe,be,ge,Ne,He,Re,je,ot,Tt,gt=T.isCompressedTexture?T.mipmaps[se]:T.image;if(q!==null)fe=q.max.x-q.min.x,be=q.max.y-q.min.y,ge=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,He=q.min.y,Re=q.isBox3?q.min.z:0;else{let gn=Math.pow(2,-z);fe=Math.floor(gt.width*gn),be=Math.floor(gt.height*gn),T.isDataArrayTexture?ge=gt.depth:T.isData3DTexture?ge=Math.floor(gt.depth*gn):ge=1,Ne=0,He=0,Re=0}Y!==null?(je=Y.x,ot=Y.y,Tt=Y.z):(je=0,ot=0,Tt=0);let ut=we.convert(B.format),Ie=we.convert(B.type),Mt;B.isData3DTexture?(ze.setTexture3D(B,0),Mt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ze.setTexture2DArray(B,0),Mt=L.TEXTURE_2D_ARRAY):(ze.setTexture2D(B,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let st=L.getParameter(L.UNPACK_ROW_LENGTH),ln=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ji=L.getParameter(L.UNPACK_SKIP_PIXELS),cn=L.getParameter(L.UNPACK_SKIP_ROWS),Gs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),L.pixelStorei(L.UNPACK_SKIP_ROWS,He),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Re);let bt=T.isDataArrayTexture||T.isData3DTexture,mn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let gn=Me.get(T),Kt=Me.get(B),en=Me.get(gn.__renderTarget),Uo=Me.get(Kt.__renderTarget);ve.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,Uo.__webglFramebuffer);for(let bi=0;bi<ge;bi++)bt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(T).__webglTexture,z,Re+bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(B).__webglTexture,se,Tt+bi)),L.blitFramebuffer(Ne,He,fe,be,je,ot,fe,be,L.DEPTH_BUFFER_BIT,L.NEAREST);ve.bindFramebuffer(L.READ_FRAMEBUFFER,null),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Me.has(T)){let gn=Me.get(T),Kt=Me.get(B);ve.bindFramebuffer(L.READ_FRAMEBUFFER,Fo),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,hd);for(let en=0;en<ge;en++)bt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,z,Re+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,z),mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,se,Tt+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kt.__webglTexture,se),z!==0?L.blitFramebuffer(Ne,He,fe,be,je,ot,fe,be,L.COLOR_BUFFER_BIT,L.NEAREST):mn?L.copyTexSubImage3D(Mt,se,je,ot,Tt+en,Ne,He,fe,be):L.copyTexSubImage2D(Mt,se,je,ot,Ne,He,fe,be);ve.bindFramebuffer(L.READ_FRAMEBUFFER,null),ve.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Mt,se,je,ot,Tt,fe,be,ge,ut,Ie,gt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,se,je,ot,Tt,fe,be,ge,ut,gt.data):L.texSubImage3D(Mt,se,je,ot,Tt,fe,be,ge,ut,Ie,gt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,je,ot,fe,be,ut,Ie,gt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,je,ot,gt.width,gt.height,ut,gt.data):L.texSubImage2D(L.TEXTURE_2D,se,je,ot,fe,be,ut,Ie,gt);L.pixelStorei(L.UNPACK_ROW_LENGTH,st),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ln),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ji),L.pixelStorei(L.UNPACK_SKIP_ROWS,cn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gs),se===0&&B.generateMipmaps&&L.generateMipmap(Mt),ve.unbindTexture()},this.initRenderTarget=function(T){Me.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){E=0,P=0,F=null,ve.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Xh={type:"change"},lc={type:"start"},Yh={type:"end"},Ao=new Fn,qh=new tn,kg=Math.cos(70*yi.DEG2RAD),Nt=new N,an=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oc=1e-6,Nr=class extends Er{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Jt,this._lastTargetPosition=new N,this._quat=new Jt().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new N,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new N,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wg.bind(this),this._onPointerDown=Vg.bind(this),this._onPointerUp=Gg.bind(this),this._onContextMenu=Jg.bind(this),this._onMouseWheel=Yg.bind(this),this._onKeyDown=Zg.bind(this),this._onTouchStart=Kg.bind(this),this._onTouchMove=$g.bind(this),this._onMouseDown=Xg.bind(this),this._onMouseMove=qg.bind(this),this._interceptControlDown=jg.bind(this),this._interceptControlUp=Qg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xh),this.update(),this.state=lt.NONE}update(e=null){let t=this.object.position;Nt.copy(t).sub(this.target),Nt.applyQuaternion(this._quat),this._spherical.setFromVector3(Nt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),i<-Math.PI?i+=an:i>Math.PI&&(i-=an),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Nt.setFromSpherical(this._spherical),Nt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Nt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Nt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Nt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ao.origin.copy(this.object.position),Ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ao.direction))<kg?this.object.lookAt(this.target):(qh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ao.intersectPlane(qh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oc||this._lastTargetPosition.distanceToSquared(this.target)>oc?(this.dispatchEvent(Xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Nt.setFromMatrixColumn(t,0),Nt.multiplyScalar(-e),this._panOffset.add(Nt)}_panUp(e,t){this.screenSpacePanning===!0?Nt.setFromMatrixColumn(t,1):(Nt.setFromMatrixColumn(t,0),Nt.crossVectors(this.object.up,Nt)),Nt.multiplyScalar(e),this._panOffset.add(Nt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Nt.copy(i).sub(this.target);let r=Nt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Vg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Wg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Gg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yh),this.state=lt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Xg(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=lt.DOLLY;break;case gi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=lt.ROTATE}break;case gi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(lc)}function qg(s){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Yg(s){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(s.preventDefault(),this.dispatchEvent(lc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Yh))}function Zg(s){this.enabled!==!1&&this._handleKeyDown(s)}function Kg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=lt.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=lt.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(lc)}function $g(s){switch(this._trackPointer(s),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=lt.NONE}}function Jg(s){this.enabled!==!1&&s.preventDefault()}function jg(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qg(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kh(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Pt,c=0;for(let u=0;u<s.length;++u){let h=s[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=s[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Zh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let g=Zh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Zh(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new dt(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);o.setComponent(d+h,g,x)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function cc(s,e){if(e===Ul)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Us||e===Dr){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Us)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ro=class extends Hn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gc(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new Ac(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new Tc(t)}),this.register(function(t){return new wc(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new Ic(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ni.extractUrlBase(e);a=ni.resolveURL(c,this.path)}else a=ni.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Cs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ed){try{a[Je.KHR_BINARY_GLTF]=new Pc(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:a[h]=new pc;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[h]=new Dc(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[h]=new Lc;break;case Je.KHR_MESH_QUANTIZATION:a[h]=new Nc;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function e_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fc=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ht);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Sr(u),c.distance=h;break;case"spot":c=new br(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},pc=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(e,t,n){let i=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ht),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}},mc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},gc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(o,o)}return Promise.all(r)}},_c=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},yc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ht)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,At)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},vc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Mc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(o[0],o[1],o[2],Ht),Promise.all(r)}},bc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Sc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(o[0],o[1],o[2],Ht),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,At)),Promise.all(r)}},wc=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Tc=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Ec=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ac=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Rc=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Cc=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},Ic=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Le,m=new N,p=new Jt,w=new N(1,1,1),S=new Ni(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&w.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(m,p,w));for(let M in l)if(M==="_COLOR_0"){let C=l[M];S.instanceColor=new mi(C.array,C.itemSize,C.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);yt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ed="glTF",Fr=12,$h={JSON:1313821514,BIN:5130562},Pc=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ed)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Fr,r=new DataView(e,Fr),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===$h.JSON){let c=new Uint8Array(e,Fr+a,o);this.content=n.decode(c)}else if(l===$h.BIN){let c=Fr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Uc[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Uc[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Vs[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},o,c,Ht,d)})})}},Lc=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Nc=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Co=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,w=1-m,S=p-d+h;for(let M=0;M!==o;M++){let C=a[x+M+o],E=a[x+M+l]*u,P=a[g+M+o],F=a[g+M]*u;r[M]=w*C+S*E+m*P+p*F}return r}},t_=new Jt,Fc=class extends Co{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return t_.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jh={9728:Bt,9729:Ct,9984:Ha,9985:Ps,9986:ki,9987:jt},jh={33071:Dn,33648:fs,10497:xn},uc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},n_={CUBICSPLINE:void 0,LINEAR:Pi,STEP:Ii},hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function i_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ui({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fn})),s.DefaultMaterial}function Zi(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function s_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function r_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function a_(s){let e,t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dc(t.attributes):e=s.indices+":"+dc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+dc(s.targets[n]);return e}function dc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Oc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function o_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var l_=new Le,Bc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new yr(this.options.manager):this.textureLoader=new wr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Zi(r,o,i),Vn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ni.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=uc[i.type],o=Vs[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new dt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=uc[i.type],c=Vs[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(w);S||(x=new c(o,p*f,i.count*f/u),S=new Ms(x,f/u),t.cache.add(w,S)),m=new bs(S,l,d%f/u,g)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),m=new dt(x,l,g);if(i.sparse!==void 0){let p=uc.SCALAR,w=Vs[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,C=new w(a[1],S,i.sparse.count*p),E=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,F=C.length;P<F;P++){let b=C[P];if(m.setX(b,E[P*l]),l>=2&&m.setY(b,E[P*l+1]),l>=3&&m.setZ(b,E[P*l+2]),l>=4&&m.setW(b,E[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Jh[d.magFilter]||Ct,u.minFilter=Jh[d.minFilter]||jt,u.wrapS=jh[d.wrapS]||xn,u.wrapT=jh[d.wrapT]||xn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==Ct,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new It(x);m.needsUpdate=!0,d(m)}),t.load(ni.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Vn(h,a),h.userData.mimeType=a.mimeType||o_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Es,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ts,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ui}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let h=i[Je.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ht),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,At)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=qt);let u=r.alphaMode||hc.OPAQUE;if(u===hc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===hc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==In&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==In&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==In){let h=r.emissiveFactor;o.emissive=new Se().setRGB(h[0],h[1],h[2],Ht)}return r.emissiveTexture!==void 0&&a!==In&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Vn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Zi(i,h,r),h})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Qh(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=a_(c),h=i[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Qh(new Pt,c,t),i[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?i_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=a[f],p,w=c[f];if(m.mode===Mn.TRIANGLES||m.mode===Mn.TRIANGLE_STRIP||m.mode===Mn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new cr(x,w):new vt(x,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Mn.TRIANGLE_STRIP?p.geometry=cc(p.geometry,Dr):m.mode===Mn.TRIANGLE_FAN&&(p.geometry=cc(p.geometry,Us));else if(m.mode===Mn.LINES)p=new hr(x,w);else if(m.mode===Mn.LINE_STRIP)p=new Fi(x,w);else if(m.mode===Mn.LINE_LOOP)p=new dr(x,w);else if(m.mode===Mn.POINTS)p=new fr(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&r_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vn(p,r),m.extensions&&Zi(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Zi(i,h[0],r),h[0];let d=new dn;r.extensions&&Zi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(yi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ti(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Le;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ur(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,w=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",w)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let S=0,M=d.length;S<M;S++){let C=d[S],E=f[S],P=g[S],F=x[S],b=m[S];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let y=n._createAnimationTracks(C,E,P,F,b);if(y)for(let D=0;D<y.length;D++)p.push(y[D])}let w=new xr(r,void 0,p);return Vn(w,i),w})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,l_)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Ss:c.length>1?u=new dn:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Vn(u,r),r.extensions&&Zi(n,u,r),r.matrix!==void 0){let h=new Le;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new dn;n.name&&(r.name=i.createUniqueName(n.name)),Vn(r,n),n.extensions&&Zi(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof nn||d instanceof It)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];vi[r.path]===vi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(vi[r.path]){case vi.weights:c=Un;break;case vi.rotation:c=On;break;case vi.translation:case vi.scale:c=Bn;break;default:switch(n.itemSize){case 1:c=Un;break;case 2:case 3:default:c=Bn;break}break}let u=i.interpolation!==void 0?n_[i.interpolation]:Pi,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+vi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Oc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof On?Fc:Co;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function c_(s,e,t){let n=e.attributes,i=new Wt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let u=Oc(Vs[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Oc(Vs[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Gt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Qh(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Uc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Qe.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Vn(s,e),c_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?s_(s,e.targets,t):s})}var Io=class extends vt{constructor(e,t={}){super(e),this.isWater=!0;let n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,a=t.clipBias!==void 0?t.clipBias:0,o=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,u=t.sunDirection!==void 0?t.sunDirection:new N(.70707,.70707,0),h=new Se(t.sunColor!==void 0?t.sunColor:16777215),d=new Se(t.waterColor!==void 0?t.waterColor:8355711),f=t.eye!==void 0?t.eye:new N(0,0,0),g=t.distortionScale!==void 0?t.distortionScale:20,x=t.side!==void 0?t.side:fn,m=t.fog!==void 0?t.fog:!1,p=new tn,w=new N,S=new N,M=new N,C=new Le,E=new N(0,0,-1),P=new et,F=new N,b=new N,y=new et,D=new Le,O=new St,k=new yn(i,r),X={name:"MirrorShader",uniforms:Wi.merge([ce.fog,ce.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Le},sunColor:{value:new Se(8355711)},sunDirection:{value:new N(.70707,.70707,0)},eye:{value:new N},waterColor:{value:new Se(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},H=new Xt({name:X.name,uniforms:Wi.clone(X.uniforms),vertexShader:X.vertexShader,fragmentShader:X.fragmentShader,lights:!0,side:x,fog:m});H.uniforms.mirrorSampler.value=k.texture,H.uniforms.textureMatrix.value=D,H.uniforms.alpha.value=o,H.uniforms.time.value=l,H.uniforms.normalSampler.value=c,H.uniforms.sunColor.value=h,H.uniforms.waterColor.value=d,H.uniforms.sunDirection.value=u,H.uniforms.distortionScale.value=g,H.uniforms.eye.value=f,n.material=H,n.onBeforeRender=function(V,J,G){if(S.setFromMatrixPosition(n.matrixWorld),M.setFromMatrixPosition(G.matrixWorld),C.extractRotation(n.matrixWorld),w.set(0,0,1),w.applyMatrix4(C),F.subVectors(S,M),F.dot(w)>0)return;F.reflect(w).negate(),F.add(S),C.extractRotation(G.matrixWorld),E.set(0,0,-1),E.applyMatrix4(C),E.add(M),b.subVectors(S,E),b.reflect(w).negate(),b.add(S),O.position.copy(F),O.up.set(0,1,0),O.up.applyMatrix4(C),O.up.reflect(w),O.lookAt(b),O.far=G.far,O.updateMatrixWorld(),O.projectionMatrix.copy(G.projectionMatrix),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(O.projectionMatrix),D.multiply(O.matrixWorldInverse),p.setFromNormalAndCoplanarPoint(w,S),p.applyMatrix4(O.matrixWorldInverse),P.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let ee=O.projectionMatrix;y.x=(Math.sign(P.x)+ee.elements[8])/ee.elements[0],y.y=(Math.sign(P.y)+ee.elements[9])/ee.elements[5],y.z=-1,y.w=(1+ee.elements[10])/ee.elements[14],P.multiplyScalar(2/P.dot(y)),ee.elements[2]=P.x,ee.elements[6]=P.y,ee.elements[10]=P.z+1-a,ee.elements[14]=P.w,f.setFromMatrixPosition(G.matrixWorld);let oe=V.getRenderTarget(),pe=V.xr.enabled,Ce=V.shadowMap.autoUpdate;n.visible=!1,V.xr.enabled=!1,V.shadowMap.autoUpdate=!1,V.setRenderTarget(k),V.state.buffers.depth.setMask(!0),V.autoClear===!1&&V.clear(),V.render(J,O),n.visible=!0,V.xr.enabled=pe,V.shadowMap.autoUpdate=Ce,V.setRenderTarget(oe);let Xe=G.viewport;Xe!==void 0&&V.state.viewport(Xe)}}};var _t={width:2820,height:3220,x0:-720,y0:-1e3,step:.5,spots:[{title:"\u4E2D\u592E\u5E7F\u573A",at:[.5,.5],target:[-89.68,77.3],snap:.22,forum:!0},{title:"\u56FE\u6587\u4FE1\u606F\u4E2D\u5FC3",at:[-34,31],target:[-55.14,49.92],snap:.09,forum:!0},{title:"\u660E\u6E56",at:[-167.5,133.5],target:[-245.61,86.97],snap:9.64},{title:"\u955C\u6E56",at:[75.5,-192.5],target:[105.96,-122.5],snap:.24},{title:"\u6559\u5B66\u697C\u7FA4",at:[109.5,3.5],target:[141.49,60.02],snap:.22},{title:"\u5317\u90E8\u5B66\u9662",at:[-67,-250],target:[-11.64,-273.17],snap:.26},{title:"\u884C\u653F\u697C",at:[289.5,-304],target:[266.26,-325.93],snap:.18,gateway:!0},{title:"\u897F\u5317\u751F\u6D3B\u533A",at:[-324,-262],target:[-298.29,-292.77],snap:.15},{title:"\u5357\u90E8\u751F\u6D3B\u533A",at:[-129,551],target:[-85.14,513.27],snap:.34},{title:"\u5B66\u751F\u5E7F\u573A",at:[41,498.5],target:[33.69,432.42],snap:.08,square:!0},{title:"\u4E1C\u4F53\u80B2\u573A",at:[374,345.5],target:[375.46,270.72],snap:.24},{title:"\u897F\u4F53\u80B2\u573A",at:[-384,506],target:[-384.04,420.17],snap:.08},{title:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",at:[-548,301.5],target:[-583.71,276.85],snap:.24},{title:"\u5B66\u672F\u6587\u5316\u4E2D\u5FC3",at:[309.5,-66.5],target:[284.31,-72.5],snap:.17,theatre:!0},{title:"\u516C\u5171\u5B9E\u9A8C\u697C",at:[-143.5,378.5],target:[-143.62,319.72],snap:.12,labs:!0},{title:"1\u53F7\u95E8",at:[311.5,-329],target:[338.4,-354.58],snap:.23,gateway:!0,gate:1},{title:"2\u53F7\u95E8",at:[-129.5,-447.5],target:[-140.88,-469.81],snap:.08,northwest:!0,gate:2},{title:"3\u53F7\u95E8 \xB7 \u56FE\u793A\u672A\u5F00\u901A",at:[-452,-169.5],target:[-469.77,-163.05],snap:.09,northwest:!0,gate:3},{title:"4\u53F7\u95E8",at:[73.5,667.5],target:[98.56,667.44],snap:.13,eastedge:!0,gate:4},{title:"5\u53F7\u95E8 \xB7 \u56FE\u793A\u672A\u5F00\u901A",at:[350,394],target:[367.78,411.88],snap:.25,eastedge:!0,gate:5},{title:"6\u53F7\u95E8",at:[473.5,227.5],target:[491.02,245.19],snap:.12,eastedge:!0,gate:6},{title:"\u542C\u6D9B\u6865",at:[-356,-17],target:[-350.96,25.72],snap:.2},{title:"\u7384\u6708\u6865",at:[-143.5,-55],target:[-143.69,-12.25],snap:.23},{title:"\u5143\u6708\u6865",at:[-143.5,143.5],target:[-143.69,178.85],snap:.26},{title:"\u534A\u6708\u6865",at:[14,-84],target:[31.74,-65.62],snap:.18},{title:"\u5143\u9F0E\u6865",at:[149,-184],target:[177.62,-157.04],snap:.29},{title:"\u671D\u6D77\u6865",at:[221,-164],target:[256.64,-199.67],snap:.19},{title:"\u671D\u6D77\u6865 \xB7 \u4E1C\u4FA7",at:[275,-181.5],target:[240.71,-147],snap:.2},{title:"\u60A6\u6EAA\u6865",at:[300.5,-180],target:[316.66,-139.65],snap:.25},{title:"\u60A6\u6EAA\u6865 \xB7 \u4E1C\u4FA7",at:[327.5,-143.5],target:[311.76,-183.75],snap:.26},{title:"\u7267\u6D77\u6865",at:[196,239.5],target:[224.79,269.62],snap:.34},{title:"\u8E0F\u6CE2\u6865",at:[339,92],target:[368.72,120.66],snap:.3},{title:"\u5143\u9F0E\u8DEF \xB7 \u4E1C\u4F53\u80B2\u573A\u6CBF\u5CB8",at:[204.5,251.5],target:[344.22,104.74],snap:.25},{title:"\u4E1C\u4F53\u80B2\u573A \xB7 \u897F\u770B\u53F0",at:[354.5,263.5],target:[315.44,263.37],snap:.19},{title:"\u4E1C\u4F53\u80B2\u573A \xB7 \u4E1C\u770B\u53F0",at:[395,263.5],target:[439.16,263.37],snap:.14},{title:"\u4E1C\u4F53\u80B2\u573A \xB7 \u8DD1\u9053",at:[412,222.5],target:[405.52,203.97],snap:.18},{title:"\u897F\u4F53\u80B2\u573A \xB7 \u8DD1\u9053",at:[-346,385],target:[-352.46,366.73],snap:.24},{title:"\u5BA4\u5916\u7BEE\u7403\u573A \xB7 \u4E2D\u573A",at:[-307,413],target:[-306.86,399.35],snap:.2},{title:"\u5BA4\u5916\u7BEE\u7403\u573A \xB7 \u7BEE\u67B6",at:[-293.5,435],target:[-290.94,428.75],snap:.17},{title:"\u5BA4\u5916\u7BEE\u7403\u573A \xB7 \u573A\u95F4\u901A\u9053",at:[-282.5,484],target:[-282.61,399.35],snap:.17},{title:"\u5BA4\u5916\u7F51\u7403\u573A \xB7 \u6392\u95F4\u901A\u9053",at:[-116,430.5],target:[-48.39,429.91],snap:.24},{title:"\u5BA4\u5916\u7F51\u7403\u573A \xB7 \u7F51\u524D",at:[-93.5,418.5],target:[-90.04,414.54],snap:.29},{title:"\u5BA4\u5916\u7F51\u7403\u573A \xB7 \u5E95\u7EBF",at:[-74,455.5],target:[-74.11,439.77],snap:.23},{title:"\u6E38\u6CF3\u6C60",at:[-464.5,457],target:[-464.27,425.64],snap:.23},{title:"\u5212\u6868\u6C60",at:[-347,570],target:[-347.09,549.46],snap:.18},{title:"\u9F99\u821F\u7801\u5934 \xB7 \u5E73\u53F0",at:[-449,515],target:[-395.05,572.3],snap:.18},{title:"\u9F99\u821F\u7801\u5934 \xB7 \u4E34\u6CB3",at:[-422,543.5],target:[-437.33,572.68],snap:.19},{title:"\u9F99\u821F\u7801\u5934 \xB7 \u5165\u53E3",at:[-391.5,526.5],target:[-403.34,539.06],snap:.27},{title:"\u7B2C\u4E00\u6559\u5B66\u697C",at:[38,216.5],target:[38.66,238.71],snap:.23,teaching:!0},{title:"\u7B2C\u4E8C\u6559\u5B66\u697C",at:[-36,155],target:[-12.86,154.99],snap:.25,teaching:!0},{title:"\u7B2C\u4E09\u6559\u5B66\u697C",at:[101.5,120.5],target:[108.28,113.76],snap:.24,teaching:!0},{title:"\u7B2C\u56DB\u6559\u5B66\u697C",at:[173.5,61],target:[186.31,48.37],snap:.05,teaching:!0},{title:"\u4E00\u6559\u81F3\u4E8C\u6559\u8FDE\u5ECA",at:[64.5,211.5],target:[87.59,188.19],snap:.19,teaching:!0},{title:"\u4E8C\u6559\u81F3\u4E09\u6559\u8FDE\u5ECA",at:[53,69],target:[76.08,92.34],snap:.21,teaching:!0},{title:"\u4E09\u6559\u81F3\u56DB\u6559\u8FDE\u5ECA",at:[105.5,-7.5],target:[128.74,15.58],snap:.2,teaching:!0},{title:"\u516C\u5171\u5B9E\u9A8C\u697CA \xB7 \u4FA7\u5ECA",at:[-130,364],target:[-129.9,325.85],snap:.2,labs:!0},{title:"\u516C\u5171\u5B9E\u9A8C\u697CB \xB7 \u4FA7\u5ECA",at:[-157.5,364],target:[-157.33,325.85],snap:.24,labs:!0},{title:"\u516C\u5171\u5B9E\u9A8C\u697CA \xB7 \u5357\u7FFC",at:[-97.5,379.5],target:[-98.61,334.42],snap:.27,labs:!0},{title:"\u516C\u5171\u5B9E\u9A8C\u697CB \xB7 \u5357\u7FFC",at:[-190.5,373.5],target:[-190.49,334.42],snap:.13,labs:!0},{title:"\u516C\u5171\u5B9E\u9A8C\u697C \xB7 \u5185\u5EAD",at:[-143.5,278],target:[-143.62,330.75],snap:.14,labs:!0},{title:"\u82CF\u53CB\u697C\u5357\u95E8\u5ECA",at:[-89.5,256],target:[-89.3,224.17],snap:.2},{title:"\u82CF\u53CB\u697C\u897F\u4FA7",at:[-143.5,242.5],target:[-108.41,221.72],snap:.09},{title:"\u7B2C\u4E00\u9910\u5385 \xB7 \u897F\u95E8\u5385",at:[-24,430.5],target:[3.06,430.89],snap:.14,dining:!0},{title:"\u7B2C\u4E00\u9910\u5385 \xB7 \u5B66\u751F\u5E7F\u573A\u4FA7",at:[42.5,489],target:[41.04,442.22],snap:.33,dining:!0},{title:"\u7B2C\u4E8C\u9910\u5385 \xB7 \u51CC\u4E91\u8DEF",at:[-233.5,424.5],target:[-210.09,424.46],snap:.14,dining:!0},{title:"\u7B2C\u4E8C\u9910\u5385 \xB7 \u897F\u5357\u89D2",at:[-228.5,469],target:[-203.96,445.9],snap:.18,dining:!0},{title:"\u7B2C\u4E8C\u9910\u5385 \xB7 \u8DE8\u8DEF\u4E1C\u7FFC",at:[-141.5,457.5],target:[-141.34,405.47],snap:.16,dining:!0},{title:"\u9526\u7A0B\u8DEF \xB7 \u7F51\u7403\u573A\u5357\u4FA7",at:[-130.5,463],target:[-48.39,463.05],snap:.06,dining:!0},{title:"\u5B66\u751F\u5E7F\u573A \xB7 \u6797\u836B\u9053",at:[101,497.5],target:[25.11,497.47],snap:.11,square:!0},{title:"\u5B66\u751F\u5E7F\u573A \xB7 \u94FA\u5730",at:[-2,497],target:[55.74,497.1],snap:.28,square:!0},{title:"\u7B2C5\u5C0F\u533A \xB7 \u5317\u5165\u53E3",at:[41,508.5],target:[41.04,542.67],snap:.13,square:!0},{title:"\u7B2C2\u5C0F\u533A \xB7 \u897F\u5165\u53E3",at:[109.5,510.5],target:[134.14,510.27],snap:.23,square:!0},{title:"\u7B2C8\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",at:[-33,519.5],target:[-56.96,519.56],snap:.21,square:!0},{title:"\u7B2C1\u5C0F\u533A \xB7 \u897F\u5165\u53E3",at:[186,434.5],target:[203.99,434.57],snap:.11,residence:!0},{title:"\u7B2C3\u5C0F\u533A \xB7 \u897F\u5165\u53E3",at:[90,434],target:[107.38,434.08],snap:.09,residence:!0},{title:"\u7B2C4\u5C0F\u533A \xB7 \u5317\u5165\u53E3",at:[38.5,591],target:[38.64,617.55],snap:.24,residence:!0},{title:"\u7B2C6\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",at:[-33,668.5],target:[-55.8,668.54],snap:.08,residence:!0},{title:"\u7B2C7\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",at:[-33,596],target:[-54.93,595.8],snap:.23,residence:!0},{title:"\u7B2C9\u5C0F\u533A \xB7 \u897F\u5165\u53E3",at:[-233,668.5],target:[-211.96,668.42],snap:.1,residence:!0},{title:"\u7B2C10\u5C0F\u533A \xB7 \u897F\u5165\u53E3",at:[-233,596],target:[-213.74,595.84],snap:.17,residence:!0},{title:"\u7B2C11\u5C0F\u533A \xB7 \u897F\u5165\u53E3",at:[-233,520.5],target:[-212.7,520.32],snap:.24,residence:!0},{title:"\u7B2C4\u5C0F\u533A \xB7 \u5185\u9662",at:[15.5,625],target:[39.81,625.97],snap:.19,residence:!0},{title:"\u7B2C6\u5C0F\u533A \xB7 \u6797\u836B\u9662\u843D",at:[-106,697],target:[-61.86,708.05],snap:.04,residence:!0},{title:"\u7B2C11\u5C0F\u533A \xB7 \u5185\u9662",at:[-186,509],target:[-148.84,517.93],snap:.05,residence:!0},{title:"\u7B2C16\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",at:[-234.5,559],target:[-268.89,559],snap:.09,westCourt:!0},{title:"\u7B2C16\u5C0F\u533A \xB7 \u5185\u5EAD",at:[-304,541],target:[-274.4,530.42],snap:.06,westCourt:!0},{title:"\u4E2D\u56FD\u6E14\u653F206 \xB7 \u8239\u824F",at:[-327.5,565],target:[-317.1,544.39],snap:.32,westCourt:!0},{title:"\u4E2D\u56FD\u6E14\u653F206 \xB7 \u8237\u68AF",at:[-334,519.5],target:[-317.1,534.1],snap:.29,westCourt:!0},{title:"\u5212\u6868\u6C60 \xB7 \u4E1C\u5CB8\u6B65\u9053",at:[-327,545],target:[-326.78,520.62],snap:.22,westCourt:!0},{title:"B1\u53F7 \xB7 \u4E1C\u5165\u53E3",at:[-166.5,-347],target:[-179.94,-346.87],snap:.16,north:!0},{title:"\u7B2C12\u5C0F\u533A \xB7 \u5317\u5165\u53E3",at:[-239,-372],target:[-238.89,-352.37],snap:.25,north:!0},{title:"\u7B2C13\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",at:[-257.5,-293.5],target:[-265.91,-293.33],snap:.22,north:!0},{title:"\u7B2C14\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",at:[-321.5,-294],target:[-329.92,-294.09],snap:.2,north:!0},{title:"\u7B2C15\u5C0F\u533A \xB7 \u5317\u5165\u53E3",at:[-223.5,-413],target:[-223.46,-394.38],snap:.06,north:!0},{title:"B15\u53F7 \xB7 \u5357\u95E8\u5385",at:[-453.5,-221.5],target:[-453.37,-234.93],snap:.13,north:!0},{title:"B16\u53F7 \xB7 \u5317\u95E8\u5385",at:[-411,-224.5],target:[-410.89,-211.04],snap:.12,north:!0},{title:"B17\u53F7 \xB7 \u5317\u95E8\u5385",at:[-386,-180.5],target:[-385.87,-167.63],snap:.13,north:!0},{title:"B18\u53F7 \xB7 \u5317\u95E8\u5385",at:[-336.5,-239],target:[-336.36,-225.66],snap:.18,north:!0},{title:"B19\u53F7 \xB7 \u897F\u4FA7",at:[-387.5,-241.5],target:[-374.97,-241.28],snap:.31,north:!0},{title:"B20\u53F7 \xB7 \u659C\u5411\u524D\u5EAD",at:[-372.5,-188],target:[-357.22,-192.14],snap:.27,north:!0},{title:"\u7B2C13\u5C0F\u533A \xB7 \u5EAD\u9662",at:[-310,-298],target:[-278.3,-294.12],snap:.15,north:!0},{title:"\u7B2C14\u5C0F\u533A \xB7 \u5EAD\u9662",at:[-373.5,-290.5],target:[-344.15,-293.26],snap:.27,north:!0},{title:"\u7B2C17\u5C0F\u533A \xB7 \u6797\u836B\u9053",at:[-423.5,-229.5],target:[-383.69,-229.47],snap:.11,north:!0},{title:"\u7B2C18\u5C0F\u533A \xB7 \u90BB\u5143\u9F0E\u8DEF",at:[-377.5,-173.5],target:[-380.83,-200.77],snap:.25,north:!0},{title:"\u7B2C\u4E09\u9910\u5385 \xB7 \u897F\u95E8",at:[-166.5,-325.5],target:[-141.68,-325.34],snap:.19,north:!0},{title:"\u7B2C\u4E09\u9910\u5385 \xB7 \u5357\u5E7F\u573A",at:[-111,-283],target:[-111.52,-304.3],snap:.21,north:!0},{title:"\u5DE5\u4F1A \xB7 \u5317\u4FA7",at:[-131.5,-363.5],target:[-131.48,-348.08],snap:.28,north:!0},{title:"\u56DB\u53F7\u95E8 \xB7 \u5171\u4EAB\u533A\u65B9\u5411",at:[121.5,655],target:[150.31,613.98],snap:.26,southeast:!0},{title:"\u5171\u4EAB\u533A \xB7 \u5357\u7AEF\u524D\u5EAD",at:[161.5,566.5],target:[162.97,580.33],snap:.13,southeast:!0},{title:"\u5171\u4EAB\u533A \xB7 \u5357\u6BB5\u6298\u697C",at:[198,528],target:[213.2,539.37],snap:.18,southeast:!0},{title:"\u5171\u4EAB\u533A \xB7 \u6797\u836B\u6B65\u9053",at:[224,517],target:[268.2,481.47],snap:.23,southeast:!0},{title:"\u5171\u4EAB\u533A \xB7 \u5317\u6BB5\u6298\u697C",at:[265,472],target:[278.44,479.24],snap:.31,southeast:!0},{title:"\u5171\u4EAB\u533A \xB7 \u5317\u7AEF\u524D\u5EAD",at:[287.5,450.5],target:[298.53,457.41],snap:.22,southeast:!0},{title:"\u5171\u4EAB\u533A \xB7 \u5916\u4FA7\u6B65\u9053",at:[234.5,559],target:[265.21,527.97],snap:.22,southeast:!0},{title:"\u4E94\u53F7\u95E8 \xB7 \u6821\u5185\u6B65\u9053",at:[342,418.5],target:[312.99,449.33],snap:.23,southeast:!0},{title:"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3 \xB7 \u5357\u95E8\u5ECA",at:[232,401.5],target:[231.77,384.23],snap:.23,southeast:!0},{title:"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3 \xB7 \u4E1C\u95E8\u5385",at:[266,332.5],target:[248.06,348.46],snap:.25,southeast:!0},{title:"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3 \xB7 \u897F\u4FA7",at:[158.5,368],target:[179.61,353.36],snap:.21,southeast:!0},{title:"\u98CE\u96E8\u64CD\u573A \xB7 \u5317\u5165\u53E3",at:[82,667.5],target:[82.18,683.69],snap:.3,southHall:!0},{title:"\u98CE\u96E8\u64CD\u573A \xB7 \u897F\u5165\u53E3",at:[-32,699],target:[-5.69,699.02],snap:.08,southHall:!0},{title:"\u7FBD\u6BDB\u7403\u9986 \xB7 \u573A\u8FB9",at:[12,680],target:[12.03,688.83],snap:.1,southHall:!0},{title:"\u7FBD\u6BDB\u7403\u9986 \xB7 \u4E2D\u95F4\u901A\u9053",at:[-19.5,699],target:[41.09,699.02],snap:.19,southHall:!0},{title:"\u7FBD\u6BDB\u7403\u9986 \xB7 \u5357\u6392",at:[19,739],target:[1.37,729.68],snap:.27,southHall:!0},{title:"\u98CE\u96E8\u64CD\u573A \xB7 \u6392\u7403\u573A",at:[55,714],target:[64.44,704.17],snap:.11,southHall:!0},{title:"\u5FEB\u9012\u4E2D\u5FC3 \xB7 \u5165\u53E3",at:[-39,755],target:[-19.6,754.8],snap:.28,southHall:!0},{title:"\u5FEB\u9012\u4E2D\u5FC3 \xB7 \u53D6\u4EF6\u533A",at:[.5,770.5],target:[6.32,755.93],snap:.13,southHall:!0},{title:"\u4E2D\u56FD\u90AE\u653F \xB7 \u95E8\u524D",at:[-39.5,759],target:[-56.28,759.07],snap:.17,southHall:!0},{title:"\u5357\u4FA7\u6B65\u9053 \xB7 \u6CBF\u9986\u5916",at:[54,740],target:[90.83,695.92],snap:.12,southHall:!0},{title:"\u6E38\u6CF3\u9986 \xB7 \u897F\u5357\u5165\u53E3",at:[438,97.5],target:[451.01,85.38],snap:.28,eastHall:!0},{title:"\u6E38\u6CF3\u9986 \xB7 \u51FA\u53D1\u53F0",at:[453.5,94],target:[473.91,62.74],snap:.23,eastHall:!0},{title:"\u6E38\u6CF3\u9986 \xB7 \u6C60\u5CB8",at:[449.5,70.5],target:[466.47,65.59],snap:.28,eastHall:!0},{title:"\u6E38\u6CF3\u9986 \xB7 \u4E1C\u5317\u7AEF",at:[483.5,46],target:[460.15,75.84],snap:.23,eastHall:!0},{title:"\u4F53\u80B2\u9986 \xB7 \u5357\u95E8\u5ECA",at:[444.5,156.5],target:[464.4,168.44],snap:.18,eastHall:!0},{title:"\u4F53\u80B2\u9986 \xB7 \u4E24\u9986\u5E7F\u573A",at:[452,114],target:[470.4,121.43],snap:.22,eastHall:!0},{title:"\u4F53\u80B2\u9986 \xB7 \u5317\u9986",at:[535,69.5],target:[525.45,81.83],snap:.29,eastHall:!0},{title:"\u516D\u53F7\u95E8 \xB7 \u4F53\u80B2\u9986\u65B9\u5411",at:[485,239.5],target:[490.98,197.22],snap:.32,eastHall:!0},{title:"\u5C0F\u578B\u8DB3\u7403\u573A \xB7 \u4E2D\u5708",at:[421,53.5],target:[424.62,34.23],snap:.11,eastHall:!0},{title:"\u5C0F\u578B\u8DB3\u7403\u573A \xB7 \u897F\u7403\u95E8",at:[393,57],target:[387.41,66.11],snap:.2,eastHall:!0},{title:"\u4E8C\u53F7\u95E8 \xB7 \u5B66\u672F\u533A\u6B65\u9053",at:[-126,-460],target:[-72.52,-475.3],snap:.13,academic:!0},{title:"\u6C34\u751F\u751F\u7269\u79D1\u7814\u697C \xB7 \u897F\u5E7F\u573A",at:[-103.5,-471.5],target:[-70.13,-476.89],snap:.13,academic:!0},{title:"\u6C34\u751F\u751F\u7269\u79D1\u7814\u697C \xB7 \u5317\u4FA7\u66F2\u7EBF\u906E\u9633",at:[-77,-499],target:[-36.14,-503.47],snap:.26,academic:!0},{title:"\u6D77\u6D0B\u79D1\u6280\u697C \xB7 \u897F\u5165\u53E3",at:[-90.5,-394],target:[-50.84,-402.29],snap:.3,academic:!0},{title:"\u6D77\u6D0B\u79D1\u6280\u697C \xB7 \u5357\u5E7F\u573A",at:[-16.5,-348],target:[-26.46,-394.45],snap:.23,academic:!0},{title:"\u6D77\u6D0B\u79D1\u6280\u697C \xB7 \u4E24\u697C\u95F4\u6B65\u9053",at:[38,-396],target:[21.31,-436.1],snap:.13,academic:!0},{title:"\u6587\u79D1\u5927\u697C \xB7 \u5357\u95E8\u5ECA",at:[78.5,-376],target:[78.46,-406.16],snap:.15,academic:!0},{title:"\u6587\u79D1\u5927\u697C \xB7 \u5143\u9F0E\u8DEF\u65B9\u5411",at:[78.5,-351.5],target:[77.79,-426.3],snap:.06,academic:!0},{title:"\u5317\u90E8\u5B66\u672F\u533A \xB7 \u6797\u836B\u9053",at:[51,-363.5],target:[40.65,-385.87],snap:.23,academic:!0},{title:"\u6D77\u6D0B\u4FE1\u606F\u5DE5\u7A0B\u5927\u697C \xB7 \u897F\u4F53\u80B2\u573A\u65B9\u5411",at:[-411,330.5],target:[-434,306.69],snap:.1,southwest:!0},{title:"\u6D77\u6D0B\u4FE1\u606F\u5DE5\u7A0B\u5927\u697C \xB7 \u4E1C\u5317\u7AEF\u5854",at:[-371,255.5],target:[-404.98,264.76],snap:.14,southwest:!0},{title:"\u4FE1\u606F\u5DE5\u7A0B\u5927\u697C \xB7 \u897F\u5317\u7FFC",at:[-399.5,231.5],target:[-414.11,237.43],snap:.15,southwest:!0},{title:"\u4FE1\u606F\u5DE5\u7A0B\u5927\u697C \xB7 \u897F\u4FA7\u6B65\u9053",at:[-494.5,296.5],target:[-450.19,294],snap:.16,southwest:!0},{title:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730 \xB7 \u5185\u9662",at:[-583.5,269.5],target:[-558.48,248.92],snap:.21,southwest:!0},{title:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730 \xB7 \u5408\u5DDD\u8DEF\u65B9\u5411",at:[-532.5,245],target:[-557.99,253.57],snap:.24,southwest:!0},{title:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730 \xB7 \u6CBF\u6CB3\u7EC4\u56E2",at:[-569,324.5],target:[-587.39,311.15],snap:.13,southwest:!0},{title:"\u6C14\u8C61\u7AD9 \xB7 \u89C2\u6D4B\u573A\u5916",at:[-325.5,207.5],target:[-325.56,192.52],snap:.11,southwest:!0},{title:"\u6C14\u8C61\u7AD9\u5357\u4FA7 \xB7 \u68DA\u4E0B",at:[-325.5,228],target:[-325.6,204.57],snap:.1,southwest:!0},{title:"\u6D77\u5267\u573A \xB7 \u5F27\u5F62\u95E8\u5385",at:[296.5,-71.5],target:[285.28,-72.26],snap:.15,theatre:!0},{title:"\u6D77\u5267\u573A \xB7 \u524D\u5385",at:[284,-72.5],target:[281.94,-79.66],snap:.26,theatre:!0},{title:"\u6D77\u5267\u573A \xB7 \u6C60\u5EA7\u540E\u6392",at:[281.5,-79.5],target:[253.22,-80.08],snap:.2,theatre:!0},{title:"\u6D77\u5267\u573A \xB7 \u89C2\u4F17\u5E2D",at:[267.5,-70],target:[252.25,-80.31],snap:.18,theatre:!0},{title:"\u6D77\u5267\u573A \xB7 \u821E\u53F0\u524D\u6CBF",at:[262,-79.5],target:[276.93,-74.3],snap:.16,theatre:!0},{title:"\u6D77\u5267\u573A \xB7 \u5357\u7FFC",at:[261.5,-33.5],target:[266.47,-54.2],snap:.22,theatre:!0},{title:"\u955C\u6E56 \xB7 \u4F1A\u5802\u5317\u5CB8\u6B65\u9053",at:[278.5,-141.5],target:[266.44,-167.82],snap:.2,theatre:!0},{title:"\u671D\u6D77\u6865 \xB7 \u5357\u5CB8",at:[251,-143.5],target:[261.54,-162.92],snap:.28,theatre:!0},{title:"\u89C2\u666F\u5E73\u53F0 \xB7 \u6E56\u9762",at:[232,-240.5],target:[199.06,-225.4],snap:.28,theatre:!0},{title:"\u89C2\u666F\u5E73\u53F0 \xB7 \u4E34\u6C34\u6CBF",at:[227,-242.5],target:[202.74,-199.67],snap:.16,theatre:!0},{title:"\u4E00\u53F7\u95E8 \xB7 \u6821\u540D\u77F3",at:[364.5,-364],target:[345.84,-346.67],snap:.19,gateway:!0},{title:"\u4E00\u53F7\u95E8 \xB7 \u4E1C\u5357\u901A\u9053",at:[365.5,-350],target:[336.53,-323],snap:.18,gateway:!0},{title:"\u4E00\u53F7\u95E8 \xB7 \u897F\u5317\u95E8\u5ECA",at:[324,-351],target:[336.04,-362.28],snap:.07,gateway:!0},{title:"\u671D\u6D77\u8DEF \xB7 \u884C\u9053\u6811",at:[333,-304.5],target:[285.83,-260.14],snap:.05,gateway:!0},{title:"\u671D\u6D77\u8DEF \xB7 \u884C\u653F\u697C\u65B9\u5411",at:[315.5,-332],target:[263.03,-322.31],snap:.22,gateway:!0},{title:"\u884C\u653F\u697C \xB7 \u897F\u5357\u7AEF\u5854",at:[246.5,-280.5],target:[238.95,-314.68],snap:.12,gateway:!0},{title:"\u884C\u653F\u697C \xB7 \u95E8\u5ECA",at:[276.5,-316.5],target:[266.26,-325.93],snap:.25,gateway:!0},{title:"\u884C\u653F\u697C \xB7 \u5185\u9662",at:[241.5,-357],target:[258.84,-339.88],snap:.24,gateway:!0},{title:"\u884C\u653F\u697C \xB7 \u5F27\u5F62\u4F4E\u7FFC",at:[199,-340.5],target:[218.93,-341.5],snap:.08,gateway:!0},{title:"\u5143\u9F0E\u8DEF \xB7 \u89C2\u666F\u5E73\u53F0\u5F15\u9053",at:[241,-267],target:[237.04,-241.32],snap:.07,gateway:!0},{title:"\u4E8C\u53F7\u95E8 \xB7 \u5434\u6DDE\u8DEF\u897F\u4FA7",at:[-156,-454.5],target:[-168.44,-438.55],snap:.19,northwest:!0},{title:"\u7B2C15\u5C0F\u533A \xB7 \u6CBF\u754C\u6B65\u9053",at:[-226,-413],target:[-256.64,-403.02],snap:.18,northwest:!0},{title:"\u6A44\u6984\u8DEF\u4FA7 \xB7 \u6797\u836B\u9053",at:[-312,-369.5],target:[-347.29,-344.84],snap:.24,northwest:!0},{title:"\u897F\u5317\u89D2 \xB7 \u5BBF\u820D\u533A\u652F\u8DEF",at:[-506.5,-216.5],target:[-461.21,-229.07],snap:.21,northwest:!0},{title:"\u4EA4\u901A\u670D\u52A1\u90E8 \xB7 \u5185\u9662",at:[-464.5,-180],target:[-478.61,-195.14],snap:.14,northwest:!0},{title:"\u4EA4\u901A\u670D\u52A1\u90E8 \xB7 \u590D\u5174\u8DEF",at:[-449,-166.5],target:[-475.91,-193.55],snap:.27,northwest:!0},{title:"\u4E2D\u8F6C\u7AD9 \xB7 \u590D\u5174\u8DEF\u4FA7",at:[-408.5,-137.5],target:[-418.09,-123.72],snap:.07,northwest:!0},{title:"\u56DB\u53F7\u95E8 \xB7 \u98CE\u96E8\u64CD\u573A\u4FA7",at:[82,675.5],target:[98.61,667.5],snap:.21,eastedge:!0},{title:"\u56DB\u53F7\u95E8 \xB7 \u5171\u4EAB\u533A\u95E8\u5ECA",at:[120,655],target:[98.55,667.44],snap:.3,eastedge:!0},{title:"\u4E94\u53F7\u95E8 \xB7 \u5171\u4EAB\u533A\u5317\u53E3",at:[357.5,433],target:[367.83,411.89],snap:.23,eastedge:!0},{title:"\u4E1C\u4F53\u80B2\u573A \xB7 \u6CBF\u754C\u5C0F\u5F84",at:[400.5,391],target:[447.04,349.8],snap:.24,eastedge:!0},{title:"\u4E1C\u4F53\u80B2\u573A \xB7 \u770B\u53F0\u4E1C\u5357",at:[448.5,341],target:[423.93,315.82],snap:.25,eastedge:!0},{title:"\u516D\u53F7\u95E8 \xB7 \u5065\u884C\u8DEF\u8F6C\u5F2F",at:[479.5,261],target:[490.76,245.39],snap:.21,eastedge:!0},{title:"\u516D\u53F7\u95E8 \xB7 \u5F27\u5F62\u5F15\u9053",at:[510.5,267],target:[490.21,244.81],snap:.18,eastedge:!0},{title:"\u516C\u4EA4\u67A2\u7EBD \xB7 \u9694\u8DEF\u773A\u671B",at:[535,265.5],target:[580.36,266.16],snap:.16,eastedge:!0},{title:"\u4F53\u80B2\u9986 \xB7 \u4E1C\u4FA7\u6797\u836B\u9053",at:[570.5,218.5],target:[605.85,181.73],snap:.13,eastedge:!0},{title:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 C \u697C",at:[-421.5,67],target:[-421.57,86.24],snap:.12,westlabs:!0},{title:"\u6C34\u4EA7 C \u697C \xB7 \u659C\u7FFC",at:[-371.5,74],target:[-391.39,83.3],snap:.26,westlabs:!0},{title:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 D \u697C",at:[-416.5,171],target:[-416.6,147.09],snap:.19,westlabs:!0},{title:"\u6C34\u4EA7 C\u3001D \u697C \xB7 \u5408\u5DDD\u8DEF",at:[-455.5,133.5],target:[-434.26,110.13],snap:.05,westlabs:!0},{title:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 E \u697C",at:[-477.5,213.5],target:[-477.66,191.1],snap:.23,westlabs:!0},{title:"\u6C34\u4EA7 E \u697C \xB7 \u5F27\u7A97",at:[-441,191],target:[-461.21,182.28],snap:.18,westlabs:!0},{title:"\u5143\u9F0E\u8DEF \xB7 \u897F\u5CB8\u6811\u5ECA",at:[-331.5,116.5],target:[-310.54,116.25],snap:.3,westlabs:!0},{title:"\u542C\u6D9B\u6865 \xB7 \u660E\u6E56\u897F\u5CB8",at:[-326,32],target:[-342.39,7.96],snap:.21,westlabs:!0},{title:"\u660E\u6E56\u897F\u5CB8 \xB7 \u4EB2\u6C34\u5E73\u53F0",at:[-286.5,129],target:[-240.1,108.66],snap:.3,westlabs:!0},{title:"\u660E\u6E56\u897F\u5CB8 \xB7 \u66F2\u5F84",at:[-287.5,145.5],target:[-284.57,171.01],snap:.17,westlabs:!0},{title:"\u660E\u6E56\u897F\u5CB8 \xB7 \u5357\u6E7E",at:[-269,194.5],target:[-243.16,175.17],snap:.2,westlabs:!0},{title:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 A \u697C",at:[-261.5,-191],target:[-261.29,-162.24],snap:.25,college:!0},{title:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 B \u697C",at:[-292,-32],target:[-291.9,-55.59],snap:.18,college:!0},{title:"\u6C34\u4EA7\u5B66\u9662 \xB7 \u4E24\u7FFC\u5ECA\u4E0B",at:[-249.5,-124.5],target:[-305.64,-124.53],snap:.05,college:!0},{title:"\u6C34\u4EA7\u5B66\u9662 \xB7 \u6768\u6D66\u8DEF\u8857\u89D2",at:[-239,-105.5],target:[-258.6,-88.44],snap:.25,college:!0},{title:"\u6C34\u4EA7\u5B66\u9662 \xB7 \u897F\u5357\u8F6C\u89D2",at:[-341,-50],target:[-325.41,-62.08],snap:.19,college:!0},{title:"\u98DF\u54C1\u5B66\u9662 A \u697C",at:[-182.5,-123.5],target:[-182.7,-141.36],snap:.26,college:!0},{title:"\u98DF\u54C1\u5B66\u9662 B \u697C",at:[-189,-44.5],target:[-188.85,-58.21],snap:.22,college:!0},{title:"\u98DF\u54C1\u5B66\u9662 C \u697C",at:[-182,-167],target:[-182.08,-184.77],snap:.08,college:!0},{title:"\u98DF\u54C1\u5B66\u9662 \xB7 \u5F27\u5F62\u5916\u5899",at:[-126,-166.5],target:[-139.28,-176.64],snap:.13,college:!0},{title:"\u6768\u6D66\u8DEF \xB7 \u98DF\u54C1\u5B66\u9662\u8FDE\u5ECA",at:[-185.5,-128.5],target:[-239.49,-128.38],snap:.15,college:!0},{title:"\u98DF\u54C1\u5B66\u9662 \xB7 \u7384\u6708\u6865\u65B9\u5411",at:[-167,-51],target:[-142.71,-36.14],snap:.23,college:!0},{title:"\u96C6\u7F8E\u8DEF \xB7 \u5317\u5CB8\u6B65\u9053",at:[-227,-27.5],target:[-195.39,-42.14],snap:.01,college:!0},{title:"\u56FE\u6587\u4E2D\u5FC3 \xB7 \u5F27\u5ECA\u53F0\u9636",at:[-48,43.5],target:[-54.18,49.06],snap:.31,forum:!0},{title:"\u6821\u53F2\u9986 \xB7 \u5B66\u6D77\u8DEF\u67B6\u7A7A\u6BB5",at:[-143.5,87],target:[-143.62,43],snap:.12,forum:!0},{title:"\u56FE\u6587\u4E2D\u5FC3 \xB7 \u5317\u7FFC\u5165\u53E3",at:[-60,-7],target:[-81.6,5],snap:0,forum:!0},{title:"\u4E2D\u592E\u5E7F\u573A \xB7 \u6C34\u5CB8\u6B65\u9053",at:[-25,-24],target:[-102,-14],snap:0,forum:!0},{title:"\u534A\u6708\u6865 \xB7 \u5C0F\u5E7F\u573A",at:[65.5,-49.5],target:[.29,.45],snap:.14,forum:!0},{title:"\u6768\u6D66\u8DEF \xB7 \u53CC\u5C42\u8FDE\u5ECA",at:[-105,-126.5],target:[-67,-132.87],snap:.07,yangpu:!0},{title:"\u6D77\u6D0B\u751F\u7269\u8D44\u6E90\u4E0E\u7BA1\u7406\u5B66\u9662 \xB7 \u4E1C\u95E8",at:[-46.5,-74],target:[-70.28,-79],snap:0,yangpu:!0},{title:"\u6D77\u6D0B\u751F\u7269\u8D44\u6E90\u4E0E\u7BA1\u7406\u5B66\u9662 \xB7 \u5B66\u6D77\u8DEF",at:[-143.5,-86],target:[-123,-85.78],snap:0,yangpu:!0},{title:"\u6D77\u6D0B\u751F\u7269\u8D44\u6E90\u4E0E\u7BA1\u7406\u5B66\u9662 \xB7 \u6CB3\u5CB8",at:[-55,-46],target:[-100,-58],snap:0,yangpu:!0},{title:"\u5DE5\u7A0B\u5B66\u9662 \xB7 \u6768\u6D66\u8DEF",at:[-97.5,-125.5],target:[-97.39,-144.77],snap:0,yangpu:!0},{title:"\u5DE5\u7A0B\u5B66\u9662 \xB7 \u4E1C\u5357\u95E8",at:[-40.5,-154.5],target:[-57.86,-172.2],snap:0,yangpu:!0},{title:"\u5DE5\u7A0B\u5B66\u9662 \xB7 \u5185\u9662",at:[-111,-182],target:[-81.82,-194.5],snap:.16,yangpu:!0},{title:"\u5DE5\u7A0B\u5B66\u9662 \xB7 \u897F\u5317\u7FFC",at:[-121.5,-237],target:[-103.68,-220.74],snap:.2,yangpu:!0},{title:"\u534A\u6708\u6865 \xB7 \u5317\u5CB8\u82B1\u5F84",at:[-9,-80.5],target:[-65,-61],snap:.1,yangpu:!0},{title:"\u955C\u6E56\u897F\u5CB8 \xB7 \u6B65\u9053",at:[10,-101],target:[23,-91],snap:.3,yangpu:!0},{title:"\u7B2C\u4E94\u6559\u5B66\u697C \xB7 \u5357\u5317\u901A\u9053",at:[66.5,-207.5],target:[66.65,-263.5],snap:.15,lakefront:!0},{title:"\u7B2C\u4E94\u6559\u5B66\u697C \xB7 \u5317\u9662",at:[66.5,-265],target:[66.65,-226],snap:.15,lakefront:!0},{title:"\u7B2C\u4E94\u6559\u5B66\u697C \xB7 \u6768\u6D66\u8DEF",at:[29,-207],target:[22.29,-217.15],snap:0,lakefront:!0},{title:"\u7B2C\u4E94\u6559\u5B66\u697C \xB7 \u4E1C\u95E8",at:[90.5,-204],target:[93.3,-221.5],snap:0,lakefront:!0},{title:"\u7231\u6069\u5B66\u9662 \xB7 \u5357\u4FA7\u5165\u53E3",at:[12.5,-250.5],target:[33.55,-254.41],snap:0,lakefront:!0},{title:"\u7231\u6069\u5B66\u9662 \xB7 \u5F27\u5F62\u5317\u5899",at:[20,-305],target:[15,-284],snap:0,lakefront:!0},{title:"\u7231\u6069\u5B66\u9662 \xB7 \u897F\u7AEF",at:[-34,-256],target:[-17.6,-266.71],snap:0,lakefront:!0},{title:"\u4FE1\u606F\u5B66\u9662 \xB7 \u6E56\u7554",at:[104,-182.5],target:[119.19,-213.62],snap:0,lakefront:!0},{title:"\u4FE1\u606F\u5B66\u9662 \xB7 \u4E1C\u7AEF\u5854\u697C",at:[157,-181.5],target:[139.28,-212.68],snap:0,lakefront:!0},{title:"\u4FE1\u606F\u5B66\u9662 \xB7 \u5317\u9662",at:[146,-278],target:[139.3,-257.5],snap:0,lakefront:!0},{title:"\u955C\u6E56\u897F\u5CB8 \xB7 \u6797\u4E0B\u5C0F\u5F84",at:[-6,-114],target:[23,-105.43],snap:0,lakefront:!0},{title:"\u955C\u6E56 \xB7 \u5317\u5CB8\u6F2B\u6B65",at:[78,-193.5],target:[84,-150],snap:0,lakefront:!0},{title:"\u955C\u6E56 \xB7 \u5143\u9F0E\u6865\u897F\u4FA7",at:[124.5,-178],target:[72,-214.5],snap:0,lakefront:!0},{title:"\u897F\u770B\u53F0 \xB7 \u573A\u8FB9\u767B\u9636",at:[333.5,238],target:[302.62,238],snap:.14,terrace:!0},{title:"\u897F\u770B\u53F0 \xB7 \u9AD8\u6392\u770B\u7403",at:[303,238],target:[375.6,265.82],snap:.09,terrace:!0},{title:"\u897F\u770B\u53F0 \xB7 \u573A\u5730\u901A\u5ECA",at:[280.5,266],target:[333.01,266],snap:.01,terrace:!0},{title:"\u4E1C\u770B\u53F0 \xB7 \u573A\u8FB9\u767B\u9636",at:[417.5,255],target:[448.7,255],snap:.18,terrace:!0},{title:"\u4E1C\u770B\u53F0 \xB7 \u9AD8\u6392\u770B\u7403",at:[448,255],target:[375.6,265.82],snap:.23,terrace:!0},{title:"\u4E1C\u770B\u53F0 \xB7 \u573A\u5730\u901A\u5ECA",at:[463.5,266],target:[417.97,266],snap:.03,terrace:!0},{title:"\u7B2C\u516D\u6559\u5B66\u697C \xB7 \u897F\u4FA7\u5165\u53E3",at:[275,278],target:[289.34,276.65],snap:0,terrace:!0},{title:"\u897F\u770B\u53F0 \xB7 \u6821\u56ED\u7269\u4E1A\u529E\u516C\u5BA4",at:[282.5,226],target:[295.29,234.2],snap:0,terrace:!0},{title:"\u897F\u770B\u53F0 \xB7 \u95E8\u8BCA\u90E8",at:[294,325.5],target:[305.1,316],snap:0,terrace:!0},{title:"\u4E1C\u770B\u53F0 \xB7 \u516D\u53F7\u95E8\u4FA7",at:[472,248],target:[453.1,254],snap:0,terrace:!0},{title:"\u4E1C\u4F53\u80B2\u573A \xB7 \u5317\u5F2F\u9053\u5916",at:[365,175.5],target:[376,266],snap:0,terrace:!0},{title:"\u4E1C\u4F53\u80B2\u573A \xB7 \u5357\u5F2F\u9053\u5916",at:[379,353.5],target:[374,265],snap:0,terrace:!0},{title:"\u6559\u5B66\u697C\u7FA4 \xB7 \u5357\u4FA7\u6C34\u5EAD",at:[101.5,165.5],target:[79.71,143.77],snap:.08,garden:!0,upper:!1},{title:"\u4E00\u4E8C\u6559 \xB7 \u6298\u5ECA\u89C2\u666F",at:[87.49497951661692,180.39368897490374],target:[91.02,140.94],snap:0,garden:!0,upper:!0},{title:"\u6C34\u5EAD \xB7 \u767B\u4E0A\u8FDE\u5ECA",at:[91.5,140],target:[77.09,154.87],snap:.33,garden:!0,upper:!1},{title:"\u6C34\u5EAD \xB7 \u77F3\u9636\u5E73\u53F0",at:[99.5,166.5],target:[87.06,153.95],snap:.25,garden:!0,upper:!1},{title:"\u6C34\u5EAD \xB7 \u5706\u7A97",at:[97.5,158.5],target:[80.49,158.55],snap:.23,garden:!0,upper:!1},{title:"\u7B2C\u4E8C\u6559\u5B66\u697C \xB7 \u6C34\u5EAD\u4FA7",at:[102.5,131.5],target:[80.06,138.47],snap:.22,garden:!0,upper:!1},{title:"\u7B2C\u4E09\u6559\u5B66\u697C \xB7 \u5706\u95E8",at:[109.5,131],target:[108.19,113.73],snap:.1,garden:!0,upper:!1},{title:"\u7B2C\u4E09\u6559\u5B66\u697C \xB7 \u5185\u9662",at:[140.5,40.5],target:[106.79,74.26],snap:.31,garden:!0,upper:!1},{title:"\u7B2C\u56DB\u6559\u5B66\u697C \xB7 \u5185\u9662",at:[153,28],target:[186.62,-5.57],snap:.22,garden:!0,upper:!1},{title:"\u4E09\u56DB\u6559 \xB7 \u9662\u95F4\u6B65\u9053",at:[147,34],target:[170.29,10.91],snap:.25,garden:!0,upper:!1},{title:"\u7B2C\u4E09\u6559\u5B66\u697C \xB7 \u68A8\u56ED\u6C34\u5CB8",at:[137,130],target:[160.32,81.55],snap:.14,garden:!0,upper:!1},{title:"\u7B2C\u56DB\u6559\u5B66\u697C \xB7 \u6C60\u7554",at:[234.5,31],target:[195.68,43.36],snap:.2,garden:!0,upper:!1},{title:"\u7B2C\u4E00\u6559\u5B66\u697C \xB7 \u5706\u5385\u5916",at:[-26.5,275.5],target:[-3.02,253.37],snap:.25,garden:!0,upper:!1},{title:"\u68A8\u56ED \xB7 \u6559\u5B66\u697C\u4FA7",at:[189.5,76],target:[276.92,163.5],snap:.12,orchard:"\u68A8\u56ED"},{title:"\u68A8\u56ED \xB7 \u77E5\u884C\u8DEF\u53E3",at:[157,199.5],target:[310.05,46.86],snap:.3,orchard:"\u68A8\u56ED"},{title:"\u68A8\u56ED \xB7 \u7530\u95F4\u5341\u5B57\u8DEF",at:[230.5,126.5],target:[202.75,140.94],snap:.17,orchard:"\u68A8\u56ED"},{title:"\u68A8\u56ED \xB7 \u56DB\u6559\u65B9\u5411",at:[288.5,68.5],target:[241.64,65.28],snap:.15,orchard:"\u68A8\u56ED"},{title:"\u68A8\u56ED \xB7 \u5143\u9F0E\u8DEF\u4FA7",at:[274.5,161],target:[207.34,93.92],snap:.1,orchard:"\u68A8\u56ED"},{title:"\u68A8\u56ED \xB7 \u7267\u6D77\u6865\u65B9\u5411",at:[191,223],target:[139.56,171.6],snap:.29,orchard:"\u68A8\u56ED"},{title:"\u68A8\u56ED \xB7 \u6D77\u5267\u573A\u65B9\u5411",at:[276.5,80.5],target:[298.91,30.64],snap:.12,orchard:"\u68A8\u56ED"},{title:"\u6843\u56ED \xB7 \u5143\u9F0E\u8DEF\u5165\u53E3",at:[335.5,-70],target:[441.33,-70],snap:.1,orchard:"\u6843\u56ED"},{title:"\u6843\u56ED \xB7 \u6797\u95F4\u5C0F\u5F84",at:[432,-70],target:[348,-70],snap:0,orchard:"\u6843\u56ED"},{title:"\u6843\u56ED \xB7 \u6CB3\u6E7E",at:[442.5,-48],target:[412,-41],snap:.15,orchard:"\u6843\u56ED"},{title:"\u6843\u56ED \xB7 \u60A6\u6EAA\u6865\u65B9\u5411",at:[339,-146],target:[360,-170],snap:.04,orchard:"\u6843\u56ED"},{title:"\u6843\u56ED \xB7 \u8E0F\u6CE2\u6865\u65B9\u5411",at:[334,36],target:[334,67],snap:.18,orchard:"\u6843\u56ED"},{title:"\u6843\u56ED \xB7 \u4E34\u6C34\u6B65\u9053",at:[414,-118],target:[440,-87],snap:.14,orchard:"\u6843\u56ED"},{title:"\u6C34\u4EA7 B \xB7 \u4E1C\u5ECA\u5916",at:[-240,-110],target:[-265,-103.63],snap:.28,detail:!0},{title:"\u6C34\u4EA7 B \xB7 \u4E1C\u5ECA\u4E0B",at:[-250,-103.5],target:[-262.97,-103.57],snap:.14,detail:!0},{title:"\u6C34\u4EA7 B \xB7 \u7A7F\u5ECA",at:[-260,-112],target:[-260.12,-99.53],snap:.12,detail:!0},{title:"B14\u53F7 \xB7 \u5317\u7FFC\u897F\u4FA7",at:[-248,-407],target:[-237.82,-396.89],snap:.09,detail:!0},{title:"B14\u53F7 \xB7 \u5317\u7FFC\u4E1C\u4FA7",at:[-200,-401],target:[-206.34,-396.88],snap:.18,detail:!0},{title:"B19\u53F7 \xB7 \u5317\u4FA7\u652F\u8DEF",at:[-376.5,-253],target:[-263.33,-252.91],snap:.1,detail:!0},{title:"B\u533A \xB7 \u751F\u6D3B\u533A\u8DEF\u53E3",at:[-321.5,-261],target:[-321.68,-242.43],snap:.2,detail:!0},{title:"B19\u53F7 \xB7 \u4E34\u8857\u9762",at:[-369.5,-260.5],target:[-366.99,-247.2],snap:.09,detail:!0},{title:"\u7B2C\u4E00\u9910\u5385 \xB7 \u81EA\u52A9\u670D\u52A1",at:[-4.5,428.5],target:[-4.41,438.21],snap:.24,detail:!0},{title:"\u7B2C\u4E00\u9910\u5385 \xB7 \u901A\u4FE1\u670D\u52A1",at:[-18.5,456.5],target:[-11.39,456.75],snap:.16,detail:!0},{title:"\u7B2C\u4E09\u9910\u5385 \xB7 \u81EA\u52A9\u670D\u52A1",at:[-155.5,-302.5],target:[-146.25,-302.57],snap:.22,detail:!0},{title:"\u6C34\u95F8 \xB7 \u5408\u5DDD\u8DEF",at:[-636.5,281.5],target:[-648.88,273.05],snap:.27,wetland:!0},{title:"\u6C34\u95F8 \xB7 \u5E08\u6CFD\u6CB3",at:[-614.5,259.5],target:[-648.88,273.05],snap:.26,wetland:!0},{title:"\u6C34\u95F8 \xB7 \u897F\u5357\u4FA7",at:[-657,302.5],target:[-648.88,273.05],snap:.22,wetland:!0},{title:"\u6CF5\u7AD9 \xB7 \u5317\u4FA7\u5165\u53E3",at:[-305.5,764.5],target:[-305.64,776.65],snap:.17,wetland:!0},{title:"\u6CF5\u7AD9 \xB7 \u73AF\u6C60\u5C0F\u5F84",at:[-291,784],target:[-304.41,776.65],snap:.06,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u51CC\u4E91\u8DEF",at:[-233.5,741],target:[-245.61,766.85],snap:.19,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u8D1D\u58F3\u5E7F\u573A",at:[-173.5,757],target:[-210.09,786.45],snap:.17,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u5317\u5CB8\u6728\u53F0",at:[-212.5,789],target:[-257.86,833],snap:.11,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u5165\u6C34\u53E3",at:[-272.5,769.5],target:[-263.99,787.67],snap:.21,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u73AF\u6C60\u6B65\u9053",at:[-245.5,764.5],target:[-223.56,765.62],snap:.15,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u897F\u5CB8",at:[-296,820.5],target:[-281.14,857.5],snap:.3,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u5357\u5CB8\u6728\u53F0",at:[-250.5,866],target:[-219.89,785.22],snap:.08,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u5357\u5F2F",at:[-233.5,882],target:[-210.09,870.97],snap:.14,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u4E1C\u5CB8\u6728\u53F0",at:[-201.5,824.5],target:[-267.66,812.17],snap:.08,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u9633\u5149\u8349\u576A",at:[-156,828],target:[-162.31,798.7],snap:.21,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u96E8\u6C34\u82B1\u56ED",at:[-130.5,802.5],target:[-110.86,830.55],snap:.13,wetland:!0},{title:"\u793A\u8303\u56ED \xB7 \u90AE\u653F\u5C0F\u5F84",at:[-107,785],target:[-130.46,802.37],snap:.29,wetland:!0},{title:"\u96C6\u7F8E\u8DEF\u8DE8\u6C34\u5019\u9009",at:[-240.5,-8.5],target:[-200.29,20.82],snap:.23,river:"jimei"},{title:"\u96C6\u7F8E\u8DEF \xB7 \u660E\u6E56\u4FA7",at:[-222,5],target:[-237.04,19.6],snap:.09,river:"jimei"},{title:"\u96C6\u7F8E\u8DEF \xB7 \u6768\u6D66\u8DEF\u53E3",at:[-200.5,21],target:[-240.71,-8.57],snap:.28,river:"jimei"},{title:"\u5143\u9F0E\u8DEF \xB7 \u5357\u5F2F\u8FC7\u6C34\u6BB5",at:[85,350.5],target:[134.14,317.27],snap:.2,river:"bend"},{title:"\u5143\u9F0E\u8DEF \xB7 \u5357\u5F2F\u5317\u5CB8",at:[96,333],target:[82.69,325.85],snap:.26,river:"bend"},{title:"\u5143\u9F0E\u8DEF \xB7 \u5357\u5F2F\u4E1C\u4FA7",at:[118,338],target:[126.79,354.02],snap:.23,river:"bend"},{title:"\u5408\u5DDD\u8DEF \xB7 \u6CBF\u6CB3\u6B65\u9053",at:[-672,313],target:[-646.63,287.3],snap:.23,river:"west"},{title:"\u5408\u5DDD\u8DEF \xB7 \u6C34\u95F8\u65C1",at:[-629,269.5],target:[-652.32,284.54],snap:.18,river:"west"},{title:"\u5408\u5DDD\u8DEF \xB7 \u57FA\u5730\u897F\u7FFC",at:[-604.5,244.5],target:[-581.4,241.97],snap:.25,river:"west"},{title:"\u5408\u5DDD\u8DEF \xB7 \u89C2\u6C34\u53F0",at:[-544.5,183],target:[-552.15,174.79],snap:.21,river:"west"},{title:"\u5408\u5DDD\u8DEF \xB7 \u5B66\u9662\u65B9\u5411",at:[-512,149],target:[-486.64,123.45],snap:.29,river:"west"},{title:"\u5408\u5DDD\u8DEF \xB7 \u5317\u6BB5\u56DE\u671B",at:[-430,68],target:[-461.85,98.15],snap:.28,river:"west"},{title:"\u5E08\u6CFD\u6CB3 \xB7 \u6797\u836B\u5C0F\u5F84",at:[-692.5,293],target:[-672.25,272.69],snap:.32,river:"west"},{title:"\u5E08\u6CFD\u6CB3 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5BF9\u5CB8",at:[-605,205.5],target:[-563.49,238.75],snap:.16,river:"west"},{title:"\u5E08\u6CFD\u6CB3 \xB7 \u6CB3\u6E7E\u6811\u4E0B",at:[-506,106.5],target:[-471.35,115.86],snap:.12,river:"west"},{title:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730 \xB7 \u9662\u53E3",at:[-595.5,276.5],target:[-562.89,254.43],snap:.15,river:"base"},{title:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730 \xB7 \u4E3B\u697C\u4E34\u8857",at:[-579,224],target:[-572.69,243.77],snap:.26,river:"base"},{title:"B\u533A\u9644\u5C5E \xB7 \u5357\u9662",at:[-421.5,-231.5],target:[-424.98,-267.05],snap:.03,northside:"B\u533A\u9644\u5C5E"},{title:"B\u533A\u9644\u5C5E \xB7 \u95E8\u5ECA",at:[-425,-257],target:[-424.98,-267.05],snap:.13,northside:"B\u533A\u9644\u5C5E"},{title:"B\u533A\u9644\u5C5E \xB7 \u4E1C\u4FA7\u652F\u8DEF",at:[-388,-261],target:[-408.98,-261.17],snap:.22,northside:"B\u533A\u9644\u5C5E"},{title:"B\u533A\u9644\u5C5E \xB7 \u81EA\u884C\u8F66\u68DA",at:[-409,-265.5],target:[-404.86,-273.17],snap:.19,northside:"B\u533A\u9644\u5C5E"},{title:"B\u533A\u9644\u5C5E \xB7 \u5317\u4FA7\u5C0F\u5F84",at:[-406,-283],target:[-422.01,-276.85],snap:.09,northside:"B\u533A\u9644\u5C5E"},{title:"\u4E8C\u53F7\u95E8\u897F \xB7 \u5434\u6DDE\u8DEF\u53E3",at:[-140.5,-430],target:[-171.67,-419.29],snap:.26,northside:"\u4E8C\u53F7\u95E8\u897F"},{title:"\u4E8C\u53F7\u95E8\u897F \xB7 \u5706\u89D2\u7ACB\u9762",at:[-150.5,-431.5],target:[-167.21,-430.24],snap:.16,northside:"\u4E8C\u53F7\u95E8\u897F"},{title:"\u4E8C\u53F7\u95E8\u897F \xB7 \u6728\u683C\u6805",at:[-167.5,-420],target:[-174.83,-425.93],snap:.14,northside:"\u4E8C\u53F7\u95E8\u897F"},{title:"\u4E8C\u53F7\u95E8\u897F \xB7 \u5ECA\u4E0B",at:[-174,-424],target:[-163.01,-429],snap:.22,northside:"\u4E8C\u53F7\u95E8\u897F"},{title:"\u4E8C\u53F7\u95E8\u897F \xB7 \u7B2C15\u5C0F\u533A\u65B9\u5411",at:[-195,-410],target:[-223.56,-412.82],snap:.28,northside:"\u4E8C\u53F7\u95E8\u897F"},{title:"\u79D1\u6280\u697C\u9644\u5C5E \xB7 \u897F\u4FA7\u5165\u53E3",at:[4.5,-364],target:[16.68,-366.86],snap:.22,northside:"\u79D1\u6280\u697C\u9644\u5C5E"},{title:"\u79D1\u6280\u697C\u9644\u5C5E \xB7 \u5357\u9662\u6B65\u9053",at:[-18,-358],target:[16.68,-366.86],snap:.24,northside:"\u79D1\u6280\u697C\u9644\u5C5E"},{title:"\u79D1\u6280\u697C\u9644\u5C5E \xB7 \u4E1C\u56ED",at:[40.5,-386],target:[46.51,-367.01],snap:.13,northside:"\u79D1\u6280\u697C\u9644\u5C5E"},{title:"\u79D1\u6280\u697C\u9644\u5C5E \xB7 \u4E34\u5143\u9F0E\u8DEF",at:[36,-355],target:[27.56,-361.37],snap:.19,northside:"\u79D1\u6280\u697C\u9644\u5C5E"},{title:"\u79D1\u6280\u697C\u9644\u5C5E \xB7 \u6587\u79D1\u697C\u65B9\u5411",at:[48,-357],target:[78.47,-404.49],snap:.28,northside:"\u79D1\u6280\u697C\u9644\u5C5E"},{title:"\u56DB\u671F\u516C\u5BD3 \xB7 \u7FBD\u6BDB\u7403\u573A",at:[-410.5,-236],target:[-410.37,-253.57],snap:.23,northside:"\u56DB\u671F\u516C\u5BD3"},{title:"\u56DB\u671F\u516C\u5BD3 \xB7 \u573A\u8FB9\u5C0F\u5F84",at:[-421.5,-244.5],target:[-410.37,-244.4],snap:.06,northside:"\u56DB\u671F\u516C\u5BD3"},{title:"\u56DB\u671F\u516C\u5BD3 \xB7 \u667E\u6652\u533A",at:[-462.5,-222],target:[-468.07,-230.18],snap:.25,northside:"\u56DB\u671F\u516C\u5BD3"},{title:"\u56DB\u671F\u516C\u5BD3 \xB7 \u4E1C\u4FA7\u7ACB\u9762",at:[-421.5,-232.5],target:[-435.49,-243.77],snap:.25,northside:"\u56DB\u671F\u516C\u5BD3"}],arch:{origin:[162.92483836805553,171.05883029861107],axis:[.7264488131830589,-.6872205772711737],rise:1.32,radius:13.2,halfWidth:6.25},stands:[{x:324.51175944700464,y:-266,skew:.007880184331797404,side:-1,level:3.62,steps:21,climb:28,start:2.62,run:6.92,pitch:1.026,rise:.389,rows:30},{x:426.4726080347449,y:-266,skew:.010803474484256293,side:1,level:3.38,steps:21,climb:11,start:2.62,run:6.92,pitch:1.026,rise:.389,rows:23}],garden:{origin:[97.38740338541666,-99.2249015625],boundary:[[-73.29829143926594,-52.08502026880265],[-65.95285535014179,-52.440665629776895],[-65.85730150154411,-35.7050381788523],[-55.570492785416086,-35.96076062680531],[-55.33853144447121,-15.7528027639382],[-51.924621168427095,-15.804324079353293],[-52.013960198500826,-23.64],[-38.44,-23.64],[-38.44,-23.66],[-37.75,-23.66],[-37.75,-26.34],[-38.44,-26.34],[-38.44,-26.36],[-52.04497247673457,-26.36],[-52.19431840536298,-39.45871280037822],[-62.831432989667576,-39.192272230662326],[-62.984579604555115,-52.5743302805788],[-62.94206855274363,-52.57683047897144],[-63.06064602839128,-55.061913842890064],[-70.9105992304556,-54.68615449797713],[-71.23521028523899,-71.576180940059],[-73.93950831109295,-71.6455221847044],[-73.3761383171327,-54.50883493136352],[-73.4190100447211,-54.51169246142624],[-73.29829143926594,-52.08502026880265]],steps:[[-59.82,-45.92,-34.18,-29.28,.27],[-59.38,-45.480000000000004,-34.62,-29.720000000000002,.426],[-58.94,-45.04,-35.06,-30.16,.582],[-58.5,-44.6,-35.5,-30.6,.738]]},forum:[{h:.12,loop:[[-54.7294,-50.41],[-57.8323,-48.1913],[-59.9814,-46.9392],[-62.3568,-45.7737],[-60.3552,-41.477],[-60.3552,-41.477],[-60.2032,-41.1507],[-56.3621,-43.1222],[-52.7219,-45.5028],[-49.2784,-48.4313],[-47.3063,-50.5736],[-46.3394,-51.7698],[-45.5365,-52.8979],[-49.6918,-55.8549],[-50.4946,-54.7268],[-51.9864,-52.9693],[-52.9479,-51.973],[-54.7294,-50.41]]},{h:.24,loop:[[-54.7294,-50.41],[-57.8323,-48.1913],[-59.9814,-46.9392],[-62.3568,-45.7737],[-60.5073,-41.8033],[-60.5073,-41.8033],[-60.3552,-41.477],[-56.5407,-43.4348],[-52.9305,-45.7962],[-49.5374,-48.6813],[-47.5826,-50.8042],[-46.6327,-51.9785],[-45.8299,-53.1067],[-49.6918,-55.8549],[-50.4946,-54.7268],[-51.9864,-52.9693],[-52.9479,-51.973],[-54.7294,-50.41]]},{h:.36,loop:[[-57.8323,-48.1913],[-59.9814,-46.9392],[-62.3568,-45.7737],[-60.5073,-41.8033],[-56.7192,-43.7475],[-53.1391,-46.0896],[-49.7964,-48.9313],[-48.8349,-49.9275],[-46.926,-52.1873],[-46.1232,-53.3154],[-49.6918,-55.8549],[-50.4946,-54.7268],[-51.9864,-52.9693],[-52.9479,-51.973],[-54.7294,-50.41],[-57.8323,-48.1913]]},{h:.16,loop:[[-76.6331,-10.1781],[-86.2797,.5131],[-83.154,3.3334],[-73.5074,-7.3578],[-76.6331,-10.1781]]},{h:.28,loop:[[-76.6331,-10.1781],[-86.2797,.5131],[-83.4362,3.0788],[-73.7895,-7.6124],[-76.6331,-10.1781]]},{h:.4,loop:[[-76.6331,-10.1781],[-86.2797,.5131],[-83.7183,2.8243],[-74.0716,-7.8669],[-76.6331,-10.1781]]}],theatre:{center:[261.9675502876421,77.9457956242398],x:[.9715569804594436,-.2368058988296704],y:[.2368058988296704,.9715569804594436]}};var Hc=[{id:"W01-0011",name:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",category:"service",source:"W01-0011 \u4E0E\u5D4C\u56FE 969 \u897F\u7AEF\u6807\u8BB0\u5408\u5E76 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5916\u666F\uFF0C\u5C42\u9AD8\u548C\u95E8\u4F4D\u5F85\u6838",trialFloors:1,eavesH:4.68,area:272.6,center:[-625.16,-295.68],dorm:null,span:0,southwest:{entrance:[-620.0425,-300.7125],maskIndex:1}},{id:"W01-0013",name:"\u516C\u5171\u5B9E\u9A8C\u697C A / B",category:"labs",source:"W01 \u603B\u56FE \xB7 I06 \u822A\u62CD \xB7 A01 \u8F85\u6838\uFF0C\u67F1\u4F4D\u3001\u5C42\u9AD8\u4E0E\u95E8\u4F4D\u4E3A\u63A8\u5B9A",trialFloors:4,eavesH:17.08,area:8602.99,center:[-148.26,-309.4],dorm:null,span:1038.38,components:["\u516C\u5171\u5B9E\u9A8C\u697CA","\u516C\u5171\u5B9E\u9A8C\u697CB","\u516C\u5171\u5B9E\u9A8C\u697C\u95E8\u5ECA"]},{id:"W01-0028",name:"B\u533A\u5B66\u751F\u516C\u5BD3 12\u201313\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u697C\u5C42\u548C\u95E8\u4F4D\u63A8\u5B9A",trialFloors:11,eavesH:35.25,area:665.63,center:[-354.85,311.44],dorm:{zone:"B",numbers:[12,13]},span:0,housing:{block:14,arrival:"\u7B2C14\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",mainFloorsH:11,lowNumber:null,lowFloorsH:null,mainM2:665.63,lowM2:0}},{id:"W01-0029",name:"B\u533A\u5B66\u751F\u516C\u5BD3 9\u201311\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u697C\u5C42\u548C\u95E8\u4F4D\u63A8\u5B9A",trialFloors:null,eavesH:null,area:830.98,center:[-349.83,284.46],dorm:{zone:"B",numbers:[9,10,11]},span:0,housing:{block:14,arrival:"\u7B2C14\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",mainFloorsH:6,lowNumber:11,lowFloorsH:1,mainM2:544.79,lowM2:286.18}},{id:"W01-0063",name:"B\u533A\u5B66\u751F\u516C\u5BD3 7\u20138\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u697C\u5C42\u548C\u95E8\u4F4D\u63A8\u5B9A",trialFloors:6,eavesH:19.55,area:665.72,center:[-290.87,310.73],dorm:{zone:"B",numbers:[7,8]},span:0,housing:{block:13,arrival:"\u7B2C13\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",mainFloorsH:6,lowNumber:null,lowFloorsH:null,mainM2:665.72,lowM2:0}},{id:"W01-0064",name:"B\u533A\u5B66\u751F\u516C\u5BD3 4\u20136\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u697C\u5C42\u548C\u95E8\u4F4D\u63A8\u5B9A",trialFloors:null,eavesH:null,area:831.03,center:[-285.85,283.76],dorm:{zone:"B",numbers:[4,5,6]},span:0,housing:{block:13,arrival:"\u7B2C13\u5C0F\u533A \xB7 \u4E1C\u5165\u53E3",mainFloorsH:6,lowNumber:6,lowFloorsH:1,mainM2:544.82,lowM2:286.21}},{id:"W01-0065",name:"B\u533A\u5B66\u751F\u516C\u5BD3 2\u20133\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 \u697C\u5C42\u4E0E\u95E8\u4F4D\u63A8\u5B9A",trialFloors:6,eavesH:19.55,area:872.12,center:[-258.95,349.61],dorm:{zone:"B",numbers:[2,3]},span:0,housing:{block:12,arrival:"\u7B2C12\u5C0F\u533A \xB7 \u5317\u5165\u53E3",mainFloorsH:6,lowNumber:null,lowFloorsH:null,mainM2:872.12,lowM2:0}},{id:"W01-0066",name:"B\u533A\u5B66\u751F\u516C\u5BD3 1\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 \u697C\u5C42\u4E0E\u95E8\u4F4D\u63A8\u5B9A",trialFloors:6,eavesH:19.55,area:684.12,center:[-201,348.09],dorm:{zone:"B",numbers:[1]},span:0,housing:{block:12,arrival:"B1\u53F7 \xB7 \u4E1C\u5165\u53E3",mainFloorsH:6,lowNumber:null,lowFloorsH:null,mainM2:684.12,lowM2:0}},{id:"W01-0069",name:"\u7B2C\u4E09\u9910\u5385\u53CA\u5DE5\u4F1A",category:"dining",source:"W01 \u7B2C\u4E09\u9910\u5385\u4E0E\u5DE5\u4F1A \xB7 \u53CC\u5C42\u9910\u5385\uFF0C\u5317\u4FA7\u9AD8\u5EA6\u548C\u5165\u53E3\u63A8\u5B9A",trialFloors:null,eavesH:null,area:1972.24,center:[-124.78,321.5],dorm:null,span:0,northHall:{diningFloors:2,unionUpperH:!0,northM2:473.15}},{id:"W01-0074",name:"\u6D77\u6D0B\u751F\u7269\u8D44\u6E90\u4E0E\u7BA1\u7406\u5B66\u9662",category:"reuse",source:"W01 A \u697C\u4E0E 0408 \u5EAD\u9662\u3002I01 \u6807\u6D77\u6D0B\u79D1\u5B66\u5B66\u9662\uFF0C\u540D\u79F0\u968F W01\u3002\u4E1C\u95E8\u9000\u5165\u53CA\u7A7A\u4E2D\u8FDE\u5ECA\u4E3A\u63A8\u5B9A\u3002",trialFloors:4,eavesH:21,area:2844.1,center:[-95.19,86.3],dorm:null,span:34.22,yangpu:!0},{id:"W01-0075",name:"\u5DE5\u7A0B\u5B66\u9662",category:"reuse",source:"\u5DE5\u7A0B\u5B66\u9662 B \u697C\u3002W01 \u5916\u8F6E\u5ED3\u3001A01 \u7A97\u5E26\uFF0CI26 \u659C\u5411\u7EC4\u56E2\u3002\u4E09\u5904\u95E8\u4F4D\u53CA\u91C7\u5149\u5E26\u4E3A\u63A8\u5B9A\u3002",trialFloors:4,eavesH:21,area:2901.68,center:[-84.86,184.02],dorm:null,span:0,yangpu:!0},{id:"W01-0076",name:"\u98DF\u54C1\u5B66\u9662 C",category:"academic",source:"W01 \u5F27\u5F62\u8F6E\u5ED3 \xB7 I06 \u53C2\u8003\u7ACB\u9762\u8282\u594F \xB7 \u5C42\u6570\u548C\u5165\u53E3\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:3,eavesH:12.51,area:1843.27,center:[-160.45,190.38],dorm:null,span:0,college:!0,partsH:{"\u98DF\u54C1 C":{floorsH:3,areaM2:1843.27}}},{id:"W01-0077",name:"\u98DF\u54C1\u5B66\u9662 A / B",category:"academic",source:"W01 \u8F6E\u5ED3\u548C\u5EAD\u9662 \xB7 \u5ECA\u4E0B\u53EF\u7A7F\u884C \xB7 \u652F\u67F1\u3001\u5C42\u9AD8\u53CA\u95E8\u4F4D\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:4,eavesH:16.68,area:3799.71,center:[-188.93,106.56],dorm:null,span:205.45,college:!0,partsH:{"\u98DF\u54C1 A":{floorsH:3,areaM2:1116.08},"\u98DF\u54C1 B":{floorsH:4,areaM2:2683.63}}},{id:"W01-0078",name:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 A / B",category:"academic",source:"W01 \u8F6E\u5ED3\u548C\u5EAD\u9662 \xB7 \u5ECA\u4E0B\u53EF\u7A7F\u884C \xB7 \u652F\u67F1\u3001\u5C42\u9AD8\u53CA\u95E8\u4F4D\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:4,eavesH:16.68,area:5567.84,center:[-283.83,111.57],dorm:null,span:126.44,college:!0,partsH:{"\u6C34\u4EA7 A":{floorsH:3,areaM2:2164.8},"\u6C34\u4EA7 B":{floorsH:4,areaM2:3403.04,projection:"\u5D4C\u56FE 961\uFF0C\u4E1C\u5ECA\u4E0E\u5185\u9662\u6311\u6A90\u7528\u9014\u53CA\u9AD8\u5EA6\u63A8\u5B9A"}}},{id:"W01-0079",name:"\u82CF\u53CB\u697C",category:"suyou",source:"W01 \xB7 I06 \xB7 A01\uFF0C\u897F\u9AD8\u4E1C\u4F4E\uFF0C\u95E8\u4F4D\u53CA\u5C42\u6570\u63A8\u5B9A",trialFloors:null,eavesH:null,area:1764.65,center:[-99.41,-224.09],dorm:null,span:0,westFloorsH:4,eastFloorsH:3},{id:"W01-0080",name:"\u7231\u6069\u5B66\u9662 \xB7 \u7B2C\u4E94\u6559\u5B66\u697C \xB7 \u4FE1\u606F\u5B66\u9662",category:"reuse",source:"W01-0080 \u7231\u6069\u5B66\u9662\u3001\u7B2C\u4E94\u6559\u5B66\u697C\u3001\u4FE1\u606F\u5B66\u9662\u3002\u5C4B\u9876\u53C2\u8003 I26\uFF0C\u901A\u9053\u6309 0026 \u53CA A01 \u63A8\u5B9A\uFF0C\u5916\u666F\u3002",trialFloors:null,eavesH:null,area:6077.6,center:[61.08,246.3],dorm:null,span:285.91,lakefront:!0},{id:"W01-0081",name:"\u884C\u653F\u697C",category:"admin",source:"W01-0081 \xB7 \u6821\u95E8\u5B9E\u666F\u4E0E A01 \u8F85\u6838\u9AD8\u4F4E \xB7 \u5C42\u6570\u548C\u95E8\u4F4D\u63A8\u5B9A",trialFloors:9,eavesH:36.54,area:2358.14,center:[245.22,337.38],dorm:null,span:15.62,admin:{roofHighH:43.84,roofLowH:9.32,groundEntryEN:[266.26114998230446,325.9281767257646],setbackM2:15.616}},{id:"W01-0208",name:"A\u533A\u5B66\u751F\u516C\u5BD3 98\u2013100\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:736.86,center:[-177.54,-497.09],dorm:{zone:"A",numbers:[98,99,100]},span:0,housing:{block:11,highBays:3,lowNumber:null,highM2:736.86,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0209",name:"A\u533A\u5B66\u751F\u516C\u5BD3 97\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.92,center:[-201.04,-519.65],dorm:{zone:"A",numbers:[97]},span:0,housing:{block:11,highBays:0,lowNumber:97,highM2:0,lowM2:324.92,highFloorsH:null,lowFloorsH:1}},{id:"W01-0210",name:"A\u533A\u5B66\u751F\u516C\u5BD3 96\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.08,center:[-151.64,-519],dorm:{zone:"A",numbers:[96]},span:0,housing:{block:11,highBays:0,lowNumber:96,highM2:0,lowM2:177.08,highFloorsH:null,lowFloorsH:1}},{id:"W01-0211",name:"A\u533A\u5B66\u751F\u516C\u5BD3 93\u201395\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.81,center:[-177.68,-534.91],dorm:{zone:"A",numbers:[93,94,95]},span:0,housing:{block:11,highBays:3,lowNumber:null,highM2:731.81,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0212",name:"A\u533A\u5B66\u751F\u516C\u5BD3 69\u201371\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:736.95,center:[-88.82,-497.44],dorm:{zone:"A",numbers:[69,70,71]},span:0,housing:{block:8,highBays:3,lowNumber:null,highM2:736.95,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0213",name:"A\u533A\u5B66\u751F\u516C\u5BD3 68\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.89,center:[-112.31,-520],dorm:{zone:"A",numbers:[68]},span:0,housing:{block:8,highBays:0,lowNumber:68,highM2:0,lowM2:324.89,highFloorsH:null,lowFloorsH:1}},{id:"W01-0214",name:"A\u533A\u5B66\u751F\u516C\u5BD3 67\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.11,center:[-62.91,-519.36],dorm:{zone:"A",numbers:[67]},span:0,housing:{block:8,highBays:0,lowNumber:67,highM2:0,lowM2:177.11,highFloorsH:null,lowFloorsH:1}},{id:"W01-0215",name:"A\u533A\u5B66\u751F\u516C\u5BD3 64\u201366\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.81,center:[-88.94,-535.27],dorm:{zone:"A",numbers:[64,65,66]},span:0,housing:{block:8,highBays:3,lowNumber:null,highM2:731.81,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0216",name:"A\u533A\u5B66\u751F\u516C\u5BD3 90\u201392\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:736.91,center:[-178.54,-573.25],dorm:{zone:"A",numbers:[90,91,92]},span:0,housing:{block:10,highBays:3,lowNumber:null,highM2:736.91,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0217",name:"A\u533A\u5B66\u751F\u516C\u5BD3 89\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.81,center:[-202.03,-595.82],dorm:{zone:"A",numbers:[89]},span:0,housing:{block:10,highBays:0,lowNumber:89,highM2:0,lowM2:324.81,highFloorsH:null,lowFloorsH:1}},{id:"W01-0218",name:"A\u533A\u5B66\u751F\u516C\u5BD3 88\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.1,center:[-152.62,-595.16],dorm:{zone:"A",numbers:[88]},span:0,housing:{block:10,highBays:0,lowNumber:88,highM2:0,lowM2:177.1,highFloorsH:null,lowFloorsH:1}},{id:"W01-0219",name:"A\u533A\u5B66\u751F\u516C\u5BD3 85\u201387\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.68,center:[-178.66,-611.08],dorm:{zone:"A",numbers:[85,86,87]},span:0,housing:{block:10,highBays:3,lowNumber:null,highM2:731.68,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0220",name:"A\u533A\u5B66\u751F\u516C\u5BD3 61\u201363\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:737.01,center:[-89,-573.63],dorm:{zone:"A",numbers:[61,62,63]},span:0,housing:{block:7,highBays:3,lowNumber:null,highM2:737.01,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0221",name:"A\u533A\u5B66\u751F\u516C\u5BD3 60\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.85,center:[-112.49,-596.2],dorm:{zone:"A",numbers:[60]},span:0,housing:{block:7,highBays:0,lowNumber:60,highM2:0,lowM2:324.85,highFloorsH:null,lowFloorsH:1}},{id:"W01-0222",name:"A\u533A\u5B66\u751F\u516C\u5BD3 59\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.14,center:[-63.08,-595.55],dorm:{zone:"A",numbers:[59]},span:0,housing:{block:7,highBays:0,lowNumber:59,highM2:0,lowM2:177.14,highFloorsH:null,lowFloorsH:1}},{id:"W01-0223",name:"A\u533A\u5B66\u751F\u516C\u5BD3 56\u201358\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.89,center:[-89.12,-611.46],dorm:{zone:"A",numbers:[56,57,58]},span:0,housing:{block:7,highBays:3,lowNumber:null,highM2:731.89,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0225",name:"A\u533A\u5B66\u751F\u516C\u5BD3 82\u201384\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:736.98,center:[-176.79,-645.99],dorm:{zone:"A",numbers:[82,83,84]},span:0,housing:{block:9,highBays:3,lowNumber:null,highM2:736.98,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0226",name:"A\u533A\u5B66\u751F\u516C\u5BD3 81\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.97,center:[-200.28,-668.54],dorm:{zone:"A",numbers:[81]},span:0,housing:{block:9,highBays:0,lowNumber:81,highM2:0,lowM2:324.97,highFloorsH:null,lowFloorsH:1}},{id:"W01-0227",name:"A\u533A\u5B66\u751F\u516C\u5BD3 80\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.1,center:[-150.88,-667.9],dorm:{zone:"A",numbers:[80]},span:0,housing:{block:9,highBays:0,lowNumber:80,highM2:0,lowM2:177.1,highFloorsH:null,lowFloorsH:1}},{id:"W01-0228",name:"A\u533A\u5B66\u751F\u516C\u5BD3 77\u201379\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.75,center:[-176.91,-683.81],dorm:{zone:"A",numbers:[77,78,79]},span:0,housing:{block:9,highBays:3,lowNumber:null,highM2:731.75,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0229",name:"A\u533A\u5B66\u751F\u516C\u5BD3 76\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.94,center:[-201.71,-711.26],dorm:{zone:"A",numbers:[76]},span:0,housing:{block:9,highBays:0,lowNumber:76,highM2:0,lowM2:324.94,highFloorsH:null,lowFloorsH:1}},{id:"W01-0230",name:"A\u533A\u5B66\u751F\u516C\u5BD3 75\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.08,center:[-152.3,-710.62],dorm:{zone:"A",numbers:[75]},span:0,housing:{block:9,highBays:0,lowNumber:75,highM2:0,lowM2:177.08,highFloorsH:null,lowFloorsH:1}},{id:"W01-0231",name:"A\u533A\u5B66\u751F\u516C\u5BD3 72\u201374\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.7,center:[-178.34,-726.52],dorm:{zone:"A",numbers:[72,73,74]},span:0,housing:{block:9,highBays:3,lowNumber:null,highM2:731.7,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0232",name:"A\u533A\u5B66\u751F\u516C\u5BD3 53\u201355\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:736.83,center:[-89.84,-646.28],dorm:{zone:"A",numbers:[53,54,55]},span:0,housing:{block:6,highBays:3,lowNumber:null,highM2:736.83,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0233",name:"A\u533A\u5B66\u751F\u516C\u5BD3 52\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.84,center:[-113.33,-668.85],dorm:{zone:"A",numbers:[52]},span:0,housing:{block:6,highBays:0,lowNumber:52,highM2:0,lowM2:324.84,highFloorsH:null,lowFloorsH:1}},{id:"W01-0234",name:"A\u533A\u5B66\u751F\u516C\u5BD3 51\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.1,center:[-63.93,-668.2],dorm:{zone:"A",numbers:[51]},span:0,housing:{block:6,highBays:0,lowNumber:51,highM2:0,lowM2:177.1,highFloorsH:null,lowFloorsH:1}},{id:"W01-0235",name:"A\u533A\u5B66\u751F\u516C\u5BD3 48\u201350\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.74,center:[-89.97,-684.11],dorm:{zone:"A",numbers:[48,49,50]},span:0,housing:{block:6,highBays:3,lowNumber:null,highM2:731.74,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0236",name:"A\u533A\u5B66\u751F\u516C\u5BD3 47\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:324.92,center:[-114.75,-711.56],dorm:{zone:"A",numbers:[47]},span:0,housing:{block:6,highBays:0,lowNumber:47,highM2:0,lowM2:324.92,highFloorsH:null,lowFloorsH:1}},{id:"W01-0237",name:"A\u533A\u5B66\u751F\u516C\u5BD3 46\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:177.04,center:[-65.34,-710.91],dorm:{zone:"A",numbers:[46]},span:0,housing:{block:6,highBays:0,lowNumber:46,highM2:0,lowM2:177.04,highFloorsH:null,lowFloorsH:1}},{id:"W01-0238",name:"A\u533A\u5B66\u751F\u516C\u5BD3 43\u201345\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:731.81,center:[-91.39,-726.82],dorm:{zone:"A",numbers:[43,44,45]},span:0,housing:{block:6,highBays:3,lowNumber:null,highM2:731.81,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0239",name:"A\u533A\u5B66\u751F\u516C\u5BD3 41\u201342\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:492.65,center:[11.96,-535.35],dorm:{zone:"A",numbers:[41,42]},span:0,housing:{block:5,highBays:2,lowNumber:null,highM2:492.65,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0240",name:"A\u533A\u5B66\u751F\u516C\u5BD3 39\u201340\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:486.9,center:[70.59,-535.87],dorm:{zone:"A",numbers:[39,40]},span:0,housing:{block:5,highBays:2,lowNumber:null,highM2:486.9,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0241",name:"A\u533A\u5B66\u751F\u516C\u5BD3 33\u201338\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:null,eavesH:null,area:1538.38,center:[40.91,-564.5],dorm:{zone:"A",numbers:[33,34,35,36,37,38]},span:0,housing:{block:5,highBays:5,lowNumber:38,highM2:1240,lowM2:298.38,highFloorsH:6,lowFloorsH:1}},{id:"W01-0242",name:"A\u533A\u5B66\u751F\u516C\u5BD3 31\u201332\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:492.74,center:[9.46,-609.43],dorm:{zone:"A",numbers:[31,32]},span:0,housing:{block:4,highBays:2,lowNumber:null,highM2:492.74,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0244",name:"A\u533A\u5B66\u751F\u516C\u5BD3 29\u201330\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:486.9,center:[68.09,-609.95],dorm:{zone:"A",numbers:[29,30]},span:0,housing:{block:4,highBays:2,lowNumber:null,highM2:486.9,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0245",name:"A\u533A\u5B66\u751F\u516C\u5BD3 23\u201328\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:null,eavesH:null,area:1538.23,center:[38.41,-638.58],dorm:{zone:"A",numbers:[23,24,25,26,27,28]},span:0,housing:{block:4,highBays:5,lowNumber:28,highM2:1239.65,lowM2:298.58,highFloorsH:6,lowFloorsH:1}},{id:"W01-0246",name:"A\u533A\u5B66\u751F\u516C\u5BD3 20\u201322\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:820.24,center:[142.2,-417.11],dorm:{zone:"A",numbers:[20,21,22]},span:0,housing:{block:3,highBays:3,lowNumber:null,highM2:820.24,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0247",name:"A\u533A\u5B66\u751F\u516C\u5BD3 19\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:316.03,center:[118.8,-433.97],dorm:{zone:"A",numbers:[19]},span:0,housing:{block:3,highBays:0,lowNumber:19,highM2:0,lowM2:316.03,highFloorsH:null,lowFloorsH:1}},{id:"W01-0248",name:"A\u533A\u5B66\u751F\u516C\u5BD3 18\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:284.83,center:[167.89,-434.02],dorm:{zone:"A",numbers:[18]},span:0,housing:{block:3,highBays:0,lowNumber:18,highM2:0,lowM2:284.83,highFloorsH:null,lowFloorsH:1}},{id:"W01-0249",name:"A\u533A\u5B66\u751F\u516C\u5BD3 15\u201317\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:688.18,center:[141.4,-450.23],dorm:{zone:"A",numbers:[15,16,17]},span:0,housing:{block:3,highBays:3,lowNumber:null,highM2:688.18,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0250",name:"A\u533A\u5B66\u751F\u516C\u5BD3 10\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:213.13,center:[177.44,-510.69],dorm:{zone:"A",numbers:[10]},span:0,housing:{block:2,highBays:0,lowNumber:10,highM2:0,lowM2:213.13,highFloorsH:null,lowFloorsH:1}},{id:"W01-0251",name:"A\u533A\u5B66\u751F\u516C\u5BD3 5\u20137\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:820.51,center:[238.31,-417.62],dorm:{zone:"A",numbers:[5,6,7]},span:0,housing:{block:1,highBays:3,lowNumber:null,highM2:820.51,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0252",name:"A\u533A\u5B66\u751F\u516C\u5BD3 4\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:316.17,center:[215.44,-434.49],dorm:{zone:"A",numbers:[4]},span:0,housing:{block:1,highBays:0,lowNumber:4,highM2:0,lowM2:316.17,highFloorsH:null,lowFloorsH:1}},{id:"W01-0253",name:"A\u533A\u5B66\u751F\u516C\u5BD3 3\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:213.21,center:[251.84,-435.37],dorm:{zone:"A",numbers:[3]},span:0,housing:{block:1,highBays:0,lowNumber:3,highM2:0,lowM2:213.21,highFloorsH:null,lowFloorsH:1}},{id:"W01-0254",name:"A\u533A\u5B66\u751F\u516C\u5BD3 1\u20132\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:470.76,center:[226.62,-450.68],dorm:{zone:"A",numbers:[1,2]},span:0,housing:{block:1,highBays:2,lowNumber:null,highM2:470.76,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0255",name:"A\u533A\u5B66\u751F\u516C\u5BD3 12\u201314\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:807.72,center:[166.7,-491.49],dorm:{zone:"A",numbers:[12,13,14]},span:0,housing:{block:2,highBays:3,lowNumber:null,highM2:807.72,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0256",name:"A\u533A\u5B66\u751F\u516C\u5BD3 11\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:1,eavesH:4.62,area:312.17,center:[144.69,-510.49],dorm:{zone:"A",numbers:[11]},span:0,housing:{block:2,highBays:0,lowNumber:11,highM2:0,lowM2:312.17,highFloorsH:null,lowFloorsH:1}},{id:"W01-0257",name:"A\u533A\u5B66\u751F\u516C\u5BD3 8\u20139\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:6,eavesH:19.08,area:470.72,center:[156.53,-527.15],dorm:{zone:"A",numbers:[8,9]},span:0,housing:{block:2,highBays:2,lowNumber:null,highM2:470.72,lowM2:0,highFloorsH:6,lowFloorsH:null}},{id:"W01-0258",name:"\u7B2C\u4E00\u9910\u5385",category:"canteen",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u53C2\u8003\u9AD8\u4F4E\uFF0C\u95E8\u4F4D\u4E0E\u91C7\u5149\u9876\u63A8\u5B9A",trialFloors:null,eavesH:null,area:6103.21,center:[31.62,-425.45],dorm:null,span:0,dining:{source:"W01-0258",name:"\u7B2C\u4E00\u9910\u5385",upperH:[{type:"Polygon",coordinates:[[[-16.54,-416.99],[-16.49,-412.275],[-17.58,-412.265],[-17.58,-398.2],[-16.345,-398.215],[-16.295,-393.225],[23.74,-393.225],[23.74,-416.99],[-16.54,-416.99]]]},{type:"Polygon",coordinates:[[[44.1,-421.52],[44.1,-405.72],[79.44,-405.72],[79.44,-421.52],[44.1,-421.52]]]},{type:"Polygon",coordinates:[[[-9.92,-463.565],[-9.92,-439.225],[29.765,-439.225],[29.765,-463.565],[-9.92,-463.565]]]}],lightH:{type:"Polygon",coordinates:[[[66.33368419270835,-424.70707866319447],[66.33368419270835,-439.16206432291654],[49.97995041666661,-439.16206432291654],[49.97995041666661,-424.70707866319447],[66.33368419270835,-424.70707866319447]]]},entrancesH:[[623.38,1070.74],[654.8,1096.36]],spanM2:0,levelsH:[2,3]}},{id:"W01-0259",name:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 C\u3001D \u697C",category:"academic",source:"W01 \u5E73\u9762 \xB7 \u6821\u65B9\u516C\u544A\u6838\u697C\u53F7 \xB7 \u5C42\u6570\u3001\u95E8\u4F4D\u548C\u5916\u89C2\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:4,eavesH:16.48,area:2625.3,center:[-413.78,-113.64],dorm:null,span:0,westlabs:!0},{id:"W01-0260",name:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 E \u697C",category:"academic",source:"W01 \u5E73\u9762 \xB7 \u6821\u65B9\u516C\u544A\u6838\u697C\u53F7 \xB7 \u5C42\u6570\u3001\u95E8\u4F4D\u548C\u5916\u89C2\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:3,eavesH:12.36,area:1472.8,center:[-474.85,-168.63],dorm:null,span:0,westlabs:!0},{id:"W01-0261",name:"\u7B2C\u4E8C\u9910\u5385",category:"canteen",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u53C2\u8003\u9AD8\u4F4E\uFF0C\u95E8\u4F4D\u4E0E\u91C7\u5149\u9876\u63A8\u5B9A",trialFloors:null,eavesH:null,area:4831.42,center:[-179.51,-426.24],dorm:null,span:186.23,dining:{source:"W01-0261",name:"\u7B2C\u4E8C\u9910\u5385",upperH:[{type:"MultiPolygon",coordinates:[[[[-137.45,-435.35],[-137.48,-413.29],[-120.075,-413.29],[-120.075,-435.35],[-137.45,-435.35]]],[[[-191.22,-435.35],[-191.22,-409.895],[-222.63,-409.895],[-222.63,-396.69],[-157.68,-396.69],[-157.68,-409.895],[-168.865,-409.895],[-168.865,-413.29],[-137.48,-413.29],[-137.48,-435.35],[-191.22,-435.35]]]]}],lightH:{type:"Polygon",coordinates:[[[-196.857304704861,-426.91207647569433],[-196.857304704861,-441.6120618923611],[-210.69979097222222,-441.6120618923611],[-210.69979097222222,-426.91207647569433],[-196.857304704861,-426.91207647569433]]]},entrancesH:[[440.61,1065.53],[447.21,1088.84]],spanM2:186.23,levelsH:[2,3]}},{id:"W01-0311",name:"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3",category:"student",source:"W01-0311 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u91C7\u5149\u9876\u4E0E\u5165\u53E3\u63A8\u5B9A",trialFloors:null,eavesH:null,area:5698.73,center:[222.16,-352.68],dorm:null,span:0,street:{doorsEN:[[231.81411766113212,-384.2598817043808],[248.265,-348.5925],[181.28500000000003,-354.3325]],areasM2:[2239.88,1263.44,2195.45],heightsH:[15.57,8.77,14.91]}},{id:"W01-0313",name:"\u4F53\u80B2\u9986",category:"sport",source:"W01-0313 \xB7 A01 \u5357\u9AD8\u5317\u4F4E \xB7 \u95E8\u5385\u4E0E\u5C42\u9AD8\u63A8\u5B9A",trialFloors:null,eavesH:null,area:7077.15,center:[501.13,-132.03],dorm:null,span:0,eastSport:{entrances:[[464.2625,-168.35500000000002],[470.77750000000003,-121.91],[525.37,-81.9425]],roofHeightsH:[18.75,23.38,12.64],walkIn:!1}},{id:"W01-0315",name:"\u4EA4\u901A\u670D\u52A1\u90E8",category:"service",source:"W01 \u8F6E\u5ED3 \xB7 \u5C42\u6570\u53CA\u95E8\u7A97\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:2,eavesH:7.72,area:808.97,center:[-475.65,196.25],dorm:null,span:0,northwest:!0},{id:"W01-0316",name:"\u5E9F\u5F03\u7269\u4E2D\u8F6C\u7AD9",category:"service",source:"W01 \u8F6E\u5ED3 \xB7 \u5C42\u6570\u53CA\u95E8\u7A97\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:1,eavesH:5.19,area:270.32,center:[-426.88,121.89],dorm:null,span:0,northwest:!0},{id:"W01-0317",name:"\u4E2D\u8F6C\u7AD9\u9644\u5C5E\u5019\u9009",category:"service",source:"W01 \u8F6E\u5ED3 \xB7 \u5C42\u6570\u53CA\u95E8\u7A97\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F",trialFloors:1,eavesH:5.19,area:187.8,center:[-412.73,107.25],dorm:null,span:0,northwest:!0},{id:"W01-0322",name:"\u6C14\u8C61\u7AD9\u5357\u4FA7 \xB7 \u7528\u9014\u5F85\u6838",category:"service",source:"W01-0322 \xB7 A01 \u5468\u8FB9\u5C40\u90E8\u9876\u677F \xB7 \u672A\u6807\u7528\u9014\uFF0C\u6682\u4F5C\u901A\u884C\u68DA\u67B6",trialFloors:null,eavesH:5.46,area:353.09,center:[-325.56,-223.63],dorm:null,span:87.42,southwest:{columnCount:6,clearanceH:4.71,projectionM2:440.5}},{id:"W01-0323",name:"\u6C14\u8C61\u7AD9",category:"observation",source:"W01 \u6807\u6CE8\u6C14\u8C61\u7AD9 \xB7 A01 \u4EE5\u4F4E\u5730\u7269\u4E3A\u4E3B \xB7 \u6682\u6309\u56F4\u5408\u89C2\u6D4B\u573A\uFF0C\u8BBE\u5907\u5E03\u7F6E\u63A8\u5B9A",trialFloors:null,eavesH:null,area:1349.74,center:[-325.56,-178.09],dorm:null,span:0,southwest:{enclosed:!0,instruments:"\u793A\u610F"}},{id:"W01-0324",name:"\u56FE\u6587\u4FE1\u606F\u4E2D\u5FC3\u53CA\u6821\u53F2\u9986",category:"reuse",source:"W01 \u56FE\u6587\u4FE1\u606F\u4E2D\u5FC3\u53CA\u6821\u53F2\u9986\u3002\u5854\u697C\u6CBF\u7528\u65E7\u7A3F\uFF0C\u5B66\u6D77\u8DEF\u7A7F\u884C\u636E\u56FE\u53CA A01 \u63A8\u5B9A\uFF0C\u51C0\u9AD8\u5F85\u6838\u3002",trialFloors:null,eavesH:null,area:9189.61,center:[-101.34,-60.08],dorm:null,span:369.61,forum:!0},{id:"W01-0398",name:"\u7B2C\u4E00\u81F3\u7B2C\u56DB\u6559\u5B66\u697C",category:"teaching",source:"W01 \xB7 I06 \u4E0E V06-F4 \u822A\u62CD \xB7 A01 \u8F85\u6838\uFF0CI04 \u6C34\u5EAD\u5BF9\u5E94\u3001\u95E8\u4F4D\u3001\u697C\u68AF\u53CA\u8FDE\u5ECA\u7EC6\u8282\u63A8\u5B9A",trialFloors:null,eavesH:null,area:17598.02,center:[103.7,-114.65],dorm:null,span:803.36,components:["\u7B2C\u4E00\u6559\u5B66\u697C \u5706\u5385","\u7B2C\u4E00\u6559\u5B66\u697C \u8FDE\u63A5\u7FFC","\u7B2C\u4E00\u6559\u5B66\u697C \u4E3B\u697C","\u7B2C\u4E00\u6559\u5B66\u697C \u4F4E\u7FFC","\u4E00\u6559\u81F3\u4E8C\u6559\u8FDE\u5ECA","\u7B2C\u4E8C\u6559\u5B66\u697C \u4E3B\u697C","\u7B2C\u4E8C\u6559\u5B66\u697C \u4F4E\u7FFC","\u4E8C\u6559\u81F3\u4E09\u6559\u8FDE\u5ECA","\u7B2C\u4E09\u6559\u5B66\u697C \u897F\u5317\u7FFC","\u7B2C\u4E09\u6559\u5B66\u697C \u8FDE\u63A5\u7FFC","\u7B2C\u4E09\u6559\u5B66\u697C \u4E1C\u5357\u7FFC","\u4E09\u6559\u81F3\u56DB\u6559\u8FDE\u5ECA","\u7B2C\u56DB\u6559\u5B66\u697C \u897F\u5317\u7FFC","\u7B2C\u56DB\u6559\u5B66\u697C \u8FDE\u63A5\u7FFC","\u7B2C\u56DB\u6559\u5B66\u697C \u4E1C\u5357\u7FFC"]},{id:"W01-0443",name:"\u6CF5\u7AD9",category:"service",source:"W01 \u6CF5\u7AD9\u8F6E\u5ED3 \xB7 \u5355\u5C42\u9AD8\u5EA6\u3001\u5377\u95F8\u548C\u901A\u98CE\u6784\u9020\u63A8\u5B9A",trialFloors:1,eavesH:5.12,area:179.91,center:[-305.67,-778.93],dorm:null,span:0,wetland:!0},{id:"W01-0949",name:"\u98CE\u96E8\u64CD\u573A",category:"sport",source:"W01 \u8F6E\u5ED3 \xB7 A01 \u5C4B\u9762\u53C2\u8003 \xB7 \u5F00\u53E3\u4E0E\u7403\u573A\u5E03\u5C40\u63A8\u5B9A",trialFloors:1,eavesH:10.88,area:6096.25,center:[25.08,-706.19],dorm:null,span:0,rainHall:{ridgeH:14.49,doorsEN:[[82.175,-676.9849999999998],[-23.094999999999995,-699.0249999999999]]}},{id:"W01-0950",name:"\u5FEB\u9012\u4E2D\u5FC3",category:"service",source:"W01 950\u3001951 \u53E0\u5408 \xB7 \u5165\u53E3\u548C\u67DC\u53F0\u63A8\u5B9A",trialFloors:1,eavesH:5.64,area:506.85,center:[-6.68,-753.54],dorm:null,span:0,mail:{doorEN:[-19.645,-754.8225],symbols:[950,951]}},{id:"W01-0952",name:"\u4E2D\u56FD\u90AE\u653F \xB7 \u7F51\u70B9\u4F4D\u7F6E\u5F85\u6838",category:"service",source:"W01 \u4E2D\u56FD\u90AE\u653F\u6807\u8BC6 \xB7 \u95E8\u4F4D\u4E0E\u9AD8\u5EA6\u63A8\u5B9A",trialFloors:1,eavesH:5.11,area:327.1,center:[-71.31,-759.02],dorm:null,span:0,mail:{doorEN:[-56.25,-759.02],symbols:[952]}},{id:"W01-1067",name:"\u6C34\u751F\u751F\u7269\u79D1\u7814\u697C",category:"research",source:"W01-1067 \xB7 \u6821\u65B9\u56DB\u671F\u65B9\u6848\u5730\u4E0A\u516B\u5C42 \xB7 \u6CE2\u5F62\u906E\u9633\u4E0E\u5929\u7A97\u6309\u6548\u679C\u56FE\u63A8\u5B9A",trialFloors:8,eavesH:34.55,area:3228.5,center:[-32.14,485.3],dorm:null,span:0,academic:{ref:"https://hqc.shou.edu.cn/2023/1218/c9781a324966/page.htm",doorsEN:[[-70.3256989031722,476.9325569223047],[-36.132262340063924,505.5560120444018]],upperM2:3103.55,modelTopM:37.01,floorsConfirmed:!0,doorsAndRoof:"\u63A8\u5B9A\uFF0C\u9650\u5BA4\u5916"}},{id:"W01-1068",name:"\u6D77\u6D0B\u4FE1\u606F\u5DE5\u7A0B\u5927\u697C",category:"research",source:"W01-1068 \xB7 \u6821\u65B9\u56DB\u671F\u65B9\u6848\u5730\u4E0A\u4E5D\u5C42 \xB7 \u7AEF\u5854\u3001\u7070\u767D\u7A97\u5899\u548C\u5C4B\u9876\u6309\u6548\u679C\u56FE\u63A8\u5B9A",trialFloors:9,eavesH:37.9,area:2949.16,center:[-440.62,-299.69],dorm:null,span:0,southwest:{scheme:"https://hqc.shou.edu.cn/2023/1218/c9781a324966/page.htm",entrance:[-433.40999999999997,-307.14750000000004],roofMaxH:44.06}},{id:"W01-1069",name:"\u6D77\u6D0B\u4FE1\u606F\u5DE5\u7A0B\u5927\u697C \xB7 \u897F\u5317\u7FFC",category:"research",source:"W01-1069 \xB7 \u56DB\u671F\u6548\u679C\u56FE\u4F4E\u7FFC\u63A8\u5B9A \xB7 \u4FDD\u7559\u539F\u56FE\u5C4B\u9762\uFF0C\u9000\u8BA9\u5408\u5DDD\u8DEF\u652F\u8DEF",trialFloors:3,eavesH:13.72,area:1673.57,center:[-433.45,-256.13],dorm:null,span:.9,southwest:{scheme:"https://hqc.shou.edu.cn/2023/1218/c9781a324966/page.htm",entrance:[-413.66,-237.8725],roofMaxH:15.59}},{id:"W01-1071",name:"\u4E8C\u53F7\u95E8\u897F\u4FA7 \xB7 \u7528\u9014\u5F85\u6838",category:"service",source:"W01 \u7B2C1071\u53F7\u5706\u89D2\u8F6E\u5ED3 \xB7 \u9644\u5C5E\u5019\u9009\uFF0C\u5355\u5C42\u3001\u5916\u89C2\u548C\u5165\u53E3\u63A8\u5B9A\uFF0C\u672A\u6838\u5B9E\u7528\u9014",trialFloors:1,eavesH:4.28,area:715.95,center:[-177.94,432.7],dorm:null,span:0,northside:!0,doorEN:[-174.83999999999997,425.935],northwest:!0},{id:"IMG52-HUM",name:"\u6587\u79D1\u5927\u697C",category:"research",source:"W01 \u5D4C\u56FE 52 \xB7 \u6587\u79D1\u5927\u697C\u53CA\u7B2C\u4E8C\u56FE\u4E66\u9986\u5730\u4E0A\u4E5D\u5C42 \xB7 \u5357\u4FA7\u95E8\u5ECA\u4E0E\u5C4B\u9876\u82B1\u56ED\u6309\u65B9\u6848\u63A8\u5B9A",trialFloors:9,eavesH:38.08,area:4234.19,center:[78.19,437.08],dorm:null,span:0,academic:{ref:"https://www.shou.edu.cn/2021/1229/c790a299753/page.htm",doorsEN:[[78.49000000000001,404.41]],upperM2:1753.43,modelTopM:42.58,floorsConfirmed:!0,doorsAndRoof:"\u63A8\u5B9A\uFF0C\u9650\u5BA4\u5916"}},{id:"IMG52-MT",name:"\u6D77\u6D0B\u79D1\u6280\u697C",category:"research",source:"W01 \u5D4C\u56FE 52 \xB7 \u6821\u65B9\u65B9\u6848\u9AD8 54.60 \u7C73 \xB7 L \u5F62\u4E3B\u697C\u4E0E\u7EFF\u9876\u88D9\u623F\uFF0C\u7A97\u5C42\u63A8\u5B9A",trialFloors:11,eavesH:49.74,area:5786.26,center:[-18.89,421.45],dorm:null,span:0,academic:{ref:"https://www.shou.edu.cn/_t4/2017/1120/c147a215563/page.htm",doorsEN:[[-25.99469385584173,387.28546192489256],[-54.74477002152591,400.2885281799531]],upperM2:3180.68,modelTopM:54.6,floorsConfirmed:!1,doorsAndRoof:"\u63A8\u5B9A\uFF0C\u9650\u5BA4\u5916"}},{id:"IMG52-MTS",name:"\u79D1\u6280\u697C\u9644\u5C5E\u5019\u9009",category:"service",source:"W01 \u5D4C\u56FE 52 \u72EC\u7ACB\u5C0F\u8F6E\u5ED3 \xB7 \u9644\u5C5E\u5019\u9009\uFF0C\u5355\u5C42\u3001\u5916\u89C2\u548C\u5165\u53E3\u63A8\u5B9A\uFF0C\u672A\u6838\u5B9E\u7528\u9014",trialFloors:1,eavesH:4.6,area:319.63,center:[26.61,368.76],dorm:null,span:0,northside:!0,doorEN:[16.682499999999997,366.86],academic:{ref:null,doorsEN:[[16.682499999999997,366.86]],upperM2:null,modelTopM:5.06,floorsConfirmed:!1,doorsAndRoof:"\u63A8\u5B9A\uFF0C\u9650\u5BA4\u5916"}},{id:"IMG966-1",name:"B\u533A\u5B66\u751F\u516C\u5BD3 14\u53F7",category:"dorm",source:"W01 \u5D4C\u56FE959\u3001960\u3001966 \u53EF\u89C1\u50CF\u7D20\u5E76\u96C6\uFF0C\u53CC\u51F8\u90E8\u6309\u697C\u68AF\u7A97\u63A8\u5B9A\uFF0C\u5C42\u6570\u53CA\u5165\u53E3\u5F85\u6838",trialFloors:6,eavesH:19.55,area:770.64,center:[-223.26,388.89],dorm:{zone:"B",numbers:[14]},span:0,housing:{block:15,arrival:"\u7B2C15\u5C0F\u533A \xB7 \u5317\u5165\u53E3",mainFloorsH:6,lowNumber:null,lowFloorsH:null,mainM2:770.64,lowM2:0}},{id:"IMG970-1",name:"\u9F99\u821F\u7801\u5934",category:"quay",source:"W01 tile 970 \xB7 \u4E24\u5757\u56FE\u5F62\uFF0C\u5E73\u53F0\u4E0E\u68DA\u67B6\u4E3A\u63A8\u5B9A",trialFloors:null,eavesH:null,area:1266.62,center:[-418.25,-542.52],dorm:null,span:0},{id:"IMG970-3",name:"A\u533A\u5B66\u751F\u516C\u5BD3 101\u53F7",category:"dorm",source:"W01 \u5D4C\u56FE 970 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:11,eavesH:34.76,area:383.34,center:[-278.37,-566.18],dorm:{zone:"A",numbers:[101]},span:0,housing:{block:16,highFloorsH:11,highM2:383.34,lowNumber:null,lowFloorsH:null,lowM2:0}},{id:"IMG970-4",name:"A\u533A\u5B66\u751F\u516C\u5BD3 102\u2013103\u53F7",category:"dorm",source:"W01 \u5D4C\u56FE 970 \xB7 A01 \u9AD8\u4F4E\u5173\u7CFB \xB7 \u95E8\u4F4D\u5C42\u6570\u63A8\u5B9A",trialFloors:null,eavesH:null,area:581.82,center:[-267.88,-534.73],dorm:{zone:"A",numbers:[102,103]},span:0,housing:{block:16,highFloorsH:11,highM2:375.41,lowNumber:103,lowFloorsH:1,lowM2:206.42}},{id:"IMG971-5",name:"\u5171\u4EAB\u533A \xB7 \u5357\u7AEF",category:"shared",source:"W01 \u5D4C\u56FE 971 \xB7 \u5E95\u5EA7\u6309\u603B\u56FE\u63CF\u7EBF\uFF0C\u9000\u53F0\u3001\u95E8\u4F4D\u4E0E\u5916\u89C2\u63A8\u5B9A",trialFloors:null,eavesH:null,area:844.26,center:[168.49,-590.59],dorm:null,span:0,street:{doorsEN:[[162.925,-580.3425],[153.42999999999998,-613.01]],highM2:534.29,floorsH:[2,3],wallFitM2:55.78}},{id:"IMG971-10",name:"\u5171\u4EAB\u533A \xB7 \u5357\u6BB5\u6298\u697C",category:"shared",source:"W01 \u5D4C\u56FE 971 \xB7 \u5E95\u5EA7\u6309\u603B\u56FE\u63CF\u7EBF\uFF0C\u9000\u53F0\u3001\u95E8\u4F4D\u4E0E\u5916\u89C2\u63A8\u5B9A",trialFloors:null,eavesH:null,area:638.39,center:[229.12,-536.46],dorm:null,span:0,street:{doorsEN:[[213.0475,-538.9975],[245.92000000000002,-533.795]],highM2:254.05,floorsH:[2,3],wallFitM2:54.74}},{id:"IMG971-12",name:"\u5171\u4EAB\u533A \xB7 \u5317\u6BB5\u6298\u697C",category:"shared",source:"W01 \u5D4C\u56FE 971 \xB7 \u5E95\u5EA7\u6309\u603B\u56FE\u63CF\u7EBF\uFF0C\u9000\u53F0\u3001\u95E8\u4F4D\u4E0E\u5916\u89C2\u63A8\u5B9A",trialFloors:null,eavesH:null,area:576.28,center:[274.75,-494.21],dorm:null,span:0,street:{doorsEN:[[278.3825,-479.17749999999995],[269.3975,-511.33500000000004]],highM2:185.04,floorsH:[2,3],wallFitM2:59.73}},{id:"IMG971-13",name:"\u5171\u4EAB\u533A \xB7 \u5317\u7AEF",category:"shared",source:"W01 \u5D4C\u56FE 971 \xB7 \u5E95\u5EA7\u6309\u603B\u56FE\u63CF\u7EBF\uFF0C\u9000\u53F0\u3001\u95E8\u4F4D\u4E0E\u5916\u89C2\u63A8\u5B9A",trialFloors:null,eavesH:null,area:593.75,center:[314.05,-456.72],dorm:null,span:0,street:{doorsEN:[[298.49,-457.435],[318.60249999999996,-462.33500000000004]],highM2:361.89,floorsH:[2,3],wallFitM2:40.15}},{id:"IMG1051-1",name:"B\u533A\u5B66\u751F\u516C\u5BD3 17\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 \u6821\u65B9\u56DB\u671F\u516C\u5BD310\u5C42\u3001\u5BBF\u820D\u5C42\u9AD83.9\u7C73 \xB7 \u697C\u53F7\u5BF9\u5E94\u3001\u5E95\u5C42\u53CA\u697C\u68AF\u4F4D\u7F6E\u63A8\u5B9A",trialFloors:10,eavesH:39.55,area:955.94,center:[-386.33,157.17],dorm:{zone:"B",numbers:[17]},span:0,phaseFour:{standardM:3.9,groundH:4.45,source:"https://xxgk.shou.edu.cn/2025/1030/c8097a347692/page.htm"},housing:{block:null,arrival:"B17\u53F7 \xB7 \u5317\u95E8\u5385",mainFloorsH:10,lowNumber:null,lowFloorsH:null,mainM2:955.94,lowM2:0}},{id:"IMG1052-1",name:"B\u533A\u5B66\u751F\u516C\u5BD3 18\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 \u6821\u65B9\u56DB\u671F\u516C\u5BD310\u5C42\u3001\u5BBF\u820D\u5C42\u9AD83.9\u7C73 \xB7 \u697C\u53F7\u5BF9\u5E94\u3001\u5E95\u5C42\u53CA\u697C\u68AF\u4F4D\u7F6E\u63A8\u5B9A",trialFloors:10,eavesH:39.55,area:960.15,center:[-338.25,215.16],dorm:{zone:"B",numbers:[18]},span:0,phaseFour:{standardM:3.9,groundH:4.45,source:"https://xxgk.shou.edu.cn/2025/1030/c8097a347692/page.htm"},housing:{block:null,arrival:"B18\u53F7 \xB7 \u5317\u95E8\u5385",mainFloorsH:10,lowNumber:null,lowFloorsH:null,mainM2:960.15,lowM2:0}},{id:"IMG1053-1",name:"B\u533A\u5B66\u751F\u516C\u5BD3 16\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 \u6821\u65B9\u56DB\u671F\u516C\u5BD310\u5C42\u3001\u5BBF\u820D\u5C42\u9AD83.9\u7C73 \xB7 \u697C\u53F7\u5BF9\u5E94\u3001\u5E95\u5C42\u53CA\u697C\u68AF\u4F4D\u7F6E\u63A8\u5B9A",trialFloors:10,eavesH:39.55,area:955.94,center:[-412.46,200.66],dorm:{zone:"B",numbers:[16]},span:0,phaseFour:{standardM:3.9,groundH:4.45,source:"https://xxgk.shou.edu.cn/2025/1030/c8097a347692/page.htm"},housing:{block:null,arrival:"B16\u53F7 \xB7 \u5317\u95E8\u5385",mainFloorsH:10,lowNumber:null,lowFloorsH:null,mainM2:955.94,lowM2:0}},{id:"IMG1054-1",name:"B\u533A\u5B66\u751F\u516C\u5BD3 15\u53F7",category:"dorm",source:"W01 \u8F6E\u5ED3 \xB7 \u6821\u65B9\u56DB\u671F\u516C\u5BD310\u5C42\u3001\u5BBF\u820D\u5C42\u9AD83.9\u7C73 \xB7 \u697C\u53F7\u5BF9\u5E94\u3001\u5E95\u5C42\u53CA\u697C\u68AF\u4F4D\u7F6E\u63A8\u5B9A",trialFloors:10,eavesH:39.55,area:955.89,center:[-455.95,245.37],dorm:{zone:"B",numbers:[15]},span:0,phaseFour:{standardM:3.9,groundH:4.45,source:"https://xxgk.shou.edu.cn/2025/1030/c8097a347692/page.htm"},housing:{block:null,arrival:"B15\u53F7 \xB7 \u5357\u95E8\u5385",mainFloorsH:10,lowNumber:null,lowFloorsH:null,mainM2:955.89,lowM2:0}},{id:"IMG1055-1",name:"B\u533A\u5B66\u751F\u516C\u5BD3 20\u53F7",category:"dorm",source:"W01 \u5C0F\u578B\u56FE\u7B26 \xB7 \u7528\u9014\u3001\u95E8\u4F4D\u4E0E\u4F53\u91CF\u5F85\u6838",trialFloors:2,eavesH:7.59,area:249.83,center:[-351.75,186.47],dorm:{zone:"B",numbers:[20]},span:0,housing:{block:null,arrival:"B20\u53F7 \xB7 \u659C\u5411\u524D\u5EAD",mainFloorsH:2,lowNumber:null,lowFloorsH:null,mainM2:249.83,lowM2:0}},{id:"IMG1056-1",name:"B\u533A\u5B66\u751F\u516C\u5BD3 19\u53F7",category:"dorm",source:"W01 \u5C0F\u578B\u56FE\u7B26 \xB7 \u7528\u9014\u3001\u95E8\u4F4D\u4E0E\u4F53\u91CF\u5F85\u6838",trialFloors:2,eavesH:7.59,area:217.85,center:[-367.13,241.02],dorm:{zone:"B",numbers:[19]},span:0,housing:{block:null,arrival:"B19\u53F7 \xB7 \u897F\u4FA7",mainFloorsH:2,lowNumber:null,lowFloorsH:null,mainM2:217.85,lowM2:0}},{id:"IMG1057-1",name:"B\u533A\u9644\u5C5E\u5019\u9009",category:"service",source:"W01 \u5D4C\u56FE 1057 \xB7 \u9644\u5C5E\u5019\u9009\uFF0C\u5355\u5C42\u3001\u5916\u89C2\u548C\u5165\u53E3\u63A8\u5B9A\uFF0C\u672A\u6838\u5B9E\u7528\u9014",trialFloors:1,eavesH:4.45,area:301.89,center:[-424.97,273.48],dorm:null,span:0,northside:!0,doorEN:[-424.97249999999997,267.05]},{id:"IMG969-2",name:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",category:"service",source:"W01 \u5D4C\u56FE 969 \u539F\u59CB\u7070\u5757\u62DF\u5408 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5916\u666F\uFF0C\u5C42\u9AD8\u548C\u95E8\u4F4D\u5F85\u6838",trialFloors:1,eavesH:4.68,area:175.5,center:[-608.33,-279.86],dorm:null,span:0,southwest:{entrance:[-604.145,-284.065],maskIndex:2}},{id:"IMG969-3",name:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",category:"service",source:"W01 \u5D4C\u56FE 969 \u539F\u59CB\u7070\u5757\u62DF\u5408 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5916\u666F\uFF0C\u5C42\u9AD8\u548C\u95E8\u4F4D\u5F85\u6838",trialFloors:2,eavesH:8.7,area:515.43,center:[-607.63,-309.04],dorm:null,span:0,southwest:{entrance:[-597.9225,-299.27750000000003],maskIndex:3}},{id:"IMG969-4",name:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",category:"service",source:"W01 \u5D4C\u56FE 969 \u539F\u59CB\u7070\u5757\u62DF\u5408 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5916\u666F\uFF0C\u5C42\u9AD8\u548C\u95E8\u4F4D\u5F85\u6838",trialFloors:1,eavesH:6.43,area:728.41,center:[-583.43,-318.76],dorm:null,span:0,southwest:{entrance:[-577.8725,-324.355],maskIndex:4}},{id:"IMG969-5",name:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",category:"service",source:"W01 \u5D4C\u56FE 969 \u539F\u59CB\u7070\u5757\u62DF\u5408 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5916\u666F\uFF0C\u5C42\u9AD8\u548C\u95E8\u4F4D\u5F85\u6838",trialFloors:3,eavesH:13.049999999999999,area:1018.11,center:[-565.9,-253.91],dorm:null,span:0,southwest:{entrance:[-558.4975,-248.9025],maskIndex:5}},{id:"IMG969-6",name:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",category:"service",source:"W01 \u5D4C\u56FE 969 \u539F\u59CB\u7070\u5757\u62DF\u5408 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5916\u666F\uFF0C\u5C42\u9AD8\u548C\u95E8\u4F4D\u5F85\u6838",trialFloors:1,eavesH:6.43,area:542.81,center:[-542.64,-277.78],dorm:null,span:0,southwest:{entrance:[-537.08,-283.37],maskIndex:6}},{id:"IMG969-7",name:"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730",category:"service",source:"W01 \u5D4C\u56FE 969 \u539F\u59CB\u7070\u5757\u62DF\u5408 \xB7 \u5B9E\u8BAD\u57FA\u5730\u5916\u666F\uFF0C\u5C42\u9AD8\u548C\u95E8\u4F4D\u5F85\u6838",trialFloors:1,eavesH:4.68,area:175.5,center:[-517.75,-251.38],dorm:null,span:0,southwest:{entrance:[-513.575,-255.58499999999998],maskIndex:7}},{id:"IMG971-AUX",name:"\u5171\u4EAB\u533A \xB7 \u5317\u4FA7\u9644\u5C5E\u5019\u9009",category:"shared",source:"W01 \u5D4C\u56FE 971 \u72EC\u7ACB\u7070\u8272\u56FE\u5F62 \xB7 \u7528\u9014\u4E0E\u9AD8\u5EA6\u5F85\u6838",trialFloors:1,eavesH:3.83,area:40.39,center:[306.88,-438.94],dorm:null,span:0},{id:"IMG973-1",name:"\u5B66\u672F\u6587\u5316\u4E2D\u5FC3 \xB7 \u6D77\u5267\u573A",category:"theatre",source:"W01 \u5D4C\u56FE 973 \xB7 \u6D77\u5267\u573A \xB7 \u4EC5\u4E00\u5C42\u6B65\u884C\uFF0C\u53C2\u7167\u5B9E\u666F\u53CA\u65BD\u5DE5\u8D44\u6599\uFF0C\u5EA7\u4F4D\u6392\u5E03\u63A8\u5B9A",trialFloors:2,eavesH:null,area:2558.2,center:[261.96,77.95],dorm:null,span:0,theatre:{seatCounts:[640,282],roofLevels:[18.5,22.1],upperAccess:!1}},{id:"POOL",name:"\u5BA4\u5185\u6E38\u6CF3\u9986",category:"sport",source:"W01 \u56FE\u5F62 527 \xB7 \u6821\u65B9\u516C\u544A\u6C60\u957F\u5BBD\u3001\u5E73\u5747\u6C34\u6DF1\u548C\u6CF3\u9053\u6570 \xB7 \u95E8\u4F4D\u63A8\u5B9A",trialFloors:null,eavesH:16.16,area:1485.85,center:[467.73,-69.3],dorm:null,span:0,eastSport:{poolSizeM:[50,21],lanes:8,roofM2:1761.73,walkIn:!0}},{id:"WEST",name:"\u897F\u770B\u53F0 \xB7 \u7B2C\u516D\u6559\u5B66\u697C\u3001\u6821\u56ED\u7269\u4E1A\u529E\u516C\u5BA4\u53CA\u95E8\u8BCA\u90E8",category:"stand",source:"\u6821\u56FE\u53CA\u6821\u65B9\u8FD0\u52A8\u4F1A\u7167\u7247\u3002\u5EA7\u5E2D\u6309\u6A21\u578B\u5E03\u7F6E\uFF0C\u901A\u9053\u3001\u53F0\u9636\u4E0E\u6807\u9AD8\u63A8\u5B9A\u3002\u7B2C\u516D\u6559\u5B66\u697C\u3001\u7269\u4E1A\u548C\u95E8\u8BCA\u90E8\u5206\u533A\u5F85\u6838\u3002",trialFloors:null,eavesH:15.29,area:3331.74,center:[309.55,-266.07],dorm:null,span:0,terrace:!0,stand:{pdfDrawing:21,rowsH:30,aislesH:10,orientation:"\u671D\u4E1C",seatModels:3355,sectorDoors:6,entrancesH:["\u95E8\u8BCA\u90E8","\u7B2C\u516D\u6559\u5B66\u697C","\u6821\u56ED\u7269\u4E1A\u529E\u516C\u5BA4"],passageH:2.828,flightSteps:21,note:"\u6A21\u578B\u5EA7\u6905\u4E0D\u4EE3\u8868\u573A\u9986\u5BB9\u91CF\u3002\u5916\u4FA7\u4E24\u5217\u68AF\u6BB5\u53EF\u6B65\u884C\uFF0C\u5E2D\u95F4\u51FA\u5165\u53E3\u548C\u697C\u5185\u4EC5\u5C55\u793A\u5916\u89C2\u3002"}},{id:"EAST",name:"\u4E1C\u770B\u53F0",category:"stand",source:"\u6821\u56FE\u53CA\u6821\u65B9\u8FD0\u52A8\u4F1A\u7167\u7247\u3002\u5EA7\u5E2D\u6309\u6A21\u578B\u5E03\u7F6E\uFF0C\u901A\u9053\u3001\u53F0\u9636\u4E0E\u6807\u9AD8\u63A8\u5B9A\u3002\u4E1C\u770B\u53F0\u80CC\u9762\u7528\u9014\u5F85\u6838\u3002",trialFloors:null,eavesH:12.33,area:1949.76,center:[437.9,-266],dorm:null,span:0,terrace:!0,stand:{pdfDrawing:319,rowsH:23,aislesH:7,orientation:"\u671D\u897F",seatModels:1927,sectorDoors:3,entrancesH:[],passageH:2.588,flightSteps:21,note:"\u6A21\u578B\u5EA7\u6905\u4E0D\u4EE3\u8868\u573A\u9986\u5BB9\u91CF\u3002\u5916\u4FA7\u4E24\u5217\u68AF\u6BB5\u53EF\u6B65\u884C\uFF0C\u5E2D\u95F4\u51FA\u5165\u53E3\u548C\u697C\u5185\u4EC5\u5C55\u793A\u5916\u89C2\u3002"}}];var ct={day:{label:"\u6674\u6717\u65E5\u666F",bg:13952240,fogColor:11784422,fogDensity:38e-5,exposure:1,sunPos:[-640,820,520],sunColor:16773852,sunIntensity:2.55,hemiSky:13691135,hemiGround:7241324,hemiIntensity:.96,skyTop:[.031,.143,.49],skyMid:[.115,.376,.765],skyHorizon:[.54,.73,.9],cloudBright:[1,.99,.97],cloudDark:[.38,.53,.73],cloudCover:.48,sunGlow:[1,.94,.8],waterColor:1259607,waterSunColor:16774108,waterReflMix:.76,waterBase:[.007,.032,.06],dusk:0,envIntensity:1.02},dusk:{label:"\u665A\u971E\u66AE\u8272",bg:3090488,fogColor:5389386,fogDensity:72e-5,exposure:.93,sunPos:[-980,175,-520],sunColor:16744520,sunIntensity:1.12,hemiSky:8086920,hemiGround:1581100,hemiIntensity:.62,skyTop:[.042,.055,.133],skyMid:[.29,.112,.172],skyHorizon:[.555,.17,.115],cloudBright:[1,.33,.097],cloudDark:[.106,.065,.119],cloudCover:.64,sunGlow:[1,.48,.22],waterColor:1580844,waterSunColor:16749656,waterReflMix:.7,waterBase:[.012,.009,.018],dusk:1,envIntensity:1.18},overcast:{label:"\u6C5F\u5357\u9634\u5929",bg:12963284,fogColor:13029334,fogDensity:68e-5,exposure:.94,sunPos:[-420,960,440],sunColor:15791352,sunIntensity:1.25,hemiSky:14082024,hemiGround:6582374,hemiIntensity:1.48,skyTop:[.5,.58,.66],skyMid:[.67,.72,.78],skyHorizon:[.8,.84,.87],cloudBright:[.9,.92,.95],cloudDark:[.6,.65,.71],cloudCover:.78,sunGlow:[.92,.94,.97],waterColor:3165012,waterSunColor:14871280,waterReflMix:.68,waterBase:[.018,.038,.046],dusk:0,envIntensity:.92}},Po=[{id:"v04f3",label:"\u5BF9\u6807 V04-F3 \xB7 \u66AE\u8272\u56FE\u6587\u4E0E\u660E\u6E56",weather:"dusk",pos:[-72,64,228],target:[-112,22,68],fov:48,note:"\u5BF9\u6807 V04-F3 (20.233s) \u56FE\u6587\u5854\u697C\u3001\u5F27\u5F62\u88D9\u623F\u3001\u660E\u6E56\u5012\u5F71\u4E0E\u6696\u7A97\u66AE\u8272\uFF08\u76F8\u673A\u4F4D\u4E3A\u8FD1\u4F3C\u4F30\u8BA1\uFF09"},{id:"v04f4",label:"\u5BF9\u6807 V04-F4 \xB7 \u56FE\u6587\u9876\u51A0\u8FD1\u666F",weather:"dusk",pos:[2,71,157],target:[-92.5,56,80],fov:34.5,note:"\u5BF9\u6807 V04-F4 (30.367s) \u9876\u51A0\u659C\u73BB\u7483\u3001\u5916\u6311\u6846\u67B6\u4E0E\u7ACB\u9762\u7A97\u5E26\uFF08\u76F8\u673A\u4F4D\u4E3A\u8FD1\u4F3C\u4F30\u8BA1\uFF09"},{id:"v04f1",label:"\u5BF9\u6807 V04-F1 \xB7 \u6559\u5B66\u697C\u7FA4\u671B\u56FE\u6587\u66AE\u8272",weather:"dusk",pos:[-115,42,295],target:[-102,20,62],fov:46,note:"\u5BF9\u6807 V04-F1 (1.600s) \u524D\u666F\u6559\u5B66/\u5B9E\u9A8C\u5C4B\u9876\u3001\u56FE\u6587\u5854\u697C\u4E0E\u660E\u6E56\u524D\u540E\u5C42\u6B21\uFF08\u76F8\u673A\u4F4D\u4E3A\u8FD1\u4F3C\u4F30\u8BA1\uFF09"},{id:"i05",label:"\u5BF9\u6807 I05 \xB7 \u822A\u62CD\u56FE\u6587\u4E0E\u4E2D\u592E\u5E7F\u573A",weather:"overcast",pos:[86,58,-46],target:[-88,16,54],fov:45,note:"\u5BF9\u6807 I05 \u822A\u62CD\u6784\u56FE\uFF1A\u4E2D\u592E\u53CC\u5E7F\u573A\u3001\u56FE\u6587\u4E3B\u697C\u3001\u5317\u7FFC\u73BB\u7483\u5165\u53E3\u4E0E\u6CB3\u5CB8\u6811\u5E26"},{id:"i26",label:"\u5BF9\u6807 I26 \xB7 \u6674\u7A7A\u5168\u6821\u5168\u666F",weather:"day",pos:[-198,145,-565],target:[-95,42,70],fov:40,note:"I26 \u6674\u5929\u822A\u62CD \xB7 \u5DE6\u4FA7\u955C\u6E56\uFF0C\u4E2D\u592E\u56FE\u6587\uFF0C\u53F3\u4FA7\u660E\u6E56 \xB7 \u673A\u4F4D\u63A8\u5B9A"},{id:"i23",label:"\u5BF9\u6807 I23 \xB7 \u534A\u6708\u6865\u4FEF\u89C6",weather:"day",pos:[-6,27,-43],target:[34,0,-73],fov:38,note:"I23 \u534A\u6708\u6865 \xB7 \u5CB8\u7EBF\u4E0E\u6865\u5934\u7EFF\u5730 \xB7 \u673A\u4F4D\u63A8\u5B9A"},{id:"i25",label:"\u5BF9\u6807 I25 \xB7 \u534A\u6708\u6865\u6C34\u9762",weather:"day",pos:[2,4.25,-44],target:[48,-2.25,-89],fov:41,note:"I25 \u4ECE\u955C\u6E56\u770B\u534A\u6708\u6865 \xB7 \u6865\u680F\u4E0E\u5012\u5F71 \xB7 \u673A\u4F4D\u63A8\u5B9A"}];function Ki(s,e,t){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967295}function pn(s,e,t,n){let i=s*t,r=e*t,a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,u=l*l*(3-2*l),h=c*c*(3-2*c),d=(a%t+t)%t,f=(d+1)%t,g=(o%t+t)%t,x=(g+1)%t,m=Ki(d,g,n),p=Ki(f,g,n),w=Ki(d,x,n),S=Ki(f,x,n);return m+(p-m)*u+(w-m)*h+(m-p-w+S)*u*h}function Ur(s,e,t){let n=new Uint8Array(s*s*4);for(let r=0;r<s;r++){let a=r/s;for(let o=0;o<s;o++){let l=o/s,[c,u,h,d]=e(l,a,o,r,s),f=(r*s+o)*4;n[f]=Math.max(0,Math.min(255,c)),n[f+1]=Math.max(0,Math.min(255,u)),n[f+2]=Math.max(0,Math.min(255,h)),n[f+3]=Math.max(0,Math.min(255,d))}}let i=new Jn(n,s,s,Qt);return i.wrapS=i.wrapT=xn,i.magFilter=Ct,i.minFilter=jt,i.anisotropy=Math.min(8,t||4),i.generateMipmaps=!0,i.needsUpdate=!0,i}function td(s){let e=s.capabilities.getMaxAnisotropy(),t=128,n=Ur(t,(l,c,u,h,d)=>{let f=pn(l,c,8,11),g=pn(l,c,24,23),x=pn(l,c,64,37),m=l*4%1,p=c*8%1,w=m<.025||m>.975?.8:1,S=p<.032||p>.968?.78:1,M=Ki(Math.floor(l*4),Math.floor(c*8),71),C=(.9+.14*f+.06*g+.04*x)*(.95+.08*M)*Math.min(w,S),E=.65+.25*(1-g)+(w<1||S<1?.12:0),P=Math.round(C*224),F=Math.round(E*255);return[P,P,P,F]},e),i=Ur(t,(l,c)=>{let u=pn(l,c,6,41),h=pn(l,c,24,53),d=pn(l,c,96,67),f=.86+.14*u+.08*h+.12*(d-.5),g=.72+.22*(1-u)+.08*d,x=Math.round(f*232);return[x,x,x,Math.round(g*255)]},e),r=Ur(t,(l,c)=>{let u=pn(l,c,5,83),h=pn(l,c,18,97),d=pn(l,c,72,113),f=.86+.22*u+.08*(d-.5),g=.9+.18*h+.1*(d-.5),x=.82+.16*u+.06*(h-.5);return[Math.round(f*228),Math.round(g*232),Math.round(x*220),235]},e),a=Ur(256,(l,c)=>{let u=pn(l,c,7,131),h=pn(l,c,22,149),d=pn(l,c,82,163),f=l*38,g=c*38,x=Math.floor(f),m=Math.floor(g),p=Ki(x,m,202)*Math.PI*2,w=Math.cos(p),S=Math.sin(p),M=f-x-.5,C=g-m-.5,E=(M*w+C*S)*2.1,P=(C*w-M*S)*4.7,F=Math.max(0,1-E*E-P*P),b=Math.sign(P)*Math.sqrt(F);return[(.49+(u-.5)*.86+(h-.5)*.62+(d-.5)*.55)*255,128+110*(b*S+d-.5),128+110*(b*w+h-.5),255*Math.sqrt(F)]},4),o=Ur(t,(l,c)=>{let u=.5+.5*Math.sin(l*Math.PI*32),h=c*16%1<.08?.82:1,d=pn(l,c,10,179),f=(.86+.13*u+.08*d)*h,g=Math.round(f*230);return[g,g,g,Math.round((.46+.24*(1-u))*255)]},e);return{facade:n,road:i,grass:r,foliage:a,roof:o}}function nd(s){let t=document.createElement("canvas");t.width=t.height=2048;let n=t.getContext("2d",{alpha:!1});n.fillStyle="#fff",n.beginPath();for(let r of s){let{index:a,attributes:{position:o}}=r.geometry;for(let l=0;l<a.count;l+=3){for(let c=0;c<3;c++){let u=a.getX(l+c),h=o.getX(u)+2048/2,d=o.getZ(u)+2048/2;c===0?n.moveTo(h,d):n.lineTo(h,d)}n.closePath()}}n.filter="blur(1.12px)",n.fill();let i=new As(t);return i.flipY=!1,i.generateMipmaps=!1,i.minFilter=Ct,i}function id(){let s={canopy:[],bough:[],willow:[],reed:[]},e={grove:0,elm:0,fruit:0,willowHeads:0,willowTrails:0,shrubs:0,bankTufts:0,northReeds:0},t=new Map,n=[],i=[],r=50527541,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=(f,g,x,m,p,w,S,M)=>{s[f].push([g,x,m,p,w,S,M,a()*6.283185,a()])};function l(f,g,x,m){for(let p=0;p<x.length;p+=3){let w=3*(g+x[p]),S=3*(g+x[p+1]),M=3*(g+x[p+2]),C=f[w],E=f[w+2],P=f[S]-C,F=f[S+2]-E,b=f[M]-C,y=f[M+2]-E,D=Math.floor(Math.abs(P*y-F*b)*(m?.63:.16)+a());for(let O=0;O<D;O++){let k=a(),X=a();k+X>1&&(k=1-k,X=1-X);let H=C+k*P+X*b,V=E+k*F+X*y,J=Math.sin(.25*H+.11*V)+.72*Math.sin(.38*V-.24*H)+.43*Math.cos(.87*H+.74*V);if(J<.24+a()*.72)continue;let G=(.27+.44*a())*(.63+.36*J);n.push({x:H,y:m?G*.5-.025:G*.4,z:V,h:G,waterline:m})}}}function c(){let f=new Map;for(let g of n){let x=Math.floor(g.x/4)*1024+Math.floor(g.z/4);f.has(x)||f.set(x,[]),f.get(x).push(g)}for(let{P:g,base:x,idx:m}of i)for(let p=0;p<m.length;p+=3){let w=3*(x+m[p]),S=3*(x+m[p+1]),M=3*(x+m[p+2]);if(g[w+1]<.02||g[w+1]>1.9)continue;let C=g[w],E=g[w+2],P=g[S],F=g[S+2],b=g[M],y=g[M+2],D=(P-C)*(y-E)-(F-E)*(b-C);if(Math.abs(D)<.01)continue;let O=Math.sign(D),k=Math.hypot(P-C,F-E),X=Math.hypot(b-P,y-F),H=Math.hypot(C-b,E-y),V=Math.floor((Math.max(C,P,b)+2)/4),J=Math.floor((Math.max(E,F,y)+2)/4);for(let G=Math.floor((Math.min(C,P,b)-2)/4);G<=V;G++)for(let ee=Math.floor((Math.min(E,F,y)-2)/4);ee<=J;ee++){let oe=f.get(G*1024+ee);if(oe)for(let pe of oe){if(pe.blocked)continue;let{x:Ce,z:Xe,h:tt}=pe,Ze=.09+tt*(pe.waterline?.71:1.12);O*((P-C)*(Xe-E)-(F-E)*(Ce-C))>=-Ze*k&&O*((b-P)*(Xe-F)-(y-F)*(Ce-P))>=-Ze*X&&O*((C-b)*(Xe-y)-(E-y)*(Ce-b))>=-Ze*H&&(pe.blocked=!0)}}}for(let{x:g,y:x,z:m,h:p,waterline:w,blocked:S}of n)S||(w?o("reed",g,x,m,p*.62,p*.54,p*.62,1):o("bough",g,x,m,p*.89,p*.62,p*.86,.82),e.bankTufts++);e.excluded=n.length-e.bankTufts,n.length=i.length=0}function u(f,g,x,m){let p=f.material.name,w=f.geometry.index.array,S=f.parent?.userData.name||f.userData.name||f.name;if(p==="Shore"&&S.includes("Bank | gravel")){l(g,x,w,!0);return}if(!m){(/^(paving|road)$/.test(f.material.userData.__enhancedKind)||/Deck|Timber|Board|Slat|FmPale|FmEdge|WLGrit|MrTan/.test(p))&&i.push({P:g,base:x,idx:w});return}if(S.includes("\u6C34\u751F\u690D\u7269\u5E26")&&/^WL(Reed|Stem|Shrub|Anth)$/.test(p)){m.fill(1,x,x+f.geometry.attributes.position.count);for(let b=0;b<w.length;b+=3){let y=3*(x+w[b]),D=3*(x+w[b+1]),O=3*(x+w[b+2]),k=(g[y]+g[D])/2,X=(g[y+2]+g[D+2])/2,H=g[O+1]-g[y+1];H>.1&&a()<.52&&n.push({x:k,y:g[y+1]+.47*H,z:X,h:H,waterline:!0})}return}if(/^MrRush2?$/.test(p)){if(p==="MrRush")for(let b=0;b<w.length;b+=3){let y=3*(x+w[b]),D=3*(x+w[b+1]),O=3*(x+w[b+2]),k=(g[O+1]-g[y+1])/2;o("reed",(g[y]+g[D])/2,g[y+1]+k,g[y+2],k*.55,k*1.08,k*.55,.86),e.northReeds++}m.fill(1,x,x+f.geometry.attributes.position.count);return}if(p==="Tree9"&&S.includes("Bank | planting")){l(g,x,w,!1);return}let M=S.includes("\u955C\u6E56\u5317\u5CB8\u67F3\u6811")&&/^(JhOlive|JhGrass|Elm3?)$/.test(p)?"mirror":/^Elm\d?$/.test(p)?"elm":/^Tree\d$/.test(p)&&S.includes("Grove ")?"grove":/^(HCLeaf|HCTip|HCDeep|HCReed|Tree2)$/.test(p)&&S.includes("\u6768\u67F3")?"river":/^(Orch|Peach)(Leaf|Green|Deep|Lime|Tip|Gold)$/.test(p)?"fruit":/^(Holly|Myrtle|Laurel|Privet)$/.test(p)?"shrubs":null;if(!M)return;let C=M==="river"||M==="fruit",E=C?M+"|"+S:f;t.has(E)||t.set(E,{type:M,weld:C,size:0,items:[]});let P=t.get(E),F=f.geometry.attributes.position.count;P.items.push({P:g,base:x,idx:w,mask:m,count:F,start:P.size}),P.size+=F}function h({type:f,weld:g,size:x,items:m}){let p=new Int32Array(x),w=new Map,S=g?new Map:null;function M(E){for(;p[E]!==E;)p[E]=p[p[E]],E=p[E];return E}for(let{P:E,base:P,count:F,start:b,idx:y}of m){for(let D=0;D<F;D++){let O=b+D;if(p[O]=O,!g)continue;let k=(P+D)*3,X=(Math.round(E[k]*1e3)*2097152+Math.round(E[k+2]*1e3))*2048+Math.round(E[k+1]*100),H=S.get(X);H===void 0?S.set(X,O):p[O]=H}for(let D=0;D<y.length;D+=3){let O=M(b+y[D]);p[M(b+y[D+1])]=O,p[M(b+y[D+2])]=O}}for(let{P:E,base:P,count:F,start:b}of m)for(let y=0;y<F;y++){let D=(P+y)*3,O=E[D],k=E[D+1],X=E[D+2],H=M(b+y),V=w.get(H);V?(V[0]=Math.min(V[0],O),V[1]=Math.min(V[1],k),V[2]=Math.min(V[2],X),V[3]=Math.max(V[3],O),V[4]=Math.max(V[4],k),V[5]=Math.max(V[5],X),V[6]++):w.set(H,[O,k,X,O,k,X,1])}let C=new Uint8Array(x);for(let[E,[P,F,b,y,D,O,k]]of w){let X=(y+P)/2,H=(D+F)/2,V=(O+b)/2,J=(y-P)/2,G=(D-F)/2,ee=(O-b)/2;if(f==="mirror"&&k===4&&F>1&&G>.12){o("willow",X,H,V,.42,G*1.26,.42,1),e.willowTrails++,C[E]=1;continue}k<=4||G<.1||J<.05||ee<.05||Math.max(J,ee)>9||(f==="river"?H<1.1?(o("bough",X,H,V,J,G,ee,.86),e.shrubs++):G>Math.max(J,ee)*1.39?(o("willow",X,H,V,Math.max(.48,J*1.96),G*1.12,Math.max(.48,ee*1.96),1.04),e.willowTrails++):(o("bough",X,H,V,J,G,ee,1.09),e.willowHeads++):(o(f==="grove"?"canopy":"bough",X,H,V,J,G,ee,f==="fruit"?1.12:1),e[f==="mirror"?"elm":f]++),C[E]=1)}for(let{mask:E,base:P,count:F,start:b}of m)for(let y=0;y<F;y++)E[P+y]=C[M(b+y)]}function d(f,g){let x=performance.now();c();for(let p of t.values())h(p);t.clear();let m=new dn;m.name="Perspective planting",m.visible=!1,e.instances=0,e.batches=0,e.layers={};for(let[p,w]of Object.entries(s)){if(!w.length)continue;let S=f_(p,w,g,a);m.add(S),e.instances+=w.length,e.batches++,e.layers[p]={instances:w.length,triangles:S.geometry.index.count/3*w.length},w.length=0}return f.add(m),e.initMs=performance.now()-x,{stats:e,group:m}}return{collect:u,finish:d}}function d_(s,e){let t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d");n.lineCap="round",n.lineJoin="round";let i=s==="willow",r=s==="reed",a=(u,h)=>"rgb("+[u*(.52+.21*h),u,u*(.54-.23*h)].map(Math.round).join(",")+")";function o(u,h,d,f,g,x){n.strokeStyle=x,n.lineWidth=g,n.beginPath(),n.moveTo(u,h),n.lineTo(d,f),n.stroke()}function l(u,h,d,f,g,x){let m=Math.cos(d),p=Math.sin(d),w=e(),S=e()*.5-.25;n.setTransform(m,p,-p,m,u,h);let M=(C,E)=>{n.beginPath(),n.moveTo(0,0);for(let P=1;P<12;P++){let F=P/12,b=(P%2?1:.84)*Math.sin(F*Math.PI)*(1.1-.24*F);n.lineTo(f*F,g*(C*b+S*F))}n.lineTo(f,S*g),n.closePath(),n.fillStyle=a(x*E,w),n.fill()};M(-1,1),M(1,.66+.27*e()),o(0,0,f*.86,S*g*.86,.6,a(x*1.15,1)),n.resetTransform()}if(r)for(let u=0;u<110;u++){let h=512+(e()-.5)*295,d=999-e()*49,f=(e()-.5)*673,g=(350+e()*571)*(1-59e-5*Math.abs(f)),x=4+e()*10,m=78+e()*91;if(n.fillStyle=a(m,.85),n.beginPath(),n.moveTo(h-x,d),n.quadraticCurveTo(h+.16*f,d-.96*g,h+f,d-g),n.quadraticCurveTo(h+.16*f+1.55*x,d-.91*g,h+x,d),n.fill(),u%16===0){let p=f*.44,w=h+p,S=65+e()*247;o(h,d,w,S,3.2,"#807549");for(let M=0;M<46;M++){let C=e();o(w+C*p*.13,S+C*102,w+C*p*.13+(e()-.5)*C*62,S+C*102-e()*34,2.5,"#cfac6b")}}}else if(i)for(let u=0;u<15;u++){let h=(e()-.5)*702,d=545+e()*422,f=e()*99-49,g=512+.22*h,x=30;for(let m=1;m<=37;m++){let p=m/37,w=512+h*(1-.78*Math.exp(-6*p))+f*Math.sin(p*5)+e()*9,S=30+p*d;o(g,x,w,S,4.5-3.6*p,"#685d32");let M=m%2?-1:1;l(w,S,1.57+M*(.42+e()*.84),33+62*e(),3+e()*6,80+97*e()),g=w,x=S}}else{let h=function(d,f,g,x,m){let p=(e()-.5)*.77,w=99+e()*38;for(let S=1;S<=7;S++){let M=g+p*S/7+(e()-.5)*.26,C=d+Math.cos(M)*x/7,E=f+Math.sin(M)*x/7;if(o(d,f,C,E,(m*3.3+2.6)*(1-.64*S/7),m?"#554730":"#645733"),m&&S>=2)h(C,E,M+(S%2?-1:1)*(.39+e()*.97),x*(.38+e()*.28),m-1);else if(!m||S>4){let P=(u?24:29)*(1+e()*.89);l(C,E,M+(S%2?-1:1)*(.52+e()),P,P*(.13+e()*.13),w*(.51+e()*.86)),S===7&&l(C,E,M-.1,P*1.13,P*.17,w*1.24)}d=C,f=E}},u=s==="canopy";for(let d=0;d<5;d++)h(504,777,-1.56+(d-2)*.47+(e()-.5)*.23,319+e()*135,2)}let c=new As(t);return c.premultiplyAlpha=!0,c}function f_(s,e,t,n){let i=s==="willow"||s==="reed",r=s==="canopy",a=i?3:r?42:17,o=[],l=[],c=[],u=[];for(let p=0;p<a;p++){let w=p<Math.round(a*.26),S=Math.round(a*.26),M=i?0:1-2*((w?p:p-S)+.5)/(w?S:a-S),C=p*2.399963+n()*.33,E=i?.25:(w?.31:.73)*(.8+.39*n()),P=E*Math.sqrt(1-M*M),F=i?1.95:(r?1.14:1.47)*(.85+.38*n())*(w?1.2:1),b=(Ki(p,a,309)*2-1)*.94;for(let[D,O]of[[0,0],[1,0],[1,1],[0,1]])o.push(P*Math.cos(C),E*M,P*Math.sin(C)),l.push(D,O),u.push(F,b,p%2?1:-1);let y=p*4;c.push(y,y+1,y+2,y,y+2,y+3)}let h=new Pt;h.setIndex(c),h.setAttribute("position",new wt(o,3)),h.setAttribute("uv",new wt(l,2)),h.setAttribute("variation",new wt(u,3));let d=new Xt({uniforms:{...Wi.clone(ce.fog),uSpray:{value:d_(s,n)},uDusk:t.uDusk,uSunDir:t.uSunDir,uCloud:t.uCloud},defines:i?{PENDANT:1}:{},side:qt,fog:!0,alphaToCoverage:!0,vertexShader:`
      #include <fog_pars_vertex>
      uniform vec3 uSunDir;
      uniform float uCloud;
      uniform float uDusk;
      attribute vec3 variation;
      varying vec2 vUv;
      varying vec3 vLight;
      void main(){
        vec3 origin=instanceMatrix[3].xyz;
        vec3 spread=mat3(instanceMatrix)*position;
        vec4 mvPosition=viewMatrix*vec4(origin+spread,1.);
        vec2 q=uv-.5;
        q.x*=variation.z;
        float width=length(instanceMatrix[0].xyz),height=length(instanceMatrix[1].xyz);
        #ifdef PENDANT
          vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
          mvPosition.xyz+=variation.x*(vec3(q.x*width,0.,0.)+up*q.y*height);
        #else
          vec2 radial=(mat3(viewMatrix)*spread).xy;
          float roll=atan(-radial.x,radial.y)+variation.y+4.*(instanceColor.b-1.);
          vec2 axis=vec2(cos(roll),sin(roll));
          float size=.35*width+.35*length(instanceMatrix[2].xyz)+.3*height;
          mvPosition.xy+=mat2(axis,vec2(-axis.y,axis.x))*q*size*variation.x;
        #endif
        gl_Position=projectionMatrix*mvPosition;
        vUv=uv;
        vec3 normal=normalize(spread+vec3(0.,.16*height,0.));
        float sun=max(0.,dot(normal,uSunDir));
        float ambient=.29+.27*(position.y+.6);
        float light=mix(ambient+.73*sun,.56+position.y*.25+.19*sun,uCloud);
        #ifdef PENDANT
          light*=.69+.57*uv.y;
        #else
          light*=.77+.32*length(position)+.12*uv.y;
        #endif
        vec3 twilight=vec3(.27,.19,.28)+vec3(.56,.16,.052)*sun;
        vLight=instanceColor*light*mix(vec3(1.),twilight,uDusk);
        #include <fog_vertex>
      }`,fragmentShader:Or(`
      #include <fog_pars_fragment>
      uniform sampler2D uSpray;
      varying vec2 vUv;
      varying vec3 vLight;
      void main(){
        vec4 tex=texture2D(uSpray,vUv);
        float edge=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));
        float opacity=tex.a*smoothstep(0.,.067,edge);
        float threshold=mix(.32,.135,smoothstep(25.,240.,vFogDepth));
        float feather=clamp(fwidth(opacity)*.47,.045,.21);
        float coverage=smoothstep(threshold-feather,threshold+feather,opacity);
        if(coverage<.06)discard;
        vec3 albedo=tex.rgb/max(.045,tex.a);
        gl_FragColor=vec4(albedo*albedo*vLight,coverage);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`)}),f=new Ni(h,d,e.length);f.name="Planting / "+s,f.frustumCulled=!1;let g=new Le,x=new N,m=new Se;return e.forEach(([p,w,S,M,C,E,P,F,b],y)=>{g.makeRotationY(F).scale(x.set(M,C,E)).setPosition(p,w,S),f.setMatrixAt(y,g);let D=P*(.69+.54*n());f.setColorAt(y,m.setRGB(D*(.79+.42*b),D*(.88+.1*b),D*(1.39-.46*b)))}),f}function sd(s=""){let e=s.trim(),t=e.toLowerCase();return/^(lake|canal|pool|swimwater|ctpool)$/i.test(e)?"water":/interiorwarm|r11 amber|r7 warm inset|web info lit room|ww_h_interior(?!dark)/i.test(e)?"warmGlass":/^(fmlamp|axlamp|colllamp|hclamp|jhlamp|mrlamp|swimlamp|halllight|nlight|eewarm|nwamber|wlsun)$/i.test(e)||/lamp$/i.test(e)?"lamp":/glass|glaz|pane|window|skylight|curtain/i.test(t)||/^(blue|axsky|diningsky|labsky|mrsky|stdsky|wlsky|wltint)$/i.test(e)?"glass":/^(tree\d|elm\d?|orch(leaf|green|deep|lime|tip|gold|reed\d?|moss|rye|bed)|peach(tip|leaf|green|deep)|r6 foliage(?: \d+)?|hedge|holly|laurel|myrtle|privet|lime|fm(leaf|green|bush)|hc(leaf|tip|reed|deep)|ct(leaf|hedge|frond)|coll(leaf|green|flower)|axleaf|nwleaf|seleaf|stdleaf|wlshrub|wlreed|wlstem|wlanth|mrgrass|mrlime|mrrush2?|eegrass|wet(blade|green|sedge|tip|iris)|jh(grass|olive|claret|shadow)|gatebloom)$/i.test(e)?"foliage":/^(lawn|meadow|turf2?|base|web land|orchbase|orchgrass|axground)$/i.test(e)?"lawn":/^(road|web road|eeway|northedge|wetporous)$/i.test(e)?"road":/^(track|gymrun|wetred)$/i.test(e)?"track":/roof|slate|ridge/i.test(t)&&!/glass/i.test(t)?"roof":/iron|rail|steel|metal|bronze|brass|copper|anodised|mullion|hallbar|hallframe|orchbar|orchpin|shipmetal/i.test(t)?"metal":/pav|walk|path|plaza|deck|apron|quartz|slab|grit|step|border|porch|floor|paver|inlay|seam|joint|kerb/i.test(t)?"paving":/island damp ground|wetrim|quaydeep|bark|stem|trunk|twig|timber|wood|oak|walnut|slat|plank|brown|bench|seat|soil|mulch|shore|sand|dry|dust|clay/i.test(t)?"woodSoil":/wall|stone|brick|pale|light|ivory|cream|ash|buff|chalk|granite|limestone|mineral|coping|eave|sill|band|trim|cap|edge|dorm|pearl|rose|white|grey|dark|shadow|recess|reveal|cavity|frame|facade|body|clinic|bone|sand|tan|wine|red/i.test(t)?"facade":"default"}function Or(s){return s.replace("#include <fog_fragment>",`#include <fog_fragment>
    #if defined(USE_FOG) && defined(FOG_EXP2)
      if (fogDensity > 0.0) {
        float farHaze = smoothstep(540.0, 1160.0, vFogDepth);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, farHaze * 0.98);
      }
    #endif`)}function rd(s,e,t,n){if(!s||!s.isMeshStandardMaterial||s.userData.__enhancedKind)return;s.userData.__enhancedKind=e,e==="glass"?(s.roughness=.09,s.metalness=.16,s.envMapIntensity=1.75):e==="warmGlass"?(s.roughness=.11,s.metalness=.12,s.envMapIntensity=1.45):e==="metal"?(s.roughness=Math.min(s.roughness,.36),s.metalness=Math.max(s.metalness,.58),s.envMapIntensity=1.35):e==="roof"?(s.roughness=.56,s.metalness=.06,s.envMapIntensity=.9):e==="foliage"?(s.roughness=.84,s.metalness=0,s.envMapIntensity=.55):e==="lawn"?(s.roughness=.92,s.metalness=0,s.envMapIntensity=.38):e==="road"||e==="paving"||e==="track"?(s.roughness=e==="paving"?.76:.84,s.metalness=.02,s.envMapIntensity=.65):e==="facade"?(s.roughness=.78,s.metalness=.03,s.envMapIntensity=.75):e==="lamp"?(s.roughness=.25,s.metalness=.05):s.envMapIntensity=.7;let i=/^(shore|soil|.*soil|.*stone|coping|quaydeep|wetrim|r6 island damp ground)$/i.test(s.name);if(s.userData.shore=i,e==="water"||e==="default"){s.onBeforeCompile=a=>{a.fragmentShader=Or(a.fragmentShader)};return}let r=e==="facade"?t.facade:e==="road"||e==="paving"||e==="track"?t.road:e==="lawn"?t.grass:e==="foliage"?t.foliage:e==="roof"?t.roof:null;s.customProgramCacheKey=()=>"shou-pbr-"+e+(i?"-shore":""),s.onBeforeCompile=a=>{a.fragmentShader=Or(a.fragmentShader),i&&(a.uniforms.uBank={value:t.bankMask}),e==="foliage"&&(a.uniforms.uCanopy=n.uCanopy,a.vertexShader=`attribute float crownProxy;
uniform float uCanopy;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
         if(uCanopy*crownProxy>.5)transformed=vec3(0.);`)),a.uniforms.uDusk=n.uDusk,a.uniforms.uSunDir=n.uSunDir,a.uniforms.uTime=n.uTime,r&&(a.uniforms.uDetailTex={value:r}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vShouWPos;
        varying vec3 vShouWNorm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 shouWp = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          shouWp = instanceMatrix * shouWp;
        #endif
        shouWp = modelMatrix * shouWp;
        vShouWPos = shouWp.xyz;
        vShouWNorm = normalize( mat3( modelMatrix ) * objectNormal );`);let o=`
      #include <common>
      varying vec3 vShouWPos;
      varying vec3 vShouWNorm;
      uniform float uDusk;
      uniform vec3 uSunDir;
      uniform float uTime;
      ${i?"uniform sampler2D uBank;":""}
      ${r?"uniform sampler2D uDetailTex;":""}
      float shouHash(vec2 p){
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      ${r?`vec4 shouBoxSample(sampler2D t, vec3 wp, vec3 wn, float scale){
              vec3 an = abs(wn);
              vec2 uv = (an.y > an.x && an.y > an.z) ? wp.xz : (an.x > an.z ? wp.zy : wp.xy);
              return texture2D(t, uv * scale);
            }`:""}
    `,l="",c="",u="";if(e==="facade")l=`
        vec4 shouDet = shouBoxSample(uDetailTex, vShouWPos, vShouWNorm, 0.14);
        float macro = 0.94 + 0.10 * sin(vShouWPos.x * 0.037) * cos(vShouWPos.z * 0.041);
        float plinthAO = mix(0.84, 1.0, smoothstep(0.0, 1.6, vShouWPos.y));
        diffuseColor.rgb *= mix(vec3(1.0), shouDet.rgb * 1.12, 0.60) * macro * plinthAO;
      `,c="roughnessFactor = clamp(roughnessFactor * (0.82 + 0.34 * shouDet.a), 0.35, 0.96);";else if(e==="road"||e==="paving"||e==="track"){let h=e==="road"?.18:e==="track"?.45:.22,d=e==="paving"?.5:.42;l=`
        vec4 shouDet = texture2D(uDetailTex, vShouWPos.xz * ${h.toFixed(2)});
        float patchVar = 0.93 + 0.12 * sin(vShouWPos.x * 0.025 + vShouWPos.z * 0.019) * cos(vShouWPos.z * 0.028);
        diffuseColor.rgb *= mix(vec3(1.0), shouDet.rgb * 1.10, ${d.toFixed(2)}) * patchVar;
      `,c="roughnessFactor = clamp(roughnessFactor * (0.85 + 0.30 * shouDet.a), 0.45, 0.97);"}else e==="lawn"?l=`
        vec4 g1 = texture2D(uDetailTex, vShouWPos.xz * 0.075);
        float sunPatch = 0.88 + 0.16 * sin(vShouWPos.x * 0.017) * cos(vShouWPos.z * 0.021);
        diffuseColor.rgb *= g1.rgb * 1.08 * sunPatch;
      `:e==="foliage"?l=`
        vec3 crownN = normalize(vShouWNorm);
        vec4 lf = shouBoxSample(uDetailTex, vShouWPos, crownN, 0.245);
        vec2 branchUV = vec2(vShouWPos.x + 0.64*vShouWPos.z, vShouWPos.y - 0.39*vShouWPos.z);
        vec4 shade = texture2D(uDetailTex, branchUV * 0.088);
        vec3 tint = mix(vec3(0.39, 0.59, 0.53), vec3(0.70, 0.79, 0.47), shade.r);
        float light = clamp(dot(crownN, uSunDir) * 0.55 + 0.45, 0.0, 1.0);
        float facing = abs(dot(crownN, normalize(cameraPosition - vShouWPos)));
        float rim = mix(0.49, 1.0, smoothstep(0.02, 0.50, facing+0.13*(lf.r-0.5)));
        float crownAO = mix(0.41, 1.05, smoothstep(-0.78, 0.94, crownN.y));
        float dapple = clamp(0.15 + lf.r*0.81 + shade.r*0.73 + lf.a*0.49, 0.33, 1.66);
        vec3 sss = vec3(0.022, 0.037, 0.006) * light*light * (1.0-0.8*uDusk);
        diffuseColor.rgb = (diffuseColor.rgb * tint + sss) * crownAO * dapple * rim;
      `:e==="roof"?l=`
        vec4 rf = shouBoxSample(uDetailTex, vShouWPos, vShouWNorm, 0.30);
        diffuseColor.rgb *= mix(vec3(1.0), rf.rgb * 1.08, 0.52);
      `:e==="glass"?(l=`
        vec2 winCell = vec2(floor((vShouWPos.x + vShouWPos.z) * 0.34), floor(vShouWPos.y * 0.28));
        float h = shouHash(winCell);
        bool upright = abs(vShouWNorm.y) < 0.45;
        float blind = upright ? (0.72 + 0.34 * h) : 0.83;
        diffuseColor.rgb *= blind * mix(1.0, 0.48, uDusk);
      `,u=`
        if (upright) {
        vec2 wCell = vec2(floor((vShouWPos.x + vShouWPos.z) * 0.34), floor(vShouWPos.y * 0.28));
        float wh = shouHash(wCell + vec2(7.3, 19.1));
        float row = shouHash(vec2(floor(wCell.x / 3.0), wCell.y));
        float thresh = mix(0.61, 0.81, smoothstep(10.0, 18.0, vShouWPos.y)) + 0.20*(row-0.5);
        float litMask = step(thresh, wh) * smoothstep(0.8, 2.0, vShouWPos.y);
        float cellGrad = 0.42 + 0.58 * fract(vShouWPos.y * 0.28);
        float temp = 0.70*row + 0.30*fract(wh*13.7);
        vec3 warmCol = mix(vec3(1.0, 0.57, 0.20), vec3(0.73, 0.89, 1.0), smoothstep(0.41, 0.77, temp));
        totalEmissiveRadiance += warmCol * litMask * cellGrad * uDusk * (0.50 + 0.51 * fract(wh * 7.1));
        } else {
          totalEmissiveRadiance = vec3(0.021, 0.010, 0.004) * uDusk;
        }
      `):e==="warmGlass"?(l="diffuseColor.rgb *= mix(1.0, 0.55, uDusk);",u=`
        if (abs(vShouWNorm.y) < 0.45) {
        vec2 wCell = vec2(floor((vShouWPos.x + vShouWPos.z) * 0.28), floor(vShouWPos.y * 0.26));
        float wh = shouHash(wCell + vec2(3.1, 11.7));
        float cellGrad = 0.52 + 0.48 * fract(vShouWPos.y * 0.26);
        vec3 warmCol = mix(vec3(1.0, 0.64, 0.24), vec3(1.0, 0.80, 0.46), wh);
        totalEmissiveRadiance += warmCol * cellGrad * uDusk * (0.82 + 0.35 * wh);
        } else {
          totalEmissiveRadiance = vec3(0.021, 0.010, 0.004) * uDusk;
        }
      `):e==="lamp"?u=`
        totalEmissiveRadiance += vec3(1.0, 0.74, 0.32) * (0.12 + 3.18 * uDusk);
      `:e==="woodSoil"&&(l=`
        float grain = 0.91 + 0.14 * sin(vShouWPos.x * 1.7 + vShouWPos.z * 1.3) * cos(vShouWPos.y * 2.1);
        diffuseColor.rgb *= grain;
      `);i&&(l+=`
        float contact = texture2D(uBank, vShouWPos.xz / 2048.0 + 0.5).r;
        float damp = smoothstep(0.04, 0.56, contact) * (1.0-smoothstep(-0.35, 0.38, vShouWPos.y));
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.55, 0.60, 0.64), damp);
      `,c+="roughnessFactor = mix(roughnessFactor, 0.34, damp);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",o),l&&(a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${l}`)),c&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${c}`)),e==="foliage"&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
         vec2 slope = 0.56*(lf.gb-0.5) + 0.28*(shade.gb-0.5);
         vec3 leafN = vec3(slope.x, slope.y, -0.57*slope.x + 0.83*slope.y);
         vec3 bend = mat3(viewMatrix) * leafN;
         normal = normalize(normal + bend - normal*dot(normal, bend));`)),u&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${u}`))},s.needsUpdate=!0}function ad(s){let e={uTop:{value:new N(...ct.day.skyTop)},uMid:{value:new N(...ct.day.skyMid)},uHorizon:{value:new N(...ct.day.skyHorizon)},uCloudBright:{value:new N(...ct.day.cloudBright)},uCloudDark:{value:new N(...ct.day.cloudDark)},uCloudCover:{value:ct.day.cloudCover},uDusk:{value:0},uSunDir:{value:new N(...ct.day.sunPos).normalize()},uSunGlow:{value:new N(...ct.day.sunGlow)},uTime:{value:0}},t=new Xt({side:zt,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec3 vDir;
      void main(){
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uCloudBright;
      uniform vec3 uCloudDark;
      uniform float uCloudCover;
      uniform float uDusk;
      uniform vec3 uSunDir;
      uniform vec3 uSunGlow;
      uniform float uTime;

      float hash(vec2 p){
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }
      float noise(vec2 p){
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p){
        float v = 0.0, a = 0.52;
        mat2 m = mat2(0.80, 0.60, -0.60, 0.80);
        for(int i = 0; i < 3; i++){
          v += a * noise(p);
          p = m * p * 2.04 + vec2(17.1, 31.7);
          a *= 0.48;
        }
        return v;
      }

      void main(){
        vec3 d = normalize(vDir);
        float y = clamp(d.y, -0.15, 1.0);
        // Atmospheric gradient
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.015, mix(0.155,0.235,uDusk), y));
        col = mix(col, uTop, smoothstep(0.13, 0.72, y));

        // Sun scattering & disc
        float sDot = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunGlow * (0.08 * pow(sDot, 6.0) + 0.34 * pow(sDot, 48.0) + 1.4 * pow(sDot, 420.0));

        // Layered procedural sky clouds visible even at low aerial elevation angles
        if(d.y > 0.004){
          vec2 uv = d.xz / (d.y + 0.075) * 1.64 + vec2(uTime * 0.004, uTime * 0.0018);
          vec2 wind = vec2(uv.x + uv.y*0.19, uv.y - uv.x*0.19);
          wind.x *= mix(1.0, 0.54, uDusk);
          float n1 = fbm(wind);
          float n2 = fbm(wind * 3.65 + vec2(n1 * 1.55, -n1 * 0.92));
          float cover = n1 * 0.76 + n2 * 0.37;
          float density = smoothstep(0.81 - 0.61*uCloudCover, 0.92 - 0.44*uCloudCover, cover);
          float fade = smoothstep(0.004, 0.063, d.y);
          float edge = 1.0 - smoothstep(0.30, 0.83, density);
          float rim = clamp(pow(sDot, 3.0)*0.39 + n2*0.7 + edge*0.29, 0.0, 1.0);
          vec3 cCol = mix(uCloudDark, uCloudBright, rim * (1.0-0.64*uDusk));
          // A thin gap between the cloud deck and horizon catches the last sunlight.
          float band = exp(-26.0*abs(y - 0.098 - (n1-0.5)*0.062));
          float glow = uDusk * band * (0.34+0.66*sDot) * fade;
          col += vec3(1.21,0.175,0.03)*glow * (0.72 + n2);
          cCol += vec3(1.38,0.28,0.055) * glow * (0.28 + edge + 0.4*n2);
          col = mix(col, cCol, density*fade*0.94);
        }

        // Soft haze near horizon to blend distant campus edge
        col = mix(uHorizon, col, smoothstep(-0.03, 0.04, d.y));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new vt(new Rs(2400,40,20),t);n.renderOrder=-2;let i=new zs(s);i.compileEquirectangularShader();let r=new Li,a=t.clone();a.uniforms=e,a.fragmentShader=a.fragmentShader.replace("#include <tonemapping_fragment>",""),r.add(new vt(new Rs(50,24,12),a));let o=null;function l(c){let u=i.fromScene(r,.025);o&&o.dispose(),o=u,c.environment=u.texture}return{skyMesh:n,skyUniforms:e,bakeEnvironment:l}}var Ge=s=>document.getElementById(s),ke=N,$i=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,zc=[["0159db99c908.bin",1904214,0,2102],["181058d4f90b.bin",1971310,2102,4580],["d2dcab19b494.bin",1999020,4580,7380],["43fd920e354f.bin",1868802,7380,9261],["b4d63104bb7e.bin",1865921,9261,11174],["c8ffdfb9b718.bin",1780560,11174,11678],["75533fc4d633.bin",2358366,11678,14379],["6025d2db929d.bin",3689748,14379,15773],["0448b1ba68cf.bin",4105265,15773,16716],["2b97c4625972.bin",4026338,16716,17353],["d12644e3a859.bin",5169491,17353,17574],["2e7f4e6f2909.bin",5062694,17574,18171],["caef64b4a19d.bin",3741343,18171,19729],["9d415cf977f0.bin",93770,-1,-1],["a311c8cf7b88.bin",711821,-2,-2]],od=zc.reduce((s,e)=>s+e[1],0),ld=new Map,Do=!1;function ud(s){Do=!0,Ge("loading").hidden=!1,Ge("status").textContent=s,Ge("retry").hidden=!1,Ge("meter").hidden=!0}function p_(s,e){if(Do)return;ld.set(s,e);let t=[...ld.values()].reduce((n,i)=>n+i,0);Ge("meter").value=t/od,Ge("status").textContent="\u6B63\u5728\u8F7D\u5165\u6821\u56ED  "+(t/1e6).toFixed(1)+" / "+(od/1e6).toFixed(1)+" MB"}async function cd([s,e]){for(let t=0;t<3;t++){if(Do)throw Error("cancelled");let n=new AbortController,i,r=()=>{clearTimeout(i),i=setTimeout(()=>n.abort(),35e3)};try{r();let a=await fetch("scene/"+s,{signal:n.signal,cache:t?"reload":"default"});if(!a.ok)throw Error("HTTP "+a.status);let o=a.body.getReader(),l=new Uint8Array(e),c=0;for(;;){let{value:u,done:h}=await o.read();if(h)break;r(),l.set(u,c),c+=u.length,p_(s,c)}if(c!==e)throw Error("incomplete");return await new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch{if(t===2)throw Error("\u4E0B\u8F7D\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u5E76\u91CD\u8BD5\u3002");await new Promise(o=>setTimeout(o,600*(1+t)))}finally{clearTimeout(i)}}}async function m_(){let s=zc.at(-1),e=JSON.parse(new TextDecoder().decode(await cd(s))),t=[],n=zc.slice(0,-1).reverse(),i;async function r(){for(;n.length;){let l=n.shift(),c=await cd(l);if(l[2]===-1){i=c;continue}let u=e.bufferViews[l[2]].byteOffset;for(let h=l[2];h<l[3];h++){let{byteOffset:d,byteLength:f}=e.bufferViews[h];if(t[h]=c.slice(d-u,d-u+f),t[h].byteLength!==f)throw Error("\u6A21\u578B\u6587\u4EF6\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u8BD5\u3002")}}}await Promise.all(Array.from({length:4},r)),Ge("status").textContent="\u6B63\u5728\u7ED8\u5236\u5EFA\u7B51\u548C\u6E56\u9762\u2026",await new Promise(l=>requestAnimationFrame(()=>requestAnimationFrame(l)));let a=new Ro;a.register(()=>({name:"SHOU_views",loadBufferView(l){return Promise.resolve(t[l])}}));let o=await a.parseAsync(e,"");return t.length=0,[o,i]}function g_(s){if(!s)return;let{info:e,ranges:t}=s.object.userData;if(!t)return e;let n=0,i=t.length;for(;n<i;){let r=n+i>>>1;s.faceIndex<t[r].end?i=r:n=r+1}return t[n]?.info}function __(s,e,t){let n=performance.now(),i=new Map,r=[],a=new Le,o=id(),l={sourceMeshes:e.length,sourceTriangles:0,mergedTriangles:0,pickableSources:0,water:{},singlePass:[],batches:0,standalone:0};s.updateMatrixWorld(!0);let c=d=>(d.index?.count??d.attributes.position.count)/3,u=d=>{d.matrixAutoUpdate=!1,t.add(d),r.push(d),l.mergedTriangles+=c(d.geometry)};for(let d of e){let f=d.material,g=d.geometry,x=f.userData.__enhancedKind,m=d;for(;m&&!m.userData.info;)m=m.parent;let p=m?.userData.info;if(p&&l.pickableSources++,l.sourceTriangles+=c(g),f.name==="HallCanopy"&&f.transparent&&f.side===qt&&(f.forceSinglePass=!0,l.singlePass.push({material:f.name,object:d.userData.name||d.name,triangles:c(g)})),x==="water"&&(l.water[f.name]=(l.water[f.name]||0)+1),x==="water"||f.transparent||f.map||f.emissiveIntensity!==1||f.emissive?.getHex()||!f.isMeshStandardMaterial||!g.index||g.attributes.color||g.attributes.uv||!g.attributes.normal||g.attributes.normal.normalized||g.attributes.position.normalized||Object.keys(g.attributes).length!==2||d.matrixWorld.determinant()<0){d.userData.info=p,d.matrix.copy(d.matrixWorld),u(d),l.standalone++;continue}g.boundingSphere||g.computeBoundingSphere();let w=g.boundingSphere.clone().applyMatrix4(d.matrixWorld),{x:S,z:M}=w.center,E=[w.radius>180?"wide":Math.round(S/245)+","+Math.round(M/245),x,f.userData.shore,f.type,f.side,f.roughness,f.metalness,f.envMapIntensity,f.flatShading,f.depthWrite,f.alphaTest,d.castShadow,d.receiveShadow,d.renderOrder].join("|");i.has(E)||i.set(E,[]),i.get(E).push({o:d,info:p})}let h=new Map;for(let[d,f]of i){let g=f[0].o,x=d.slice(d.indexOf("|")+1),m=h.get(x);m||(m=g.material.clone(),m.onBeforeCompile=g.material.onBeforeCompile,m.customProgramCacheKey=g.material.customProgramCacheKey,m.color.setRGB(1,1,1),m.vertexColors=!0,h.set(x,m));let p=0,w=0;for(let{o:J}of f)p+=J.geometry.attributes.position.count,w+=J.geometry.index.count;let S=new Float32Array(3*p),M=new Float32Array(3*p),C=new Float32Array(3*p),E=[],P=g.material.userData.__enhancedKind==="foliage"?new Uint8Array(p):null,F=p<65536?new Uint16Array(w):new Uint32Array(w),b=new Wt,y=new Wt,D=new We,O=new ke,k=0,X=0;for(let{o:J,info:G}of f){let{r:ee,g:oe,b:pe}=J.material.color,Ce=J.geometry,{position:Xe,normal:tt}=Ce.attributes,Ze=Ce.index.array;Ce.boundingBox||Ce.computeBoundingBox(),b.union(y.copy(Ce.boundingBox).applyMatrix4(J.matrixWorld));let $=k+3*Xe.count,Q=k/3;if(J.matrixWorld.equals(a)&&!Xe.isInterleavedBufferAttribute&&!tt.isInterleavedBufferAttribute)S.set(Xe.array,k),M.set(tt.array,k);else{D.getNormalMatrix(J.matrixWorld);for(let he=0;he<Xe.count;he++)O.fromBufferAttribute(Xe,he).applyMatrix4(J.matrixWorld).toArray(S,k+he*3),O.fromBufferAttribute(tt,he).applyNormalMatrix(D).toArray(M,k+he*3)}for(o.collect(J,S,Q,P);k<$;)C[k++]=ee,C[k++]=oe,C[k++]=pe;for(let he=0;he<Ze.length;he++)F[X++]=Q+Ze[he];E.length&&E.at(-1).info===G?E.at(-1).end=X/3:E.push({end:X/3,info:G})}if(X!==w||k!==C.length)throw Error("\u5408\u6279\u7D22\u5F15\u6216\u989C\u8272\u957F\u5EA6\u4E0D\u4E00\u81F4");let H=new Pt;H.setIndex(new dt(F,1)),H.setAttribute("position",new dt(S,3)),H.setAttribute("normal",new dt(M,3)),H.setAttribute("color",new dt(C,3)),P&&H.setAttribute("crownProxy",new dt(P,1)),H.boundingBox=b,H.boundingSphere=b.getBoundingSphere(new Gt);let V=new vt(H,m);V.userData.ranges=E,V.name=d,V.castShadow=g.castShadow,V.receiveShadow=g.receiveShadow,V.renderOrder=g.renderOrder,u(V),l.batches++}if(l.sourceTriangles!==l.mergedTriangles)throw Error("\u5408\u6279\u524D\u540E\u9762\u6570\u4E0D\u4E00\u81F4");return l.elapsedMs=performance.now()-n,{pick:r,stats:l,planting:o}}async function x_(){let s={entry:performance.now()};if(!window.DecompressionStream)throw Error("\u8BF7\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u6253\u5F00\uFF0C\u6216\u5148\u67E5\u770B\u6821\u56ED\u5168\u666F\u3002");s.decodeQueued=performance.now();let e=Ge("stage");e.addEventListener("webglcontextlost",A=>{A.preventDefault(),ud("\u56FE\u5F62\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u91CD\u8BD5\u3002")});let t=new To({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,$i?1.25:1.5)),t.toneMapping=Ua,t.toneMappingExposure=ct.day.exposure,t.outputColorSpace=At,t.shadowMap.enabled=!0,t.shadowMap.type=Ra,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let n=new Li,i=new ti(-990,990,540,-540,.2,7e3),r=new St(64,1,.12,2400),a=new St(48,1,.3,4200),o=new Nr(i,e);o.enableDamping=!0,o.dampingFactor=.16,o.screenSpacePanning=!1,o.minZoom=.66,o.maxZoom=65,o.minPolarAngle=.02,o.maxPolarAngle=1.43;let l=new Nr(a,e);l.enableDamping=!0,l.dampingFactor=.14,l.maxPolarAngle=1.54,l.minDistance=12,l.maxDistance=1600,l.enabled=!1;let c=!0,u=!1,h=!1,d="day",f=0,g=0,x=0,m=null,p=performance.now(),w=0,S=Ge("pad"),M=Ge("knob"),C=null,E=0,P=0;function F(A){if(C!==A.pointerId)return;let R=S.getBoundingClientRect(),_=A.clientX-R.left-R.width/2,j=A.clientY-R.top-R.height/2,le=R.width*.3,ye=Math.max(le,Math.hypot(_,j));E=_/ye,P=-j/ye,M.style.transform="translate("+E*le+"px,"+-P*le+"px)"}function b(){C=null,E=P=0,M.style.transform=""}S.addEventListener("pointerdown",A=>{C===null&&(C=A.pointerId,S.setPointerCapture(C),F(A))}),S.addEventListener("pointermove",F);for(let A of["pointerup","pointercancel","lostpointercapture"])S.addEventListener(A,R=>{C===R.pointerId&&b()});window.addEventListener("blur",b),document.addEventListener("visibilitychange",b);for(let A of document.querySelectorAll("nav button,#rail button,#close"))A.addEventListener("touchend",R=>{if(!R.cancelable||R.touches.length||R.changedTouches.length!==1)return;let _=R.changedTouches[0],j=A.getBoundingClientRect();_.clientX>=j.left&&_.clientX<=j.right&&_.clientY>=j.top&&_.clientY<=j.bottom&&(R.preventDefault(),A.click())},{passive:!1});let y=new Set,D=[],O=()=>u?r:h?a:i;o.addEventListener("change",()=>{c=!0}),l.addEventListener("change",()=>{c=!0}),n.background=new Se(ct.day.bg);let k=new lr(ct.day.fogColor,0);n.fog=k;let X=new vr(ct.day.hemiSky,ct.day.hemiGround,ct.day.hemiIntensity);n.add(X);let H=new Bi(ct.day.sunColor,ct.day.sunIntensity);H.position.set(...ct.day.sunPos),H.castShadow=!0,H.target.position.set(0,0,130),n.add(H,H.target),Object.assign(H.shadow.camera,{left:-920,right:920,top:900,bottom:-900,near:20,far:2600}),H.shadow.camera.updateProjectionMatrix();let V=$i?2048:4096;H.shadow.mapSize.set(V,V),H.shadow.normalBias=.28,H.shadow.bias=-7e-5;let J={uCanopy:{value:0},uCloud:{value:0},uDusk:{value:0},uSunDir:{value:H.position.clone().normalize()},uTime:{value:0}};s.context=performance.now();let G=td(t),ee=ad(t),oe=ee.skyMesh;oe.visible=!1,n.add(oe),ee.bakeEnvironment(n),s.sky=performance.now();let[pe,Ce]=await m_();s.assets=performance.now();let Xe=new Uint8Array(Ce);s.parsed=performance.now();let tt=[],Ze=new Set,$=new Map(Hc.map(A=>[A.id,A]));pe.scene.traverse(A=>{let R=A.userData.name||A.name,_=R.replace(/^GEO-/,"").split(" ")[0];if($.has(_)&&(A.userData.info=$.get(_)),/Gate 0[23] \|/.test(R)&&(A.userData.info={id:R.includes("Gate 02")?"W01-0402":"W01-0051",name:R.includes("Gate 02")?"\u4E8C\u53F7\u95E8 \xB7 \u5434\u6DDE\u8DEF":"\u4E09\u53F7\u95E8 \xB7 \u590D\u5174\u8DEF",northwest:!0,source:"\u6821\u56FE\u8DEF\u7AEF \xB7 \u95E8\u4F53\u548C\u9000\u8DDD\u63A8\u5B9A \xB7 \u5B9E\u9645\u901A\u884C\u72B6\u6001\u5F85\u6838"}),R.includes("West Lake |")&&(A.userData.info={id:"W01-0800",name:"\u660E\u6E56\u897F\u5CB8 \xB7 \u6EE8\u6C34\u6B65\u9053",westlabs:!0,source:"\u6CBF\u6E56\u6B65\u9053\u8DEF\u5F62\u636E\u6821\u56FE \xB7 \u6728\u5E73\u53F0\u3001\u5ECA\u67B6\u548C\u94FA\u88C5\u63A8\u5B9A"}),$.get(_)?.college){let le=R.match(/(食品|水产) ([ABC]) /),ye=_==="W01-0078"?"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662":"\u98DF\u54C1\u5B66\u9662";A.userData.info={...$.get(_),name:ye+(le?" "+le[2]+" \u697C":" \xB7 \u4E24\u7FFC\u8FDE\u5ECA")}}let j=R.match(/Gate 0([456]) \|/);if(j){let le=Number(j[1])-4;A.userData.info={id:["W01-0048","W01-0032","W01-0403"][le],name:["\u56DB\u53F7\u95E8 \xB7 \u98CE\u96E8\u64CD\u573A","\u4E94\u53F7\u95E8 \xB7 \u77E5\u884C\u8DEF","\u516D\u53F7\u95E8 \xB7 \u5065\u884C\u8DEF"][le],eastedge:!0,source:"W01 \u8DEF\u7AEF \xB7 \u95E8\u697C\u4E3A\u63A8\u5B9A \xB7 \u5B9E\u9645\u5F00\u653E\u60C5\u51B5\u5F85\u6838"}}if((R.includes("East Link | \u7AD9\u53F0\u8F66\u8F86")||R.includes("East Link | \u516C\u4EA4\u67A2\u7EBD"))&&(A.userData.info={id:"W01",name:"\u516D\u53F7\u95E8\u5916 \xB7 \u516C\u4EA4\u67A2\u7EBD",eastedge:!0,source:"\u6309\u56FE\u6807\u793A\u610F\u4F4D\u7F6E \xB7 \u8F66\u7AD9\u548C\u8F66\u8F86\u5916\u89C2\u63A8\u5B9A \xB7 \u65E0\u7EBF\u8DEF\u4FE1\u606F"}),R.includes("Gate 01 |")&&(A.userData.info={id:"W01-0052",name:"\u4E00\u53F7\u95E8 \xB7 \u6821\u540D\u77F3\u4E0E\u95E8\u697C",admin:!0,source:"\u6821\u65B9\u5386\u53F2\u7167\u7247 \xB7 \u6821\u540D\u5B57\u4F53\u8FD1\u4F3C \xB7 \u95E8\u4F4D\u548C\u5C3A\u5EA6\u63A8\u5B9A"}),_==="YZ206"&&(A.userData.info={id:"206",name:"\u4E2D\u56FD\u6E14\u653F206",category:"ship",source:"\u6821\u65B9\u516C\u5E03\u957F 41 \u7C73\u3001\u5BBD 7.2 \u7C73\uFF0C\u8239\u4F4D\u4E0E\u671D\u5411\u63A8\u5B9A"}),(_==="W01-0398"||_==="W01-0013")&&(A.userData.info={...$.get(_),name:R.split(" ")[1]}),R.includes("\u4E1C\u95E8\u5ECA H")&&_==="W01-0078"&&(A.userData.info={id:_,name:"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 B \u697C \xB7 \u4E1C\u95E8\u5ECA",detail:!0,source:"\u6821\u56FE\u5D4C\u56FE 961 \xB7 \u9876\u68DA\u7528\u9014\u4E0E\u95E8\u4F4D\u63A8\u5B9A"}),R.includes("1064 \u5317\u4FA7\u652F\u8DEF")&&(A.userData.info={id:"W01",name:"B19 \u5317\u4FA7\u652F\u8DEF",detail:!0,source:"\u5D4C\u56FE 1064 \u53EF\u89C1\u533A\u57DF \xB7 \u6811\u6C60\u548C\u6807\u7EBF\u63A8\u5B9A"}),R.includes("\u56FE\u6807\u5BF9\u5E94 H")&&(A.userData.info={id:_,name:R.includes("\u901A\u4FE1")?"\u901A\u4FE1\u670D\u52A1":"\u81EA\u52A9\u670D\u52A1",detail:!0,source:"\u6821\u56FE\u670D\u52A1\u56FE\u6807 \xB7 \u95E8\u4F4D\u53CA\u8BBE\u65BD\u4E3A\u793A\u610F\uFF0C\u672A\u6838\u5B9E\u8425\u4E1A\u72B6\u6001"}),R.includes("Northside |")&&(A.userData.info={id:"W01",name:R.split(" | ")[1].replace(" H",""),northside:!0,source:R.includes("\u56DB\u671F")?"\u6821\u65B9\u4ECB\u7ECD\u6709\u7403\u573A\u4E0E\u667E\u6652\u533A \xB7 \u5730\u70B9\u548C\u6570\u91CF\u63A8\u5B9A":"\u5916\u666F\u793A\u610F \xB7 \u8BBE\u65BD\u4E0E\u573A\u5730\u5E03\u7F6E\u5F85\u6838"}),R.includes("River |")&&(A.userData.info={id:"W01",name:R.split(" | ")[1].replace(" H",""),river:!0,source:R.includes("\u96C6\u7F8E")?"\u6821\u56FE 50 \u53F7\u9053\u8DEF \xB7 \u8DE8\u6C34\u4F4D\u7F6E\u6309\u603B\u56FE \xB7 \u6865\u540D\u53CA\u6865\u578B\u672A\u6838":R.includes("\u5357\u5F2F")?"\u6821\u56FE 434 \u53F7\u9053\u8DEF \xB7 \u4E24\u4FA7\u5CB8\u53E3\u5206\u5EFA \xB7 \u5730\u4E0B\u8FDE\u901A\u60C5\u51B5\u672A\u6838":"\u5408\u5DDD\u8DEF\u4E0E\u5B9E\u8BAD\u57FA\u5730\u6309\u603B\u56FE \xB7 \u8BBE\u65BD\u3001\u690D\u683D\u3001\u6807\u8BC6\u548C\u5916\u89C2\u63A8\u5B9A"}),R.includes("Wetland")&&(A.userData.info={id:"A01 \xB7 W01",name:"\u6D77\u7EF5\u57CE\u5E02\u793A\u8303\u56ED \xB7 "+R.split(" \xB7 ").pop().replace(" H",""),wetland:!0,source:"\u603B\u56FE\u56ED\u540D \xB7 \u5B58\u6863\u6C34\u5858\u4E0E\u73AF\u5F84\u53C2\u8003 \xB7 \u8BBE\u65BD\u4F4D\u7F6E\u3001\u94FA\u88C5\u548C\u690D\u7269\u63A8\u5B9A"}),_==="W01-0442"&&(A.userData.info={id:_,name:"\u5E08\u6CFD\u6CB3 \xB7 \u6C34\u95F8",wetland:!0,source:"\u603B\u56FE\u8F6E\u5ED3 \xB7 \u95F8\u95E8\u3001\u95F8\u58A9\u548C\u68C0\u4FEE\u901A\u9053\u63A8\u5B9A"}),R.includes("Orchard")){let le=R.includes("\u68A8\u56ED");A.userData.info={id:"W01",orchard:!0,name:le?"\u68A8\u56ED \xB7 \u6559\u5B66\u697C\u4E1C\u5357\u4FA7":"\u6843\u56ED \xB7 \u5143\u9F0E\u8DEF\u4E1C\u5CB8",source:le?"\u6821\u56FE\u5B9A\u4F4D \xB7 \u822A\u62CD\u884C\u5411 \xB7 \u6570\u91CF\u3001\u56F4\u680F\u4E0E\u5165\u53E3\u63A8\u5B9A":"\u6821\u56FE\u5B9A\u4F4D \xB7 \u758F\u6797\u3001\u5730\u88AB\u4E0E\u6EE8\u6C34\u5C0F\u5F84\u63A8\u5B9A"}}if(A.isMesh){if(A.castShadow=!/Ground|Campus|Roads|Lake|Bank/.test(R),A.receiveShadow=!0,A.material.transmission>0&&(A.material.transmission=0,A.material.metalness=.16),A.material&&!Ze.has(A.material)){Ze.add(A.material);let le=sd(A.material.name||R);rd(A.material,le,G,J)}tt.push(A)}}),s.enhanced=performance.now();let{pick:Q,stats:he,planting:Ue}=__(pe.scene,tt,n);tt.length=0,pe.scene.clear(),pe=null;let _e=Q.find(A=>A.material.name==="Lake"),qe=Q.find(A=>A.material.name==="Canal");G.bankMask=nd([_e,qe]),s.batched=performance.now();let pt=192,L=new Uint8Array(pt*pt*4);for(let A=0;A<pt;A++)for(let R=0;R<pt;R++){let _=0,j=0;for(let ye=0;ye<18;ye++){let it=Math.round((3+ye*1.74)*Math.cos(ye*2.4)),Fe=Math.round((5+ye*.95)*Math.sin(ye*1.63)),mt=.042*Math.cos(2*Math.PI*(it*R+Fe*A)/pt+1.414*ye)/((1+.11*ye)*Math.hypot(it,Fe));_+=it*mt,j+=Fe*mt}let le=Math.hypot(_,j,1);L.set([127.5*(1+_/le),127.5*(1+j/le),127.5*(1+1/le),255],(A*pt+R)*4)}let nt=new Jn(L,pt,pt);nt.wrapS=nt.wrapT=xn,nt.magFilter=Ct,nt.minFilter=jt,nt.generateMipmaps=!0,nt.needsUpdate=!0;for(let A of[_e,qe].filter(Boolean)){let R=A.geometry.getAttribute("position"),_=[];for(let j=0;j<R.count;j++)_.push(R.getX(j)/22,-R.getZ(j)/22);A.geometry.setAttribute("uv",new wt(_,2)),A.material.normalMap=nt,A.material.normalScale.set(.26,.26),A.material.roughness=.14,A.material.metalness=.12,A.material.envMapIntensity=1.55,A.material.color.setHex(ct.day.waterColor).lerp(new Se(4949912),.42),A.material.needsUpdate=!0}let Oe=nt.clone();Oe.needsUpdate=!0;let De=Q.filter(A=>A.material.name==="Pool"),ve=Q.filter(A=>A.material.name==="SwimWater");for(let A of[...De,...ve,...Q.filter(R=>R.material.name==="CtPool")]){let R=A.geometry.getAttribute("position"),_=[];for(let j=0;j<R.count;j++)_.push(R.getX(j)/7,-R.getZ(j)/7);A.geometry.setAttribute("uv",new wt(_,2)),A.material.normalMap=Oe,A.material.normalScale.set(.48,.48),A.material.roughness=.24,A.material.envMapIntensity=1.35,A.material.needsUpdate=!0}let Be=new Io(Kh([_e.geometry,qe.geometry]).translate(0,.43,0).rotateX(Math.PI/2),{textureWidth:$i?384:768,textureHeight:$i?216:432,waterNormals:nt,sunDirection:H.position.clone().normalize(),waterColor:ct.day.waterColor,sunColor:ct.day.waterSunColor,distortionScale:.59,clipBias:1e-4,fog:!0});Be.position.y=-.43,Be.rotation.x=-Math.PI/2,Be.material.uniforms.size.value=18,Be.material.uniforms.uWaterBase={value:new ke(...ct.day.waterBase)},Be.material.uniforms.uWaterReflMix={value:ct.day.waterReflMix},Be.material.fragmentShader=Or(Be.material.fragmentShader).replace("uniform float size;",`uniform float size;
uniform vec3 uWaterBase;
uniform float uWaterReflMix;`).replace("vec3( 0.1 ) + reflectionSample * 0.9","uWaterBase + reflectionSample * uWaterReflMix").replace("reflectionSample * specularLight","reflectionSample * min(specularLight, vec3(0.42))");let Me=Be.onBeforeRender.bind(Be),ze=-1e9,xt=0,ft=[];Be.onBeforeRender=function(A,R,_){let j=performance.now();if(j-ze<=140)return;ze=j;let le=A.info,ye=le.autoReset,it=le.render.calls;le.autoReset=!1;try{Me(A,R,_)}finally{le.autoReset=ye,xt=le.render.calls-it}},Be.visible=!1,n.add(Be);for(let[A,R]of _t.spots.entries())Ge("spots").add(new Option(R.title,A));{let A=document.createElement("optgroup");A.label="\u5B9E\u666F\u5BF9\u6807 \xB7 \u81EA\u7531\u900F\u89C6";for(let R of Po)A.append(new Option(R.label,"bench:"+R.id));Ge("spots").append(A)}for(let A of["A","B"]){let R=document.createElement("optgroup");R.label=A+"\u533A\u516C\u5BD3 \xB7 \u9E1F\u77B0\u5B9A\u4F4D";let _=Hc.filter(j=>j.dorm?.zone===A).sort((j,le)=>j.dorm.numbers[0]-le.dorm.numbers[0]);for(let j of _)R.append(new Option(j.name.replace("\u533A\u5B66\u751F\u516C\u5BD3 ","\u533A "),j.id));Ge("spots").append(R)}function I(A){let R=ct[A]||ct.day;d=ct[A]?A:"day",document.body.classList.toggle("dusk",d==="dusk"),t.toneMappingExposure=R.exposure,n.background=new Se(R.bg),H.position.set(...R.sunPos),H.color.setHex(R.sunColor),H.intensity=R.sunIntensity,X.color.setHex(R.hemiSky),X.groundColor.setHex(R.hemiGround),X.intensity=R.hemiIntensity,J.uCloud.value=d==="overcast"?1:0,J.uDusk.value=R.dusk,J.uSunDir.value.copy(H.position).normalize();let _=ee.skyUniforms;_.uTop.value.set(...R.skyTop),_.uMid.value.set(...R.skyMid),_.uHorizon.value.set(...R.skyHorizon),_.uCloudBright.value.set(...R.cloudBright),_.uCloudDark.value.set(...R.cloudDark),_.uDusk.value=R.dusk,_.uCloudCover.value=R.cloudCover,_.uSunDir.value.copy(H.position).normalize(),_.uSunGlow.value.set(...R.sunGlow),ee.bakeEnvironment(n),Be.material.uniforms.sunDirection.value.copy(H.position).normalize(),Be.material.uniforms.distortionScale.value=d==="day"?.59:.74,Be.material.uniforms.waterColor.value.setHex(R.waterColor),Be.material.uniforms.sunColor.value.setHex(R.waterSunColor),Be.material.uniforms.uWaterBase.value.set(...R.waterBase),Be.material.uniforms.uWaterReflMix.value=R.waterReflMix;for(let j of[_e,qe].filter(Boolean))j.material.color.setHex(R.waterColor).lerp(new Se(d==="dusk"?5916758:4949912),.35),j.material.envMapIntensity=d==="dusk"?2:1.55;k.color.setHex(R.fogColor),k.density=u||h?R.fogDensity:0,ze=-1e9,t.shadowMap.needsUpdate=!0;for(let j of document.querySelectorAll("[data-weather]")){let le=j.dataset.weather===d;j.classList.toggle("on",le),j.setAttribute("aria-pressed",String(le))}c=!0}for(let A of document.querySelectorAll("[data-weather]"))A.setAttribute("aria-pressed",String(A.dataset.weather===d)),A.onclick=R=>{R.detail>0&&A.blur(),I(A.dataset.weather)};function v(){let A=innerWidth/innerHeight,R=Math.max(1100,1710/A);i.left=-R*A*.5,i.right=R*A*.5,i.top=R/2,i.bottom=-R/2,i.updateProjectionMatrix(),r.aspect=A,r.updateProjectionMatrix(),a.aspect=A,a.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight,!1),c=!0}window.addEventListener("resize",v);let W=!1,K=(A,R)=>{let _=A-_t.garden.origin[0],j=-R-_t.garden.origin[1];return[(_+j)*Math.SQRT1_2,(j-_)*Math.SQRT1_2]};function te(A,R){if(W){let[ye,it]=K(A,R);return Z(ye,it,_t.garden.boundary)}let _=Math.round((A-_t.x0)/_t.step),j=Math.round((-R-_t.y0)/_t.step);if(_<0||_>=_t.width||j<0||j>=_t.height)return!1;let le=j*_t.width+_;return(Xe[le>>3]&1<<(le&7))!==0}function Z(A,R,_){let j=!1;for(let le=1;le<_.length;le++){let[ye,it]=_[le-1],[Fe,mt]=_[le];it>R!=mt>R&&A<ye+(Fe-ye)*(R-it)/(mt-it)&&(j=!j)}return j}function Te(){let A=r.position.x,R=-r.position.z;if(W||A>73&&A<120&&R>-188&&R<-127){let[Ye,Ft]=K(A,-R);if(W){let Zt=-38-Ye,Mi=Zt>12||Ye<-50?30:Zt<=5.25?Math.floor(Zt/.35)+1:Zt<6.75?15:16+Math.floor((Zt-6.75)/.35);r.position.y=1.78+.114+5.076*Math.max(0,Math.min(30,Mi))/30;return}let Ut=_t.garden.steps;for(let Zt=Ut.length-1;Zt>=0;Zt--){let[Mi,Ws,Lo,No,Fo]=Ut[Zt];if(Ye>=Mi&&Ye<=Lo&&Ft>=Ws&&Ft<=No){r.position.y=1.78+Fo;return}}}if(A>272&&A<474&&R>-328&&R<-203)for(let Ye of _t.stands){let Ft=Math.abs(R-Ye.y),Ut=(A-Ye.x-Ye.skew*(R-Ye.y))*Ye.side,Zt=Math.abs(Ft-Ye.climb)<1.81,Mi=Math.abs(Ft-(Ye.side===1?33:50))<1.46;if(!(Ft<3.42||Ut<-Ye.run||Ut>Ye.start+(Ye.rows-1)*Ye.pitch)){if(Ut<0&&Zt){r.position.y=1.78+.069+(Ye.level-.069)*Math.min(Ye.steps,1+Math.floor((1+Ut/Ye.run)*Ye.steps))/Ye.steps;return}if(Ut>=0&&Ft<(Ye.side===1?44:58)&&(Ut<2.59||Zt||Mi)){let Ws=Math.max(0,2+Math.floor((Ut-Ye.start)*2/Ye.pitch));r.position.y=1.78+Ye.level+Ws*Ye.rise*.5;return}}}if(A>-93&&A<-42&&R>-60&&R<12)for(let Ye=_t.forum.length-1;Ye>=0;Ye--){let{h:Ft,loop:Ut}=_t.forum[Ye];if(Z(A,R,Ut)){r.position.y=1.78+Ft;return}}let{origin:_,axis:j,rise:le,radius:ye,halfWidth:it}=_t.arch,Fe=r.position.x-_[0],mt=-r.position.z-_[1],Et=Fe*j[0]+mt*j[1],bn=-Fe*j[1]+mt*j[0],on=_t.theatre,Wn=r.position.x-on.center[0],ai=-r.position.z-on.center[1];if(Math.abs(Wn)<42&&Math.abs(ai)<42){let Ye=Wn*on.x[0]+ai*on.x[1],Ft=Wn*on.y[0]+ai*on.y[1],Ut=Math.hypot(Ye,Ft);if(Ye>=-1.72&&Ye<24.5&&Math.abs(Ft)<(Ye<20.16?15.58:10.52)){r.position.y=1.78+.04+1.26*Math.min(1,Math.max(0,(Ye-1.8)/15.2));return}if(Ye>=24.5&&Math.abs(Math.atan2(Ft,Ye))<.345&&Ut<32.03){r.position.y=1.78+1.32*Math.min(1,(32.03-Ut+.207)/(8*.414));return}}r.position.y=1.78+(Math.abs(bn)<it?le*Math.max(0,1-Et*Et/(ye*ye)):0)}function re(){Te(),r.rotation.set(x,g,0,"YXZ"),c=!0}let xe=Ge("legend").querySelector("span"),Ee=xe.textContent;function ie(A,R=!1){f=+A,Ge("spots").value=String(f);let _=_t.spots[f],[j,le]=_.at,[ye,it]=_.target;if(W=u&&!!_.upper,xe.textContent=_.northside?_.northside==="\u56DB\u671F\u516C\u5BD3"?"\u6821\u65B9\u8D44\u6599 \xB7 \u5BBF\u820D\u5C42\u9AD8 3.9 \u7C73 \xB7 \u5BF9\u5E94\u697C\u53F7\u53CA\u6D3B\u52A8\u533A\u4F4D\u7F6E\u63A8\u5B9A":"\u5317\u533A\u6821\u56FE\u8F6E\u5ED3 \xB7 \u7528\u9014\u672A\u6838 \xB7 \u95E8\u5ECA\u3001\u5EAD\u9662\u4E0E\u8BBE\u65BD\u63A8\u5B9A":_.river?_.river==="jimei"?"\u96C6\u7F8E\u8DEF\u8DE8\u6C34\u6BB5 \xB7 \u6865\u540D\u53CA\u6865\u578B\u5F85\u6838":_.river==="bend"?"\u5143\u9F0E\u8DEF\u5357\u5F2F \xB7 \u4E24\u5CB8\u4F4D\u7F6E\u6309\u6821\u56FE \xB7 \u6697\u6DB5\u5F85\u6838":"\u5E08\u6CFD\u6CB3 \xB7 \u5408\u5DDD\u8DEF\u548C\u5B9E\u8BAD\u57FA\u5730\u6309\u603B\u56FE \xB7 \u7ACB\u9762\u4E0E\u6EE8\u6C34\u8BBE\u65BD\u63A8\u5B9A":_.wetland?_.title.startsWith("\u793A\u8303\u56ED")?"\u6D77\u7EF5\u57CE\u5E02\u793A\u8303\u56ED \xB7 \u5B58\u6863\u53C2\u8003\u6C60\u5CB8\u53CA\u73AF\u5F84 \xB7 \u7EC6\u90E8\u63A8\u5B9A":"\u6821\u56FE\u8F6E\u5ED3 \xB7 \u5EFA\u7B51\u9AD8\u5EA6\u3001\u6784\u4EF6\u548C\u95E8\u7A97\u63A8\u5B9A":_.detail?_.title.startsWith("\u6C34\u4EA7")?"\u6C34\u4EA7 B \xB7 \u6821\u56FE\u4E1C\u4FA7\u7070\u5E26 \xB7 \u95E8\u5ECA\u53CA\u9AD8\u5EA6\u63A8\u5B9A":_.title.startsWith("B14")?"\u7B2C15\u5C0F\u533A \xB7 \u5317\u4FA7\u4E24\u5904\u51F8\u51FA\u6309\u6821\u56FE \xB7 \u697C\u5C42\u548C\u7A97\u4F4D\u63A8\u5B9A":_.title.includes("\u9910\u5385")?"\u6309\u6821\u56FE\u6807\u8BC6\u8BBE\u5916\u666F\u670D\u52A1\u7A97 \xB7 \u95E8\u4F4D\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838":"\u897F\u5317\u751F\u6D3B\u533A \xB7 \u652F\u8DEF\u6309\u6821\u56FE\u5D4C\u56FE\u8865\u5168 \xB7 \u8BBE\u65BD\u63A8\u5B9A":_.orchard?_.orchard==="\u68A8\u56ED"?"\u68A8\u56ED \xB7 \u822A\u62CD\u884C\u5411 \xB7 \u682A\u6570\u4E0E\u56F4\u680F\u63A8\u5B9A \xB7 \u5165\u53E3\u4F9B\u6F2B\u6E38":"\u6843\u56ED \xB7 \u6821\u56FE\u5B9A\u4F4D \xB7 \u79CD\u690D\u4E0E\u73AF\u5F84\u63A8\u5B9A \xB7 \u5165\u53E3\u4F9B\u6F2B\u6E38":_.garden?_.upper?"\u6298\u5ECA\u4E0A\u5C42 \xB7 \u5411\u4E8C\u6559\u65B9\u5411\u8F6C\u5F2F\u53EF\u4E0B\u697C \xB7 \u63A5\u68AF\u4E0E\u673A\u4F4D\u63A8\u5B9A":_.title.includes("\u767B\u4E0A")?"\u6CBF\u53F0\u9636\u76F4\u884C\u767B\u5ECA \xB7 \u5ECA\u4E0B\u53EF\u7A7F\u884C \xB7 \u68AF\u6BB5\u4F4D\u7F6E\u63A8\u5B9A":_.title.includes("\u5185\u9662")||_.title.includes("\u9662\u95F4")?"\u4E09\u56DB\u6559 \xB7 \u822A\u62CD\u53EF\u8FA8\u5EAD\u9662\u7EFF\u7BF1 \xB7 \u94FA\u5730\u3001\u6811\u79CD\u4E0E\u4F4D\u7F6E\u63A8\u5B9A":"\u6559\u5B66\u697C\u7FA4 \xB7 \u822A\u62CD\u4E0E\u5EAD\u9662\u7167\u7247\u53C2\u8003 \xB7 \u95E8\u7A97\u3001\u6C34\u6C60\u548C\u6807\u9AD8\u63A8\u5B9A":_.terrace?_.title.includes("\u573A\u8FB9\u767B\u9636")?"\u6CBF\u9636\u68AF\u5411\u4E0A\u5230\u9AD8\u6392 \xB7 \u6276\u680F\u5185\u53EF\u884C\u8D70 \xB7 \u5C3A\u5BF8\u63A8\u5B9A":_.title.includes("\u9AD8\u6392")?"\u9AD8\u6392\u89C2\u8D5B \xB7 \u6CBF\u8FC7\u9053\u4E0B\u884C\u8FD4\u56DE\u573A\u8FB9 \xB7 \u5EA7\u6905\u6570\u4E3A\u6A21\u578B\u4F30\u7B97":"\u4E1C\u4F53\u80B2\u573A \xB7 \u5206\u533A\u53C2\u7167\u6821\u56FE\u4E0E\u8FD0\u52A8\u4F1A\u7167\u7247 \xB7 \u5165\u53E3\u3001\u51C0\u9AD8\u548C\u8E0F\u6B65\u63A8\u5B9A":_.lakefront?_.title.includes("\u901A\u9053")?"\u7B2C\u4E94\u6559\u5B66\u697C \xB7 \u5357\u5317\u7A7F\u884C\u6309\u6821\u56FE\u4E0E\u5B58\u6863\u63A8\u5B9A \xB7 \u51C0\u9AD8\u5F85\u6838":"\u955C\u6E56\u897F\u5317 \xB7 \u603B\u56FE\u697C\u540D \xB7 \u7AEF\u5854\u3001\u95E8\u7A97\u548C\u5C4B\u9762\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F":_.yangpu?_.title.includes("\u53CC\u5C42")?"\u6768\u6D66\u8DEF \xB7 \u8FDE\u5ECA\u53C2\u8003\u822A\u62CD\u548C\u5B58\u6863 \xB7 \u6807\u9AD8\u4E0E\u652F\u627F\u63A8\u5B9A":"\u955C\u6E56\u5317\u5CB8 \xB7 \u6821\u56FE\u697C\u540D \xB7 \u5165\u53E3\u53CA\u7A97\u5899\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F":_.forum?_.title.startsWith("\u6821\u53F2\u9986")?"\u5B66\u6D77\u8DEF \xB7 \u897F\u7FFC\u67B6\u7A7A\u4E3A\u63A8\u5B9A\uFF0C\u51C0\u9AD8\u5F85\u6838":"\u56FE\u6587\u4FE1\u606F\u4E2D\u5FC3 \xB7 \u603B\u56FE\u53CC\u5E7F\u573A \xB7 \u94FA\u88C5\u3001\u95E8\u4F4D\u4E0E\u7EFF\u5316\u63A8\u5B9A":_.college?_.title.includes("\u4E24\u7FFC\u5ECA\u4E0B")?"\u6C34\u4EA7\u5B66\u9662 \xB7 \u4E24\u7FFC\u95F4\u67B6\u7A7A\u901A\u9053\u4E3A\u63A8\u5B9A":_.title.includes("\u98DF\u54C1\u5B66\u9662\u8FDE\u5ECA")?"\u98DF\u54C1\u5B66\u9662 \xB7 \u6768\u6D66\u8DEF\u53EF\u4ECE\u5ECA\u4E0B\u7A7F\u884C \xB7 \u51C0\u9AD8\u63A8\u5B9A":"\u6768\u6D66\u8DEF\u5B66\u9662\u533A \xB7 \u7A97\u5899\u548C\u95E8\u4F4D\u63A8\u5B9A \xB7 \u4EC5\u5916\u666F":_.westlabs?_.title.startsWith("\u6C34\u4EA7")?"\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 \xB7 \u6821\u56FE C\u3001D\u3001E \u697C \xB7 \u5C42\u9AD8\u4E0E\u7A97\u5899\u63A8\u5B9A \xB7 \u9650\u5916\u666F":"\u660E\u6E56\u897F\u5CB8 \xB7 \u6CBF\u6E56\u8DEF\u5F62\u636E\u6821\u56FE \xB7 \u5E73\u53F0\u4E0E\u5ECA\u67B6\u4E3A\u63A8\u5B9A":_.eastedge?_.gate===5?"\u4E94\u53F7\u95E8 \xB7 \u6821\u56FE\u793A\u672A\u5F00\u901A \xB7 \u9020\u578B\u63A8\u5B9A \xB7 \u73B0\u72B6\u5F85\u6838":_.gate?"\u603B\u56FE\u8DEF\u7AEF \xB7 \u95E8\u4EAD\u3001\u5BFC\u89C8\u5B57\u548C\u9000\u8DDD\u63A8\u5B9A \xB7 \u901A\u884C\u72B6\u6001\u5F85\u6838":_.title.startsWith("\u516C\u4EA4")?"\u516C\u4EA4\u67A2\u7EBD \xB7 \u603B\u56FE\u6807\u793A\u4F4D\u7F6E \xB7 \u5019\u8F66\u4EAD\u4E0E\u8F66\u8F86\u63A8\u5B9A \xB7 \u4EC5\u6821\u5185\u6B65\u884C":"\u4E1C\u5357\u6CBF\u8857\u6B65\u9053 \xB7 \u7EFF\u5316\u53CA\u8DEF\u9762\u63A8\u5B9A \xB7 \u9650\u6821\u5185\u6B65\u884C":_.northwest?_.gate===3?"\u4E09\u53F7\u95E8 \xB7 \u6821\u56FE\u793A\u672A\u5F00\u901A \xB7 \u95E8\u4F53\u63A8\u5B9A \xB7 \u5B9E\u9645\u72B6\u6001\u5F85\u6838":_.gate===2?"\u4E8C\u53F7\u95E8 \xB7 \u6821\u56FE\u8DEF\u7AEF \xB7 \u95E8\u4EAD\u548C\u9000\u8DDD\u63A8\u5B9A":_.title.startsWith("\u4E8C\u53F7\u95E8")?"\u4E8C\u53F7\u95E8\u897F\u4FA7 \xB7 \u7528\u9014\u5F85\u6838 \xB7 \u9AD8\u5EA6\u63A8\u5B9A":"\u897F\u5317\u670D\u52A1\u533A \xB7 \u7ACB\u9762\u3001\u6821\u754C\u56F4\u680F\u548C\u6B65\u9053\u63A8\u5B9A":_.gateway?_.title.includes("\u884C\u653F\u697C")?"\u884C\u653F\u697C \xB7 \u7AEF\u5854\u4E0E\u4F4E\u7FFC\u53C2\u7167\u7167\u7247\u53CA\u5B58\u6863 \xB7 \u5C42\u6570\u95E8\u4F4D\u63A8\u5B9A":"\u4E00\u53F7\u95E8 \xB7 \u53CC\u95E8\u697C\u4E0E\u6821\u540D\u77F3\u53C2\u7167\u6821\u65B9\u7167\u7247 \xB7 \u5C3A\u5BF8\u63A8\u5B9A":_.theatre?/^(海剧场|学术文化中心)/.test(_.title)?"\u6D77\u5267\u573A \xB7 \u4E00\u5C42\u89C2\u4F17\u533A\u53EF\u6B65\u884C \xB7 \u5EA7\u5E2D\u6392\u5E03\u63A8\u5B9A":"\u955C\u6E56 \xB7 \u89C2\u666F\u5E73\u53F0\u548C\u6CBF\u5CB8\u6B65\u9053 \xB7 \u5F62\u5F0F\u63A8\u5B9A":_.southwest?_.title.startsWith("\u6C14\u8C61\u7AD9")?"\u6C14\u8C61\u7AD9 \xB7 \u8BBE\u5907\u548C\u5357\u4FA7\u68DA\u67B6\u63A8\u5B9A":_.title.startsWith("\u79D1\u6559")?"\u79D1\u6559\u5B9E\u8BAD\u57FA\u5730 \xB7 \u697C\u9AD8\u95E8\u4F4D\u5F85\u6838":"\u6D77\u6D0B\u4FE1\u606F\u5DE5\u7A0B\u5927\u697C \xB7 \u636E\u6821\u65B9\u56DB\u671F\u65B9\u6848 \xB7 \u9650\u5BA4\u5916\u6F2B\u6E38":_.academic?"\u5317\u90E8\u5B66\u672F\u533A \xB7 \u53C2\u7167\u6821\u65B9\u65B9\u6848\u56FE \xB7 \u5165\u53E3\u4E0E\u6B65\u9053\u4E3A\u63A8\u5B9A \xB7 \u9650\u5BA4\u5916\u6F2B\u6E38":_.eastHall?_.title.startsWith("\u6E38\u6CF3\u9986")?"\u5BA4\u5185\u6E38\u6CF3\u9986 \xB7 50 \xD7 21 \u7C73 \xB7 \u516B\u6CF3\u9053 \xB7 \u9650\u6C60\u5CB8\u6B65\u884C":_.title.startsWith("\u5C0F\u578B")?"\u5C0F\u578B\u8DB3\u7403\u573A \xB7 \u7403\u95E8\u53CA\u6807\u7EBF\u63A8\u5B9A":"\u4E1C\u4F53\u80B2\u533A \xB7 \u4F53\u80B2\u9986\u4EC5\u5F00\u653E\u5916\u666F \xB7 \u95E8\u4F4D\u63A8\u5B9A":_.southHall?/^(羽毛球馆|风雨操场)/.test(_.title)?"\u98CE\u96E8\u64CD\u573A \xB7 \u53EF\u6B65\u5165 \xB7 \u573A\u5730\u6392\u5E03\u548C\u95E8\u4F4D\u63A8\u5B9A":"\u5357\u4FA7\u751F\u6D3B\u670D\u52A1\u533A \xB7 \u4EC5\u5BA4\u5916\u6B65\u884C \xB7 \u7F51\u70B9\u8303\u56F4\u548C\u5916\u89C2\u5F85\u6838":_.southeast?_.title.startsWith("\u5B66\u751F\u6D3B\u52A8")?"\u5B66\u751F\u6D3B\u52A8\u4E2D\u5FC3 \xB7 \u5165\u53E3\u4E0E\u5C4B\u9876\u63A8\u5B9A":_.title.startsWith("\u4E94\u53F7\u95E8")?"\u4E94\u53F7\u95E8 \xB7 \u6821\u56FE\u6807\u793A\u672A\u5F00\u901A \xB7 \u9650\u6821\u5185\u6B65\u884C":"\u5171\u4EAB\u533A \xB7 \u95E8\u4F4D\u4E0E\u5916\u89C2\u63A8\u5B9A \xB7 \u5BBE\u9986\u5BF9\u5E94\u697C\u680B\u5F85\u6838":_.north?"\u897F\u5317\u751F\u6D3B\u533A \xB7 \u95E8\u4F4D\u4E0E\u697C\u5C42\u4E3A\u63A8\u5B9A \xB7 \u9650\u5BA4\u5916\u6B65\u884C":_.westCourt?_.title.startsWith("\u7B2C")?"\u7B2C 16 \u5C0F\u533A \xB7 \u4E1C\u95E8\u53CA\u697C\u5C42\u4E3A\u63A8\u5B9A":"\u4E2D\u56FD\u6E14\u653F206 \xB7 \u8239\u4F4D\u4E0E\u671D\u5411\u63A8\u5B9A \xB7 \u9650\u5730\u9762\u53C2\u89C2":_.residence?"\u5357\u90E8\u516C\u5BD3 \xB7 \u95E8\u4F4D\u548C\u697C\u5C42\u5F85\u6838 \xB7 \u4EC5\u9650\u5BA4\u5916\u6B65\u884C":_.square?_.title.startsWith("\u7B2C")?"A \u533A\u516C\u5BD3 \xB7 \u5165\u53E3\u65B9\u5411\u636E\u6821\u56FE\uFF0C\u95E8\u67B6\u4E0E\u697C\u95E8\u63A8\u5B9A":"\u5B66\u751F\u5E7F\u573A \xB7 \u793A\u610F\u56FE\u53E6\u79F0\u6D77\u661F\u5E7F\u573A \xB7 \u94FA\u88C5\u63A8\u5B9A":_.dining?"\u5357\u533A\u9910\u5385 \xB7 \u95E8\u4F4D\u548C\u5C4B\u9762\u4E3A\u63A8\u5B9A \xB7 \u9650\u5730\u9762\u6F2B\u6E38":_.labs?"\u516C\u5171\u5B9E\u9A8C\u697C \xB7 \u53EF\u7A7F\u884C\u5ECA\u4E0B \xB7 \u67F1\u4F4D\u548C\u5C42\u9AD8\u4E3A\u63A8\u5B9A":_.teaching?"\u6559\u5B66\u697C\u7FA4 \xB7 \u95E8\u4F4D\u548C\u5ECA\u9AD8\u4E3A\u63A8\u5B9A \xB7 \u9650\u5730\u9762\u6F2B\u6E38":_.gate?"\u95E8\u4F53\u4E3A\u63A8\u5B9A\u793A\u610F \xB7 \u5F00\u653E\u60C5\u51B5\u4EE5\u73B0\u573A\u4E3A\u51C6":_.title.startsWith("\u9F99\u821F\u7801\u5934")?"\u7801\u5934\u5F62\u5236\u4E3A\u63A8\u5B9A \xB7 \u6821\u5916\u6CB3\u9762\u4EC5\u4F5C\u80CC\u666F":_.title==="\u5212\u6868\u6C60"?"\u6309\u56FE\u793A\u5185\u6846\u63A8\u5B9A\u6C34\u9762 \xB7 \u906E\u76D6\u60C5\u51B5\u5F85\u6838":_.title==="\u6E38\u6CF3\u6C60"?"\u6821\u56FE\u5B9A\u4F4D \xB7 \u6C34\u4F4D\u4E0E\u6CF3\u9053\u5E03\u5C40\u63A8\u5B9A":Ee,u)r.position.set(j,1.78,le),g=Math.atan2(j-ye,le-it),x=_.northside?_.title.includes("\u81EA\u884C\u8F66")?-.092:_.title.includes("\u7FBD\u6BDB\u7403")?-.087:_.title.includes("\u4E1C\u4FA7\u7ACB\u9762")?.59:_.title.includes("\u667E\u6652")?.031:.076:_.river?_.river==="base"?.21:_.title.includes("\u57FA\u5730\u897F\u7FFC")?.173:_.title.includes("\u6C34\u95F8\u65C1")?.093:_.title.includes("\u89C2\u6C34\u53F0")?-.06:.044:_.wetland?_.title.startsWith("\u6C34\u95F8")?.112:_.title.startsWith("\u6CF5\u7AD9")?.123:_.title.includes("\u5E7F\u573A")?-.17:_.title.includes("\u6728\u53F0")?-.067:.011:_.detail?_.title.startsWith("B14")?.436:_.title.includes("\u4E1C\u5ECA\u5916")?.196:_.title.includes("\u7A7F\u5ECA")?.055:_.title.includes("\u4E1C\u5ECA\u4E0B")?.089:_.title.includes("\u4E34\u8857")?.254:_.title.includes("\u9910\u5385")?.05:.067:_.orchard?_.title.includes("\u56DB\u6559")?.083:_.title.includes("\u6D77\u5267\u573A")?.085:_.title.includes("\u6CB3\u6E7E")?-.044:_.title.includes("\u4E34\u6C34")?-.068:.026:_.garden?_.upper?-.028:_.title.includes("\u767B\u4E0A")?.265:_.title.includes("\u77F3\u9636")?.07:_.title.includes("\u5706\u7A97")?.102:_.title.includes("\u5706\u95E8")?.291:_.title.includes("\u6C34\u5EAD\u4FA7")?.148:_.title.includes("\u5357\u4FA7")?.09:_.title.includes("\u5706\u5385")?.18:.103:_.terrace?_.title.includes("\u767B\u9636")?.326:_.title.includes("\u9AD8\u6392")?-.19:_.title.includes("\u901A\u5ECA")?.05:_.title.includes("\u95E8\u8BCA")?.122:_.title.includes("\u5F2F\u9053")?.036:.197:_.lakefront?_.title.includes("\u5357\u5317\u901A\u9053")?.187:_.title.startsWith("\u955C\u6E56")?.038:_.title.includes("\u4E1C\u7AEF\u5854\u697C")?.311:_.title.includes("\u6E56\u7554")?.227:_.title.includes("\u6768\u6D66\u8DEF")?.411:_.title.includes("\u5317\u5899")?.398:.298:_.yangpu?_.title.includes("\u53CC\u5C42")?.212:_.title.includes("\u5B66\u6D77\u8DEF")?.277:_.title.includes("\u4E1C\u95E8")?.211:_.title.includes("\u6CB3\u5CB8")?.163:_.title.includes("\u5185\u9662")?.228:_.title.includes("\u6768\u6D66\u8DEF")?.33:_.title.startsWith("\u5DE5\u7A0B")?.28:.07:_.forum?_.title.startsWith("\u6821\u53F2\u9986")?.08:_.title.includes("\u5F27\u5ECA")?.148:_.title.includes("\u5317\u7FFC")?.155:_.title.includes("\u6B65\u9053")?.012:_.title.includes("\u534A\u6708\u6865")?.148:f===1?.242:.28:_.college?/廊下|连廊/.test(_.title)?.098:_.title.includes("\u5317\u5CB8")?.02:_.title.includes("\u7384\u6708")?.016:_.title.includes("\u98DF\u54C1\u5B66\u9662 B")?.409:_.title.includes("\u6C34\u4EA7\u4E0E\u751F\u547D\u5B66\u9662 A")?.193:.285:_.westlabs?_.title.startsWith("\u6C34\u4EA7")?_.title.includes("C \u697C")?.355:.235:_.title.includes("\u6811\u5ECA")?.094:-.042:_.eastedge?_.gate===6?.118:_.gate?.052:_.title.startsWith("\u516C\u4EA4")?.022:.061:_.northwest?_.gate?.068:_.title.includes("\u5185\u9662")?.146:.065:_.gateway?_.title.includes("\u7AEF\u5854")?.526:_.title.includes("\u884C\u653F\u697C")?_.title.includes("\u4F4E\u7FFC")?.211:_.title.includes("\u95E8\u5ECA")?.26:.409:_.title.includes("\u6821\u540D\u77F3")?.09:_.title.includes("\u897F\u5317\u95E8\u5ECA")?.172:.081:_.theatre?_.title==="\u5B66\u672F\u6587\u5316\u4E2D\u5FC3"?.229:_.title.includes("\u5F27\u5F62")?.34:_.title.includes("\u524D\u5385")?.015:_.title.includes("\u821E\u53F0\u524D")?.23:_.title.includes("\u89C2\u4F17\u5E2D")?.171:_.title.includes("\u6C60\u5EA7")?.04:_.title.includes("\u5357\u7FFC")?.257:.01:_.southwest?_.title.includes("\u68DA\u4E0B")?.065:_.title.includes("\u89C2\u6D4B")?.121:_.title.includes("\u79D1\u6559")?.219:_.title.includes("\u897F\u5317\u7FFC")?.281:.423:_.academic?_.title.includes("\u6797\u836B\u9053")?.11:_.title.includes("\u6B65\u9053")?.226:_.title.includes("\u95E8\u5ECA")?.282:_.title.includes("\u5357\u5E7F\u573A")?.433:.376:_.eastHall?_.title.startsWith("\u6E38\u6CF3\u9986")?_.title.endsWith("\u5165\u53E3")?.207:_.title.endsWith("\u6C60\u5CB8")?-.115:.055:_.title.startsWith("\u5C0F\u578B")?.014:.278:_.southHall?_.title.includes("\u5165\u53E3")?.197:_.title.includes("\u53D6\u4EF6")?.001:_.title.includes("\u573A\u8FB9")?-.038:.045:_.southeast?_.title.includes("\u6B65\u9053")?.043:_.title.startsWith("\u5B66\u751F\u6D3B\u52A8")?.217:.18:_.north?/^B1[5-8]/.test(_.title)?.46:_.title.includes("\u5165\u53E3")?.27:_.title.includes("\u6797\u836B")?.05:.17:_.westCourt?_.title.startsWith("\u7B2C")?.38:_.title.startsWith("\u4E2D\u56FD")?.23:.04:_.residence?.18:_.square?_.title.startsWith("\u7B2C")?.192:_.title.endsWith("\u94FA\u5730")?-.235:.065:_.dining?_.title.startsWith("\u9526\u7A0B\u8DEF")?.035:_.title.endsWith("\u51CC\u4E91\u8DEF")?.33:.198:_.title.startsWith("\u82CF\u53CB\u697C")?_.title.endsWith("\u4FA7")?.24:.35:_.labs?_.title.endsWith("\u5185\u5EAD")?.125:_.title.endsWith("\u4FA7\u5ECA")?.22:.207:_.teaching?_.title.endsWith("\u8FDE\u5ECA")?.205:_.title==="\u7B2C\u4E09\u6559\u5B66\u697C"?.415:.32:_.title.endsWith("\u6C60")?-.18:_.title.endsWith("\u7BEE\u67B6")?.16:_.title.endsWith("\u770B\u53F0")?.18:f<=1?.295:f<=3?-.045:f>=24?-.08:.065,re();else{if(o.target.set(R?-15:ye,0,R?180:it),i.position.copy(o.target).add(new ke(0,R?1500:1850,2110)),_.academic&&!R&&(o.target.y=13,i.position.copy(o.target).add(new ke(-875,1550,1850))),_.southwest&&!R&&(o.target.y=8,i.position.copy(o.target).add(_.title.includes("\u79D1\u6559")?new ke(480,1840,1770):new ke(1650,1390,940))),_.theatre&&!R&&/^(学术文化中心|海剧场)/.test(_.title)&&(o.target.set(_t.theatre.center[0],5,-_t.theatre.center[1]),i.position.copy(o.target).add(new ke(2100,1210,840))),_.gateway&&!R&&(o.target.y=_.title.includes("\u884C\u653F\u697C")?12:3,i.position.copy(o.target).add(_.title.includes("\u884C\u653F\u697C")?new ke(1550,1340,1190):new ke(2020,1230,-910))),_.northwest&&!R&&(o.target.y=2,i.position.copy(o.target).add(_.gate===3?new ke(1660,1530,-1220):new ke(1170,1450,1850))),_.eastedge&&!R&&(o.target.y=2.25,i.position.copy(o.target).add(_.gate===4?new ke(1980,1670,910):new ke(1250,1700,1570))),_.westlabs&&!R&&(o.target.y=_.title.startsWith("\u6C34\u4EA7")?5:1,i.position.copy(o.target).add(_.title.includes("C \u697C")?new ke(1450,1730,-1520):new ke(1470,1770,1390))),_.northside&&!R){let Fe=_.northside==="\u79D1\u6280\u697C\u9644\u5C5E",mt=_.northside==="\u4E8C\u53F7\u95E8\u897F",Et=_.northside==="\u56DB\u671F\u516C\u5BD3";Fe?o.target.set(23,2,-368):mt?o.target.set(-178,2,-432):Et?o.target.set(-410,4,-244):o.target.set(-418,2,-272),i.position.copy(o.target).add(Fe?new ke(-1021,1488,1540):mt?new ke(1346,1389,1610):new ke(889,2210,523))}if(_.river&&!R&&(_.river==="jimei"&&o.target.set(-221,1,4),_.river==="bend"&&o.target.set(109,1,336),_.river==="base"&&o.target.set(-578,4,270),_.river==="west"&&o.target.set(-563,1,173),i.position.copy(o.target).add(_.river==="jimei"?new ke(-880,1240,1850):_.river==="bend"?new ke(1610,1760,861):new ke(-1610,1750,1210))),_.wetland&&!R){let Fe=_.title.startsWith("\u6C34\u95F8"),mt=_.title.startsWith("\u6CF5\u7AD9");Fe?o.target.set(-649,2.5,273):mt?o.target.set(-305.7,2.4,779):o.target.set(-207,1,822),i.position.copy(o.target).add(Fe?new ke(1900,1220,-590):mt?new ke(880,1080,-1850):new ke(1030,1930,1300))}if(_.detail&&!R){let Fe=_.title.startsWith("B14"),mt=_.title.startsWith("\u6C34\u4EA7");o.target.y=Fe?9:4,(_.title.includes("\u652F\u8DEF")||_.title.includes("\u8DEF\u53E3"))&&o.target.set(-318,2,-254),i.position.copy(o.target).add(mt?new ke(2210,1280,-618):Fe?new ke(990,1210,-1940):new ke(-1440,1480,-1410))}if(_.orchard&&!R){let Fe=_.orchard==="\u68A8\u56ED";o.target.set(...Fe?[227,4,123]:[378,2,-43]),i.position.copy(o.target).add(Fe?new ke(1480,1620,1230):new ke(1880,1880,440))}if(_.garden&&!R&&(o.target.set(j,3,le),/水庭|折廊/.test(_.title)&&o.target.set(88,4,155),_.title.includes("\u9662\u95F4")&&o.target.set(147,5,34),i.position.copy(o.target).add(_.title.includes("\u9662\u95F4")?new ke(1470,1440,1070):new ke(464,1710,2020))),_.terrace&&!R){let Fe=_.title.startsWith("\u897F")||_.title.startsWith("\u7B2C\u516D");_.title.includes("\u5F2F\u9053")?o.target.set(376,4,266):o.target.set(Fe?307:440,5,266);let mt=/第六|物业|门诊|六号门/.test(_.title);i.position.copy(o.target).add(new ke((Fe?1:-1)*(mt?-1950:1930),mt?988:1550,653))}_.lakefront&&!R&&(o.target.y=8,_.title.includes("\u901A\u9053")&&o.target.set(61,9,-246),_.title.startsWith("\u955C\u6E56")&&o.target.set(j,1,le),i.position.copy(o.target).add(_.title.includes("\u901A\u9053")?new ke(-1900,1190,682):_.title.startsWith("\u7231\u6069")?new ke(-1460,1560,-1450):_.title.includes("\u5317\u9662")?new ke(1210,1450,-1600):new ke(877,1540,1900))),_.yangpu&&!R&&(o.target.y=6,_.title.includes("\u53CC\u5C42")&&o.target.set(-85,8,-131),i.position.copy(o.target).add(_.title.includes("\u5B66\u6D77\u8DEF")||_.title.includes("\u53CC\u5C42")?new ke(-1860,1240,518):_.title.startsWith("\u5DE5\u7A0B")?new ke(-1330,1660,-1550):new ke(1250,1210,1900))),_.forum&&!R&&(f===0?o.target.set(-14,7,14):f===1||_.title.includes("\u5F27\u5ECA")?o.target.set(-65,15,57):o.target.set(j,3,le),i.position.copy(o.target).add(_.title.startsWith("\u6821\u53F2\u9986")?new ke(-1240,1410,1820):new ke(1580,1440,-1440))),_.college&&!R&&(o.target.y=5,i.position.copy(o.target).add(_.title.includes("\u98DF\u54C1")?new ke(1320,1810,1420):new ke(-1460,1850,1310))),i.zoom=R?1:_.northside?_.northside==="\u56DB\u671F\u516C\u5BD3"?8.12:11.42:_.river?{west:2.92,jimei:11.73,bend:8.62,base:7.42}[_.river]:_.wetland?_.title.startsWith("\u793A\u8303\u56ED")?4.67:14.68:_.detail?_.title.includes("\u652F\u8DEF")?7.09:12.08:_.orchard?_.orchard==="\u68A8\u56ED"?5.27:5.05:_.garden?_.title.includes("\u9662\u95F4")?6.06:_.title.includes("\u5357\u4FA7")?6.21:10.42:_.terrace?_.title.includes("\u5F2F\u9053")?5.49:8.42:_.lakefront?_.title.includes("\u901A\u9053")?7.48:9.54:_.yangpu?_.title.includes("\u53CC\u5C42")?8:9.52:_.forum?f===0?6.8:9.8:_.college?8.1:_.westlabs?_.title.startsWith("\u6C34\u4EA7")?8.57:9.3:_.eastedge?_.gate?10.95:8.7:_.northwest?10.8:_.gateway?8.55:_.theatre?8.65:_.southwest?6.05:_.academic?6.2:4.8,i.updateProjectionMatrix(),o.update()}ze=-1e9,Ge("detail").hidden=!0,c=!0}function de(A){b(),document.body.classList.remove("moving");let R=Po.find(_=>_.id===A);R&&(u=!1,h=!0,o.enabled=!1,l.enabled=!0,oe.visible=!0,_e.visible=qe.visible=!1,Be.visible=!0,y.clear(),m=null,document.body.classList.add("walk"),Ge("home").classList.remove("on"),Ge("walk").classList.remove("on"),I(R.weather),a.fov=R.fov||48,a.updateProjectionMatrix(),a.position.set(...R.pos),l.target.set(...R.target),l.update(),oe.position.copy(a.position),xe.textContent=R.note,Ge("hint").textContent=$i?"\u5355\u6307\u65CB\u8F6C\u3000\xB7\u3000\u53CC\u6307\u7F29\u653E\u6216\u5E73\u79FB\u3000\xB7\u3000\u70B9\u9E1F\u77B0\u8FD4\u56DE":"\u81EA\u7531\u900F\u89C6\u5BF9\u6807\u89C6\u89D2\u3000\xB7\u3000\u5DE6\u952E\u65CB\u8F6C\u3000\xB7\u3000\u53F3\u952E\u5E73\u79FB\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000Esc \u8FD4\u56DE\u5168\u6821",Ge("spots").value="bench:"+R.id,ze=-1e9,Ge("detail").hidden=!0,c=!0)}function Ae(A,R=!1){b(),document.body.classList.toggle("moving",A&&$i),h=!1,l.enabled=!1,u=A,o.enabled=!A,oe.visible=A,y.clear(),m=null,_e.visible=qe.visible=!A,Be.visible=A,document.body.classList.toggle("walk",A);let _=ct[d]||ct.day;k.color.setHex(_.fogColor),k.density=A?_.fogDensity:0,Ge("home").classList.toggle("on",!A),Ge("walk").classList.toggle("on",A),Ge("hint").textContent=$i?A?"\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u770B\u56DB\u5468\u3000\xB7\u3000\u70B9\u9E1F\u77B0\u8FD4\u56DE":"\u5355\u6307\u65CB\u8F6C\u3000\xB7\u3000\u53CC\u6307\u7F29\u653E\u6216\u5E73\u79FB\u3000\xB7\u3000\u70B9\u5EFA\u7B51\u67E5\u770B":A?"WASD \u79FB\u52A8\u3000\xB7\u3000\u6309\u4F4F Shift \u52A0\u901F\u3000\xB7\u3000\u62D6\u52A8\u770B\u5411\u56DB\u5468\u3000\xB7\u3000Esc \u8FD4\u56DE":"\u62D6\u52A8\u65CB\u8F6C\u3000\xB7\u3000\u53F3\u952E\u5E73\u79FB\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000\u70B9\u51FB\u5EFA\u7B51\u67E5\u770B\u4FE1\u606F",ie(R?0:f,R)}Ge("spots").onchange=A=>{let R=A.target.value;if(R.startsWith("bench:")){de(R.slice(6)),A.target.blur();return}let _=$.get(R);if(!_)h&&Ae(!1),ie(R);else{let j=_.housing?.block,le=_.housing?.arrival?_t.spots.findIndex(Fe=>Fe.title===_.housing.arrival):j?_t.spots.findIndex(Fe=>Fe.title.startsWith("\u7B2C"+j+"\u5C0F\u533A \xB7 ")&&Fe.title.endsWith("\u5165\u53E3")):-1;f=le>=0?le:_.dorm.zone==="A"?8:7,Ae(!1);let[ye,it]=_.center;o.target.set(ye,7,-it),i.position.copy(o.target).add(new ke(0,2380,1910)),i.zoom=8.2,i.updateProjectionMatrix(),o.update(),Ge("name").textContent=_.name,Ge("note").textContent=le>=0?"\u6B65\u884C\u4ECE"+_t.spots[le].title+"\u5F00\u59CB\uFF0C\u95E8\u4F4D\u4E0E\u697C\u5C42\u4E3A\u63A8\u5B9A":"\u6821\u56FE\u7EC4\u56E2\u5C45\u4E2D\u663E\u793A\uFF0C\u6B65\u884C\u4ECE\u9644\u8FD1\u751F\u6D3B\u533A\u7AD9\u70B9\u5F00\u59CB",Ge("detail").hidden=!1,Ge("spots").value=R,c=!0}A.target.blur()},Ge("walk").onclick=()=>Ae(!0),Ge("home").onclick=()=>Ae(!1,!0),Ge("reset").onclick=()=>Ae(!1,!0),Ge("close").onclick=()=>Ge("detail").hidden=!0;function we(A){i.zoom=yi.clamp(i.zoom*A,.66,65),i.updateProjectionMatrix(),c=!0}Ge("plus").onclick=()=>we(1.4),Ge("minus").onclick=()=>we(1/1.4);let ue=new Tr;function Ve(A,R){ue.setFromCamera(new Pe(2*A/innerWidth-1,1-2*R/innerHeight),O());let _=g_(ue.intersectObjects(Q,!1)[0]);Ge("detail").hidden=!_,_&&(Ge("name").textContent=_.name,Ge("note").textContent=_.id+"\u3000/\u3000"+(_.northside||_.river||_.wetland||_.detail||_.orchard||_.terrace||_.lakefront||_.yangpu||_.forum||_.college||_.westlabs||_.eastedge||_.northwest||_.admin||_.theatre||_.southwest||_.academic||_.eastSport||_.rainHall||_.mail||_.housing||["shared","student"].includes(_.category)||_.northHall||_.id==="IMG1057-1"||["ship","quay","teaching","labs","suyou","canteen"].includes(_.category)?_.source:_.category==="reuse"?"\u6CBF\u7528\u5C40\u90E8\u6A21\u578B\uFF0C\u5C3A\u5BF8\u5F85\u6838":"\u603B\u56FE\u8F6E\u5ED3\uFF0C\u5916\u89C2\u4E0E\u9AD8\u5EA6\u63A8\u5B9A"))}e.addEventListener("pointerdown",A=>{m={a:A.clientX,b:A.clientY,x:A.clientX,y:A.clientY},u&&e.setPointerCapture(A.pointerId)}),e.addEventListener("pointermove",A=>{!u||!m||(g-=(A.clientX-m.x)*.004,x=yi.clamp(x-(A.clientY-m.y)*.004,-1.35,1.4),m.x=A.clientX,m.y=A.clientY,re())}),e.addEventListener("pointerup",A=>{m&&A.button===0&&Math.hypot(A.clientX-m.a,A.clientY-m.b)<5&&Ve(A.clientX,A.clientY),m=null}),e.addEventListener("pointercancel",()=>{m=null}),window.addEventListener("keydown",A=>{A.code==="Escape"&&Ae(!1,!0),!(!u||A.target.tagName==="SELECT")&&(y.add(A.code),A.code.startsWith("Arrow")&&A.preventDefault())}),window.addEventListener("keyup",A=>y.delete(A.code)),window.addEventListener("blur",()=>{y.clear(),m=null});function U(A,R,_){let j=_/Math.max(1,Math.hypot(A,R)),le=j*(R*Math.cos(g)-A*Math.sin(g)),ye=j*(-R*Math.sin(g)-A*Math.cos(g)),it=Math.max(1,Math.ceil(Math.hypot(le,ye)/.18)),Fe=r.position;function mt(Et,bn){if(te(Et,bn)){if(W||Et>80&&Et<95&&bn>135&&bn<152){let[on,Wn]=K(Et,bn);if(W&&on>=-38)W=!1;else if(!W&&on<-38&&on>-39.45&&Math.abs(Wn+25)<1.79){if(K(Fe.x,Fe.z)[0]<-38||Math.abs(Wn+25)>1.28)return;W=!0}}Fe.x=Et,Fe.z=bn}}for(let Et=0;Et<it;Et++)mt(Fe.x+le/it,Fe.z),mt(Fe.x,Fe.z+ye/it);Te(),c=!0}function ne(A){let R=Math.min(.08,(A-p)/1e3);if(p=A,!u&&!h&&o.update(),h&&l.update(),u&&C!==null&&(P||E)&&U(P,E,R*6.5),u&&y.size){let _=Number(y.has("KeyW")||y.has("ArrowUp"))-Number(y.has("KeyS")||y.has("ArrowDown")),j=Number(y.has("KeyD"))-Number(y.has("KeyA"));(y.has("ArrowLeft")||y.has("ArrowRight"))&&(g+=(y.has("ArrowLeft")?1:-1)*R*1.75,re()),(_||j)&&U(_,j,R*(y.has("ShiftLeft")||y.has("ShiftRight")?13:3.8))}(u||h)&&A-(ne.waterTime||0)>90&&(ne.waterTime=A,c=!0),c&&(document.body.classList.toggle("zoom",i.zoom>1.05),J.uTime.value=A*.001,ee.skyUniforms.uTime.value=A*.001,Be.material.uniforms.time.value=A*38e-5,Oe.offset.set(A*25e-6%1,A*14e-6%1),u?oe.position.copy(r.position):h&&oe.position.copy(a.position),Ge("compass").style.transform="rotate("+(u?g:h?l.getAzimuthalAngle():o.getAzimuthalAngle())+"rad)",me.group.visible=u||h,J.uCanopy.value=me.group.visible?1:0,xt=0,t.render(n,O()),c=!1,w++,location.hash==="#test"&&(D.push(A),ft.push([t.info.render.calls,xt]),D.length>2400&&(D.shift(),ft.shift()))),requestAnimationFrame(ne)}v(),Ae(!1,!0),Ge("status").textContent="\u6B63\u5728\u51C6\u5907\u5149\u5F71\u2026",s.readyToDraw=performance.now();let ae=t.extensions.has("KHR_parallel_shader_compile")?t.compileAsync(n,i):null,me=Ue.finish(n,J);ae&&await ae,s.compiled=performance.now(),ne(performance.now()),s.submitted=performance.now(),s.programs=t.info.programs.length,location.hash==="#test"&&(window.campusQA={project:A=>A.map(R=>{let _=new ke(...R).project(O());return[(1+_.x)*e.width/2,(1-_.y)*e.height/2,_.z]}),timing:s,batching:he,vegetation:me.stats,views:Po,inspect:Ve,place:ie,mode:Ae,move:U,freeAt:te,look:re,setWeather:I,setView:de,spin:A=>{g=A,re()},mark:()=>{D.length=0,ft.length=0},calls:()=>ft,state:()=>({frames:w,distortion:Be.material.uniforms.distortionScale.value,at:r.position.toArray(),yaw:g,ground:u,freeView:h,weather:d,spot:f,spots:_t.spots.length,meshes:Q.length,clock:D,draws:t.info.render.calls,mirrorCalls:xt,mainDraws:t.info.render.calls-xt,pools:De.length,poolPhase:Oe.offset.x,triangles:t.info.render.triangles,walking:te(r.position.x,r.position.z),size:[e.width,e.height]})}),Do||(Ge("loading").hidden=!0)}x_().catch(s=>{ud(/下载|新版浏览器|不完整/.test(s.message)?s.message:"\u65E0\u6CD5\u6253\u5F00\u4E09\u7EF4\u573A\u666F\uFF0C\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6216\u7535\u8111\u8BBF\u95EE\u3002"),console.error(s)});})();
