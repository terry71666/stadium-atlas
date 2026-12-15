(()=>{var Pe={"entrance.gz":361303,"inside.gz":463282,"stands.gz":443447,"streets.gz":153126,"texture-mobile.webp":1420296,"texture.webp":2580146,"touchline.gz":1593271};var Ri=1;var Ci=3;var Qt=0,jt=1,en=2,tn=3,nn=4,sn=5,rn=6,an=7,Ii=0,Pi=1,Li=2;var Cn=1,In=2,Pn=3,Ln=4,Dn=5,Nn=6,Un=7;var Di=300;var Ni=302;var on=1e3,tt=1001,ln=1002;var Ui=1006;var Fi=1008;var Oi=1009;var Bi=1023;var At=2300,cn=2301,Ht=2302,ai=2303,oi=2400,li=2401,ci=2402;var Fn="",le="srgb",hn="srgb-linear",un="linear",wt="srgb";var He=2e3,hi=2001;function bs(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function fn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var ui={},Rt=null;function zi(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function K(...r){r=zi(r);let e="THREE."+r.shift();if(Rt)Rt("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function W(...r){r=zi(r);let e="THREE."+r.shift();if(Rt)Rt("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Et(...r){let e=r.join(" ");e in ui||(ui[e]=!0,K(...r))}var Ts={[Qt]:Qt,[en]:rn,[nn]:nn,[tn]:sn,[jt]:jt,[rn]:en,[an]:an,[sn]:tn},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Z=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wt=Math.PI/180,dn=180/Math.PI;function On(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Z[r&255]+Z[r>>8&255]+Z[r>>16&255]+Z[r>>24&255]+"-"+Z[e&255]+Z[e>>8&255]+"-"+Z[e>>16&15|64]+Z[e>>24&255]+"-"+Z[t&63|128]+Z[t>>8&255]+"-"+Z[t>>16&255]+Z[t>>24&255]+Z[n&255]+Z[n>>8&255]+Z[n>>16&255]+Z[n>>24&255]).toLowerCase()}function C(r,e,t){return Math.max(e,Math.min(t,r))}function ws(r,e){return(r%e+e)%e}function Xt(r,e,t){return(1-t)*r+t*e}var kn=class kn{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(C(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kn.prototype.isVector2=!0;var ne=kn,Me=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],d=s[a+1],p=s[a+2],m=s[a+3];if(u!==m||c!==f||l!==d||h!==p){let x=c*f+l*d+h*p+u*m;x<0&&(f=-f,d=-d,p=-p,m=-m,x=-x);let g=1-o;if(x<.9995){let y=Math.acos(x),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+m*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+m*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-o*d,e[t+2]=l*p+h*d+o*f-c*u,e[t+3]=h*p-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),f=c(n/2),d=c(i/2),p=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:K("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(C(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gn=class Gn{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this.z=C(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this.z=C(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qt.copy(this).projectOnVector(e),this.sub(qt)}reflect(e){return this.sub(qt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(C(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gn.prototype.isVector3=!0;var F=Gn,qt=new F,fi=new Me,Vn=class Vn{constructor(e,t,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],x=i[3],g=i[6],y=i[1],S=i[4],T=i[7],M=i[2],I=i[5],P=i[8];return s[0]=a*m+o*y+c*M,s[3]=a*x+o*S+c*I,s[6]=a*g+o*T+c*P,s[1]=l*m+h*y+u*M,s[4]=l*x+h*S+u*I,s[7]=l*g+h*T+u*P,s[2]=f*m+d*y+p*M,s[5]=f*x+d*S+p*I,s[8]=f*g+d*T+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(i*l-h*n)*m,e[2]=(o*n-i*a)*m,e[3]=f*m,e[4]=(h*t-i*c)*m,e[5]=(i*s-o*t)*m,e[6]=d*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Et("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yt.makeScale(e,t)),this}rotate(e){return Et("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yt.makeRotation(-e)),this}translate(e,t){return Et("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vn.prototype.isMatrix3=!0;var w=Vn,Yt=new w,di=new w().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pi=new w().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Es(){let r={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(i.r=Se(i.r),i.g=Se(i.g),i.b=Se(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=We(i.r),i.g=We(i.g),i.b=We(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?un:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[hn]:{primaries:e,whitePoint:n,transfer:un,toXYZ:di,fromXYZ:pi,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:le},outputColorSpaceConfig:{drawingBufferColorSpace:le}},[le]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:di,fromXYZ:pi,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:le}}}),r}var oe=Es();function Se(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function We(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Be,pn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Be===void 0&&(Be=fn("canvas")),Be.width=e.width,Be.height=e.height;let i=Be.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Be}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fn("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Se(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Se(t[n]/255)*255):t[n]=Se(t[n]);return{data:t,width:e.width,height:e.height}}else return K("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},As=0,mn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:As++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Zt(i[a].image)):s.push(Zt(i[a]))}else s=Zt(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Zt(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?pn.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(K("Texture: Unable to serialize Texture."),{})}var Rs=0,Jt=new F,Xe=class r extends nt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=tt,i=tt,s=Ui,a=Fi,o=Bi,c=Oi,l=r.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rs++}),this.uuid=On(),this.name="",this.source=new mn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new w,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){K(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Di)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case tt:e.x=e.x<0?0:1;break;case ln:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case tt:e.y=e.y<0?0:1;break;case ln:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Di;Xe.DEFAULT_ANISOTROPY=1;var Hn=class Hn{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,T=(d+1)/2,M=(g+1)/2,I=(h+f)/4,P=(u+m)/4,k=(p+x)/4;return S>T&&S>M?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=I/n,s=P/n):T>M?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=I/i,s=k/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=P/s,i=k/s),this.set(n,i,s,t),this}let y=Math.sqrt((x-p)*(x-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-m)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=C(this.x,e.x,t.x),this.y=C(this.y,e.y,t.y),this.z=C(this.z,e.z,t.z),this.w=C(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=C(this.x,e,t),this.y=C(this.y,e,t),this.z=C(this.z,e,t),this.w=C(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(C(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hn.prototype.isVector4=!0;var gn=Hn;var Lt=class Lt{constructor(e,t,n,i,s,a,o,c,l,h,u,f,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,f,d,p,m,x)}set(e,t,n,i,s,a,o,c,l,h,u,f,d,p,m,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ze.setFromMatrixColumn(e,0).length(),s=1/ze.setFromMatrixColumn(e,1).length(),a=1/ze.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,m=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-m*l,t[9]=-o*c,t[2]=m-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,m=l*u;t[0]=f+m*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=m+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,m=l*u;t[0]=f-m*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=m-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,m=o*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+m,t[1]=c*u,t[5]=m*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,m=o*l;t[0]=c*h,t[4]=m-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-m*u}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,m=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+m,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cs,e,Is)}lookAt(e,t,n){let i=this.elements;return te.subVectors(e,t),te.lengthSq()===0&&(te.z=1),te.normalize(),Ee.crossVectors(n,te),Ee.lengthSq()===0&&(Math.abs(n.z)===1?te.x+=1e-4:te.z+=1e-4,te.normalize(),Ee.crossVectors(n,te)),Ee.normalize(),vt.crossVectors(te,Ee),i[0]=Ee.x,i[4]=vt.x,i[8]=te.x,i[1]=Ee.y,i[5]=vt.y,i[9]=te.y,i[2]=Ee.z,i[6]=vt.z,i[10]=te.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],x=n[10],g=n[14],y=n[3],S=n[7],T=n[11],M=n[15],I=i[0],P=i[4],k=i[8],V=i[12],b=i[1],E=i[5],N=i[9],U=i[13],Q=i[2],L=i[6],Y=i[10],G=i[14],H=i[3],z=i[7],ae=i[11],Te=i[15];return s[0]=a*I+o*b+c*Q+l*H,s[4]=a*P+o*E+c*L+l*z,s[8]=a*k+o*N+c*Y+l*ae,s[12]=a*V+o*U+c*G+l*Te,s[1]=h*I+u*b+f*Q+d*H,s[5]=h*P+u*E+f*L+d*z,s[9]=h*k+u*N+f*Y+d*ae,s[13]=h*V+u*U+f*G+d*Te,s[2]=p*I+m*b+x*Q+g*H,s[6]=p*P+m*E+x*L+g*z,s[10]=p*k+m*N+x*Y+g*ae,s[14]=p*V+m*U+x*G+g*Te,s[3]=y*I+S*b+T*Q+M*H,s[7]=y*P+S*E+T*L+M*z,s[11]=y*k+S*N+T*Y+M*ae,s[15]=y*V+S*U+T*G+M*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],m=e[7],x=e[11],g=e[15],y=c*d-l*f,S=o*d-l*u,T=o*f-c*u,M=a*d-l*h,I=a*f-c*h,P=a*u-o*h;return t*(m*y-x*S+g*T)-n*(p*y-x*M+g*I)+i*(p*S-m*M+g*P)-s*(p*T-m*I+x*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],m=e[13],x=e[14],g=e[15],y=t*o-n*a,S=t*c-i*a,T=t*l-s*a,M=n*c-i*o,I=n*l-s*o,P=i*l-s*c,k=h*m-u*p,V=h*x-f*p,b=h*g-d*p,E=u*x-f*m,N=u*g-d*m,U=f*g-d*x,Q=y*U-S*N+T*E+M*b-I*V+P*k;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/Q;return e[0]=(o*U-c*N+l*E)*L,e[1]=(i*N-n*U-s*E)*L,e[2]=(m*P-x*I+g*M)*L,e[3]=(f*I-u*P-d*M)*L,e[4]=(c*b-a*U-l*V)*L,e[5]=(t*U-i*b+s*V)*L,e[6]=(x*T-p*P-g*S)*L,e[7]=(h*P-f*T+d*S)*L,e[8]=(a*N-o*b+l*k)*L,e[9]=(n*b-t*N-s*k)*L,e[10]=(p*I-m*T+g*y)*L,e[11]=(u*T-h*I-d*y)*L,e[12]=(o*V-a*E-c*k)*L,e[13]=(t*E-n*V+i*k)*L,e[14]=(m*S-p*M-x*y)*L,e[15]=(h*M-u*S+f*y)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,p=s*u,m=a*h,x=a*u,g=o*u,y=c*l,S=c*h,T=c*u,M=n.x,I=n.y,P=n.z;return i[0]=(1-(m+g))*M,i[1]=(d+T)*M,i[2]=(p-S)*M,i[3]=0,i[4]=(d-T)*I,i[5]=(1-(f+g))*I,i[6]=(x+y)*I,i[7]=0,i[8]=(p+S)*P,i[9]=(x-y)*P,i[10]=(1-(f+m))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ze.set(i[0],i[1],i[2]).length(),o=ze.set(i[4],i[5],i[6]).length(),c=ze.set(i[8],i[9],i[10]).length();s<0&&(a=-a),de.copy(this);let l=1/a,h=1/o,u=1/c;return de.elements[0]*=l,de.elements[1]*=l,de.elements[2]*=l,de.elements[4]*=h,de.elements[5]*=h,de.elements[6]*=h,de.elements[8]*=u,de.elements[9]*=u,de.elements[10]*=u,t.setFromRotationMatrix(de),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,a,o=He,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,m;if(c)p=s/(a-s),m=a*s/(a-s);else if(o===He)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===hi)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=He,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,m;if(c)p=1/(a-s),m=a/(a-s);else if(o===He)p=-2/(a-s),m=-(a+s)/(a-s);else if(o===hi)p=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Lt.prototype.isMatrix4=!0;var ee=Lt,ze=new F,de=new ee,Cs=new F(0,0,0),Is=new F(1,1,1),Ee=new F,vt=new F,te=new F,mi=new ee,gi=new Me,Ct=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(C(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-C(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(C(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-C(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(C(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-C(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:K("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gi.setFromEuler(this),this.setFromQuaternion(gi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ct.DEFAULT_ORDER="XYZ";var It=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ps=0,_i=new F,ke=new Me,ye=new ee,yt=new F,et=new F,Ls=new F,Ds=new Me,xi=new F(1,0,0),vi=new F(0,1,0),yi=new F(0,0,1),Si={type:"added"},Ns={type:"removed"},Ge={type:"childadded",child:null},Kt={type:"childremoved",child:null},qe=class r extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ps++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new F,t=new Ct,n=new Me,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new w}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new It,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ke.setFromAxisAngle(e,t),this.quaternion.multiply(ke),this}rotateOnWorldAxis(e,t){return ke.setFromAxisAngle(e,t),this.quaternion.premultiply(ke),this}rotateX(e){return this.rotateOnAxis(xi,e)}rotateY(e){return this.rotateOnAxis(vi,e)}rotateZ(e){return this.rotateOnAxis(yi,e)}translateOnAxis(e,t){return _i.copy(e).applyQuaternion(this.quaternion),this.position.add(_i.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xi,e)}translateY(e){return this.translateOnAxis(vi,e)}translateZ(e){return this.translateOnAxis(yi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ye.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yt.copy(e):yt.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),et.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ye.lookAt(et,yt,this.up):ye.lookAt(yt,et,this.up),this.quaternion.setFromRotationMatrix(ye),i&&(ye.extractRotation(i.matrixWorld),ke.setFromRotationMatrix(ye),this.quaternion.premultiply(ke.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(W("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Si),Ge.child=e,this.dispatchEvent(Ge),Ge.child=null):W("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ns),Kt.child=e,this.dispatchEvent(Kt),Kt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ye.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ye.multiply(e.parent.matrixWorld)),e.applyMatrix4(ye),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Si),Ge.child=e,this.dispatchEvent(Ge),Ge.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(et,e,Ls),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(et,Ds,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qe.DEFAULT_UP=new F(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ae={h:0,s:0,l:0},St={h:0,s:0,l:0};function $t(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=oe.workingColorSpace){return this.r=e,this.g=t,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=oe.workingColorSpace){if(e=ws(e,1),t=C(t,0,1),n=C(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$t(a,s,e+1/3),this.g=$t(a,s,e),this.b=$t(a,s,e-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(e,t=le){function n(s){s!==void 0&&parseFloat(s)<1&&K("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:K("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);K("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=le){let n=ki[e.toLowerCase()];return n!==void 0?this.setHex(n,t):K("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Se(e.r),this.g=Se(e.g),this.b=Se(e.b),this}copyLinearToSRGB(e){return this.r=We(e.r),this.g=We(e.g),this.b=We(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=le){return oe.workingToColorSpace(J.copy(this),e),Math.round(C(J.r*255,0,255))*65536+Math.round(C(J.g*255,0,255))*256+Math.round(C(J.b*255,0,255))}getHexString(e=le){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oe.workingColorSpace){oe.workingToColorSpace(J.copy(this),t);let n=J.r,i=J.g,s=J.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=oe.workingColorSpace){return oe.workingToColorSpace(J.copy(this),t),e.r=J.r,e.g=J.g,e.b=J.b,e}getStyle(e=le){oe.workingToColorSpace(J.copy(this),e);let t=J.r,n=J.g,i=J.b;return e!==le?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ae),this.setHSL(Ae.h+e,Ae.s+t,Ae.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ae),e.getHSL(St);let n=Xt(Ae.h,St.h,t),i=Xt(Ae.s,St.s,t),s=Xt(Ae.l,St.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},J=new X;X.NAMES=ki;function Gi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Mi(i))i.isRenderTargetTexture?(K("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Mi(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function j(r){let e={};for(let t=0;t<r.length;t++){let n=Gi(r[t]);for(let i in n)e[i]=n[i]}return e}function Mi(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Ve(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Mt(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Le=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_n=class extends Le{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oi,endingEnd:oi}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case li:s=e,o=2*t-n;break;case ci:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case li:a=e,c=2*n-t;break;case ci:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,x=m*p,g=-f*x+2*f*m-f*p,y=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*p+1,S=(-1-d)*x+(1.5+d)*m+.5*p,T=d*x-d*m;for(let M=0;M!==o;++M)s[M]=g*a[h+M]+y*a[l+M]+S*a[c+M]+T*a[u+M];return s}},xn=class extends Le{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},vn=class extends Le{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class extends Le{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),m=1-p;for(let x=0;x!==o;++x)s[x]=a[l+x]*m+a[c+x]*p;return s}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let m=a[l+p],x=a[c+p],g=d*f+p*2,y=u[g],S=u[g+1],T=e*f+p*2,M=h[T],I=h[T+1],P=Fs(n,t,y,M,i);s[p]=Vi(P,m,S,I,x)}return s}};function Vi(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Us(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Fs(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=Vi(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let c=Us(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var ce=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ve(t,this.TimeBufferType),this.values=Ve(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ve(e.times,Array),values:Ve(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Mt(e.settings)&&(n.settings={inTangents:Ve(e.settings.inTangents,Array),outTangents:Ve(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _n(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yn(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case At:t=this.InterpolantFactoryMethodDiscrete;break;case cn:t=this.InterpolantFactoryMethodLinear;break;case Ht:t=this.InterpolantFactoryMethodSmooth;break;case ai:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return K("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return At;case this.InterpolantFactoryMethodLinear:return cn;case this.InterpolantFactoryMethodSmooth:return Ht;case this.InterpolantFactoryMethodBezier:return ai}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Mt(this.settings)&&(bi(this.settings.inTangents,e),bi(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Mt(this.settings)&&(Ti(this.settings.inTangents,e),Ti(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(W("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){W("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){W("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&bs(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){W("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ht,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[f+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Mt(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function bi(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Ti(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}ce.prototype.ValueTypeName="";ce.prototype.TimeBufferType=Float32Array;ce.prototype.ValueBufferType=Float32Array;ce.prototype.DefaultInterpolation=cn;var De=class extends ce{constructor(e,t,n){super(e,t,n)}};De.prototype.ValueTypeName="bool";De.prototype.ValueBufferType=Array;De.prototype.DefaultInterpolation=At;De.prototype.InterpolantFactoryMethodLinear=void 0;De.prototype.InterpolantFactoryMethodSmooth=void 0;var Sn=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}};Sn.prototype.ValueTypeName="color";var Mn=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}};Mn.prototype.ValueTypeName="number";var bn=class extends Le{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Me.slerpFlat(s,0,a,l-o,a,l,c);return s}},Pt=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new bn(this.times,this.values,this.getValueSize(),e)}};Pt.prototype.ValueTypeName="quaternion";Pt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ne=class extends ce{constructor(e,t,n){super(e,t,n)}};Ne.prototype.ValueTypeName="string";Ne.prototype.ValueBufferType=Array;Ne.prototype.DefaultInterpolation=At;Ne.prototype.InterpolantFactoryMethodLinear=void 0;Ne.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends ce{constructor(e,t,n,i){super(e,t,n,i)}};Tn.prototype.ValueTypeName="vector";var wn=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Os=new wn,En=class{constructor(e){this.manager=e!==void 0?e:Os,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};En.DEFAULT_MATERIAL_NAME="__DEFAULT";var bt=new F,Tt=new Me,xe=new F,An=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bt,Tt,xe),xe.x===1&&xe.y===1&&xe.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bt,Tt,xe.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bt,Tt,xe),xe.x===1&&xe.y===1&&xe.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bt,Tt,xe.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Re=new F,wi=new ne,Ei=new ne,it=class extends An{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dn*2*Math.atan(Math.tan(Wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Re.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Re.x,Re.y).multiplyScalar(-e/Re.z),Re.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Re.x,Re.y).multiplyScalar(-e/Re.z)}getViewSize(e,t){return this.getViewBounds(e,wi,Ei),t.subVectors(Ei,wi)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wt*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bn="\\[\\]\\.:\\/",Bs=new RegExp("["+Bn+"]","g"),zn="[^"+Bn+"]",zs="[^"+Bn.replace("\\.","")+"]",ks=/((?:WC+[\/:])*)/.source.replace("WC",zn),Gs=/(WCOD+)?/.source.replace("WCOD",zs),Vs=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zn),Hs=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zn),Ws=new RegExp("^"+ks+Gs+Vs+Hs+"$"),Xs=["material","materials","bones","map"],Rn=class{constructor(e,t,n){let i=n||B.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},B=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bs,"")}static parseTrackName(e){let t=Ws.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xs.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){K("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){W("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){W("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){W("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){W("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){W("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){W("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){W("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;W("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){W("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){W("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};B.Composite=Rn;B.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};B.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};B.prototype.GetterByBindingType=[B.prototype._getValue_direct,B.prototype._getValue_array,B.prototype._getValue_arrayElement,B.prototype._getValue_toArray];B.prototype.SetterByBindingTypeAndVersioning=[[B.prototype._setValue_direct,B.prototype._setValue_direct_setNeedsUpdate,B.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[B.prototype._setValue_array,B.prototype._setValue_array_setNeedsUpdate,B.prototype._setValue_array_setMatrixWorldNeedsUpdate],[B.prototype._setValue_arrayElement,B.prototype._setValue_arrayElement_setNeedsUpdate,B.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[B.prototype._setValue_fromArray,B.prototype._setValue_fromArray_setNeedsUpdate,B.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rl=new Float32Array(1);var Wn=class Wn{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Wn.prototype.isMatrix2=!0;var Ai=Wn;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?K("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var qs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ys=`#ifdef USE_ALPHAHASH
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
#endif`,Zs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Js=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ks=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$s=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qs=`#ifdef USE_AOMAP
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
#endif`,js=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,er=`#ifdef USE_BATCHING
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
#endif`,tr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ir=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rr=`#ifdef USE_IRIDESCENCE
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
#endif`,ar=`#ifdef USE_BUMPMAP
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
#endif`,or=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ur=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mr=`#define PI 3.141592653589793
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
} // validated`,gr=`vec3 transformedNormal = objectNormal;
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
#endif`,_r=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sr="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,br=`#ifdef USE_ENVMAP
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
#endif`,Tr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wr=`#ifdef USE_ENVMAP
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
#endif`,Er=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ar=`#ifdef USE_ENVMAP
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
#endif`,Rr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ir=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lr=`#ifdef USE_GRADIENTMAP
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
}`,Dr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ur=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fr=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Or=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Br=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vr=`PhysicalMaterial material;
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
#endif`,Hr=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wr=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xr=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,qr=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yr=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Zr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$r=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ea=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ta=`#if defined( USE_POINTS_UV )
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
#endif`,na=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ia=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sa=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ra=`#if defined( USE_MORPHCOLORS )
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
#endif`,aa=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oa=`#ifdef USE_MORPHTARGETS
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
#endif`,la=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ca=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ha=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ua=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,da=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pa=`#ifdef USE_NORMALMAP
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
#endif`,ma=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ga=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_a=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,va=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ya=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sa=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ma=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ba=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ta=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ea=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Aa=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ra=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ca=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ia=`float getShadowMask() {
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
}`,Pa=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,La=`#ifdef USE_SKINNING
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
#endif`,Da=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Na=`#ifdef USE_SKINNING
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
#endif`,Ua=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fa=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oa=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ba=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,za=`#ifdef USE_TRANSMISSION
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
#endif`,ka=`#ifdef USE_TRANSMISSION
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
#endif`,Ga=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Va=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ha=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wa=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xa=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qa=`uniform sampler2D t2D;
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
}`,Ya=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Za=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ja=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ka=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$a=`#include <common>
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
}`,Qa=`#if DEPTH_PACKING == 3200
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
}`,ja=`#define DISTANCE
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
}`,eo=`#define DISTANCE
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
}`,to=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,no=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,io=`uniform float scale;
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
}`,so=`uniform vec3 diffuse;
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
}`,ro=`#include <common>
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
}`,ao=`uniform vec3 diffuse;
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
}`,oo=`#define LAMBERT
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
}`,lo=`#define LAMBERT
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
}`,co=`#define MATCAP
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
}`,ho=`#define MATCAP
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
}`,uo=`#define NORMAL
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
}`,fo=`#define NORMAL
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
}`,po=`#define PHONG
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
}`,mo=`#define PHONG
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
}`,go=`#define STANDARD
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
}`,_o=`#define STANDARD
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
}`,xo=`#define TOON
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
}`,vo=`#define TOON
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
}`,yo=`uniform float size;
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
}`,So=`uniform vec3 diffuse;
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
}`,Mo=`#include <common>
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
}`,bo=`uniform vec3 color;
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
}`,To=`uniform float rotation;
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
}`,wo=`uniform vec3 diffuse;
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
}`,A={alphahash_fragment:qs,alphahash_pars_fragment:Ys,alphamap_fragment:Zs,alphamap_pars_fragment:Js,alphatest_fragment:Ks,alphatest_pars_fragment:$s,aomap_fragment:Qs,aomap_pars_fragment:js,batching_pars_vertex:er,batching_vertex:tr,begin_vertex:nr,beginnormal_vertex:ir,bsdfs:sr,iridescence_fragment:rr,bumpmap_pars_fragment:ar,clipping_planes_fragment:or,clipping_planes_pars_fragment:lr,clipping_planes_pars_vertex:cr,clipping_planes_vertex:hr,color_fragment:ur,color_pars_fragment:fr,color_pars_vertex:dr,color_vertex:pr,common:mr,defaultnormal_vertex:gr,displacementmap_pars_vertex:_r,displacementmap_vertex:xr,emissivemap_fragment:vr,emissivemap_pars_fragment:yr,colorspace_fragment:Sr,colorspace_pars_fragment:Mr,envmap_fragment:br,envmap_common_pars_fragment:Tr,envmap_pars_fragment:wr,envmap_pars_vertex:Er,envmap_physical_pars_fragment:Or,envmap_vertex:Ar,fog_vertex:Rr,fog_pars_vertex:Cr,fog_fragment:Ir,fog_pars_fragment:Pr,gradientmap_pars_fragment:Lr,lightmap_pars_fragment:Dr,lights_lambert_fragment:Nr,lights_lambert_pars_fragment:Ur,lights_pars_begin:Fr,lights_toon_fragment:Br,lights_toon_pars_fragment:zr,lights_phong_fragment:kr,lights_phong_pars_fragment:Gr,lights_physical_fragment:Vr,lights_physical_pars_fragment:Hr,lights_fragment_begin:Wr,lights_fragment_maps:Xr,lights_fragment_end:qr,lightprobes_pars_fragment:Yr,logdepthbuf_fragment:Zr,logdepthbuf_pars_fragment:Jr,logdepthbuf_pars_vertex:Kr,logdepthbuf_vertex:$r,map_fragment:Qr,map_pars_fragment:jr,map_particle_fragment:ea,map_particle_pars_fragment:ta,metalnessmap_fragment:na,metalnessmap_pars_fragment:ia,morphinstance_vertex:sa,morphcolor_vertex:ra,morphnormal_vertex:aa,morphtarget_pars_vertex:oa,morphtarget_vertex:la,normal_fragment_begin:ca,normal_fragment_maps:ha,normal_pars_fragment:ua,normal_pars_vertex:fa,normal_vertex:da,normalmap_pars_fragment:pa,clearcoat_normal_fragment_begin:ma,clearcoat_normal_fragment_maps:ga,clearcoat_pars_fragment:_a,iridescence_pars_fragment:xa,opaque_fragment:va,packing:ya,premultiplied_alpha_fragment:Sa,project_vertex:Ma,dithering_fragment:ba,dithering_pars_fragment:Ta,roughnessmap_fragment:wa,roughnessmap_pars_fragment:Ea,shadowmap_pars_fragment:Aa,shadowmap_pars_vertex:Ra,shadowmap_vertex:Ca,shadowmask_pars_fragment:Ia,skinbase_vertex:Pa,skinning_pars_vertex:La,skinning_vertex:Da,skinnormal_vertex:Na,specularmap_fragment:Ua,specularmap_pars_fragment:Fa,tonemapping_fragment:Oa,tonemapping_pars_fragment:Ba,transmission_fragment:za,transmission_pars_fragment:ka,uv_pars_fragment:Ga,uv_pars_vertex:Va,uv_vertex:Ha,worldpos_vertex:Wa,background_vert:Xa,background_frag:qa,backgroundCube_vert:Ya,backgroundCube_frag:Za,cube_vert:Ja,cube_frag:Ka,depth_vert:$a,depth_frag:Qa,distance_vert:ja,distance_frag:eo,equirect_vert:to,equirect_frag:no,linedashed_vert:io,linedashed_frag:so,meshbasic_vert:ro,meshbasic_frag:ao,meshlambert_vert:oo,meshlambert_frag:lo,meshmatcap_vert:co,meshmatcap_frag:ho,meshnormal_vert:uo,meshnormal_frag:fo,meshphong_vert:po,meshphong_frag:mo,meshphysical_vert:go,meshphysical_frag:_o,meshtoon_vert:xo,meshtoon_frag:vo,points_vert:yo,points_frag:So,shadow_vert:Mo,shadow_frag:bo,sprite_vert:To,sprite_frag:wo},v={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new w},alphaMap:{value:null},alphaMapTransform:{value:new w},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new w}},envmap:{envMap:{value:null},envMapRotation:{value:new w},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new w}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new w}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new w},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new w},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new w},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new w}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new w}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new w}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new w},alphaTest:{value:0},uvTransform:{value:new w}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new w},alphaMap:{value:null},alphaMapTransform:{value:new w},alphaTest:{value:0}}},Hi={basic:{uniforms:j([v.common,v.specularmap,v.envmap,v.aomap,v.lightmap,v.fog]),vertexShader:A.meshbasic_vert,fragmentShader:A.meshbasic_frag},lambert:{uniforms:j([v.common,v.specularmap,v.envmap,v.aomap,v.lightmap,v.emissivemap,v.bumpmap,v.normalmap,v.displacementmap,v.fog,v.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:A.meshlambert_vert,fragmentShader:A.meshlambert_frag},phong:{uniforms:j([v.common,v.specularmap,v.envmap,v.aomap,v.lightmap,v.emissivemap,v.bumpmap,v.normalmap,v.displacementmap,v.fog,v.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:A.meshphong_vert,fragmentShader:A.meshphong_frag},standard:{uniforms:j([v.common,v.envmap,v.aomap,v.lightmap,v.emissivemap,v.bumpmap,v.normalmap,v.displacementmap,v.roughnessmap,v.metalnessmap,v.fog,v.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:A.meshphysical_vert,fragmentShader:A.meshphysical_frag},toon:{uniforms:j([v.common,v.aomap,v.lightmap,v.emissivemap,v.bumpmap,v.normalmap,v.displacementmap,v.gradientmap,v.fog,v.lights,{emissive:{value:new X(0)}}]),vertexShader:A.meshtoon_vert,fragmentShader:A.meshtoon_frag},matcap:{uniforms:j([v.common,v.bumpmap,v.normalmap,v.displacementmap,v.fog,{matcap:{value:null}}]),vertexShader:A.meshmatcap_vert,fragmentShader:A.meshmatcap_frag},points:{uniforms:j([v.points,v.fog]),vertexShader:A.points_vert,fragmentShader:A.points_frag},dashed:{uniforms:j([v.common,v.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:A.linedashed_vert,fragmentShader:A.linedashed_frag},depth:{uniforms:j([v.common,v.displacementmap]),vertexShader:A.depth_vert,fragmentShader:A.depth_frag},normal:{uniforms:j([v.common,v.bumpmap,v.normalmap,v.displacementmap,{opacity:{value:1}}]),vertexShader:A.meshnormal_vert,fragmentShader:A.meshnormal_frag},sprite:{uniforms:j([v.sprite,v.fog]),vertexShader:A.sprite_vert,fragmentShader:A.sprite_frag},background:{uniforms:{uvTransform:{value:new w},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:A.background_vert,fragmentShader:A.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new w}},vertexShader:A.backgroundCube_vert,fragmentShader:A.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:A.cube_vert,fragmentShader:A.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:A.equirect_vert,fragmentShader:A.equirect_frag},distance:{uniforms:j([v.common,v.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:A.distance_vert,fragmentShader:A.distance_frag},shadow:{uniforms:j([v.lights,v.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:A.shadow_vert,fragmentShader:A.shadow_frag}};Hi.physical={uniforms:j([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new w},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new w},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new w},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new w},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new w},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new w},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new w},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new w},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new w},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new w},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new w},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new w},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new w}}]),vertexShader:A.meshphysical_vert,fragmentShader:A.meshphysical_frag};var Eo=new w;Eo.set(-1,0,0,0,1,0,0,0,1);var Xh={[Cn]:"LINEAR_TONE_MAPPING",[In]:"REINHARD_TONE_MAPPING",[Pn]:"CINEON_TONE_MAPPING",[Ln]:"ACES_FILMIC_TONE_MAPPING",[Nn]:"AGX_TONE_MAPPING",[Un]:"NEUTRAL_TONE_MAPPING",[Dn]:"CUSTOM_TONE_MAPPING"};var qh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);var Jh={[Cn]:"Linear",[In]:"Reinhard",[Pn]:"Cineon",[Ln]:"ACESFilmic",[Nn]:"AgX",[Un]:"Neutral",[Dn]:"Custom"};var Kh={[Ri]:"SHADOWMAP_TYPE_PCF",[Ci]:"SHADOWMAP_TYPE_VSM"};var $h={[Ni]:"ENVMAP_MODE_REFRACTION"};var Qh={[Ii]:"ENVMAP_BLENDING_MULTIPLY",[Pi]:"ENVMAP_BLENDING_MIX",[Li]:"ENVMAP_BLENDING_ADD"};var Ao=new w;Ao.set(-1,0,0,0,1,0,0,0,1);var jh=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ie=Uint8Array,Ye=Uint16Array,Ro=Int32Array,Wi=new ie([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Xi=new ie([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Co=new ie([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qi=function(r,e){for(var t=new Ye(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new Ro(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Yi=qi(Wi,2),Zi=Yi.b,Io=Yi.r;Zi[28]=258,Io[258]=28;var Ji=qi(Xi,0),Po=Ji.b,nu=Ji.r,Yn=new Ye(32768);for(D=0;D<32768;++D)be=(D&43690)>>1|(D&21845)<<1,be=(be&52428)>>2|(be&13107)<<2,be=(be&61680)>>4|(be&3855)<<4,Yn[D]=((be&65280)>>8|(be&255)<<8)>>1;var be,D,st=(function(r,e,t){for(var n=r.length,i=0,s=new Ye(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new Ye(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(t){o=new Ye(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var l=i<<4|r[i],h=e-r[i],u=a[r[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Yn[u]>>c]=l}else for(o=new Ye(n),i=0;i<n;++i)r[i]&&(o[i]=Yn[a[r[i]-1]++]>>15-r[i]);return o}),rt=new ie(288);for(D=0;D<144;++D)rt[D]=8;var D;for(D=144;D<256;++D)rt[D]=9;var D;for(D=256;D<280;++D)rt[D]=7;var D;for(D=280;D<288;++D)rt[D]=8;var D,Ki=new ie(32);for(D=0;D<32;++D)Ki[D]=5;var D;var Lo=st(rt,9,1);var Do=st(Ki,5,1),Xn=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},pe=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},qn=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},No=function(r){return(r+7)/8|0},Uo=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new ie(r.subarray(e,t))};var Fo=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],me=function(r,e,t){var n=new Error(e||Fo[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,me),!t)throw n;return n},Oo=function(r,e,t,n){var i=r.length,s=n?n.length:0,a=i*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,p=e.d,m=e.m,x=e.n;if(!i||h&&!d)return o?new ie(0):t.subarray(0,e.b||0);o&&(t=new ie(i*3));var g=function(ii){var si=t.length;if(ii>si){var ri=new ie(Math.max(si*2,ii));ri.set(t),t=ri}};do{if(!d){h=pe(r,u,1);var y=pe(r,u+1,3);if(u+=3,y)if(y==1)d=Lo,p=Do,m=9,x=5;else if(y==2){var I=pe(r,u,31)+257,P=pe(r,u+10,15)+4,k=I+pe(r,u+5,31)+1;u+=14;for(var V=new ie(k),b=new ie(19),E=0;E<P;++E)b[Co[E]]=pe(r,u+E*3,7);u+=P*3;for(var N=Xn(b),U=(1<<N)-1,Q=st(b,N,1),E=0;E<k;){var L=Q[pe(r,u,U)];u+=L&15;var S=L>>4;if(S<16)V[E++]=S;else{var Y=0,G=0;for(S==16?(G=3+pe(r,u,3),u+=2,Y=V[E-1]):S==17?(G=3+pe(r,u,7),u+=3):S==18&&(G=11+pe(r,u,127),u+=7);G--;)V[E++]=Y}}var H=V.subarray(0,I),z=V.subarray(I);m=Xn(H),x=Xn(z),d=st(H,m,1),p=st(z,x,1)}else me(1);else{var S=No(u)+4,T=r[S-4]|r[S-3]<<8,M=S+T;if(M>i){c&&me(0);break}l&&g(f+T),t.set(r.subarray(S,Math.min(M,S+t.length-f)),f),e.b=f+=T,e.p=u=M*8,e.f=h;continue}if(u>a){c&&me(0);break}}l&&g(f+131072);for(var ae=(1<<m)-1,Te=(1<<x)-1,Oe=u;;Oe=u){var Y=d[qn(r,u)&ae],_e=Y>>4;if(u+=Y&15,u>a){c&&me(0);break}if(Y||me(2),_e<256)t[f++]=_e;else if(_e==256){Oe=u,d=null;break}else{var xt=_e-254;if(_e>264){var E=_e-257,we=Wi[E];xt=pe(r,u,(1<<we)-1)+Zi[E],u+=we}var Gt=p[qn(r,u)&Te],Vt=Gt>>4;Gt||me(3),u+=Gt&15;var z=Po[Vt];if(Vt>3){var we=Xi[Vt];z+=qn(r,u)&(1<<we)-1,u+=we}if(u>a){c&&me(0);break}l&&g(f+131072);var ti=f+xt;if(f<z){var ni=s-z,Ss=Math.min(z,ti);for(ni+f<0&&me(3);f<Ss;++f)t[f]=n[ni+f]}for(;f<ti;++f)t[f]=t[f-z]}}e.l=d,e.p=Oe,e.b=f,e.f=h,d&&(h=1,e.m=m,e.d=p,e.n=x)}while(!h&&(l||f<t.length));return f!=t.length&&o?Uo(t,0,f):t.subarray(0,f)};var Bo=new ie(0);var zo=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&me(6,"invalid gzip data");var e=r[3],t=10;e&4&&(t+=(r[10]|r[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!r[t++]);return t+(e&2)},ko=function(r){var e=r.length;return(r[e-4]|r[e-3]<<8|r[e-2]<<16|r[e-1]<<24)>>>0};function $i(r,e){var t=zo(r),n=r.length-t-8,i=ko(r);return(n<0||i>n*1032)&&me(6,"invalid gzip data"),Oo(r.subarray(t,-8),{i:2},e&&e.out||new ie(i),e&&e.dictionary)}var Go=typeof TextDecoder<"u"&&new TextDecoder,Vo=0;try{Go.decode(Bo,{stream:!0}),Vo=1}catch{}var Qi=`#version 330\r
in vec3 p,n,col;\r
in vec2 uv;\r
flat in int kind;\r
out vec4 frag;\r
uniform vec3 eye,sun;\r
uniform mat4 lightVP;\r
uniform sampler2DShadow shadowMap;\r
uniform sampler2D atlas,noiseMap;\r
uniform int room;\r
uniform float exposure;\r
float noise(vec2 coord){return texture(noiseMap,coord/512.).r;}\r
float shadow(vec3 P,vec3 N){\r
 vec3 t=(lightVP*vec4(P+.048*N,1.)).xyz*.5+.5;\r
 if(max(abs(t.x-.5),abs(t.y-.5))>.495)return 1.;\r
 float ret=0.;\r
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)\r
 ret+=texture(shadowMap,t+vec3(vec2(i,j)*.000294,-.00014));\r
 return ret/9.;\r
}\r
float sq(float a){return a*a;}\r
//EXTERIOR\r
void main(){\r
 vec3 v=eye-p;\r
 float dist=length(v);\r
 v=normalize(v);\r
 vec3 N=length(n)>.001?normalize(n):vec3(0.,0.,1.);\r
 if(dot(v,N)<0.)N*=-1.;\r
 vec3 base=col;\r
 float grain=0.;\r
 if(kind==1||kind==7){vec4 mapped=texture(atlas,uv);if(mapped.a<.47)discard;base*=mapped.rgb;}\r
 if(kind==2){\r
  float fleck=(noise(p.xy*.83)-.5)*.069+(noise(p.xy*5.)-.5)*.086+(noise(p.xy*54.)-.5)*.41+(noise(p.xy*251.)-.5)*.54;\r
  float roll=.985+.022*cos(p.x*.92)+.012*cos(p.y*1.244);\r
  base*=roll+fleck;\r
  base*=mix(vec3(.74,.89,.86),vec3(1.05,1.,.93),smoothstep(-38.,-10.,p.x)*smoothstep(38.,18.,p.x));\r
 }\r
 if(kind==4){\r
  base*=.93+.1*noise(p.xy*.63)+.042*noise(p.xy*5.);\r
  base*=.94+.06*smoothstep(.1,.29,abs(fract((abs(p.x)>abs(p.y)?p.x:p.y)*2.)-.5)+fwidth(p.x)+fwidth(p.y));\r
 }\r
 if(kind==5){\r
  vec2 st=vec2(p.x+p.y,p.z)*vec2(3.8,10.7);\r
  st.x+=floor(st.y)*.5;\r
  base*=.91+.18*noise(floor(st))+.065*noise(st*1.79);\r
 }\r
 if(kind==8||kind==9)base*=.94+.14*noise(p.xy*11.)+.33*(noise(p.xy*230.)-.5);\r
 float up=N.z, sky=.5+.5*up;\r
 float fres=pow(1.-clamp(dot(N,v),0.,1.),4.);\r
 vec3 c=base;\r
 bool tunnel=p.x< -38.17&&p.x> -58.5&&abs(p.y)<2.23&&p.z<3.62;\r
 if(kind>=11 && kind<=17){c=extlight(base,N,v,p,kind);}\r
 else if(room==1){\r
  float rad=max(abs(p.x)-.2,abs(p.y));\r
  vec2 wall=abs(p.x)-.2>abs(p.y)?vec2(abs(p.x)-.2,p.y):vec2(abs(p.y),p.x+.484);\r
  float side=abs(fract((wall.y+.484)/.968)-.5)*2.;\r
  float z=p.z;\r
  vec3 l=normalize(vec3(clamp(p.xy*1.025,vec2(-1.75),vec2(1.75)),3.15)-p);\r
  float ndl=max(0.,dot(l,N));\r
  float lit=.454+.258*ndl+.204*sky+.1*max(0.,dot(-N.xy,normalize(p.xy+.001)));\r
  float back=exp(-sq((rad-3.21)*8.));\r
  float strip=exp(-sq((rad-3.074)*7.))*exp(-sq((z-2.128)*1.73));\r
  float bin=smoothstep(2.87,3.2,rad);\r
  lit+=.127*strip+.209*back+.099*exp(-sq((z-1.6)*1.3));\r
  if(z>.63 && z<2.25 && rad>2.99){\r
   float occ=smoothstep(.714,.413,side)*smoothstep(.96,1.20,z)*smoothstep(2.17,2.01,z);\r
   lit-=.39*occ*smoothstep(3.153,3.213,rad);\r
   lit-=.248*smoothstep(.791,.997,side);\r
   lit+=.084*exp(-sq((z-2.07)*8.));\r
  }\r
  lit*=1.-.34*smoothstep(.63,.35,z)*smoothstep(2.43,2.9,rad);\r
  lit*=1.-.31*exp(-sq((rad-2.57)*8.))*exp(-z*10.);\r
  if(z<.04){\r
   if(kind==8){\r
    vec2 uvwood=p.xy*vec2(5.41,.9);uvwood.y+=floor(uvwood.x)*.4341;\r
    float seam=smoothstep(.465,.501,max(abs(fract(uvwood.x)-.5),abs(fract(uvwood.y)-.5)));\r
    base*=.917+.15*noise(floor(uvwood))+.112*(noise(vec2(p.x*121.,p.y*4.+p.x*2.4))-.5)-.19*seam;\r
   }\r
   lit*=1.-.36*smoothstep(1.98,3.01,rad);\r
  }\r
  if(z>2.87)lit+=.27*exp(-sq((p.x/2.5)))*.9;\r
  c=base*lit*vec3(1.027,.992,.975);\r
  c+=vec3(1.,.968,.947)*(.022*fres+.061*pow(max(.0,dot(normalize(l+v),N)),26.));\r
  if(kind==8)c+=vec3(.111,.105,.097)*exp(-sq((rad-1.07)*.92));\r
 }else if(tunnel){\r
  float a=abs(p.y);\r
  float z=p.z;\r
  if(a>1.43&&a<1.52&&z>.185){\r
   vec2 t=p.xz*vec2(92.,31.);\r
   vec2 rag=abs(fract(t)-.5);float f=smoothstep(.4,.7,fwidth(t.x));\r
   float printInk=step(.31,noise(floor(t)))*smoothstep(.45,.17,rag.x)*smoothstep(.36,.28,rag.y);\r
   base*=1.-.126*mix(printInk,.32,f);\r
  }\r
  bool approach=p.x< -49.53;\r
  float lum=.29+.37*sky+.49*exp(-sq((z-2.63)*1.16)-sq(p.y*.95));\r
  if(approach){\r
   lum+=.12*max(0.,-N.x)+.18*exp(-sq((p.x+49.63)*2.));\r
   lum+=.21*exp(-sq((a-1.09)*2.4))*smoothstep(1.2,3.18,z);\r
   if(z<.05)lum=.78-.26*a*.24;\r
   if(abs(p.x+49.642)<.008)lum=1.02;\r
   c=base*lum*vec3(1.,1.,.99);\r
  }else{\r
   float pitch=smoothstep(-46.,-38.,p.x);\r
   lum=.344+.42*pitch+.18*sky+.135*sin((p.x+48.)*.93)*exp(-sq(z-2.));\r
   lum+=.27*smoothstep(-43.49,-43.,p.x);\r
   lum-=.19*exp(-z*5.)*smoothstep(1.15,1.48,a);\r
   c=base*lum*vec3(1.1,.933,.904);\r
   c+=vec3(.106,.007,.009)*smoothstep(1.6,2.4,z);\r
   if(kind==8)c+=vec3(.08,.045,.031)*fres;\r
  }\r
 }else{\r
  float vis=shadow(p,N);\r
  float ndl=max(0.,dot(N,sun));\r
  float w=max(abs(p.x)/39.,abs(p.y)/56.);\r
  float bowl=smoothstep(1.62,1.01,w);\r
  float field=smoothstep(1.1,.94,w)*smoothstep(5.,.1,p.z);\r
  float side=abs(p.x)>abs(p.y)*.71?abs(p.x)-39.:abs(p.y)-56.;\r
  vec3 flood=normalize(vec3(-p.x,-p.y,31.-p.z));\r
  float toward=max(0.,dot(flood,N));\r
  float gloss=pow(max(0.,dot(N,normalize(flood+v))),24.);\r
  float seat=(.729+.25*toward+.139*sky)*(.658+.342*bowl);\r
  seat*=1.-.249*smoothstep(17.,32.,p.z);\r
  seat+=.041*sin(p.x*.219+p.y*.145)+.021*sin(p.x*.62+p.y*.38);\r
  float lux=mix(seat,1.099,field);\r
  if(base.r>base.g*1.86&&p.z>1.)lux*=1.-.13*exp(-sq((p.z-14.)/3.));\r
  c=base*lux*vec3(1.027,1.031,1.054);\r
  c+=vec3(.042,.047,.06)*fres+vec3(.079,.093,.147)*gloss;\r
  c+=.021*vis*ndl;\r
  if(kind==4)c=c*.53*vec3(1.08,.965,.94);\r
  if(kind==10)c=base*.56+.18*vec3(.9,.95,1.)*(.5+.48*noise(floor(p.xy*.42)))*exp(-sq((w-.988)*5.9));\r
  if(kind==6)c=base*.33+vec3(.124,.132,.184)*(.4+fres+.7*noise(p.xy));\r
  if(kind==7)c=base*1.35+.041;\r
  if(kind==18){\r
   float seatY=abs(p.y);float row=step(41.01,-p.x);\r
   float lift=p.z-row*.487-.185;\r
   float mid=abs(fract((seatY-3.072)/.844+.5)-.5);\r
   float u=mod(-p.x-39.867,1.2)-.6;\r
   float skin=noise(vec2(p.y*238.,p.z*226.+p.x*43.))-.5;\r
   vec3 L=normalize(vec3(11.,-.41,19.));\r
   float V=max(.0,dot(normalize(v+L),N));\r
   float sat=.633+.224*sky+.232*max(.0,dot(N,L))+.094*exp(-sq((lift-1.25)*3.5));\r
   if(lift<.66)sat*=.55+.53*smoothstep(.06,.517,lift);\r
   if(lift>.59&&lift<1.31)sat*=1.-.136*exp(-sq((mid-.209)*17.));\r
   sat*=1.-.34*smoothstep(.88,1.,row)*smoothstep(.95,.34,lift);\r
   c=base*vec3(1.014,.951,.905)*(sat+.086*skin);\r
   c+=vec3(.242,.217,.223)*pow(V,23.)*(.85+skin*.47);\r
   c+=vec3(.126,.145,.172)*fres;\r
   c*=1.-.298*exp(-sq((mid-.221)*18.))*exp(-sq((lift-.843)*2.67));\r
   c+=vec3(.079,.025,.022)*smoothstep(.0,1.2,lift)*sky;\r
   if(p.x> -40.1&&p.z<.2)c*=.8+.12*sin(p.y*1.78);\r
  }\r
  if(kind==19)c=base*(.933+.179*N.x+.093*N.z);\r
  if(kind==1 && p.x< -40.02 && p.x> -42.28 && abs(p.y)>2.4 && abs(p.y)<15.78 && p.z<2.2)c*=1.08;\r
  if(kind==2){\r
   float stripes=smoothstep(.36,.62,fract((p.x+34.)/11.333));\r
   float turf=.927+.086*stripes+.03*(noise(p.xy*.14)-.5);\r
   float pitchLight=.94+.125*exp(-sq(p.x/24.)-sq((p.y+4.)/37.));\r
   c=base*vec3(1.318,1.189,1.034)*pitchLight*turf;\r
   c*=1.-.43*exp(-dot(p.xy+vec2(33.47,49.94),p.xy+vec2(33.47,49.94))*72.);\r
\r
   vec2 xy=abs(p.xy);\r
   float dx=fwidth(p.x),dy=fwidth(p.y);\r
   float ds=min(abs(xy.x-34.),abs(xy.y-50.5));\r
   float sep=min(34.-xy.x,50.5-xy.y);\r
   if(sep>=-.3) {\r
    ds=min(ds,xy.y);\r
    ds=min(ds,abs(length(xy)-9.15));\r
    float pen=length(xy-vec2(0.,39.5));\r
    if(xy.y<=34.)ds=min(ds,abs(pen-9.15));\r
    for(int b=0;b<2;b++){\r
     float w=b==0?9.16:20.16;\r
     float y=b==0?45.:34.;\r
     ds=min(ds,abs(max(xy.x-w,y-xy.y)));\r
    }\r
    float diff=clamp(max(dx,dy),.03,2.5);\r
    float amt=(1.-smoothstep(.04,.09+diff*.62,ds))*clamp(.167/diff,.17,1.);\r
    c=mix(c,vec3(.95,.967,.936),amt*.90);\r
   }\r
   c+=vec3(.06,.068,.026)*fres;\r
   c*=.94+.1*exp(-sq(p.y/42.));\r
  }\r
 }\r
 if(kind==20||kind==2||kind==0){\r
  vec2 rel=p.xy+vec2(33.47,49.94);\r
  if(length(rel)<.8 && p.z<.17){\r
   if(kind==20){\r
    c=base*mix(.654,1.119,smoothstep(.0,.026,p.z))*(.872+.241*noise(p.xy*456.));\r
   }\r
   float occlusion=.58*exp(-dot(rel,rel)*55.)+.31*exp(-dot(rel,rel)*332.);\r
   c*=1.-occlusion;\r
   c*=1.-.29*exp(-dot(rel+vec2(-.117,.034),rel+vec2(-.117,.034))*54.);\r
  }\r
 }\r
 if(kind==21){\r
  vec3 local=p-vec3(-33.47,-49.94,.1095);\r
  vec3 r=normalize(local);\r
  vec3 b=normalize(.872*r+.128*N);\r
  vec3 L=normalize(vec3(.47,.51,.733));\r
  vec3 R=normalize(vec3(-.86,-.24,.41));\r
  float f1=max(dot(L,b),0.),f2=max(dot(R,b),0.);\r
  float ao=.46+.54*smoothstep(.0,.105,p.z);\r
  float micro=noise((local.xy+local.z*vec2(.41,.865))*937.);\r
  float seam=smoothstep(.1102,.1134,length(local));\r
  vec3 grain=vec3(.052*(micro-.5));\r
  c=(base+grain)*(.405+.481*f1+.236*f2+.103*b.z)*ao*(.79+.21*seam);\r
  c+=vec3(.027,.062,.014)*max(.0,-b.z);\r
  c+=vec3(.103,.114,.123)*(.59+micro)*pow(max(dot(normalize(L+v),b),0.),24.);\r
  c+=vec3(.25,.25,.25)*pow(max(dot(normalize(R+v),b),0.),52.)+.086*pow(1.-abs(dot(b,v)),3.);\r
 }\r
 if(kind==3)c=base*(room==1?1.52:(tunnel?2.16:((p.z>25.&&N.z>-.4)?6.9:2.33)));\r
 if(kind==23)c=base*4.4;\r
 if(kind==22)c=base*(.31+.126*sky+.09*cos(.4*p.x+.119*p.y))*vec3(.89,.97,1.22);\r
 if(eye.z>44.&&room==0){\r
  vec2 xy=abs(p.xy);\r
  float rim0=max(xy.x/39.,xy.y/56.);\r
  float stadium=smoothstep(1.27,.86,rim0);\r
  float pool=mod(p.x+3.64,13.8)-6.9;float column=mod(p.y+6.42,17.76)-8.88;\r
  vec2 dxy=abs(xy-vec2(109.,121.));\r
  float amber=exp(-sq(pool/4.4)-sq(dxy.y/5.1))+exp(-sq(column/4.6)-sq(dxy.x/5.9));\r
  if(kind==9 || p.z<-1.2)c*=.21+.124*noise(floor(p.xy*.83));\r
  if(kind==0&&rim0>1.37)c*=.342;\r
  if(kind==4&&N.z>.1){\r
   c*=.72+.14*cos(p.x*.22+p.y*.126);\r
   c+=vec3(.021,.032,.049)*noise(p.xy*.27);\r
  }\r
  if(kind==10)c*=.84;\r
  if(p.z<14.5 && rim0>1.5)c+=vec3(.336,.175,.059)*amber;\r
  if(kind==2)c*=vec3(1.076,1.113,1.066);\r
  if(rim0<1.74&&p.z>25. && kind!=3){\r
    float glow=exp(-sq((rim0-1.)*17.));\r
    c+=vec3(.096,.108,.171)*glow;\r
  }\r
 }\r
 c*=exposure;\r
 if(room==0&&p.z<1. && abs(p.x)<34.2&&abs(p.y)<50.75&&kind==0&&col.b>.78&&p.z<.035)c*=1.19;\r
 float fog=1.-exp(-max(0.,dist-12.)*.00143-max(0.,dist-178.)*.0029);\r
 if(eye.z>44.)c=mix(c,vec3(.058,.079,.109),fog*.685);\r
 else c=mix(c,mix(vec3(.233,.268,.305),vec3(.385,.396,.412),pow(max(0.,dot(-v,sun)),3.)),fog);\r
 if(any(isnan(c))||any(isinf(c)))c=base*.36;\r
 frag=vec4(c,1.);\r
}\r
`;var ji=`// Evening lighting for the new exterior work.\r
float rnd2(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711056,.00583715))));}\r
vec3 masonry(vec2 uv,vec3 color, float scale) {\r
 vec2 f=uv*vec2(4.43,13.1)*scale;\r
 f.x+=.5*mod(floor(f.y),2.);\r
 vec2 b=floor(f);vec2 u=fract(f);\r
 float rr=noise(b+.5);\r
 float wear=noise(uv*87.)*.068+noise(uv*24.)*.068;\r
 float edge=max(abs(u.x-.5)*1.953,abs(u.y-.5)*2.11);\r
 float soft=min(.31,length(fwidth(f))*.127);\r
 float mortar=smoothstep(.907-soft,.968+soft,edge+.036*wear);\r
 float mask=1.-smoothstep(.82,1.8,length(fwidth(f)));\r
 float lip=smoothstep(.22,.06,u.y)*.23-smoothstep(.76,.95,u.y)*.31;\r
 vec3 c=color*(.718+rr*.443+wear+mask*lip)+vec3(.069,.07,.055)*(rnd2(b)-.5);\r
 return mix(c,vec3(.633,.502,.416)*(.8+rr*.29),mix(.127,mortar,mask)*.67);\r
}\r
float spotlight(vec2 p,vec2 centre,vec2 spread){vec2 d=(p-centre)/spread;return exp(-dot(d,d));}\r
vec3 deck(vec2 u,vec3 b) {\r
 vec2 v=u*vec2(1.25,2.5);\r
 v.x+=floor(v.y)*.5;\r
 float seam=smoothstep(.476,.505,max(abs(fract(v.x)-.5),abs(fract(v.y)-.5)));\r
 float grain=.092*noise(u*16.)+.26*noise(u*160.);\r
 return b*(.73+.18*noise(floor(v))+grain-.23*seam);\r
}\r
vec3 brushed(vec3 b,vec3 N,vec3 v,vec2 st,vec3 L,float lit){\r
 vec3 r=reflect(-v,N);\r
 float gloss=pow(abs(dot(N,normalize(v+L))),26.);\r
 float g=pow(.5+.5*cos(7.*r.z+1.5*r.y-.2),4.);\r
 float shine=.73+.22*r.z+.097*sin(st.y*5.+r.z*2.)+.1*g;\r
 vec3 c=b*(lit+shine*.53);\r
 c*=.967+.066*noise(vec2(2.,65.)*st);\r
 c+=vec3(.27,.18,.086)*gloss+vec3(.079,.112,.179)*(.34+.66*g)*(.68+.32*r.z);\r
 return c;\r
}\r
vec3 extlight(vec3 b,vec3 N,vec3 v,vec3 p,int k){\r
 bool gate=p.x>74.;\r
 bool wall=p.x< -98.2 && abs(p.y+8.)<12.5 && p.z>6.34 && p.z<17.35;\r
 vec3 local=gate?vec3(p.y-53.7,87.-p.x,p.z):vec3(-p.y,p.x+97.,p.z);\r
 if(wall)local-=vec3(8.,-4.1,7.5);\r
 float x=local.x,z=local.z,y=local.y;\r
 vec2 st=local.xz;\r
 vec3 l=normalize((gate?vec3(1.,-3.6,7.1):wall?vec3(-1.,-2.4,7.1):vec3(42.,-11.,1.8))-local);\r
 float ndl=max(.0,dot(l,N));\r
 float rim=pow(clamp(1.-dot(N,v),0.,1.),3.5);\r
 vec3 c=vec3(0.);\r
 if(k==11)b=masonry(st,b,1.);\r
 if(k==16)b=deck(local.xy,b);\r
 if(gate){\r
  float lamp=spotlight(vec2(abs(x),z),vec2(4.32,3.36),vec2(.886,1.71));\r
  float shaft=.44+.126*N.z+.27*ndl+.47*lamp;\r
  if(k==11) c=b*vec3(1.21,.964,.794)*shaft;\r
  if(k==12){\r
   bool brightMetal=b.r>.61 && b.g>.425;\r
   float edgeLit=.34+.29*ndl+.077*N.z+.26*abs(sin(x*2.+.8*z));\r
   if(brightMetal)c=brushed(b,N,v,st,l,edgeLit)*vec3(1.24,1.05,.858);\r
   else {\r
    c=b*(.433+.318*ndl+lamp)+.02;\r
    c+=vec3(.223,.226,.232)*pow(max(dot(normalize(v+l),N),0.),19.)*.78+vec3(.232,.21,.146)*rim;\r
    if(b.r>b.g*1.8)c=b*(.95+ndl*.35);\r
   }\r
  }\r
  if(k==13)c=mix(vec3(.98,.63,.36)*(.65+.51*noise(floor(st*vec2(1.,.676)))),vec3(.224,.26,.34),.18+rim*.32);\r
  if(k==14){\r
   float q=.36+.12*cos(1.6*x-.28)+.08*sin(.71*z);\r
   c=b*mix(vec3(.292,.367,.49),vec3(.917,1.112,1.32),smoothstep(3.38,10.,z))*(.67+.45*q);\r
   c+=vec3(.05,.044,.046)*(N.z+.9);\r
   c*=.55;\r
   c+=vec3(.067,.07,.079)*spotlight(st,vec2(1.,6.5),vec2(5.1,2.9));\r
  }\r
  if(k==16)c=b*vec3(.59,.565,.666)*(.524+.636*lamp+.079*cos(11.*x))+.028;\r
 }else if(wall){\r
  float pool=.68+.23*spotlight(st,vec2(-3.7,4.7),vec2(1.78,3.0))+.113*cos(x*1.42);\r
  float key=.5+.36*ndl+.14*N.z;\r
  if(k==11){\r
   c=b*key*vec3(1.21,1.108,1.0)*pool;\r
   c+=vec3(.219,.006,.0)*exp(-sq((z-6.46)*2.51));\r
   c*=1.-.44*smoothstep(5.97,6.637,z);\r
  }else if(k==12 || k==17){\r
   c=brushed(b,N,v,st,l,.357+.2*ndl+.08*cos(z*2.3+x*.3))*vec3(1.,1.016,1.052);\r
   if(k==17)c+=vec3(.066);\r
  }else if(k==14 && y<-.121 && z<2.41){\r
    vec2 h=floor(st*vec2(32.,29.));\r
    vec2 cloth=vec2(h.x,h.y-3.8*sin(h.x*.052)-1.56*cos(h.x*.147));\r
    float tier=floor(cloth.y/13.);\r
    float f=mod(cloth.y,13.);\r
    float t=mod(cloth.x+27.*tier,63.);\r
    float gr=noise(h*.599+.5);\r
    float fold=.747+.253*cos(.24*h.x+.12*h.y)+.13*sin(.48*h.x);\r
    c=mix(vec3(.296,.027,.044),vec3(.76,.06,.099),noise(vec2(tier,floor((cloth.x+27.*tier)/63.))));\r
    float whiteBand=smoothstep(1.,.3,abs(f-4.))+.81*smoothstep(1.,.2,abs(f-10.))+.63*step(58.,t)+.76*step(t,.93);\r
    if(f<2.5)c*=.46;\r
    c=mix(c,vec3(.792,.688,.582),clamp(whiteBand,0.,1.));\r
    c*=fold*(.61+.41*gr);\r
  }else if(k==16)c=b*.57;\r
  else c=b*(.36+.3*ndl+.12*N.z);\r
 }else{\r
  float pool=spotlight(vec2(abs(x),z),vec2(49.5,11.),vec2(8.,26.));\r
  float light=mix(.185,.779,pool)+.133*max(0.,N.z)+.09*ndl;\r
  if(k==11) {\r
   c=b*vec3(1.356,.947,.818)*light;\r
   c+=vec3(.209,.045,.009)*spotlight(vec2(abs(x),z),vec2(49.9,10.57),vec2(4.7,10.));\r
   c*=.65+.35*smoothstep(.15,.75,abs(abs(x)-41.1));\r
   c*=1.-.53*smoothstep(25.,32.5,z);\r
   c*=.88+.11*cos(4.4+sin(x*.8)+sin(z*.367));\r
  }\r
  if(k==12) {\r
   c=b*(.255+.314*N.z+.202*ndl);\r
   c+=vec3(.11,.086,.069)*rim;\r
   if(z>31.&&N.z<-.6)c+=vec3(.181,.184,.18)*(.51+.33*cos(x*.792));\r
  }\r
  if(k==13){\r
   float bay=floor((abs(x)-1.)*.63);\r
   float floor0=floor((z-.2)/4.72);\r
   vec2 pane=vec2(bay,floor0);\r
   float f=noise(pane+.5);float fine=noise(local.xz*17.);\r
   float a=fract((z-.2)/4.72);\r
   c=b*(.732+.37*f);\r
   c*=.68+.23*pow(a,2.)+.15*noise(floor(vec2(x*4.,z*1.75)));\r
   c+=vec3(1.,.647,.233)*pow(max(.0,.5+.5*sin(x*17.+f*6.+cos(25.*z))),8.)*pow(.5+.5*cos(z*8.),4.)*(.06+.64*f);\r
   c+=vec3(.133,.198,.287)*(.22+.75*rim+fine*.104);\r
   if(abs(x)<41. && z>9.1 && z<26.11)c+=vec3(.47,.01,.024)*(.46+pow(.5+.5*cos(z*1.33),3.2))*(.69+.3*f);\r
  }\r
  if(k==14)c=b*vec3(.55,.536,.52)*(.97+.095*cos(x*8.));\r
  if(k==16)c=b*.58+vec3(.095,.068,.052)*rim;\r
  if(k==17)c=brushed(b,N,v,st,l,.51+.21*ndl)*vec3(.962,1.012,1.044);\r
 }\r
 if(k==15)c=b*2.38;\r
 return c;\r
}\r
`;var es=`#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in vec2 st;
layout(location=4) in vec3 offset;
layout(location=5) in vec3 tint;
uniform mat4 VP;
uniform int mode,room,seats;
uniform float tick;
out vec3 p,n,col;
out vec2 uv;
flat out int kind;
void main(){
 p=position+(seats==1?offset:vec3(0.));
 n=normal;
 col=color*(seats==1?tint:vec3(1.));
 uv=st;kind=mode;
 if(kind==19){
  float r=clamp(abs(abs(p.x)-34.)/.478,0.,1.);
  float phase=r*7.-tick*4.26+(p.z-1.387)*4.7;
  p.y+=r*(.058*sin(phase)+.017*cos(1.71*phase+.77));
  p.z+=r*.023*sin(phase+1.73);
  n=normalize(vec3(.95*cos(phase)*r,1.,.276*sin(phase)));
 }
 vec3 loc=p+(room==1?vec3(-65.,-8.,.1):vec3(0.));
 gl_Position=VP*vec4(loc.x,loc.z,-loc.y,1.);
}\r
`;var qo=`#version 300 es
precision highp float;
precision highp int;
`+Qi.replace(/^.*#version 330/,"").replace("//EXTERIOR",()=>ji).replace("uniform sampler2DShadow shadowMap;","").replace(/float shadow\(vec3 P,[\s\S]*?float sq\(/,`float shadow(vec3 P,vec3 N){return 0.55;}
float sq(`).replace("frag=vec4(c,1.);","c=(c-.37)*1.05+.37; c+=vec3(-.009,.003,.027)*(1.-smoothstep(0.,.53,c.g));c=mix(c,1.-.20*exp(-(c-.8)*5.),step(.8,c));frag=vec4(c,1.);");function Yo(r,e,t){let n=r.createProgram();for(let[i,s]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,t]]){let a=r.createShader(i);if(r.shaderSource(a,s),r.compileShader(a),!r.getShaderParameter(a,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(a));r.attachShader(n,a),r.deleteShader(a)}if(r.linkProgram(n),!r.getProgramParameter(n,r.LINK_STATUS))throw Error(r.getProgramInfoLog(n));return n}function Zo(r,e){let t=e[0]===31&&e[1]===139?$i(e):e,n=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0);if(n>8e4||!n)throw Error("Bad scene data");let i=JSON.parse(new TextDecoder().decode(t.subarray(4,n+4))),s=n+4;function a(f){let d=t.subarray(s,s+f);return s=s+f+3&-4,d}function o(f,d){let p=f*d,m=a(p*4),x=d===1?new Uint32Array(p):new Float32Array(p);for(let g=0;g<d;g++){let y=0;for(let S=g*f,T=g;S<(g+1)*f;++S,T+=d)y+=m[S]|m[S+p]<<8|m[S+2*p]<<16|m[S+3*p]<<24,x[T]=d===1?y:y*1e-4}return x}function c(f,d,p=!1){let m=a(f*d*(p?2:1));p&&(m=new Uint16Array(m.buffer,m.byteOffset,f*d));let x=p?new Uint16Array(f*d):new Uint8Array(f*d);for(let g=0;g<d;g++)for(let y=0;y<f;y++)x[y*d+g]=m[g*f+y];return x}function l(f,d){r.bindBuffer(f,r.createBuffer()),r.bufferData(f,d,r.STATIC_DRAW)}function h(f,d,p,m=0){l(r.ARRAY_BUFFER,p),r.enableVertexAttribArray(f),r.vertexAttribPointer(f,f===3?2:3,d,d!==r.FLOAT,0,0),m&&r.vertexAttribDivisor(f,m)}let u=[];for(let[f,d,p,m,x]of i){let g=r.createVertexArray();r.bindVertexArray(g);let y=o(p,3);h(0,r.FLOAT,y),h(1,r.BYTE,c(p,3)),h(2,r.UNSIGNED_BYTE,c(p,3)),(d===1||d===7)&&h(3,r.UNSIGNED_SHORT,c(p,2,!0));let S=o(m,1);l(r.ELEMENT_ARRAY_BUFFER,p<65536?new Uint16Array(S):S),x&&(h(4,r.FLOAT,o(x,3),1),h(5,r.UNSIGNED_BYTE,c(x,3),1)),u.push({group:f,style:d,count:m,instances:x,vao:g,type:p<65536?r.UNSIGNED_SHORT:r.UNSIGNED_INT})}if(r.bindVertexArray(null),s!==t.byteLength)throw Error("Incomplete model");return u}async function ts(r,e,t){let n=r.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw Error("WebGL 2 unavailable");r.addEventListener("webglcontextlost",b=>{b.preventDefault(),t()});let i=matchMedia("(pointer:coarse)").matches||Math.min(screen.width,screen.height)<700,s=i?"texture-mobile.webp":"texture.webp",a=["stands.gz","entrance.gz","inside.gz","streets.gz","touchline.gz",s],o=Pe,c=a.reduce((b,E)=>b+o[E],0),l={};function h(b,E){l[b]=E,e(Math.min(96,Math.floor(Object.values(l).reduce((N,U)=>N+U,0)*96/c)))}async function u(b){for(let E=0;;E++)try{let N=await fetch(b,E?{cache:"reload"}:{});if(!N.ok)throw Error(b);if(!N.body){let H=new Uint8Array(await N.arrayBuffer());return h(b,H.length),H}let U=N.body.getReader(),Q=[],L=0;for(;;){let{done:H,value:z}=await U.read();if(H)break;Q.push(z),L+=z.length,h(b,L)}let Y=new Uint8Array(L),G=0;for(let H of Q)Y.set(H,G),G+=H.length;if(L===0)throw Error("empty");return Y}catch(N){if(E)throw N}}let f=Promise.all(a.map(async b=>{let E=await u(b);if(b===s){let N=new Blob([E],{type:"image/webp"});if(typeof createImageBitmap=="function")try{return await createImageBitmap(N,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let U=new Image;return U.src=URL.createObjectURL(N),await U.decode(),URL.revokeObjectURL(U.src),U}return Zo(n,E)})),d=Yo(n,es,qo);n.useProgram(d);let p={};for(let b of["VP","eye","room","exposure","sun","mode","seats","atlas","noiseMap","tick"])p[b]=n.getUniformLocation(d,b);n.uniform3fv(p.sun,new F(.343,-.96,.671).normalize().toArray()),n.uniform1i(p.noiseMap,1),n.uniform1i(p.atlas,0),n.clearColor(.046,.062,.102,1),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.disable(n.CULL_FACE),n.vertexAttrib3f(5,1,1,1);let m=await f,x=m.pop(),g=m.flat();n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,n.createTexture()),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,x),x.close?.(),n.generateMipmap(n.TEXTURE_2D);let y=n.getExtension("EXT_texture_filter_anisotropic");y&&n.texParameterf(n.TEXTURE_2D,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i?4:8,n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,n.createTexture());let S=new Uint8Array(512*512),T=1892;for(let b=0;b<S.length;b++)T=T*1664525+1013904223>>>0,S[b]=T>>>24;n.texImage2D(n.TEXTURE_2D,0,n.R8,512,512,0,n.RED,n.UNSIGNED_BYTE,S),n.generateMipmap(n.TEXTURE_2D);for(let b=0;b<2;b++)n.activeTexture(n.TEXTURE0+b),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR);let M=new it(60,1,.03,1500),I=new ee,P=new F;function k(){let b=r.clientWidth,E=r.clientHeight,N=Math.min(i?1.8:2,window.devicePixelRatio||1,Math.sqrt((i?128e4:3e6)/(b*E)));r.width=Math.max(1,Math.round(b*N)),r.height=Math.max(1,Math.round(E*N)),n.viewport(0,0,r.width,r.height),M.aspect=b/E}function V({p:b,q:E,fov:N,idx:U,roll:Q=0,gain:L=1,t:Y=0}){let G=U===1||U===2,H=U===11,z={13:"Main Entrance",14:"Shankly Gates",15:"Champions Wall"}[U];M.position.fromArray(b),M.lookAt(P.fromArray(E)),Q&&M.rotateZ(Q),M.fov=N,M.near=H?1.3:G?.025:[3,4,8,14,15,16].includes(U)?.038:.24,M.updateProjectionMatrix(),M.updateMatrixWorld(),I.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.uniformMatrix4fv(p.VP,!1,I.elements),n.uniform1i(p.room,+G),n.uniform3f(p.eye,b[0]+(G?65:0),-b[2]+(G?8:0),b[1]-(G?.1:0)),n.uniform1f(p.tick,Y),n.uniform1f(p.exposure,L);for(let{group:ae,style:Te,count:Oe,instances:_e,vao:xt,type:we}of g)ae==="Dressing room"===G&&(z&&ae!==z&&!["Terraces","Stanley Park","Plaza"].includes(ae)||!z&&!H&&["Main Entrance","Shankly Gates","Champions Wall","Terraces","Stanley Park","Plaza"].includes(ae)||ae==="Corner ball"&&U!==8||(n.bindVertexArray(xt),n.uniform1i(p.mode,Te),n.uniform1i(p.seats,+(_e!==0)),_e?n.drawElementsInstanced(n.TRIANGLES,Oe,we,0,_e):n.drawElements(n.TRIANGLES,Oe,we,0)));n.bindVertexArray(null)}if(k(),n.isContextLost()||n.getError()!==n.NO_ERROR)throw Error("3D resources unavailable");return{resize:k,render:V}}var he=[{name:"Anfield",cn:"球场全景",p:[-58,148,112],q:[0,11,0],fov:76,kit:!1,room:!1,idx:11,wide:62},{name:"Main Stand Entrance",cn:"主看台外墙",p:[-128.8742957677037,8.0708546752,28.927240725333334],q:[-97,19.564765684432594,45.59812740385185],fov:55.81978232888889,kit:!1,room:!1,idx:13,wide:47},{name:"Shankly Gates",cn:"香克利大门",p:[96.00953594074075,1.864188645925926,-52.504385060740745],q:[87,3.500688106666667,-53.73791387851852],fov:82.32721777777778,kit:!1,room:!1,idx:14,wide:66},{name:"The Champions Wall",cn:"冠军墙",p:[-106.15402411349332,10.806105879893334,3.4604822698666666],q:[-101.1,11.240878673920001,4.1744221798400005],fov:73.80218538666666,kit:!1,room:!1,idx:15,wide:66},{name:"Club Crest",cn:"更衣室队徽",p:[-65.06212387536593,2.9402134592474076,9.2670338048],q:[-64.99798307593481,.1164277618725926,7.99520069869037],fov:95.91316290370371,kit:!1,room:!0,idx:1,wide:88},{name:"Home Dressing Room",cn:"主队更衣室",p:[-64.28188909776593,1.9707265856474074,9.963825612800001],q:[-65.59068623113481,1.248499390672593,5.43943716589037],fov:87.31079490370371,kit:!1,room:!0,idx:1,wide:73},{name:"This Is Anfield",cn:"通道标牌",p:[-51.912468211916796,1.63676793260032,-.12949967421439995],q:[-49.5318678674432,2.2492649166847998,0],fov:74.58383598592,kit:!1,room:!1,idx:3,wide:59},{name:"Players’ Tunnel",cn:"球员通道",p:[-48.15660053333333,1.4165109041551947,-.038694719999999974],q:[-30.380546133333315,1.5586592000000015,.016462933333332763],fov:79.68639999999999,kit:!1,room:!1,idx:4,wide:64},{name:"Pitchside",cn:"草坪边线",p:[-35.7689317777408,1.61192985449523,.02515010107392],q:[21.963339811020802,6.5066328332288,-1.9432183801856],fov:66.3853956096,kit:!1,room:!1,idx:4,wide:59},{name:"Sir Kenny Dalglish Stand",cn:"达格利什看台",p:[-3.8408013961215994,5.9543886610432,-4.040919145881599],q:[45.587945922559996,13.31226494533632,-1.68915830784],fov:72.58794592256,kit:!1,room:!1,idx:5,wide:58},{name:"Main Stand",cn:"主看台",p:[23.826324684800007,11.166870809599992,8.745117002240024],q:[-52.19381862400001,17.116343219199997,-3.366847283199998],fov:71.6115072,kit:!1,room:!1,idx:6,wide:59},{name:"The Dugouts",cn:"替补席",p:[-39.31751565963767,1.1443898639756933,-4.076801151683107],q:[-40.78200430241027,1.16413009807224,-5.272209946263974],fov:59.21726036142667,kit:!1,room:!1,idx:16,wide:51},{name:"Anfield Road Stand",cn:"安菲尔德路看台",p:[-16.10219489280002,7.46912694613334,-4.347075362133311],q:[2.0139391146666688,10.553728341333336,-62.085901653333345],fov:71.38735359999998,kit:!1,room:!1,idx:7,wide:59},{name:"View from Anfield Road",cn:"安菲尔德路看台上层",p:[13,21.55,-79],q:[0,3.6,28],fov:79,kit:!1,room:!1,idx:7,wide:61},{name:"The Kop End",cn:"Kop 端角球区",p:[-34.44416738474666,.32828931242666676,49.87609674069333],q:[-33.38932172117333,.07708466346666666,49.934152879786666],fov:49.711901440000005,kit:!1,room:!1,idx:8,wide:45},{name:"The Kop",cn:"Kop 看台",p:[-1.879024202666662,6.462817361066663,-16.532426737279984],q:[0,10.152550459733334,67.48306922666666],fov:80.13544618666667,kit:!1,room:!1,idx:9,wide:59},{name:"The View from the Kop",cn:"Kop 视角",p:[.03250958506666812,7.513443273386667,64.01070586026667],q:[.4761105407999998,3.7013287099733336,37.56343983786667],fov:74.23662762666666,kit:!1,room:!1,idx:10,wide:59},{name:"Joe Gomez",cn:"2 号  乔·戈麦斯",p:[-66.684,1.6700000000000002,10.02],q:[-68.32,1.637,9.928],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Jérémy Jacquet",cn:"5 号  雅凯",p:[-66.684,1.6700000000000002,9.051],q:[-68.32,1.637,8.959],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Milos Kerkez",cn:"6 号  凯尔凯兹",p:[-66.684,1.6700000000000002,8.082],q:[-68.32,1.637,7.99],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Jeremie Frimpong",cn:"30 号  弗林蓬",p:[-66.684,1.6700000000000002,7.1129999999999995],q:[-68.32,1.637,7.021],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Ryan Gravenberch",cn:"38 号  赫拉芬贝赫",p:[-66.684,1.6700000000000002,6.144],q:[-68.32,1.637,6.052],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Alexis Mac Allister",cn:"10 号  麦卡利斯特",p:[-67.53,1.665,6.5120000000000005],q:[-67.42,1.637,4.88],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Virgil van Dijk",cn:"4 号  范戴克",p:[-66.562,1.665,6.5120000000000005],q:[-66.452,1.637,4.88],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Florian Wirtz",cn:"7 号  维尔茨",p:[-65.594,1.665,6.5120000000000005],q:[-65.484,1.637,4.88],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Dominik Szoboszlai",cn:"8 号  索博斯洛伊",p:[-64.626,1.665,6.5120000000000005],q:[-64.516,1.637,4.88],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Alexander Isak",cn:"9 号  伊萨克",p:[-63.658,1.665,6.5120000000000005],q:[-63.548,1.637,4.88],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Cody Gakpo",cn:"18 号  加克波",p:[-62.69,1.665,6.5120000000000005],q:[-62.58,1.637,4.88],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Hugo Ekitike",cn:"22 号  埃基蒂克",p:[-63.316,1.6700000000000002,5.947],q:[-61.68,1.637,6.052],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Conor Bradley",cn:"12 号  布拉德利",p:[-63.316,1.6700000000000002,6.916],q:[-61.68,1.637,7.021],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Wataru Endo",cn:"3 号  远藤航",p:[-63.316,1.6700000000000002,7.885],q:[-61.68,1.637,7.99],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Bradley Barcola",cn:"29 号  巴尔科拉",p:[-63.316,1.6700000000000002,8.854],q:[-61.68,1.637,8.959],fov:69,kit:!0,room:!0,idx:2,wide:74},{name:"Giovanni Leoni",cn:"15 号  莱奥尼",p:[-63.316,1.6700000000000002,9.823],q:[-61.68,1.637,9.928],fov:69,kit:!0,room:!0,idx:2,wide:74}];var Zn=[{name:"Anfield",cn:"安菲尔德",idx:13,fromTime:0,toTime:4.5,room:!1,spot:1,frames:[[-134.5,6.69,22.2,-97,20.04,43.1,57,0,1],[-134.42407,6.70864,22.29079,-97,20.03359,43.13372,56.9841,0,1],[-134.34255,6.72865,22.38828,-97,20.0267,43.16992,56.967,0,1],[-134.25557,6.75,22.4923,-97,20.01935,43.20854,56.9487,0,1],[-134.16324,6.77266,22.6027,-97,20.01155,43.24954,56.9294,0,1],[-134.0657,6.7966,22.71933,-97,20.00331,43.29285,56.9089,0,1],[-133.96308,6.82179,22.84205,-97,19.99464,43.33842,56.8874,0,1],[-133.8555,6.84819,22.97069,-97,19.98556,43.38619,56.8648,0,1],[-133.7431,6.87579,23.10511,-97,19.97606,43.43611,56.8412,0,1],[-133.62598,6.90453,23.24515,-97,19.96617,43.48811,56.8166,0,1],[-133.5043,6.9344,23.39067,-97,19.95589,43.54215,56.7911,0,1],[-133.37816,6.96536,23.5415,-97,19.94523,43.59816,56.7646,0,1],[-133.2477,6.99738,23.6975,-97,19.93421,43.65609,56.7373,0,1],[-133.11305,7.03043,23.85852,-97,19.92284,43.71588,56.709,0,1],[-132.97433,7.06448,24.02441,-97,19.91112,43.77748,56.6799,0,1],[-132.83167,7.0995,24.195,-97,19.89907,43.84083,56.65,0,1],[-132.68519,7.13545,24.37015,-97,19.88669,43.90588,56.6193,0,1],[-132.53503,7.17231,24.54972,-97,19.87401,43.97256,56.5878,0,1],[-132.38131,7.21004,24.73354,-97,19.86102,44.04082,56.5555,0,1],[-132.22416,7.24862,24.92146,-97,19.84775,44.1106,56.5226,0,1],[-132.0637,7.288,25.11333,-97,19.83419,44.18185,56.4889,0,1],[-131.90007,7.32816,25.30901,-97,19.82037,44.25451,56.4546,0,1],[-131.73338,7.36908,25.50833,-97,19.80629,44.32853,56.4196,0,1],[-131.56378,7.41071,25.71115,-97,19.79196,44.40385,56.384,0,1],[-131.39137,7.45303,25.91731,-97,19.7774,44.48041,56.3478,0,1],[-131.2163,7.496,26.12667,-97,19.76261,44.55815,56.3111,0,1],[-131.03868,7.5396,26.33906,-97,19.7476,44.63702,56.2738,0,1],[-130.85865,7.58379,26.55434,-97,19.73239,44.71696,56.2361,0,1],[-130.67633,7.62854,26.77236,-97,19.71699,44.79792,56.1978,0,1],[-130.49185,7.67382,26.99297,-97,19.70141,44.87984,56.1591,0,1],[-130.30533,7.7196,27.216,-97,19.68565,44.96267,56.12,0,1],[-130.11691,7.76585,27.44131,-97,19.66974,45.04634,56.0805,0,1],[-129.92671,7.81253,27.66876,-97,19.65367,45.1308,56.0406,0,1],[-129.73486,7.85963,27.89818,-97,19.63746,45.21599,56.0003,0,1],[-129.54148,7.90709,28.12942,-97,19.62113,45.30186,55.9598,0,1],[-129.3467,7.9549,28.36233,-97,19.60467,45.38835,55.9189,0,1],[-129.15066,8.00302,28.59677,-97,19.58811,45.47541,55.8778,0,1],[-128.95346,8.05142,28.83257,-97,19.57145,45.56297,55.8364,0,1],[-128.75526,8.10007,29.06959,-97,19.55471,45.65099,55.7948,0,1],[-128.55616,8.14894,29.30767,-97,19.53789,45.7394,55.753,0,1],[-128.3563,8.198,29.54667,-97,19.52101,45.82815,55.7111,0,1],[-128.1558,8.24721,29.78642,-97,19.50407,45.91718,55.669,0,1],[-127.95479,8.29655,30.02678,-97,19.48709,46.00644,55.6269,0,1],[-127.75341,8.34598,30.2676,-97,19.47008,46.09586,55.5846,0,1],[-127.55177,8.39548,30.50873,-97,19.45304,46.1854,55.5423,0,1],[-127.35,8.445,30.75,-97,19.436,46.275,55.5,0,1],[-127.14823,8.49452,30.99127,-97,19.41896,46.3646,55.4577,0,1],[-126.94659,8.54402,31.2324,-97,19.40192,46.45414,55.4154,0,1],[-126.74521,8.59345,31.47322,-97,19.38491,46.54356,55.3731,0,1],[-126.5442,8.64279,31.71358,-97,19.36793,46.63282,55.331,0,1],[-126.3437,8.692,31.95333,-97,19.35099,46.72185,55.2889,0,1],[-126.14384,8.74106,32.19233,-97,19.33411,46.8106,55.247,0,1],[-125.94474,8.78993,32.43041,-97,19.31729,46.89901,55.2052,0,1],[-125.74654,8.83858,32.66743,-97,19.30055,46.98703,55.1636,0,1],[-125.54934,8.88698,32.90323,-97,19.28389,47.07459,55.1222,0,1],[-125.3533,8.9351,33.13767,-97,19.26733,47.16165,55.0811,0,1],[-125.15852,8.98291,33.37058,-97,19.25087,47.24814,55.0402,0,1],[-124.96514,9.03037,33.60182,-97,19.23454,47.33401,54.9997,0,1],[-124.77329,9.07747,33.83124,-97,19.21833,47.4192,54.9594,0,1],[-124.58309,9.12415,34.05869,-97,19.20226,47.50366,54.9195,0,1],[-124.39467,9.1704,34.284,-97,19.18635,47.58733,54.88,0,1],[-124.20815,9.21618,34.50703,-97,19.17059,47.67016,54.8409,0,1],[-124.02367,9.26146,34.72764,-97,19.15501,47.75208,54.8022,0,1],[-123.84135,9.30621,34.94566,-97,19.13961,47.83304,54.7639,0,1],[-123.66132,9.3504,35.16094,-97,19.1244,47.91298,54.7262,0,1],[-123.4837,9.394,35.37333,-97,19.10939,47.99185,54.6889,0,1],[-123.30863,9.43697,35.58269,-97,19.0946,48.06959,54.6522,0,1],[-123.13622,9.47929,35.78885,-97,19.08004,48.14615,54.616,0,1],[-122.96662,9.52092,35.99167,-97,19.06571,48.22147,54.5804,0,1],[-122.79993,9.56184,36.19099,-97,19.05163,48.29549,54.5454,0,1],[-122.6363,9.602,36.38667,-97,19.03781,48.36815,54.5111,0,1],[-122.47584,9.64138,36.57854,-97,19.02425,48.4394,54.4774,0,1],[-122.31869,9.67996,36.76646,-97,19.01098,48.50918,54.4445,0,1],[-122.16497,9.71769,36.95028,-97,18.99799,48.57744,54.4122,0,1],[-122.01481,9.75455,37.12985,-97,18.98531,48.64412,54.3807,0,1],[-121.86833,9.7905,37.305,-97,18.97293,48.70917,54.35,0,1],[-121.72567,9.82552,37.47559,-97,18.96088,48.77252,54.3201,0,1],[-121.58695,9.85957,37.64148,-97,18.94916,48.83412,54.291,0,1],[-121.4523,9.89262,37.8025,-97,18.93779,48.89391,54.2627,0,1],[-121.32184,9.92464,37.9585,-97,18.92677,48.95184,54.2354,0,1],[-121.1957,9.9556,38.10933,-97,18.91611,49.00785,54.2089,0,1],[-121.07402,9.98547,38.25485,-97,18.90583,49.06189,54.1834,0,1],[-120.9569,10.01421,38.39489,-97,18.89594,49.11389,54.1588,0,1],[-120.8445,10.04181,38.52931,-97,18.88644,49.16381,54.1352,0,1],[-120.73692,10.06821,38.65795,-97,18.87736,49.21158,54.1126,0,1],[-120.6343,10.0934,38.78067,-97,18.86869,49.25715,54.0911,0,1],[-120.53676,10.11734,38.8973,-97,18.86045,49.30046,54.0706,0,1],[-120.44443,10.14,39.0077,-97,18.85265,49.34146,54.0513,0,1],[-120.35745,10.16135,39.11172,-97,18.8453,49.38008,54.033,0,1],[-120.27593,10.18136,39.20921,-97,18.83841,49.41628,54.0159,0,1],[-120.20015,10.19996,39.29983,-97,18.83201,49.44994,54,0,1]]},{name:"SHANKLY GATES",cn:"香克利大门",idx:14,fromTime:4.5,toTime:9,room:!1,spot:2,frames:[[96.89,1.64,-51.615,87,3.382,-53.684,80,0,1],[96.87795,1.64307,-51.62717,87,3.38362,-53.68474,80.0319,0,1],[96.86501,1.64636,-51.64025,87,3.38537,-53.68553,80.0661,0,1],[96.8512,1.64988,-51.6542,87,3.38723,-53.68638,80.1026,0,1],[96.83654,1.65361,-51.669,87,3.38921,-53.68727,80.1413,0,1],[96.82106,1.65755,-51.68464,87,3.39129,-53.68822,80.1822,0,1],[96.80477,1.6617,-51.70109,87,3.39349,-53.68922,80.2253,0,1],[96.78769,1.66605,-51.71834,87,3.39579,-53.69026,80.2704,0,1],[96.76985,1.67059,-51.73637,87,3.3982,-53.69136,80.3176,0,1],[96.75126,1.67533,-51.75515,87,3.4007,-53.6925,80.3667,0,1],[96.73194,1.68025,-51.77466,87,3.40331,-53.69368,80.4178,0,1],[96.71192,1.68534,-51.79489,87,3.40601,-53.6949,80.4707,0,1],[96.69121,1.69062,-51.81581,87,3.4088,-53.69617,80.5254,0,1],[96.66983,1.69606,-51.8374,87,3.41168,-53.69748,80.5819,0,1],[96.64781,1.70167,-51.85964,87,3.41465,-53.69883,80.6401,0,1],[96.62517,1.70743,-51.88252,87,3.4177,-53.70022,80.7,0,1],[96.60192,1.71335,-51.906,87,3.42083,-53.70164,80.7615,0,1],[96.57808,1.71942,-51.93008,87,3.42405,-53.7031,80.8245,0,1],[96.55368,1.72564,-51.95473,87,3.42734,-53.70459,80.889,0,1],[96.52873,1.73199,-51.97993,87,3.4307,-53.70612,80.9549,0,1],[96.50326,1.73847,-52.00566,87,3.43413,-53.70768,81.0222,0,1],[96.47728,1.74509,-52.0319,87,3.43763,-53.70927,81.0909,0,1],[96.45082,1.75183,-52.05863,87,3.4412,-53.71089,81.1608,0,1],[96.4239,1.75868,-52.08582,87,3.44483,-53.71254,81.232,0,1],[96.39653,1.76565,-52.11347,87,3.44852,-53.71422,81.3043,0,1],[96.36874,1.77273,-52.14154,87,3.45227,-53.71592,81.3778,0,1],[96.34055,1.77991,-52.17002,87,3.45607,-53.71765,81.4523,0,1],[96.31197,1.78718,-52.19889,87,3.45992,-53.71939,81.5278,0,1],[96.28303,1.79455,-52.22812,87,3.46382,-53.72117,81.6043,0,1],[96.25374,1.80201,-52.25771,87,3.46777,-53.72296,81.6817,0,1],[96.22413,1.80955,-52.28761,87,3.47176,-53.72477,81.76,0,1],[96.19422,1.81716,-52.31783,87,3.47579,-53.7266,81.8391,0,1],[96.16403,1.82485,-52.34833,87,3.47986,-53.72845,81.9189,0,1],[96.13358,1.83261,-52.37909,87,3.48397,-53.73032,81.9994,0,1],[96.10288,1.84042,-52.4101,87,3.48811,-53.7322,82.0805,0,1],[96.07196,1.84829,-52.44133,87,3.49227,-53.73409,82.1622,0,1],[96.04084,1.85622,-52.47277,87,3.49647,-53.736,82.2445,0,1],[96.00954,1.86419,-52.50439,87,3.50069,-53.73791,82.3272,0,1],[95.97807,1.8722,-52.53617,87,3.50493,-53.73984,82.4104,0,1],[95.94647,1.88025,-52.56809,87,3.50919,-53.74178,82.4939,0,1],[95.91474,1.88833,-52.60014,87,3.51347,-53.74372,82.5778,0,1],[95.88291,1.89643,-52.63229,87,3.51776,-53.74567,82.6619,0,1],[95.85101,1.90455,-52.66452,87,3.52206,-53.74762,82.7462,0,1],[95.81904,1.91269,-52.69681,87,3.52637,-53.74958,82.8307,0,1],[95.78703,1.92084,-52.72915,87,3.53068,-53.75154,82.9153,0,1],[95.755,1.929,-52.7615,87,3.535,-53.7535,83,0,1],[95.72297,1.93716,-52.79385,87,3.53932,-53.75546,83.0847,0,1],[95.69096,1.94531,-52.82619,87,3.54363,-53.75742,83.1693,0,1],[95.65899,1.95345,-52.85848,87,3.54794,-53.75938,83.2538,0,1],[95.62709,1.96157,-52.89071,87,3.55224,-53.76133,83.3381,0,1],[95.59526,1.96967,-52.92286,87,3.55653,-53.76328,83.4222,0,1],[95.56353,1.97775,-52.95491,87,3.56081,-53.76522,83.5061,0,1],[95.53193,1.9858,-52.98683,87,3.56507,-53.76716,83.5896,0,1],[95.50046,1.99381,-53.01861,87,3.56931,-53.76909,83.6728,0,1],[95.46916,2.00178,-53.05023,87,3.57353,-53.771,83.7555,0,1],[95.43804,2.00971,-53.08167,87,3.57773,-53.77291,83.8378,0,1],[95.40712,2.01758,-53.1129,87,3.58189,-53.7748,83.9195,0,1],[95.37642,2.02539,-53.14391,87,3.58603,-53.77668,84.0006,0,1],[95.34597,2.03315,-53.17467,87,3.59014,-53.77855,84.0811,0,1],[95.31578,2.04084,-53.20517,87,3.59421,-53.7804,84.1609,0,1],[95.28587,2.04845,-53.23539,87,3.59824,-53.78223,84.24,0,1],[95.25626,2.05599,-53.26529,87,3.60223,-53.78404,84.3183,0,1],[95.22697,2.06345,-53.29488,87,3.60618,-53.78583,84.3957,0,1],[95.19803,2.07082,-53.32411,87,3.61008,-53.78761,84.4722,0,1],[95.16945,2.07809,-53.35298,87,3.61393,-53.78935,84.5477,0,1],[95.14126,2.08527,-53.38146,87,3.61773,-53.79108,84.6222,0,1],[95.11347,2.09235,-53.40953,87,3.62148,-53.79278,84.6957,0,1],[95.0861,2.09932,-53.43718,87,3.62517,-53.79446,84.768,0,1],[95.05918,2.10617,-53.46437,87,3.6288,-53.79611,84.8392,0,1],[95.03272,2.11291,-53.4911,87,3.63237,-53.79773,84.9091,0,1],[95.00674,2.11953,-53.51734,87,3.63587,-53.79932,84.9778,0,1],[94.98127,2.12601,-53.54307,87,3.6393,-53.80088,85.0451,0,1],[94.95632,2.13236,-53.56827,87,3.64266,-53.80241,85.111,0,1],[94.93192,2.13858,-53.59292,87,3.64595,-53.8039,85.1755,0,1],[94.90808,2.14465,-53.617,87,3.64917,-53.80536,85.2385,0,1],[94.88483,2.15057,-53.64048,87,3.6523,-53.80678,85.3,0,1],[94.86219,2.15633,-53.66336,87,3.65535,-53.80817,85.3599,0,1],[94.84017,2.16194,-53.6856,87,3.65832,-53.80952,85.4181,0,1],[94.81879,2.16738,-53.70719,87,3.6612,-53.81083,85.4746,0,1],[94.79808,2.17266,-53.72811,87,3.66399,-53.8121,85.5293,0,1],[94.77806,2.17775,-53.74834,87,3.66669,-53.81332,85.5822,0,1],[94.75874,2.18267,-53.76785,87,3.6693,-53.8145,85.6333,0,1],[94.74015,2.18741,-53.78663,87,3.6718,-53.81564,85.6824,0,1],[94.72231,2.19195,-53.80466,87,3.67421,-53.81674,85.7296,0,1],[94.70523,2.1963,-53.82191,87,3.67651,-53.81778,85.7747,0,1],[94.68894,2.20045,-53.83836,87,3.67871,-53.81878,85.8178,0,1],[94.67346,2.20439,-53.854,87,3.68079,-53.81973,85.8587,0,1],[94.6588,2.20812,-53.8688,87,3.68277,-53.82062,85.8974,0,1],[94.64499,2.21164,-53.88275,87,3.68463,-53.82147,85.9339,0,1],[94.63205,2.21493,-53.89583,87,3.68638,-53.82226,85.9681,0,1],[94.62002,2.21799,-53.90798,87,3.688,-53.823,85.9999,0,1]]},{name:"THE CHAMPIONS WALL",cn:"冠军墙",idx:15,fromTime:9,toTime:13.5,room:!1,spot:3,frames:[[-106.464,10.224,9.66,-101.1,11.176,8.032,72,0,1],[-106.46217,10.22743,9.62347,-101.1,11.17638,8.00927,72.0106,0,1],[-106.46021,10.23111,9.58425,-101.1,11.17679,7.98486,72.022,0,1],[-106.45812,10.23504,9.5424,-101.1,11.17723,7.95882,72.0342,0,1],[-106.4559,10.23921,9.49798,-101.1,11.1777,7.93118,72.0471,0,1],[-106.45355,10.24362,9.45105,-101.1,11.17819,7.90198,72.0607,0,1],[-106.45108,10.24826,9.40168,-101.1,11.1787,7.87126,72.0751,0,1],[-106.4485,10.25311,9.34992,-101.1,11.17925,7.83906,72.0901,0,1],[-106.44579,10.25819,9.29584,-101.1,11.17981,7.80541,72.1059,0,1],[-106.44297,10.26348,9.23949,-101.1,11.1804,7.77035,72.1222,0,1],[-106.44005,10.26898,9.18095,-101.1,11.18101,7.73392,72.1393,0,1],[-106.43701,10.27468,9.12026,-101.1,11.18165,7.69615,72.1569,0,1],[-106.43387,10.28057,9.0575,-101.1,11.18231,7.6571,72.1751,0,1],[-106.43064,10.28666,8.99271,-101.1,11.18298,7.61679,72.194,0,1],[-106.4273,10.29292,8.92597,-101.1,11.18368,7.57526,72.2134,0,1],[-106.42387,10.29937,8.85733,-101.1,11.1844,7.53255,72.2333,0,1],[-106.42034,10.30598,8.78686,-101.1,11.18514,7.4887,72.2538,0,1],[-106.41673,10.31277,8.71462,-101.1,11.18589,7.44375,72.2748,0,1],[-106.41303,10.31971,8.64066,-101.1,11.18667,7.39773,72.2963,0,1],[-106.40925,10.32681,8.56505,-101.1,11.18746,7.35068,72.3183,0,1],[-106.40539,10.33406,8.48785,-101.1,11.18827,7.30264,72.3407,0,1],[-106.40146,10.34145,8.40912,-101.1,11.18909,7.25366,72.3636,0,1],[-106.39745,10.34898,8.32893,-101.1,11.18993,7.20376,72.3869,0,1],[-106.39337,10.35664,8.24733,-101.1,11.19078,7.15298,72.4107,0,1],[-106.38922,10.36443,8.16438,-101.1,11.19165,7.10137,72.4348,0,1],[-106.38501,10.37234,8.08015,-101.1,11.19253,7.04896,72.4593,0,1],[-106.38073,10.38036,7.99469,-101.1,11.19343,6.99578,72.4841,0,1],[-106.3764,10.3885,7.90808,-101.1,11.19433,6.94189,72.5093,0,1],[-106.37202,10.39673,7.82036,-101.1,11.19525,6.8873,72.5348,0,1],[-106.36758,10.40507,7.7316,-101.1,11.19618,6.83208,72.5606,0,1],[-106.36309,10.41349,7.64187,-101.1,11.19712,6.77624,72.5867,0,1],[-106.35856,10.42201,7.55121,-101.1,11.19807,6.71983,72.613,0,1],[-106.35399,10.4306,7.4597,-101.1,11.19903,6.66289,72.6396,0,1],[-106.34937,10.43926,7.3674,-101.1,11.19999,6.60546,72.6665,0,1],[-106.34472,10.448,7.27436,-101.1,11.20097,6.54756,72.6935,0,1],[-106.34003,10.4568,7.18065,-101.1,11.20195,6.48925,72.7207,0,1],[-106.33532,10.46566,7.08633,-101.1,11.20293,6.43056,72.7482,0,1],[-106.33057,10.47456,6.99146,-101.1,11.20393,6.37153,72.7757,0,1],[-106.3258,10.48352,6.8961,-101.1,11.20492,6.31219,72.8035,0,1],[-106.32102,10.49251,6.80031,-101.1,11.20593,6.25259,72.8313,0,1],[-106.31621,10.50154,6.70415,-101.1,11.20693,6.19276,72.8593,0,1],[-106.31138,10.5106,6.60769,-101.1,11.20794,6.13273,72.8873,0,1],[-106.30655,10.51968,6.51098,-101.1,11.20895,6.07256,72.9154,0,1],[-106.3017,10.52878,6.41409,-101.1,11.20997,6.01227,72.9436,0,1],[-106.29685,10.53789,6.31707,-101.1,11.21098,5.9519,72.9718,0,1],[-106.292,10.547,6.22,-101.1,11.212,5.8915,73,0,1],[-106.28715,10.55611,6.12293,-101.1,11.21302,5.8311,73.0282,0,1],[-106.2823,10.56522,6.02591,-101.1,11.21403,5.77073,73.0564,0,1],[-106.27745,10.57432,5.92902,-101.1,11.21505,5.71044,73.0846,0,1],[-106.27262,10.5834,5.83231,-101.1,11.21606,5.65027,73.1127,0,1],[-106.26779,10.59246,5.73585,-101.1,11.21707,5.59024,73.1407,0,1],[-106.26298,10.60149,5.63969,-101.1,11.21807,5.53041,73.1687,0,1],[-106.2582,10.61048,5.5439,-101.1,11.21908,5.47081,73.1965,0,1],[-106.25343,10.61944,5.44854,-101.1,11.22007,5.41147,73.2243,0,1],[-106.24868,10.62834,5.35367,-101.1,11.22107,5.35244,73.2518,0,1],[-106.24397,10.6372,5.25935,-101.1,11.22205,5.29375,73.2793,0,1],[-106.23928,10.646,5.16564,-101.1,11.22303,5.23544,73.3065,0,1],[-106.23463,10.65474,5.0726,-101.1,11.22401,5.17754,73.3335,0,1],[-106.23001,10.6634,4.9803,-101.1,11.22497,5.12011,73.3604,0,1],[-106.22544,10.67199,4.88879,-101.1,11.22593,5.06317,73.387,0,1],[-106.22091,10.68051,4.79813,-101.1,11.22688,5.00676,73.4133,0,1],[-106.21642,10.68893,4.7084,-101.1,11.22782,4.95092,73.4394,0,1],[-106.21198,10.69727,4.61964,-101.1,11.22875,4.8957,73.4652,0,1],[-106.2076,10.7055,4.53192,-101.1,11.22967,4.84111,73.4907,0,1],[-106.20327,10.71364,4.44531,-101.1,11.23057,4.78722,73.5159,0,1],[-106.19899,10.72166,4.35985,-101.1,11.23147,4.73404,73.5407,0,1],[-106.19478,10.72957,4.27562,-101.1,11.23235,4.68163,73.5652,0,1],[-106.19063,10.73736,4.19267,-101.1,11.23322,4.63002,73.5893,0,1],[-106.18655,10.74502,4.11107,-101.1,11.23407,4.57924,73.6131,0,1],[-106.18254,10.75255,4.03088,-101.1,11.23491,4.52934,73.6364,0,1],[-106.17861,10.75994,3.95215,-101.1,11.23573,4.48036,73.6593,0,1],[-106.17475,10.76719,3.87495,-101.1,11.23654,4.43232,73.6817,0,1],[-106.17097,10.77429,3.79934,-101.1,11.23733,4.38527,73.7037,0,1],[-106.16727,10.78123,3.72538,-101.1,11.23811,4.33925,73.7252,0,1],[-106.16366,10.78802,3.65314,-101.1,11.23886,4.2943,73.7462,0,1],[-106.16013,10.79463,3.58267,-101.1,11.2396,4.25045,73.7667,0,1],[-106.1567,10.80108,3.51403,-101.1,11.24032,4.20774,73.7866,0,1],[-106.15336,10.80734,3.44729,-101.1,11.24102,4.16621,73.806,0,1],[-106.15013,10.81343,3.3825,-101.1,11.24169,4.1259,73.8249,0,1],[-106.14699,10.81932,3.31974,-101.1,11.24235,4.08685,73.8431,0,1],[-106.14395,10.82502,3.25905,-101.1,11.24299,4.04908,73.8607,0,1],[-106.14103,10.83052,3.20051,-101.1,11.2436,4.01265,73.8778,0,1],[-106.13821,10.83581,3.14416,-101.1,11.24419,3.97759,73.8941,0,1],[-106.1355,10.84089,3.09008,-101.1,11.24475,3.94394,73.9099,0,1],[-106.13292,10.84574,3.03832,-101.1,11.2453,3.91174,73.9249,0,1],[-106.13045,10.85038,2.98895,-101.1,11.24581,3.88102,73.9393,0,1],[-106.1281,10.85479,2.94202,-101.1,11.2463,3.85182,73.9529,0,1],[-106.12588,10.85896,2.8976,-101.1,11.24677,3.82418,73.9658,0,1],[-106.12379,10.86289,2.85575,-101.1,11.24721,3.79814,73.978,0,1],[-106.12183,10.86657,2.81653,-101.1,11.24762,3.77373,73.9894,0,1],[-106.12,10.86999,2.78007,-101.1,11.248,3.75104,74,0,1]]},{name:"HOME DRESSING ROOM",cn:"主队更衣室",idx:1,fromTime:13.5,toTime:18,room:!0,spot:5,frames:[[-65.07,2.95,9.26,-64.992,.105,8.021,96,0,1],[-65.06518,2.94402,9.2643,-64.99566,.11199,8.00523,95.9469,0,1],[-65.06001,2.93759,9.26892,-64.99959,.11949,7.98829,95.8899,0,1],[-65.0545,2.93074,9.27385,-65.00378,.12749,7.97022,95.8291,0,1],[-65.04864,2.92346,9.27908,-65.00823,.13599,7.95103,95.7645,0,1],[-65.04245,2.91577,9.2846,-65.01293,.14497,7.93077,95.6963,0,1],[-65.03595,2.90768,9.29041,-65.01787,.15441,7.90945,95.6245,0,1],[-65.02912,2.89921,9.29651,-65.02305,.16431,7.8871,95.5493,0,1],[-65.02199,2.89035,9.30287,-65.02847,.17466,7.86374,95.4707,0,1],[-65.01456,2.88112,9.30951,-65.03411,.18543,7.83941,95.3888,0,1],[-65.00685,2.87153,9.3164,-65.03997,.19663,7.81413,95.3037,0,1],[-64.99885,2.86159,9.32354,-65.04605,.20824,7.78792,95.2155,0,1],[-64.99057,2.8513,9.33093,-65.05234,.22025,7.76082,95.1243,0,1],[-64.98203,2.84069,9.33856,-65.05883,.23264,7.73284,95.0301,0,1],[-64.97323,2.82976,9.34642,-65.06551,.2454,7.70402,94.9331,0,1],[-64.96418,2.81852,9.3545,-65.07238,.25853,7.67438,94.8333,0,1],[-64.95489,2.80697,9.3628,-65.07944,.27201,7.64395,94.7309,0,1],[-64.94537,2.79514,9.3713,-65.08668,.28583,7.61275,94.6259,0,1],[-64.93562,2.78302,9.38001,-65.09408,.29998,7.58082,94.5184,0,1],[-64.92565,2.77064,9.38891,-65.10165,.31444,7.54817,94.4085,0,1],[-64.91547,2.75799,9.398,-65.10939,.32921,7.51483,94.2963,0,1],[-64.9051,2.7451,9.40727,-65.11727,.34427,7.48083,94.1819,0,1],[-64.89452,2.73196,9.41671,-65.1253,.35961,7.4462,94.0653,0,1],[-64.88377,2.71859,9.42632,-65.13347,.37521,7.41096,93.9467,0,1],[-64.87283,2.70501,9.43608,-65.14178,.39108,7.37514,93.8261,0,1],[-64.86173,2.69121,9.446,-65.15021,.40719,7.33877,93.7037,0,1],[-64.85046,2.67721,9.45606,-65.15877,.42354,7.30187,93.5795,0,1],[-64.83904,2.66302,9.46626,-65.16745,.44011,7.26446,93.4536,0,1],[-64.82748,2.64865,9.47659,-65.17623,.45688,7.22659,93.3261,0,1],[-64.81578,2.63411,9.48704,-65.18512,.47386,7.18826,93.1971,0,1],[-64.80395,2.61941,9.4976,-65.19411,.49103,7.14951,93.0667,0,1],[-64.792,2.60456,9.50827,-65.20319,.50837,7.11036,92.9349,0,1],[-64.77993,2.58957,9.51905,-65.21235,.52587,7.07084,92.8019,0,1],[-64.76776,2.57445,9.52991,-65.22159,.54353,7.03098,92.6677,0,1],[-64.7555,2.55921,9.54087,-65.23091,.56132,6.99081,92.5325,0,1],[-64.74314,2.54386,9.5519,-65.2403,.57925,6.95034,92.3963,0,1],[-64.73071,2.52841,9.563,-65.24974,.59729,6.90961,92.2592,0,1],[-64.7182,2.51287,9.57417,-65.25924,.61544,6.86864,92.1213,0,1],[-64.70563,2.49725,9.5854,-65.26879,.63368,6.82746,91.9827,0,1],[-64.693,2.48156,9.59668,-65.27839,.652,6.78609,91.8435,0,1],[-64.68033,2.46581,9.608,-65.28801,.67039,6.74457,91.7037,0,1],[-64.66761,2.45001,9.61936,-65.29768,.68884,6.70291,91.5635,0,1],[-64.65486,2.43416,9.63074,-65.30736,.70734,6.66115,91.4229,0,1],[-64.64209,2.41829,9.64215,-65.31706,.72588,6.61931,91.2821,0,1],[-64.6293,2.4024,9.65357,-65.32678,.74443,6.57742,91.1411,0,1],[-64.6165,2.3865,9.665,-65.3365,.763,6.5355,91,0,1],[-64.6037,2.3706,9.67643,-65.34622,.78157,6.49358,90.8589,0,1],[-64.59091,2.35471,9.68785,-65.35594,.80012,6.45169,90.7179,0,1],[-64.57814,2.33884,9.69926,-65.36564,.81866,6.40985,90.5771,0,1],[-64.56539,2.32299,9.71064,-65.37532,.83716,6.36809,90.4365,0,1],[-64.55267,2.30719,9.722,-65.38499,.85561,6.32643,90.2963,0,1],[-64.54,2.29144,9.73332,-65.39461,.874,6.28491,90.1565,0,1],[-64.52737,2.27575,9.7446,-65.40421,.89232,6.24354,90.0173,0,1],[-64.5148,2.26013,9.75583,-65.41376,.91056,6.20236,89.8787,0,1],[-64.50229,2.24459,9.767,-65.42326,.92871,6.16139,89.7408,0,1],[-64.48986,2.22914,9.7781,-65.4327,.94675,6.12066,89.6037,0,1],[-64.4775,2.21379,9.78913,-65.44209,.96468,6.08019,89.4675,0,1],[-64.46524,2.19855,9.80009,-65.45141,.98247,6.04002,89.3323,0,1],[-64.45307,2.18343,9.81095,-65.46065,1.00013,6.00016,89.1981,0,1],[-64.441,2.16844,9.82173,-65.46981,1.01763,5.96064,89.0651,0,1],[-64.42905,2.15359,9.8324,-65.47889,1.03497,5.92149,88.9333,0,1],[-64.41722,2.13889,9.84296,-65.48788,1.05214,5.88274,88.8029,0,1],[-64.40552,2.12435,9.85341,-65.49677,1.06912,5.84441,88.6739,0,1],[-64.39396,2.10998,9.86374,-65.50555,1.08589,5.80654,88.5464,0,1],[-64.38254,2.09579,9.87394,-65.51423,1.10246,5.76913,88.4205,0,1],[-64.37127,2.08179,9.884,-65.52279,1.11881,5.73223,88.2963,0,1],[-64.36017,2.06799,9.89392,-65.53122,1.13492,5.69586,88.1739,0,1],[-64.34923,2.05441,9.90368,-65.53953,1.15079,5.66004,88.0533,0,1],[-64.33848,2.04104,9.91329,-65.5477,1.16639,5.6248,87.9347,0,1],[-64.3279,2.0279,9.92273,-65.55573,1.18173,5.59017,87.8181,0,1],[-64.31753,2.01501,9.932,-65.56361,1.19679,5.55617,87.7037,0,1],[-64.30735,2.00236,9.94109,-65.57135,1.21156,5.52283,87.5915,0,1],[-64.29738,1.98998,9.94999,-65.57892,1.22602,5.49018,87.4816,0,1],[-64.28763,1.97786,9.9587,-65.58632,1.24017,5.45825,87.3741,0,1],[-64.27811,1.96603,9.9672,-65.59356,1.25399,5.42705,87.2691,0,1],[-64.26882,1.95448,9.9755,-65.60062,1.26747,5.39662,87.1667,0,1],[-64.25977,1.94324,9.98358,-65.60749,1.2806,5.36698,87.0669,0,1],[-64.25097,1.93231,9.99144,-65.61417,1.29336,5.33816,86.9699,0,1],[-64.24243,1.9217,9.99907,-65.62066,1.30575,5.31018,86.8757,0,1],[-64.23415,1.91141,10.00646,-65.62695,1.31776,5.28308,86.7845,0,1],[-64.22615,1.90147,10.0136,-65.63303,1.32937,5.25687,86.6963,0,1],[-64.21844,1.89188,10.02049,-65.63889,1.34057,5.23159,86.6112,0,1],[-64.21101,1.88265,10.02713,-65.64453,1.35134,5.20726,86.5293,0,1],[-64.20388,1.87379,10.03349,-65.64995,1.36169,5.1839,86.4507,0,1],[-64.19705,1.86532,10.03959,-65.65513,1.37159,5.16155,86.3755,0,1],[-64.19055,1.85723,10.0454,-65.66007,1.38103,5.14023,86.3037,0,1],[-64.18436,1.84954,10.05092,-65.66477,1.39001,5.11997,86.2355,0,1],[-64.1785,1.84226,10.05615,-65.66922,1.39851,5.10078,86.1709,0,1],[-64.17299,1.83541,10.06108,-65.67341,1.40651,5.08271,86.1101,0,1],[-64.16782,1.82898,10.0657,-65.67734,1.41401,5.06577,86.0531,0,1],[-64.16301,1.82301,10.06999,-65.68099,1.42099,5.05003,86.0001,0,1]]},{name:"FLORIAN WIRTZ",cn:"维尔茨",idx:2,fromTime:18,toTime:21.75,room:!0,spot:24,frames:[[-65.89,1.587,6.352,-65.506,1.627,4.874,69.5,0,1],[-65.88884,1.58714,6.35195,-65.50491,1.62704,4.874,69.4936,0,1],[-65.88758,1.5873,6.3519,-65.50373,1.62708,4.87399,69.4866,0,1],[-65.88622,1.58747,6.35185,-65.50245,1.62713,4.87399,69.4791,0,1],[-65.88476,1.58765,6.35179,-65.50108,1.62718,4.87398,69.471,0,1],[-65.88321,1.58784,6.35173,-65.49963,1.62724,4.87398,69.4625,0,1],[-65.88157,1.58804,6.35167,-65.49809,1.62729,4.87397,69.4534,0,1],[-65.87984,1.58825,6.3516,-65.49647,1.62735,4.87396,69.4438,0,1],[-65.87803,1.58847,6.35153,-65.49477,1.62741,4.87396,69.4338,0,1],[-65.87614,1.58871,6.35146,-65.493,1.62748,4.87395,69.4233,0,1],[-65.87416,1.58895,6.35138,-65.49115,1.62755,4.87394,69.4124,0,1],[-65.87211,1.5892,6.3513,-65.48922,1.62762,4.87393,69.4011,0,1],[-65.86999,1.58946,6.35121,-65.48723,1.62769,4.87393,69.3894,0,1],[-65.8678,1.58973,6.35113,-65.48517,1.62777,4.87392,69.3772,0,1],[-65.86553,1.59001,6.35104,-65.48305,1.62785,4.87391,69.3647,0,1],[-65.86321,1.5903,6.35095,-65.48087,1.62793,4.8739,69.3518,0,1],[-65.86082,1.59059,6.35086,-65.47863,1.62801,4.87389,69.3386,0,1],[-65.85837,1.5909,6.35076,-65.47633,1.6281,4.87388,69.3251,0,1],[-65.85586,1.59121,6.35066,-65.47398,1.62818,4.87388,69.3112,0,1],[-65.8533,1.59152,6.35056,-65.47158,1.62827,4.87387,69.2971,0,1],[-65.85069,1.59184,6.35046,-65.46913,1.62836,4.87386,69.2826,0,1],[-65.84803,1.59217,6.35035,-65.46663,1.62846,4.87385,69.2679,0,1],[-65.84532,1.5925,6.35025,-65.46409,1.62855,4.87384,69.2529,0,1],[-65.84257,1.59284,6.35014,-65.46151,1.62864,4.87383,69.2377,0,1],[-65.83978,1.59319,6.35003,-65.4589,1.62874,4.87382,69.2223,0,1],[-65.83695,1.59353,6.34992,-65.45624,1.62884,4.87381,69.2067,0,1],[-65.83047,1.59433,6.34966,-65.45016,1.62906,4.87378,69.1908,0,1],[-65.81628,1.59608,6.34911,-65.43686,1.62956,4.87373,69.1748,0,1],[-65.79482,1.59872,6.34827,-65.41672,1.6303,4.87365,69.1587,0,1],[-65.76657,1.6022,6.34716,-65.39022,1.63128,4.87355,69.1424,0,1],[-65.73207,1.60645,6.3458,-65.35787,1.63248,4.87342,69.1259,0,1],[-65.69193,1.6114,6.34423,-65.32022,1.63387,4.87328,69.1094,0,1],[-65.6468,1.61696,6.34246,-65.27789,1.63543,4.87311,69.0927,0,1],[-65.59738,1.62304,6.34052,-65.23153,1.63715,4.87293,69.076,0,1],[-65.54438,1.62957,6.33844,-65.18183,1.63898,4.87274,69.0592,0,1],[-65.48859,1.63644,6.33625,-65.12949,1.64092,4.87253,69.0423,0,1],[-65.43076,1.64357,6.33398,-65.07526,1.64292,4.87232,69.0254,0,1],[-65.37172,1.65084,6.33167,-65.01988,1.64497,4.87211,69.0085,0,1],[-65.31228,1.65816,6.32933,-64.96412,1.64703,4.87189,68.9915,0,1],[-65.25324,1.66543,6.32702,-64.90874,1.64908,4.87168,68.9746,0,1],[-65.19541,1.67256,6.32475,-64.85451,1.65108,4.87147,68.9577,0,1],[-65.13962,1.67943,6.32256,-64.80217,1.65302,4.87126,68.9408,0,1],[-65.08662,1.68596,6.32048,-64.75247,1.65485,4.87107,68.924,0,1],[-65.0372,1.69204,6.31854,-64.70611,1.65657,4.87089,68.9073,0,1],[-64.99207,1.6976,6.31677,-64.66378,1.65813,4.87072,68.8906,0,1],[-64.95193,1.70255,6.3152,-64.62613,1.65952,4.87058,68.8741,0,1],[-64.91743,1.7068,6.31384,-64.59378,1.66072,4.87045,68.8576,0,1],[-64.88918,1.71028,6.31273,-64.56728,1.6617,4.87035,68.8413,0,1],[-64.86772,1.71292,6.31189,-64.54714,1.66244,4.87027,68.8252,0,1],[-64.85353,1.71467,6.31134,-64.53384,1.66294,4.87022,68.8092,0,1],[-64.84705,1.71547,6.31108,-64.52776,1.66316,4.87019,68.7933,0,1],[-64.84422,1.71581,6.31097,-64.5251,1.66326,4.87018,68.7777,0,1],[-64.84143,1.71616,6.31086,-64.52249,1.66336,4.87017,68.7623,0,1],[-64.83868,1.7165,6.31075,-64.51991,1.66345,4.87016,68.7471,0,1],[-64.83597,1.71683,6.31065,-64.51737,1.66354,4.87015,68.7321,0,1],[-64.83331,1.71716,6.31054,-64.51487,1.66364,4.87014,68.7174,0,1],[-64.8307,1.71748,6.31044,-64.51242,1.66373,4.87013,68.7029,0,1],[-64.82814,1.71779,6.31034,-64.51002,1.66382,4.87012,68.6888,0,1],[-64.82563,1.7181,6.31024,-64.50767,1.6639,4.87012,68.6749,0,1],[-64.82318,1.71841,6.31014,-64.50537,1.66399,4.87011,68.6614,0,1],[-64.82079,1.7187,6.31005,-64.50313,1.66407,4.8701,68.6482,0,1],[-64.81847,1.71899,6.30996,-64.50095,1.66415,4.87009,68.6353,0,1],[-64.8162,1.71927,6.30987,-64.49883,1.66423,4.87008,68.6228,0,1],[-64.81401,1.71954,6.30979,-64.49677,1.66431,4.87007,68.6106,0,1],[-64.81189,1.7198,6.3097,-64.49478,1.66438,4.87007,68.5989,0,1],[-64.80984,1.72005,6.30962,-64.49285,1.66445,4.87006,68.5876,0,1],[-64.80786,1.72029,6.30954,-64.491,1.66452,4.87005,68.5767,0,1],[-64.80597,1.72053,6.30947,-64.48923,1.66459,4.87004,68.5662,0,1],[-64.80416,1.72075,6.3094,-64.48753,1.66465,4.87004,68.5562,0,1],[-64.80243,1.72096,6.30933,-64.48591,1.66471,4.87003,68.5466,0,1],[-64.80079,1.72116,6.30927,-64.48437,1.66476,4.87002,68.5375,0,1],[-64.79924,1.72135,6.30921,-64.48292,1.66482,4.87002,68.529,0,1],[-64.79778,1.72153,6.30915,-64.48155,1.66487,4.87001,68.5209,0,1],[-64.79642,1.7217,6.3091,-64.48027,1.66492,4.87001,68.5134,0,1],[-64.79516,1.72186,6.30905,-64.47909,1.66496,4.87,68.5064,0,1],[-64.794,1.722,6.309,-64.478,1.665,4.87,68.5,0,1]]},{name:"THIS IS ANFIELD",cn:"这里是安菲尔德",idx:3,fromTime:21.75,toTime:25.5,room:!1,spot:6,frames:[[-53.55,1.44,-.354,-49.38,2.104,-0,66,0,1],[-53.53408,1.44191,-.35182,-49.38148,2.10541,-0,66.0834,0,1],[-53.51677,1.44399,-.34944,-49.38308,2.10695,-0,66.1742,0,1],[-53.49811,1.44624,-.34689,-49.38481,2.1086,-0,66.272,0,1],[-53.47814,1.44864,-.34415,-49.38666,2.11038,-0,66.3767,0,1],[-53.45688,1.45119,-.34123,-49.38864,2.11226,-0,66.4881,0,1],[-53.43439,1.45389,-.33815,-49.39072,2.11426,-0,66.606,0,1],[-53.41071,1.45674,-.3349,-49.39292,2.11636,-0,66.7302,0,1],[-53.38585,1.45972,-.3315,-49.39522,2.11856,-0,66.8604,0,1],[-53.35988,1.46285,-.32794,-49.39763,2.12087,-0,66.9966,0,1],[-53.33282,1.4661,-.32423,-49.40014,2.12327,-0,67.1385,0,1],[-53.30471,1.46947,-.32037,-49.40275,2.12576,-0,67.2858,0,1],[-53.27559,1.47297,-.31638,-49.40545,2.12834,-0,67.4384,0,1],[-53.2455,1.47659,-.31225,-49.40824,2.13101,-0,67.5962,0,1],[-53.21448,1.48032,-.308,-49.41112,2.13376,-0,67.7588,0,1],[-53.18256,1.48415,-.30363,-49.41408,2.1366,-0,67.9261,0,1],[-53.14979,1.48809,-.29913,-49.41712,2.1395,-0,68.0979,0,1],[-53.11619,1.49213,-.29453,-49.42023,2.14248,-0,68.274,0,1],[-53.08182,1.49626,-.28981,-49.42342,2.14553,-0,68.4542,0,1],[-53.0467,1.50048,-.285,-49.42668,2.14865,-0,68.6382,0,1],[-53.01088,1.50478,-.28009,-49.43,2.15183,-0,68.826,0,1],[-52.97439,1.50917,-.27509,-49.43338,2.15506,-0,69.0173,0,1],[-52.93728,1.51363,-.27,-49.43683,2.15835,-0,69.2119,0,1],[-52.89957,1.51816,-.26483,-49.44032,2.1617,-0,69.4095,0,1],[-52.86131,1.52275,-.25958,-49.44387,2.16509,-0,69.6101,0,1],[-52.82253,1.52741,-.25427,-49.44747,2.16853,-0,69.8133,0,1],[-52.78328,1.53213,-.24889,-49.45111,2.17202,-0,70.0191,0,1],[-52.74359,1.5369,-.24344,-49.45479,2.17554,-0,70.2271,0,1],[-52.70351,1.54172,-.23795,-49.45851,2.17909,-0,70.4373,0,1],[-52.66306,1.54658,-.2324,-49.46226,2.18268,-0,70.6493,0,1],[-52.62228,1.55148,-.22681,-49.46604,2.1863,-0,70.863,0,1],[-52.58122,1.55641,-.22118,-49.46985,2.18994,-0,71.0783,0,1],[-52.53991,1.56137,-.21552,-49.47368,2.1936,-0,71.2948,0,1],[-52.4984,1.56636,-.20983,-49.47753,2.19729,-0,71.5124,0,1],[-52.45671,1.57137,-.20411,-49.48139,2.20099,-0,71.731,0,1],[-52.41489,1.5764,-.19838,-49.48527,2.2047,-0,71.9502,0,1],[-52.37297,1.58143,-.19263,-49.48916,2.20841,-0,72.1699,0,1],[-52.331,1.58648,-.18688,-49.49305,2.21214,-0,72.3899,0,1],[-52.289,1.59152,-.18112,-49.49695,2.21586,-0,72.6101,0,1],[-52.24703,1.59657,-.17537,-49.50084,2.21959,-0,72.8301,0,1],[-52.20511,1.6016,-.16962,-49.50473,2.2233,-0,73.0498,0,1],[-52.16329,1.60663,-.16389,-49.50861,2.22701,-0,73.269,0,1],[-52.1216,1.61164,-.15817,-49.51247,2.23071,-0,73.4876,0,1],[-52.08009,1.61663,-.15248,-49.51632,2.2344,-0,73.7052,0,1],[-52.03878,1.62159,-.14682,-49.52015,2.23806,-0,73.9217,0,1],[-51.99772,1.62652,-.14119,-49.52396,2.2417,-0,74.137,0,1],[-51.95694,1.63142,-.1356,-49.52774,2.24532,-0,74.3507,0,1],[-51.91649,1.63628,-.13005,-49.53149,2.24891,-0,74.5627,0,1],[-51.87641,1.6411,-.12456,-49.53521,2.25246,-0,74.7729,0,1],[-51.83672,1.64587,-.11911,-49.53889,2.25598,-0,74.9809,0,1],[-51.79747,1.65059,-.11373,-49.54253,2.25947,-0,75.1867,0,1],[-51.75869,1.65525,-.10842,-49.54613,2.26291,-0,75.3899,0,1],[-51.72043,1.65984,-.10317,-49.54968,2.2663,-0,75.5905,0,1],[-51.68272,1.66437,-.098,-49.55317,2.26965,-0,75.7881,0,1],[-51.64561,1.66883,-.09291,-49.55662,2.27294,-0,75.9827,0,1],[-51.60912,1.67322,-.08791,-49.56,2.27617,-0,76.174,0,1],[-51.5733,1.67752,-.083,-49.56332,2.27935,-0,76.3618,0,1],[-51.53818,1.68174,-.07819,-49.56658,2.28247,-0,76.5458,0,1],[-51.50381,1.68587,-.07347,-49.56977,2.28552,-0,76.726,0,1],[-51.47021,1.68991,-.06887,-49.57288,2.2885,-0,76.9021,0,1],[-51.43744,1.69385,-.06437,-49.57592,2.2914,-0,77.0739,0,1],[-51.40552,1.69768,-.06,-49.57888,2.29424,-0,77.2412,0,1],[-51.3745,1.70141,-.05575,-49.58176,2.29699,-0,77.4038,0,1],[-51.34441,1.70503,-.05162,-49.58455,2.29966,-0,77.5616,0,1],[-51.31529,1.70853,-.04763,-49.58725,2.30224,-0,77.7142,0,1],[-51.28718,1.7119,-.04377,-49.58986,2.30473,-0,77.8615,0,1],[-51.26012,1.71515,-.04006,-49.59237,2.30713,-0,78.0034,0,1],[-51.23415,1.71828,-.0365,-49.59478,2.30944,-0,78.1396,0,1],[-51.20929,1.72126,-.0331,-49.59708,2.31164,-0,78.2698,0,1],[-51.18561,1.72411,-.02985,-49.59928,2.31374,-0,78.394,0,1],[-51.16312,1.72681,-.02677,-49.60136,2.31574,-0,78.5119,0,1],[-51.14186,1.72936,-.02385,-49.60334,2.31762,-0,78.6233,0,1],[-51.12189,1.73176,-.02111,-49.60519,2.3194,-0,78.728,0,1],[-51.10323,1.73401,-.01856,-49.60692,2.32105,-0,78.8258,0,1],[-51.08592,1.73609,-.01618,-49.60852,2.32259,-0,78.9166,0,1],[-51.07003,1.738,-.014,-49.61,2.324,-0,78.9998,0,1]]},{name:"PLAYERS’ TUNNEL",cn:"球员通道",idx:4,fromTime:25.5,toTime:30,room:!1,spot:7,frames:[[-49.38,1.379,-.045,-35.55,1.07,.21,81,0,1.23],[-49.30582,1.3817,-.04462,-35.23657,1.09963,.19827,80.9204,0,1.2288],[-49.22619,1.38459,-.04421,-34.90006,1.13144,.18567,80.8348,0,1.2275],[-49.14121,1.38764,-.04377,-34.54098,1.16538,.17222,80.7436,0,1.2261],[-49.05101,1.39084,-.0433,-34.15987,1.20141,.15796,80.6468,0,1.2246],[-48.95573,1.39414,-.04281,-33.75724,1.23947,.14288,80.5444,0,1.223],[-48.85547,1.39751,-.0423,-33.33362,1.27951,.12702,80.4368,0,1.2214],[-48.75038,1.40091,-.04175,-32.88954,1.32149,.1104,80.324,0,1.2196],[-48.64056,1.40428,-.04119,-32.42552,1.36535,.09302,80.206,0,1.2178],[-48.52615,1.40758,-.0406,-31.94209,1.41105,.07492,80.0832,0,1.2159],[-48.40727,1.41076,-.03999,-31.43976,1.45853,.05612,79.9556,0,1.214],[-48.28405,1.41375,-.03935,-30.91907,1.50775,.03662,79.8232,0,1.212],[-48.1566,1.41651,-.03869,-30.38055,1.55866,.01646,79.6864,0,1.2099],[-48.02505,1.41898,-.03802,-29.8247,1.6112,-.00435,79.5452,0,1.2077],[-47.88954,1.42113,-.03732,-29.25207,1.66533,-.02579,79.3996,0,1.2055],[-47.75017,1.42291,-.0366,-28.66317,1.721,-.04783,79.25,0,1.2032],[-47.60707,1.42431,-.03586,-28.05852,1.77816,-.07047,79.0964,0,1.2008],[-47.46038,1.42533,-.03511,-27.43867,1.83675,-.09368,78.9388,0,1.1984],[-47.3102,1.42596,-.03433,-26.80412,1.89673,-.11743,78.7776,0,1.1959],[-47.15668,1.42625,-.03354,-26.1554,1.95805,-.14172,78.6128,0,1.1934],[-46.99993,1.42624,-.03273,-25.49304,2.02067,-.16652,78.4444,0,1.1908],[-46.84007,1.42601,-.03191,-24.81756,2.08452,-.19181,78.2728,0,1.1882],[-46.67723,1.42564,-.03107,-24.12949,2.14956,-.21757,78.098,0,1.1855],[-46.51153,1.42523,-.03022,-23.42935,2.21574,-.24378,77.92,0,1.1828],[-46.34311,1.42491,-.02935,-22.71767,2.28302,-.27042,77.7392,0,1.18],[-46.17207,1.42479,-.02847,-21.99496,2.35133,-.29748,77.5556,0,1.1772],[-45.99856,1.42501,-.02757,-21.26177,2.42064,-.32493,77.3692,0,1.1743],[-45.82268,1.4257,-.02667,-20.5186,2.49089,-.35275,77.1804,0,1.1714],[-45.64457,1.42695,-.02575,-19.76599,2.56203,-.38093,76.9892,0,1.1685],[-45.46434,1.42887,-.02482,-19.00446,2.63402,-.40944,76.7956,0,1.1655],[-45.28213,1.43152,-.02388,-18.23453,2.7068,-.43827,76.6,0,1.1625],[-45.09806,1.43495,-.02293,-17.45674,2.78032,-.46739,76.4024,0,1.1595],[-44.91225,1.43917,-.02197,-16.67159,2.85454,-.49678,76.2028,0,1.1564],[-44.72482,1.44413,-.02101,-15.87963,2.9294,-.52643,76.0016,0,1.1534],[-44.53591,1.44978,-.02003,-15.08137,3.00486,-.55632,75.7988,0,1.1502],[-44.34563,1.456,-.01905,-14.27734,3.08087,-.58642,75.5944,0,1.1471],[-44.1541,1.46267,-.01807,-13.46806,3.15737,-.61672,75.3888,0,1.144],[-43.96146,1.46961,-.01707,-12.65406,3.23431,-.64719,75.182,0,1.1408],[-43.76783,1.47666,-.01608,-11.83586,3.31166,-.67782,74.974,0,1.1376],[-43.57332,1.48361,-.01507,-11.01398,3.38935,-.70859,74.7652,0,1.1344],[-43.37807,1.49029,-.01407,-10.18896,3.46733,-.73948,74.5556,0,1.1312],[-43.1822,1.49652,-.01306,-9.36132,3.54557,-.77047,74.3452,0,1.128],[-42.98584,1.50214,-.01205,-8.53158,3.624,-.80153,74.1344,0,1.1247],[-42.7891,1.50703,-.01103,-7.70026,3.70259,-.83266,73.9232,0,1.1215],[-42.59211,1.5111,-.01002,-6.86789,3.78127,-.86382,73.7116,0,1.1182],[-42.395,1.51432,-.009,-6.035,3.86,-.895,73.5,0,1.115],[-42.19789,1.51668,-.00798,-5.20211,3.93873,-.92618,73.2884,0,1.1118],[-42.0009,1.51824,-.00697,-4.36974,4.01741,-.95734,73.0768,0,1.1085],[-41.80416,1.51909,-.00595,-3.53842,4.096,-.98847,72.8656,0,1.1053],[-41.6078,1.51935,-.00494,-2.70868,4.17443,-1.01953,72.6548,0,1.102],[-41.41193,1.51918,-.00393,-1.88104,4.25267,-1.05052,72.4444,0,1.0988],[-41.21668,1.51877,-.00293,-1.05602,4.33065,-1.08141,72.2348,0,1.0956],[-41.02217,1.51829,-.00192,-.23414,4.40834,-1.11218,72.026,0,1.0924],[-40.82854,1.51794,-93e-5,.58406,4.48569,-1.14281,71.818,0,1.0892],[-40.6359,1.51789,7e-5,1.39806,4.56263,-1.17328,71.6112,0,1.086],[-40.44437,1.51829,.00105,2.20734,4.63913,-1.20358,71.4056,0,1.0829],[-40.25409,1.51927,.00203,3.01137,4.71514,-1.23368,71.2012,0,1.0798],[-40.06518,1.52093,.00301,3.80963,4.7906,-1.26357,70.9984,0,1.0766],[-39.87775,1.52331,.00397,4.60159,4.86546,-1.29322,70.7972,0,1.0736],[-39.69194,1.52644,.00493,5.38674,4.93968,-1.32261,70.5976,0,1.0705],[-39.50787,1.5303,.00588,6.16453,5.0132,-1.35173,70.4,0,1.0675],[-39.32566,1.53482,.00682,6.93446,5.08598,-1.38056,70.2044,0,1.0645],[-39.14543,1.53992,.00775,7.69599,5.15797,-1.40907,70.0108,0,1.0615],[-38.96732,1.54549,.00867,8.4486,5.22911,-1.43725,69.8196,0,1.0586],[-38.79144,1.55141,.00957,9.19177,5.29936,-1.46507,69.6308,0,1.0557],[-38.61793,1.55753,.01047,9.92496,5.36867,-1.49252,69.4444,0,1.0528],[-38.44689,1.56372,.01135,10.64767,5.43698,-1.51958,69.2608,0,1.05],[-38.27847,1.56985,.01222,11.35935,5.50426,-1.54622,69.08,0,1.0472],[-38.11277,1.57579,.01307,12.05949,5.57044,-1.57243,68.902,0,1.0445],[-37.94993,1.58143,.01391,12.74756,5.63548,-1.59819,68.7272,0,1.0418],[-37.79007,1.58667,.01473,13.42304,5.69933,-1.62348,68.5556,0,1.0392],[-37.63332,1.59146,.01554,14.0854,5.76195,-1.64828,68.3872,0,1.0366],[-37.4798,1.59574,.01633,14.73412,5.82327,-1.67257,68.2224,0,1.0341],[-37.32962,1.59948,.01711,15.36867,5.88325,-1.69632,68.0612,0,1.0316],[-37.18293,1.60268,.01786,15.98852,5.94184,-1.71953,67.9036,0,1.0292],[-37.03983,1.60535,.0186,16.59317,5.999,-1.74217,67.75,0,1.0268],[-36.90046,1.60751,.01932,17.18207,6.05467,-1.76421,67.6004,0,1.0245],[-36.76495,1.6092,.02002,17.7547,6.1088,-1.78565,67.4548,0,1.0223],[-36.6334,1.61047,.02069,18.31055,6.16134,-1.80646,67.3136,0,1.0201],[-36.50595,1.61136,.02135,18.84907,6.21225,-1.82662,67.1768,0,1.018],[-36.38273,1.61195,.02199,19.36976,6.26147,-1.84612,67.0444,0,1.016],[-36.26385,1.61228,.0226,19.87209,6.30895,-1.86492,66.9168,0,1.0141],[-36.14944,1.61241,.02319,20.35552,6.35465,-1.88302,66.794,0,1.0122],[-36.03962,1.61239,.02375,20.81954,6.39851,-1.9004,66.676,0,1.0104],[-35.93453,1.61227,.0243,21.26362,6.44049,-1.91702,66.5632,0,1.0086],[-35.83427,1.61208,.02481,21.68724,6.48053,-1.93288,66.4556,0,1.007],[-35.73899,1.61186,.0253,22.08987,6.51859,-1.94796,66.3532,0,1.0054],[-35.64879,1.61163,.02577,22.47098,6.55462,-1.96222,66.2564,0,1.0039],[-35.56381,1.61143,.02621,22.83006,6.58856,-1.97567,66.1652,0,1.0025],[-35.48418,1.61125,.02662,23.16657,6.62037,-1.98827,66.0796,0,1.0012],[-35.41014,1.61111,.027,23.4794,6.64994,-1.99998,66.0002,0,1]]},{name:"SIR KENNY DALGLISH STAND",cn:"肯尼·达格利什爵士看台",idx:5,fromTime:30,toTime:33.75,room:!1,spot:9,frames:[[-11.17,4.676,-12.49,48,11.384,-1,75,0,1],[-11.03347,4.69981,-12.33261,47.95507,11.41992,-1.01284,74.9551,0,1],[-10.88502,4.72571,-12.16148,47.90621,11.45898,-1.0268,74.9062,0,1],[-10.72497,4.75362,-11.97697,47.85354,11.50108,-1.04185,74.8535,0,1],[-10.55365,4.78351,-11.77947,47.79716,11.54616,-1.05795,74.7972,0,1],[-10.37138,4.8153,-11.56936,47.73717,11.59411,-1.07509,74.7372,0,1],[-10.1785,4.84894,-11.347,47.67369,11.64486,-1.09323,74.6737,0,1],[-9.97532,4.88438,-11.11278,47.60683,11.69831,-1.11233,74.6068,0,1],[-9.76218,4.92156,-10.86707,47.53668,11.75439,-1.13238,74.5367,0,1],[-9.5394,4.96042,-10.61025,47.46337,11.813,-1.15332,74.4634,0,1],[-9.30732,5.0009,-10.3427,47.38699,11.87406,-1.17515,74.387,0,1],[-9.06624,5.04295,-10.06479,47.30765,11.93749,-1.19781,74.3076,0,1],[-8.81651,5.08651,-9.7769,47.22546,12.00319,-1.2213,74.2255,0,1],[-8.55845,5.13152,-9.47941,47.14053,12.07108,-1.24556,74.1405,0,1],[-8.29238,5.17793,-9.17269,47.05297,12.14108,-1.27058,74.053,0,1],[-8.01864,5.22567,-8.85712,46.96288,12.2131,-1.29632,73.9629,0,1],[-7.73754,5.2747,-8.53307,46.87037,12.28706,-1.32275,73.8704,0,1],[-7.44942,5.32496,-8.20093,46.77555,12.36286,-1.34984,73.7756,0,1],[-7.15461,5.37638,-7.86106,46.67853,12.44042,-1.37756,73.6785,0,1],[-6.85342,5.42892,-7.51385,46.5794,12.51967,-1.40588,73.5794,0,1],[-6.54619,5.4825,-7.15968,46.47829,12.6005,-1.43477,73.4783,0,1],[-6.23324,5.53709,-6.79891,46.3753,12.68283,-1.4642,73.3753,0,1],[-5.9149,5.59262,-6.43193,46.27053,12.76658,-1.49413,73.2705,0,1],[-5.59149,5.64903,-6.05911,46.1641,12.85167,-1.52454,73.1641,0,1],[-5.26335,5.70626,-5.68083,46.05611,12.938,-1.5554,73.0561,0,1],[-4.9308,5.76427,-5.29747,45.94667,13.02549,-1.58667,72.9467,0,1],[-4.59416,5.82298,-4.90939,45.83588,13.11406,-1.61832,72.8359,0,1],[-4.25377,5.88236,-4.51699,45.72386,13.20362,-1.65033,72.7239,0,1],[-3.90995,5.94233,-4.12063,45.6107,13.29407,-1.68266,72.6107,0,1],[-3.56302,6.00284,-3.7207,45.49653,13.38535,-1.71528,72.4965,0,1],[-3.21332,6.06384,-3.31756,45.38144,13.47735,-1.74816,72.3814,0,1],[-2.86116,6.12526,-2.9116,45.26555,13.57,-1.78127,72.2655,0,1],[-2.50689,6.18706,-2.50319,45.14895,13.66321,-1.81459,72.149,0,1],[-2.15081,6.24916,-2.0927,45.03177,13.75689,-1.84807,72.0318,0,1],[-1.79327,6.31153,-1.68053,44.9141,13.85096,-1.88169,71.9141,0,1],[-1.43458,6.37409,-1.26703,44.79605,13.94533,-1.91541,71.7961,0,1],[-1.07507,6.4368,-.8526,44.67774,14.03991,-1.94922,71.6777,0,1],[-.71508,6.49959,-.43759,44.55926,14.13462,-1.98307,71.5593,0,1],[-.35492,6.56241,-.02241,44.44074,14.22938,-2.01693,71.4407,0,1],[.00507,6.6252,.3926,44.32226,14.32409,-2.05078,71.3223,0,1],[.36458,6.68791,.80703,44.20395,14.41867,-2.08459,71.2039,0,1],[.72327,6.75047,1.22053,44.0859,14.51304,-2.11831,71.0859,0,1],[1.08081,6.81284,1.6327,43.96823,14.60711,-2.15193,70.9682,0,1],[1.43689,6.87494,2.04319,43.85105,14.70079,-2.18541,70.851,0,1],[1.79116,6.93674,2.4516,43.73445,14.794,-2.21873,70.7345,0,1],[2.14332,6.99816,2.85756,43.61856,14.88665,-2.25184,70.6186,0,1],[2.49302,7.05916,3.2607,43.50347,14.97865,-2.28472,70.5035,0,1],[2.83995,7.11967,3.66063,43.3893,15.06993,-2.31734,70.3893,0,1],[3.18377,7.17964,4.05699,43.27614,15.16038,-2.34967,70.2761,0,1],[3.52416,7.23902,4.44939,43.16412,15.24994,-2.38168,70.1641,0,1],[3.8608,7.29773,4.83747,43.05333,15.33851,-2.41333,70.0533,0,1],[4.19335,7.35574,5.22083,42.94389,15.426,-2.4446,69.9439,0,1],[4.52149,7.41297,5.59911,42.8359,15.51233,-2.47546,69.8359,0,1],[4.8449,7.46938,5.97193,42.72947,15.59742,-2.50587,69.7295,0,1],[5.16324,7.52491,6.33891,42.6247,15.68117,-2.5358,69.6247,0,1],[5.47619,7.5795,6.69968,42.52171,15.7635,-2.56523,69.5217,0,1],[5.78342,7.63308,7.05385,42.4206,15.84433,-2.59412,69.4206,0,1],[6.08461,7.68562,7.40106,42.32147,15.92358,-2.62244,69.3215,0,1],[6.37942,7.73704,7.74093,42.22445,16.00114,-2.65016,69.2244,0,1],[6.66754,7.7873,8.07307,42.12963,16.07694,-2.67725,69.1296,0,1],[6.94864,7.83633,8.39712,42.03712,16.1509,-2.70368,69.0371,0,1],[7.22238,7.88407,8.71269,41.94703,16.22292,-2.72942,68.947,0,1],[7.48845,7.93048,9.01941,41.85947,16.29292,-2.75444,68.8595,0,1],[7.74651,7.97549,9.3169,41.77454,16.36081,-2.7787,68.7745,0,1],[7.99624,8.01905,9.60479,41.69235,16.42651,-2.80219,68.6924,0,1],[8.23732,8.0611,9.8827,41.61301,16.48994,-2.82485,68.613,0,1],[8.4694,8.10158,10.15025,41.53663,16.551,-2.84668,68.5366,0,1],[8.69218,8.14044,10.40707,41.46332,16.60961,-2.86762,68.4633,0,1],[8.90532,8.17762,10.65278,41.39317,16.66569,-2.88767,68.3932,0,1],[9.1085,8.21306,10.887,41.32631,16.71914,-2.90677,68.3263,0,1],[9.30138,8.2467,11.10936,41.26283,16.76989,-2.92491,68.2628,0,1],[9.48365,8.27849,11.31947,41.20284,16.81784,-2.94205,68.2028,0,1],[9.65497,8.30838,11.51697,41.14646,16.86292,-2.95815,68.1465,0,1],[9.81502,8.33629,11.70148,41.09379,16.90502,-2.9732,68.0938,0,1],[9.96347,8.36219,11.87261,41.04493,16.94408,-2.98716,68.0449,0,1],[10.09974,8.38595,12.0297,41.00009,16.97993,-2.99998,68.0001,0,1]]},{name:"MAIN STAND",cn:"主看台",idx:6,fromTime:33.75,toTime:37.5,room:!1,spot:10,frames:[[32.01,4.24,29.46,-57.9,15,-1.72,68,0,1],[31.93728,4.30156,29.27592,-57.84929,15.01881,-1.73463,68.0321,0,1],[31.8582,4.36849,29.07575,-57.79415,15.03926,-1.75055,68.067,0,1],[31.77294,4.44065,28.85995,-57.73471,15.0613,-1.7677,68.1046,0,1],[31.68169,4.51789,28.62895,-57.67108,15.0849,-1.78607,68.1449,0,1],[31.5846,4.60007,28.3832,-57.60338,15.11001,-1.80561,68.1877,0,1],[31.48185,4.68704,28.12313,-57.53174,15.13658,-1.82628,68.2331,0,1],[31.37363,4.77864,27.84918,-57.45628,15.16457,-1.84806,68.2808,0,1],[31.26009,4.87474,27.5618,-57.37712,15.19393,-1.87091,68.3309,0,1],[31.14142,4.97519,27.26142,-57.29437,15.22462,-1.89479,68.3833,0,1],[31.01779,5.07983,26.94848,-57.20817,15.25659,-1.91967,68.4379,0,1],[30.88938,5.18852,26.62344,-57.11863,15.2898,-1.94551,68.4945,0,1],[30.75635,5.30112,26.28672,-57.02588,15.3242,-1.97228,68.5532,0,1],[30.61889,5.41747,25.93876,-56.93003,15.35975,-1.99994,68.6139,0,1],[30.47716,5.53743,25.58002,-56.83121,15.3964,-2.02846,68.6765,0,1],[30.33135,5.66085,25.21092,-56.72954,15.43411,-2.0578,68.7408,0,1],[30.18161,5.78759,24.83191,-56.62513,15.47283,-2.08794,68.8069,0,1],[30.02814,5.9175,24.44343,-56.51812,15.51252,-2.11882,68.8746,0,1],[29.8711,6.05042,24.04592,-56.40862,15.55313,-2.15042,68.9439,0,1],[29.71066,6.18622,23.63982,-56.29676,15.59462,-2.18271,69.0147,0,1],[29.54701,6.32474,23.22557,-56.18265,15.63694,-2.21564,69.0869,0,1],[29.38031,6.46584,22.80361,-56.06641,15.68005,-2.24919,69.1605,0,1],[29.21074,6.60937,22.37438,-55.94818,15.7239,-2.28331,69.2353,0,1],[29.03847,6.75518,21.93833,-55.82806,15.76845,-2.31798,69.3114,0,1],[28.86368,6.90313,21.49588,-55.70618,15.81366,-2.35315,69.3885,0,1],[28.68653,7.05307,21.04749,-55.58267,15.85947,-2.3888,69.4667,0,1],[28.50722,7.20485,20.5936,-55.45764,15.90584,-2.42489,69.5458,0,1],[28.3259,7.35832,20.13464,-55.33121,15.95273,-2.46137,69.6258,0,1],[28.14275,7.51334,19.67105,-55.20351,16.00009,-2.49823,69.7066,0,1],[27.95795,7.66976,19.20328,-55.07465,16.04788,-2.53542,69.7882,0,1],[27.77167,7.82743,18.73176,-54.94477,16.09605,-2.5729,69.8704,0,1],[27.58409,7.9862,18.25694,-54.81397,16.14456,-2.61065,69.9532,0,1],[27.39537,8.14594,17.77926,-54.68239,16.19337,-2.64863,70.0365,0,1],[27.2057,8.30648,17.29915,-54.55014,16.24242,-2.6868,70.1202,0,1],[27.01525,8.46769,16.81706,-54.41734,16.29167,-2.72512,70.2042,0,1],[26.82418,8.62941,16.33343,-54.28412,16.34108,-2.76357,70.2885,0,1],[26.63268,8.7915,15.8487,-54.15059,16.3906,-2.80211,70.373,0,1],[26.44092,8.95381,15.36331,-54.01688,16.44019,-2.8407,70.4577,0,1],[26.24908,9.11619,14.87769,-53.88312,16.48981,-2.8793,70.5423,0,1],[26.05732,9.2785,14.3923,-53.74941,16.5394,-2.91789,70.627,0,1],[25.86582,9.44059,13.90757,-53.61588,16.58892,-2.95643,70.7115,0,1],[25.67475,9.60231,13.42394,-53.48266,16.63833,-2.99488,70.7958,0,1],[25.4843,9.76352,12.94185,-53.34986,16.68758,-3.0332,70.8798,0,1],[25.29463,9.92406,12.46174,-53.21761,16.73663,-3.07137,70.9635,0,1],[25.10591,10.0838,11.98406,-53.08603,16.78544,-3.10935,71.0468,0,1],[24.91833,10.24257,11.50924,-52.95523,16.83395,-3.1471,71.1296,0,1],[24.73205,10.40024,11.03772,-52.82535,16.88212,-3.18458,71.2118,0,1],[24.54725,10.55666,10.56995,-52.69649,16.92991,-3.22177,71.2934,0,1],[24.3641,10.71168,10.10636,-52.56879,16.97727,-3.25863,71.3742,0,1],[24.18278,10.86515,9.6474,-52.44236,17.02416,-3.29511,71.4542,0,1],[24.00347,11.01693,9.19351,-52.31733,17.07053,-3.3312,71.5333,0,1],[23.82632,11.16687,8.74512,-52.19382,17.11634,-3.36685,71.6115,0,1],[23.65153,11.31482,8.30267,-52.07194,17.16155,-3.40202,71.6886,0,1],[23.47926,11.46063,7.86662,-51.95182,17.2061,-3.43669,71.7647,0,1],[23.30969,11.60416,7.43739,-51.83359,17.24995,-3.47081,71.8395,0,1],[23.14299,11.74526,7.01543,-51.71735,17.29306,-3.50436,71.9131,0,1],[22.97934,11.88378,6.60118,-51.60324,17.33538,-3.53729,71.9853,0,1],[22.8189,12.01958,6.19508,-51.49138,17.37687,-3.56958,72.0561,0,1],[22.66186,12.1525,5.79757,-51.38188,17.41748,-3.60118,72.1254,0,1],[22.50839,12.28241,5.40909,-51.27487,17.45717,-3.63206,72.1931,0,1],[22.35865,12.40915,5.03008,-51.17046,17.49589,-3.6622,72.2592,0,1],[22.21284,12.53257,4.66098,-51.06879,17.5336,-3.69154,72.3235,0,1],[22.07111,12.65253,4.30224,-50.96997,17.57025,-3.72006,72.3861,0,1],[21.93365,12.76888,3.95428,-50.87412,17.6058,-3.74772,72.4468,0,1],[21.80062,12.88148,3.61756,-50.78137,17.6402,-3.77449,72.5055,0,1],[21.67221,12.99017,3.29252,-50.69183,17.67341,-3.80033,72.5621,0,1],[21.54858,13.09481,2.97958,-50.60563,17.70538,-3.82521,72.6167,0,1],[21.42991,13.19526,2.6792,-50.52288,17.73607,-3.84909,72.6691,0,1],[21.31637,13.29136,2.39182,-50.44372,17.76543,-3.87194,72.7192,0,1],[21.20815,13.38296,2.11787,-50.36826,17.79342,-3.89372,72.7669,0,1],[21.1054,13.46993,1.8578,-50.29662,17.81999,-3.91439,72.8123,0,1],[21.00831,13.55211,1.61205,-50.22892,17.8451,-3.93393,72.8551,0,1],[20.91706,13.62935,1.38105,-50.16529,17.8687,-3.9523,72.8954,0,1],[20.8318,13.70151,1.16525,-50.10585,17.89074,-3.96945,72.933,0,1],[20.75272,13.76844,.96508,-50.05071,17.91119,-3.98537,72.9679,0,1],[20.68014,13.82988,.78135,-50.0001,17.92996,-3.99997,72.9999,0,1]]},{name:"THE DUGOUTS",cn:"替补席",idx:16,fromTime:37.5,toTime:40.5,room:!1,spot:11,frames:[[-39.261,1.131,-3.845,-40.822,1.161,-5.203,58,0,1],[-39.26364,1.13162,-3.85581,-40.82013,1.16115,-5.20623,58.0568,0,1],[-39.26656,1.13232,-3.86779,-40.81807,1.16131,-5.2098,58.1197,0,1],[-39.26975,1.13307,-3.88088,-40.81581,1.16148,-5.21371,58.1884,0,1],[-39.2732,1.13389,-3.89505,-40.81336,1.16168,-5.21794,58.2628,0,1],[-39.27691,1.13477,-3.91026,-40.81074,1.16188,-5.22249,58.3427,0,1],[-39.28086,1.13571,-3.92647,-40.80794,1.1621,-5.22733,58.4278,0,1],[-39.28505,1.1367,-3.94364,-40.80498,1.16233,-5.23245,58.518,0,1],[-39.28946,1.13774,-3.96174,-40.80186,1.16258,-5.23785,58.613,0,1],[-39.29409,1.13884,-3.98071,-40.79858,1.16283,-5.24352,58.7126,0,1],[-39.29892,1.13998,-4.00052,-40.79517,1.1631,-5.24943,58.8167,0,1],[-39.30394,1.14117,-4.02113,-40.79161,1.16338,-5.25559,58.9249,0,1],[-39.30915,1.14241,-4.0425,-40.78792,1.16367,-5.26197,59.0371,0,1],[-39.31454,1.14368,-4.06459,-40.78411,1.16397,-5.26856,59.1531,0,1],[-39.32009,1.145,-4.08736,-40.78018,1.16427,-5.27536,59.2727,0,1],[-39.3258,1.14635,-4.11077,-40.77614,1.16459,-5.28235,59.3956,0,1],[-39.33165,1.14774,-4.13478,-40.772,1.16491,-5.28952,59.5217,0,1],[-39.33764,1.14916,-4.15935,-40.76776,1.16524,-5.29686,59.6507,0,1],[-39.34376,1.15061,-4.18444,-40.76343,1.16558,-5.30435,59.7825,0,1],[-39.34999,1.15208,-4.21,-40.75902,1.16593,-5.31198,59.9168,0,1],[-39.35633,1.15359,-4.23601,-40.75453,1.16628,-5.31975,60.0533,0,1],[-39.36277,1.15511,-4.26242,-40.74998,1.16664,-5.32763,60.192,0,1],[-39.3693,1.15666,-4.28919,-40.74536,1.167,-5.33562,60.3326,0,1],[-39.3759,1.15822,-4.31628,-40.74068,1.16736,-5.34371,60.4748,0,1],[-39.38258,1.1598,-4.34365,-40.73596,1.16773,-5.35188,60.6186,0,1],[-39.38931,1.1614,-4.37126,-40.7312,1.16811,-5.36013,60.7635,0,1],[-39.39609,1.16301,-4.39907,-40.7264,1.16848,-5.36843,60.9096,0,1],[-39.40291,1.16462,-4.42703,-40.72157,1.16886,-5.37678,61.0564,0,1],[-39.40975,1.16624,-4.45512,-40.71673,1.16924,-5.38517,61.2039,0,1],[-39.41662,1.16787,-4.48329,-40.71187,1.16962,-5.39358,61.3519,0,1],[-39.4235,1.1695,-4.5115,-40.707,1.17,-5.402,61.5,0,1],[-39.43038,1.17113,-4.53971,-40.70213,1.17038,-5.41042,61.6481,0,1],[-39.43725,1.17276,-4.56788,-40.69727,1.17076,-5.41883,61.7961,0,1],[-39.44409,1.17438,-4.59597,-40.69243,1.17114,-5.42722,61.9436,0,1],[-39.45091,1.17599,-4.62393,-40.6876,1.17152,-5.43557,62.0904,0,1],[-39.45769,1.1776,-4.65174,-40.6828,1.17189,-5.44387,62.2365,0,1],[-39.46442,1.1792,-4.67935,-40.67804,1.17227,-5.45212,62.3814,0,1],[-39.4711,1.18078,-4.70672,-40.67332,1.17264,-5.46029,62.5252,0,1],[-39.4777,1.18234,-4.73381,-40.66864,1.173,-5.46838,62.6674,0,1],[-39.48423,1.18389,-4.76058,-40.66402,1.17336,-5.47637,62.808,0,1],[-39.49067,1.18541,-4.78699,-40.65947,1.17372,-5.48425,62.9467,0,1],[-39.49701,1.18692,-4.813,-40.65498,1.17407,-5.49202,63.0832,0,1],[-39.50324,1.18839,-4.83856,-40.65057,1.17442,-5.49965,63.2175,0,1],[-39.50936,1.18984,-4.86365,-40.64624,1.17476,-5.50714,63.3493,0,1],[-39.51535,1.19126,-4.88822,-40.642,1.17509,-5.51448,63.4783,0,1],[-39.5212,1.19265,-4.91223,-40.63786,1.17541,-5.52165,63.6044,0,1],[-39.52691,1.194,-4.93564,-40.63382,1.17573,-5.52864,63.7273,0,1],[-39.53246,1.19532,-4.95841,-40.62989,1.17603,-5.53544,63.8469,0,1],[-39.53785,1.19659,-4.9805,-40.62608,1.17633,-5.54203,63.9629,0,1],[-39.54306,1.19783,-5.00187,-40.62239,1.17662,-5.54841,64.0751,0,1],[-39.54808,1.19902,-5.02248,-40.61883,1.1769,-5.55457,64.1833,0,1],[-39.55291,1.20016,-5.04229,-40.61542,1.17717,-5.56048,64.2874,0,1],[-39.55754,1.20126,-5.06126,-40.61214,1.17742,-5.56615,64.387,0,1],[-39.56195,1.2023,-5.07936,-40.60902,1.17767,-5.57155,64.482,0,1],[-39.56614,1.20329,-5.09653,-40.60606,1.1779,-5.57667,64.5722,0,1],[-39.57009,1.20423,-5.11274,-40.60326,1.17812,-5.58151,64.6573,0,1],[-39.5738,1.20511,-5.12795,-40.60064,1.17832,-5.58606,64.7372,0,1],[-39.57725,1.20593,-5.14212,-40.59819,1.17852,-5.59029,64.8116,0,1],[-39.58044,1.20668,-5.15521,-40.59593,1.17869,-5.5942,64.8803,0,1],[-39.58336,1.20738,-5.16719,-40.59387,1.17885,-5.59777,64.9432,0,1],[-39.586,1.208,-5.17798,-40.592,1.179,-5.60099,64.9999,0,1]]},{name:"ANFIELD ROAD STAND",cn:"安菲尔德路看台",idx:7,fromTime:40.5,toTime:44.25,room:!1,spot:12,frames:[[-28.7,11.4,9,3.3,11.7,-66,63,0,1],[-28.55539,11.35488,8.84678,3.28524,11.68684,-65.95507,63.0963,0,1],[-28.39814,11.30581,8.68019,3.26918,11.67253,-65.90621,63.201,0,1],[-28.22861,11.25291,8.50057,3.25188,11.65711,-65.85354,63.3138,0,1],[-28.04714,11.19629,8.30831,3.23335,11.6406,-65.79716,63.4347,0,1],[-27.85407,11.13605,8.10376,3.21364,11.62303,-65.73717,63.5632,0,1],[-27.64976,11.0723,7.8873,3.19279,11.60444,-65.67369,63.6992,0,1],[-27.43455,11.00514,7.65929,3.17082,11.58486,-65.60683,63.8425,0,1],[-27.20879,10.9347,7.42009,3.14777,11.56431,-65.53668,63.9928,0,1],[-26.97281,10.86107,7.17008,3.12368,11.54284,-65.46337,64.1499,0,1],[-26.72697,10.78436,6.90962,3.09858,11.52047,-65.38699,64.3136,0,1],[-26.47162,10.70468,6.63908,3.07251,11.49724,-65.30765,64.4836,0,1],[-26.20709,10.62214,6.35882,3.04551,11.47317,-65.22546,64.6597,0,1],[-25.93374,10.53685,6.06922,3.0176,11.4483,-65.14053,64.8417,0,1],[-25.65192,10.44891,5.77063,2.98883,11.42266,-65.05297,65.0294,0,1],[-25.36196,10.35844,5.46342,2.95923,11.39627,-64.96288,65.2224,0,1],[-25.06421,10.26553,5.14797,2.92884,11.36918,-64.87037,65.4206,0,1],[-24.75902,10.1703,4.82463,2.89768,11.34141,-64.77555,65.6238,0,1],[-24.44674,10.07286,4.49377,2.8658,11.313,-64.67853,65.8317,0,1],[-24.12771,9.97332,4.15577,2.83323,11.28397,-64.5794,66.0441,0,1],[-23.80228,9.87177,3.81098,2.80001,11.25436,-64.47829,66.2608,0,1],[-23.47079,9.76834,3.45978,2.76617,11.2242,-64.3753,66.4815,0,1],[-23.13359,9.66312,3.10252,2.73175,11.19351,-64.27053,66.706,0,1],[-22.79103,9.55623,2.73959,2.69678,11.16234,-64.1641,66.9341,0,1],[-22.44345,9.44778,2.37134,2.66129,11.13072,-64.05611,67.1655,0,1],[-22.0912,9.33787,1.99813,2.62533,11.09867,-63.94667,67.4,0,1],[-21.73462,9.2266,1.62035,2.58893,11.06622,-63.83588,67.6374,0,1],[-21.37407,9.1141,1.23835,2.55212,11.03341,-63.72386,67.8775,0,1],[-21.00988,9.00046,.8525,2.51495,11.00028,-63.6107,68.1199,0,1],[-20.6424,8.8858,.46316,2.47743,10.96684,-63.49653,68.3646,0,1],[-20.27198,8.77022,.07071,2.43962,10.93314,-63.38144,68.6112,0,1],[-19.89896,8.65383,-.32449,2.40154,10.8992,-63.26555,68.8595,0,1],[-19.5237,8.53673,-.72207,2.36323,10.86505,-63.14895,69.1094,0,1],[-19.14653,8.41905,-1.12167,2.32472,10.83073,-63.03177,69.3605,0,1],[-18.76781,8.30087,-1.52292,2.28606,10.79627,-62.9141,69.6126,0,1],[-18.38787,8.18232,-1.92546,2.24727,10.7617,-62.79605,69.8656,0,1],[-18.00707,8.0635,-2.32891,2.2084,10.72705,-62.67774,70.1191,0,1],[-17.62575,7.94452,-2.73291,2.16947,10.69236,-62.55926,70.373,0,1],[-17.24425,7.82548,-3.13709,2.13053,10.65764,-62.44074,70.627,0,1],[-16.86293,7.7065,-3.54109,2.0916,10.62295,-62.32226,70.8809,0,1],[-16.48213,7.58768,-3.94454,2.05273,10.5883,-62.20395,71.1344,0,1],[-16.10219,7.46913,-4.34708,2.01394,10.55373,-62.0859,71.3874,0,1],[-15.72347,7.35095,-4.74833,1.97528,10.51927,-61.96823,71.6395,0,1],[-15.3463,7.23327,-5.14793,1.93677,10.48495,-61.85105,71.8906,0,1],[-14.97104,7.11617,-5.54551,1.89846,10.4508,-61.73445,72.1405,0,1],[-14.59802,6.99978,-5.94071,1.86038,10.41686,-61.61856,72.3888,0,1],[-14.2276,6.8842,-6.33316,1.82257,10.38316,-61.50347,72.6354,0,1],[-13.86012,6.76954,-6.7225,1.78505,10.34972,-61.3893,72.8801,0,1],[-13.49593,6.6559,-7.10835,1.74788,10.31659,-61.27614,73.1225,0,1],[-13.13538,6.5434,-7.49035,1.71107,10.28378,-61.16412,73.3626,0,1],[-12.7788,6.43213,-7.86813,1.67467,10.25133,-61.05333,73.6,0,1],[-12.42655,6.32222,-8.24134,1.63871,10.21928,-60.94389,73.8345,0,1],[-12.07897,6.21377,-8.60959,1.60322,10.18766,-60.8359,74.0659,0,1],[-11.73641,6.10688,-8.97252,1.56825,10.15649,-60.72947,74.294,0,1],[-11.39921,6.00166,-9.32978,1.53383,10.1258,-60.6247,74.5185,0,1],[-11.06772,5.89823,-9.68098,1.49999,10.09564,-60.52171,74.7392,0,1],[-10.74229,5.79668,-10.02577,1.46677,10.06603,-60.4206,74.9559,0,1],[-10.42326,5.69714,-10.36377,1.4342,10.037,-60.32147,75.1683,0,1],[-10.11098,5.5997,-10.69463,1.40232,10.00859,-60.22445,75.3762,0,1],[-9.80579,5.50447,-11.01797,1.37116,9.98082,-60.12963,75.5794,0,1],[-9.50804,5.41156,-11.33342,1.34077,9.95373,-60.03712,75.7776,0,1],[-9.21808,5.32109,-11.64063,1.31117,9.92734,-59.94703,75.9706,0,1],[-8.93626,5.23315,-11.93922,1.2824,9.9017,-59.85947,76.1583,0,1],[-8.66291,5.14786,-12.22882,1.25449,9.87683,-59.77454,76.3403,0,1],[-8.39838,5.06532,-12.50908,1.22749,9.85276,-59.69235,76.5164,0,1],[-8.14303,4.98564,-12.77962,1.20142,9.82953,-59.61301,76.6864,0,1],[-7.89719,4.90893,-13.04008,1.17632,9.80716,-59.53663,76.8501,0,1],[-7.66121,4.8353,-13.29009,1.15223,9.78569,-59.46332,77.0072,0,1],[-7.43545,4.76486,-13.52929,1.12918,9.76514,-59.39317,77.1575,0,1],[-7.22024,4.6977,-13.7573,1.10721,9.74556,-59.32631,77.3008,0,1],[-7.01593,4.63395,-13.97376,1.08636,9.72697,-59.26283,77.4368,0,1],[-6.82286,4.57371,-14.17831,1.06665,9.7094,-59.20284,77.5653,0,1],[-6.64139,4.51709,-14.37057,1.04812,9.69289,-59.14646,77.6862,0,1],[-6.47186,4.46419,-14.55019,1.03082,9.67747,-59.09379,77.799,0,1],[-6.31461,4.41512,-14.71678,1.01476,9.66316,-59.04493,77.9037,0,1],[-6.17028,4.37009,-14.86971,1.00003,9.65003,-59.00009,77.9998,0,1]]},{name:"THE KOP END",cn:"Kop 端角球区",idx:8,fromTime:44.25,toTime:48,room:!1,spot:14,frames:[[-34.57,.258,50.172,-33.408,.082,49.914,47.5,0,1],[-34.56836,.25892,50.16814,-33.40776,.08194,49.91426,47.5289,0,1],[-34.56657,.25992,50.16393,-33.40749,.08187,49.91455,47.5603,0,1],[-34.56464,.26099,50.1594,-33.4072,.08179,49.91486,47.5942,0,1],[-34.56258,.26214,50.15456,-33.4069,.08171,49.91519,47.6304,0,1],[-34.56039,.26337,50.1494,-33.40657,.08162,49.91554,47.669,0,1],[-34.55807,.26467,50.14394,-33.40623,.08153,49.91591,47.7098,0,1],[-34.55562,.26603,50.13819,-33.40587,.08144,49.9163,47.7528,0,1],[-34.55306,.26746,50.13215,-33.40548,.08134,49.91671,47.7978,0,1],[-34.55037,.26896,50.12585,-33.40509,.08123,49.91714,47.845,0,1],[-34.54758,.27052,50.11928,-33.40467,.08112,49.91759,47.8941,0,1],[-34.54468,.27214,50.11246,-33.40424,.08101,49.91806,47.9451,0,1],[-34.54167,.27382,50.10539,-33.4038,.08089,49.91854,47.9979,0,1],[-34.53857,.27556,50.09809,-33.40333,.08077,49.91903,48.0525,0,1],[-34.53537,.27735,50.09056,-33.40286,.08065,49.91955,48.1088,0,1],[-34.53207,.27919,50.08281,-33.40237,.08052,49.92007,48.1667,0,1],[-34.52869,.28108,50.07485,-33.40187,.08039,49.92062,48.2262,0,1],[-34.52522,.28301,50.0667,-33.40135,.08025,49.92117,48.2871,0,1],[-34.52167,.285,50.05835,-33.40083,.08011,49.92174,48.3495,0,1],[-34.51805,.28702,50.04983,-33.40029,.07997,49.92232,48.4132,0,1],[-34.51435,.28909,50.04113,-33.39974,.07983,49.92291,48.4782,0,1],[-34.51058,.29119,50.03228,-33.39918,.07968,49.92352,48.5444,0,1],[-34.50675,.29333,50.02327,-33.39861,.07953,49.92413,48.6118,0,1],[-34.50286,.2955,50.01411,-33.39803,.07938,49.92475,48.6802,0,1],[-34.49891,.29771,50.00483,-33.39745,.07922,49.92539,48.7496,0,1],[-34.49491,.29995,49.99541,-33.39685,.07907,49.92603,48.82,0,1],[-34.49086,.30221,49.98589,-33.39625,.07891,49.92668,48.8912,0,1],[-34.48676,.3045,49.97625,-33.39564,.07875,49.92733,48.9632,0,1],[-34.48262,.30681,49.96652,-33.39503,.07859,49.92799,49.036,0,1],[-34.47844,.30914,49.9567,-33.39441,.07842,49.92866,49.1094,0,1],[-34.47424,.31149,49.9468,-33.39378,.07826,49.92934,49.1834,0,1],[-34.47,.31386,49.93684,-33.39316,.07809,49.93002,49.2579,0,1],[-34.46573,.31624,49.92681,-33.39252,.07793,49.9307,49.3328,0,1],[-34.46145,.31864,49.91673,-33.39189,.07776,49.93139,49.4081,0,1],[-34.45714,.32104,49.90661,-33.39125,.07759,49.93207,49.4838,0,1],[-34.45283,.32345,49.89646,-33.39061,.07742,49.93277,49.5597,0,1],[-34.4485,.32587,49.88629,-33.38996,.07725,49.93346,49.6357,0,1],[-34.44417,.32829,49.8761,-33.38932,.07708,49.93415,49.7119,0,1],[-34.43983,.33071,49.8659,-33.38868,.07692,49.93485,49.7881,0,1],[-34.4355,.33313,49.85571,-33.38804,.07675,49.93554,49.8643,0,1],[-34.43117,.33555,49.84554,-33.38739,.07658,49.93623,49.9403,0,1],[-34.42686,.33796,49.83539,-33.38675,.07641,49.93693,50.0162,0,1],[-34.42255,.34036,49.82527,-33.38611,.07624,49.93761,50.0919,0,1],[-34.41827,.34276,49.81519,-33.38548,.07607,49.9383,50.1672,0,1],[-34.414,.34514,49.80516,-33.38484,.07591,49.93898,50.2421,0,1],[-34.40976,.34751,49.7952,-33.38422,.07574,49.93966,50.3166,0,1],[-34.40556,.34986,49.7853,-33.38359,.07558,49.94034,50.3906,0,1],[-34.40138,.35219,49.77548,-33.38297,.07541,49.94101,50.464,0,1],[-34.39724,.3545,49.76575,-33.38236,.07525,49.94167,50.5368,0,1],[-34.39314,.35679,49.75611,-33.38175,.07509,49.94232,50.6088,0,1],[-34.38909,.35905,49.74659,-33.38115,.07493,49.94297,50.68,0,1],[-34.38509,.36129,49.73717,-33.38055,.07478,49.94361,50.7504,0,1],[-34.38114,.3635,49.72789,-33.37997,.07462,49.94425,50.8198,0,1],[-34.37725,.36567,49.71873,-33.37939,.07447,49.94487,50.8882,0,1],[-34.37342,.36781,49.70972,-33.37882,.07432,49.94548,50.9556,0,1],[-34.36965,.36991,49.70087,-33.37826,.07417,49.94609,51.0218,0,1],[-34.36595,.37198,49.69217,-33.37771,.07403,49.94668,51.0868,0,1],[-34.36233,.374,49.68365,-33.37717,.07389,49.94726,51.1505,0,1],[-34.35878,.37599,49.6753,-33.37665,.07375,49.94783,51.2129,0,1],[-34.35531,.37792,49.66715,-33.37613,.07361,49.94838,51.2738,0,1],[-34.35193,.37981,49.65919,-33.37563,.07348,49.94893,51.3333,0,1],[-34.34863,.38165,49.65144,-33.37514,.07335,49.94945,51.3912,0,1],[-34.34543,.38344,49.64391,-33.37467,.07323,49.94997,51.4475,0,1],[-34.34233,.38518,49.63661,-33.3742,.07311,49.95046,51.5021,0,1],[-34.33932,.38686,49.62954,-33.37376,.07299,49.95094,51.5549,0,1],[-34.33642,.38848,49.62272,-33.37333,.07288,49.95141,51.6059,0,1],[-34.33363,.39004,49.61615,-33.37291,.07277,49.95186,51.655,0,1],[-34.33094,.39154,49.60985,-33.37252,.07266,49.95229,51.7022,0,1],[-34.32838,.39297,49.60381,-33.37213,.07256,49.9527,51.7472,0,1],[-34.32593,.39433,49.59806,-33.37177,.07247,49.95309,51.7902,0,1],[-34.32361,.39563,49.5926,-33.37143,.07238,49.95346,51.831,0,1],[-34.32142,.39686,49.58744,-33.3711,.07229,49.95381,51.8696,0,1],[-34.31936,.39801,49.5826,-33.3708,.07221,49.95414,51.9058,0,1],[-34.31743,.39908,49.57807,-33.37051,.07213,49.95445,51.9397,0,1],[-34.31564,.40008,49.57386,-33.37024,.07206,49.95474,51.9711,0,1],[-34.314,.401,49.57001,-33.37,.072,49.955,51.9999,0,1]]},{name:"THE KOP",cn:"Kop 看台",idx:9,fromTime:48,toTime:52.5,room:!1,spot:15,frames:[[-5.42,9.43,-27.343,0,10.38,68,76,0,1],[-5.38363,9.39952,-27.23196,0,10.37766,67.99469,76.0425,0,1],[-5.34458,9.3668,-27.11274,0,10.37516,67.98899,76.0881,0,1],[-5.30291,9.33188,-26.98553,0,10.37248,67.98291,76.1367,0,1],[-5.25869,9.29483,-26.85051,0,10.36964,67.97645,76.1884,0,1],[-5.21196,9.25567,-26.70786,0,10.36664,67.96963,76.243,0,1],[-5.16281,9.21448,-26.55779,0,10.36348,67.96245,76.3004,0,1],[-5.11127,9.1713,-26.40046,0,10.36017,67.95493,76.3606,0,1],[-5.05743,9.12618,-26.23607,0,10.35671,67.94707,76.4234,0,1],[-5.00133,9.07917,-26.0648,0,10.35311,67.93888,76.489,0,1],[-4.94304,9.03033,-25.88684,0,10.34936,67.93037,76.557,0,1],[-4.88261,8.97969,-25.70237,0,10.34548,67.92155,76.6276,0,1],[-4.82012,8.92733,-25.51158,0,10.34147,67.91243,76.7006,0,1],[-4.75562,8.87328,-25.31466,0,10.33732,67.90301,76.7759,0,1],[-4.68917,8.8176,-25.11178,0,10.33306,67.89331,76.8535,0,1],[-4.62083,8.76033,-24.90315,0,10.32867,67.88333,76.9333,0,1],[-4.55067,8.70154,-24.68894,0,10.32416,67.87309,77.0153,0,1],[-4.47874,8.64126,-24.46934,0,10.31954,67.86259,77.0993,0,1],[-4.4051,8.57956,-24.24453,0,10.31481,67.85184,77.1853,0,1],[-4.32983,8.51648,-24.0147,0,10.30997,67.84085,77.2732,0,1],[-4.25296,8.45207,-23.78004,0,10.30504,67.82963,77.363,0,1],[-4.17458,8.38639,-23.54074,0,10.3,67.81819,77.4545,0,1],[-4.09473,8.31948,-23.29697,0,10.29487,67.80653,77.5478,0,1],[-4.01349,8.2514,-23.04893,0,10.28965,67.79467,77.6426,0,1],[-3.9309,8.1822,-22.79679,0,10.28435,67.78261,77.7391,0,1],[-3.84704,8.11193,-22.54076,0,10.27896,67.77037,77.837,0,1],[-3.76195,8.04063,-22.281,0,10.2735,67.75795,77.9364,0,1],[-3.67572,7.96837,-22.01771,0,10.26796,67.74536,78.0371,0,1],[-3.58838,7.89518,-21.75108,0,10.26235,67.73261,78.1391,0,1],[-3.50001,7.82113,-21.48129,0,10.25667,67.71971,78.2423,0,1],[-3.41067,7.74627,-21.20852,0,10.25093,67.70667,78.3467,0,1],[-3.32041,7.67063,-20.93296,0,10.24514,67.69349,78.4521,0,1],[-3.2293,7.59429,-20.65481,0,10.23928,67.68019,78.5585,0,1],[-3.1374,7.51728,-20.37423,0,10.23338,67.66677,78.6658,0,1],[-3.04477,7.43966,-20.09142,0,10.22743,67.65325,78.774,0,1],[-2.95146,7.36147,-19.80657,0,10.22144,67.63963,78.883,0,1],[-2.85755,7.28278,-19.51986,0,10.2154,67.62592,78.9926,0,1],[-2.76309,7.20363,-19.23148,0,10.20934,67.61213,79.103,0,1],[-2.66815,7.12407,-18.94161,0,10.20324,67.59827,79.2138,0,1],[-2.57277,7.04415,-18.65044,0,10.19711,67.58435,79.3252,0,1],[-2.47704,6.96393,-18.35816,0,10.19096,67.57037,79.437,0,1],[-2.38099,6.88345,-18.06494,0,10.18479,67.55635,79.5492,0,1],[-2.28471,6.80276,-17.77098,0,10.17861,67.54229,79.6617,0,1],[-2.18824,6.72193,-17.47646,0,10.17241,67.52821,79.7743,0,1],[-2.09165,6.64099,-17.18157,0,10.16621,67.51411,79.8871,0,1],[-1.995,6.56,-16.8865,0,10.16,67.5,80,0,1],[-1.89835,6.47901,-16.59143,0,10.15379,67.48589,80.1129,0,1],[-1.80176,6.39807,-16.29654,0,10.14759,67.47179,80.2257,0,1],[-1.70529,6.31724,-16.00202,0,10.14139,67.45771,80.3383,0,1],[-1.60901,6.23655,-15.70806,0,10.13521,67.44365,80.4508,0,1],[-1.51296,6.15607,-15.41484,0,10.12904,67.42963,80.563,0,1],[-1.41723,6.07585,-15.12256,0,10.12289,67.41565,80.6748,0,1],[-1.32185,5.99593,-14.83139,0,10.11676,67.40173,80.7862,0,1],[-1.22691,5.91637,-14.54152,0,10.11066,67.38787,80.897,0,1],[-1.13245,5.83722,-14.25314,0,10.1046,67.37408,81.0074,0,1],[-1.03854,5.75853,-13.96643,0,10.09856,67.36037,81.117,0,1],[-.94523,5.68034,-13.68158,0,10.09257,67.34675,81.226,0,1],[-.8526,5.60272,-13.39877,0,10.08662,67.33323,81.3342,0,1],[-.7607,5.52571,-13.11819,0,10.08072,67.31981,81.4415,0,1],[-.66959,5.44937,-12.84004,0,10.07486,67.30651,81.5479,0,1],[-.57933,5.37373,-12.56448,0,10.06907,67.29333,81.6533,0,1],[-.48999,5.29887,-12.29171,0,10.06333,67.28029,81.7577,0,1],[-.40162,5.22482,-12.02192,0,10.05765,67.26739,81.8609,0,1],[-.31428,5.15163,-11.75529,0,10.05204,67.25464,81.9629,0,1],[-.22805,5.07937,-11.492,0,10.0465,67.24205,82.0636,0,1],[-.14296,5.00807,-11.23224,0,10.04104,67.22963,82.163,0,1],[-.0591,4.9378,-10.97621,0,10.03565,67.21739,82.2609,0,1],[.02349,4.8686,-10.72407,0,10.03035,67.20533,82.3574,0,1],[.10473,4.80052,-10.47603,0,10.02513,67.19347,82.4522,0,1],[.18458,4.73361,-10.23226,0,10.02,67.18181,82.5455,0,1],[.26296,4.66793,-9.99296,0,10.01496,67.17037,82.637,0,1],[.33983,4.60352,-9.7583,0,10.01003,67.15915,82.7268,0,1],[.4151,4.54044,-9.52847,0,10.00519,67.14816,82.8147,0,1],[.48874,4.47874,-9.30366,0,10.00046,67.13741,82.9007,0,1],[.56067,4.41846,-9.08406,0,9.99584,67.12691,82.9847,0,1],[.63083,4.35967,-8.86985,0,9.99133,67.11667,83.0667,0,1],[.69917,4.3024,-8.66122,0,9.98694,67.10669,83.1465,0,1],[.76562,4.24672,-8.45834,0,9.98268,67.09699,83.2241,0,1],[.83012,4.19267,-8.26142,0,9.97853,67.08757,83.2994,0,1],[.89261,4.14031,-8.07063,0,9.97452,67.07845,83.3724,0,1],[.95304,4.08967,-7.88616,0,9.97064,67.06963,83.443,0,1],[1.01133,4.04083,-7.7082,0,9.96689,67.06112,83.511,0,1],[1.06743,3.99382,-7.53693,0,9.96329,67.05293,83.5766,0,1],[1.12127,3.9487,-7.37254,0,9.95983,67.04507,83.6394,0,1],[1.17281,3.90552,-7.21521,0,9.95652,67.03755,83.6996,0,1],[1.22196,3.86433,-7.06514,0,9.95336,67.03037,83.757,0,1],[1.26869,3.82517,-6.92249,0,9.95036,67.02355,83.8116,0,1],[1.31291,3.78812,-6.78747,0,9.94752,67.01709,83.8633,0,1],[1.35458,3.7532,-6.66026,0,9.94484,67.01101,83.9119,0,1],[1.39363,3.72048,-6.54104,0,9.94234,67.00531,83.9575,0,1],[1.42993,3.69006,-6.43021,0,9.94,67.00001,83.9999,0,1]]},{name:"THE VIEW FROM THE KOP",cn:"从 Kop 望向球场",idx:10,fromTime:52.5,toTime:55.5,room:!1,spot:16,frames:[[-4.67,6.03,65.54,1.08,3.15,44.62,72,0,1],[-4.60178,6.05152,65.51781,1.07124,3.158,44.51763,72.0324,0,1],[-4.52625,6.07535,65.49325,1.06154,3.16685,44.40428,72.0684,0,1],[-4.44364,6.10141,65.46639,1.05093,3.17654,44.28033,72.1077,0,1],[-4.35423,6.12961,65.43731,1.03945,3.18702,44.14616,72.1502,0,1],[-4.25826,6.15989,65.4061,1.02712,3.19827,44.00215,72.1958,0,1],[-4.15598,6.19215,65.37284,1.01399,3.21026,43.84867,72.2445,0,1],[-4.04765,6.22633,65.33761,1.00008,3.22297,43.6861,72.296,0,1],[-3.93351,6.26233,65.30049,.98542,3.23635,43.51482,72.3503,0,1],[-3.81382,6.30009,65.26156,.97005,3.25038,43.33522,72.4072,0,1],[-3.68883,6.33952,65.22092,.954,3.26503,43.14767,72.4667,0,1],[-3.5588,6.38054,65.17863,.9373,3.28028,42.95254,72.5285,0,1],[-3.42397,6.42307,65.13478,.91999,3.29609,42.75022,72.5926,0,1],[-3.28461,6.46703,65.08946,.90209,3.31243,42.54109,72.6589,0,1],[-3.14095,6.51235,65.04274,.88364,3.32927,42.32552,72.7273,0,1],[-2.99326,6.55894,64.99471,.86468,3.34658,42.10389,72.7975,0,1],[-2.84178,6.60673,64.94545,.84522,3.36434,41.87658,72.8695,0,1],[-2.68677,6.65563,64.89504,.82532,3.38252,41.64397,72.9433,0,1],[-2.52848,6.70556,64.84356,.80499,3.40108,41.40644,73.0186,0,1],[-2.36716,6.75645,64.7911,.78427,3.41999,41.16437,73.0953,0,1],[-2.20307,6.80821,64.73773,.7632,3.43923,40.91813,73.1733,0,1],[-2.03645,6.86077,64.68355,.7418,3.45876,40.66811,73.2526,0,1],[-1.86756,6.91405,64.62863,.72012,3.47856,40.41468,73.3329,0,1],[-1.69666,6.96796,64.57305,.69817,3.4986,40.15822,73.4142,0,1],[-1.52399,7.02243,64.51689,.67599,3.51884,39.89911,73.4963,0,1],[-1.3498,7.07738,64.46024,.65362,3.53926,39.63773,73.5792,0,1],[-1.17436,7.13273,64.40319,.63109,3.55983,39.37445,73.6626,0,1],[-.9979,7.18839,64.3458,.60843,3.58052,39.10967,73.7465,0,1],[-.82069,7.2443,64.28817,.58568,3.6013,38.84374,73.8308,0,1],[-.64297,7.30036,64.23038,.56285,3.62213,38.57706,73.9154,0,1],[-.465,7.3565,64.1725,.54,3.643,38.31,74,0,1],[-.28703,7.41264,64.11462,.51715,3.66387,38.04294,74.0846,0,1],[-.10931,7.4687,64.05683,.49432,3.6847,37.77626,74.1692,0,1],[.0679,7.52461,63.9992,.47157,3.70548,37.51033,74.2535,0,1],[.24436,7.58027,63.94181,.44891,3.72617,37.24555,74.3374,0,1],[.4198,7.63562,63.88476,.42637,3.74674,36.98227,74.4208,0,1],[.59399,7.69057,63.82811,.40401,3.76716,36.72089,74.5037,0,1],[.76666,7.74504,63.77195,.38183,3.7874,36.46178,74.5858,0,1],[.93756,7.79895,63.71637,.35988,3.80744,36.20532,74.6671,0,1],[1.10645,7.85223,63.66145,.3382,3.82724,35.95189,74.7474,0,1],[1.27307,7.90479,63.60727,.3168,3.84677,35.70187,74.8267,0,1],[1.43716,7.95655,63.5539,.29573,3.86601,35.45563,74.9047,0,1],[1.59848,8.00744,63.50144,.27501,3.88492,35.21356,74.9814,0,1],[1.75677,8.05737,63.44996,.25468,3.90348,34.97603,75.0567,0,1],[1.91178,8.10627,63.39955,.23478,3.92166,34.74342,75.1305,0,1],[2.06326,8.15406,63.35029,.21532,3.93942,34.51611,75.2025,0,1],[2.21095,8.20065,63.30226,.19636,3.95673,34.29448,75.2727,0,1],[2.35461,8.24597,63.25554,.17791,3.97357,34.07891,75.3411,0,1],[2.49397,8.28993,63.21022,.16001,3.98991,33.86978,75.4074,0,1],[2.6288,8.33246,63.16637,.1427,4.00572,33.66746,75.4715,0,1],[2.75883,8.37348,63.12408,.126,4.02097,33.47233,75.5333,0,1],[2.88382,8.41291,63.08344,.10995,4.03562,33.28478,75.5928,0,1],[3.00351,8.45067,63.04451,.09458,4.04965,33.10518,75.6497,0,1],[3.11765,8.48667,63.00739,.07992,4.06303,32.9339,75.704,0,1],[3.22598,8.52085,62.97216,.06601,4.07574,32.77133,75.7555,0,1],[3.32826,8.55311,62.9389,.05287,4.08773,32.61785,75.8042,0,1],[3.42423,8.58339,62.90769,.04055,4.09898,32.47384,75.8498,0,1],[3.51364,8.61159,62.87861,.02907,4.10946,32.33967,75.8923,0,1],[3.59625,8.63765,62.85175,.01846,4.11915,32.21572,75.9316,0,1],[3.67178,8.66148,62.82719,.00876,4.128,32.10237,75.9676,0,1],[3.73987,8.68296,62.80504,2e-5,4.13598,32.00019,75.9999,0,1]]},{name:"YOU’LL NEVER WALK ALONE",cn:"你永远不会独行",idx:11,fromTime:55.5,toTime:60,room:!1,spot:0,frames:[[12.91879,110,42.06073,0,6.85,-0,76,-.098,1],[12.83793,110.45663,42.01514,0,6.85,-0,76.0053,-.09748,1],[12.75129,110.94689,41.96603,0,6.85,-0,76.011,-.09692,1],[12.65904,111.47003,41.91345,0,6.85,-0,76.0171,-.09632,1],[12.56136,112.02527,41.85743,0,6.85,-0,76.0235,-.09569,1],[12.45843,112.61185,41.79801,0,6.85,-0,76.0304,-.09502,1],[12.35042,113.22901,41.73524,0,6.85,-0,76.0375,-.09432,1],[12.2375,113.87599,41.66916,0,6.85,-0,76.0451,-.09358,1],[12.11987,114.55201,41.5998,0,6.85,-0,76.0529,-.09281,1],[11.99769,115.25632,41.52721,0,6.85,-0,76.0611,-.09201,1],[11.87115,115.98815,41.45142,0,6.85,-0,76.0696,-.09118,1],[11.74042,116.74673,41.37247,0,6.85,-0,76.0785,-.09031,1],[11.60569,117.53131,41.29042,0,6.85,-0,76.0876,-.08942,1],[11.46713,118.34111,41.20528,0,6.85,-0,76.097,-.0885,1],[11.32493,119.17537,41.11712,0,6.85,-0,76.1067,-.08754,1],[11.17926,120.03333,41.02597,0,6.85,-0,76.1167,-.08657,1],[11.03031,120.91423,40.93188,0,6.85,-0,76.1269,-.08556,1],[10.87824,121.81729,40.83488,0,6.85,-0,76.1374,-.08453,1],[10.72325,122.74176,40.73504,0,6.85,-0,76.1482,-.08348,1],[10.5655,123.68687,40.63238,0,6.85,-0,76.1591,-.0824,1],[10.40517,124.65185,40.52698,0,6.85,-0,76.1704,-.0813,1],[10.24244,125.63595,40.41886,0,6.85,-0,76.1818,-.08018,1],[10.07748,126.63839,40.30809,0,6.85,-0,76.1935,-.07904,1],[9.91046,127.65841,40.19472,0,6.85,-0,76.2053,-.07788,1],[9.74154,128.69525,40.07881,0,6.85,-0,76.2174,-.0767,1],[9.57091,129.74815,39.96041,0,6.85,-0,76.2296,-.0755,1],[9.39873,130.81633,39.83959,0,6.85,-0,76.2421,-.07428,1],[9.22515,131.89904,39.7164,0,6.85,-0,76.2546,-.07305,1],[9.05035,132.99551,39.5909,0,6.85,-0,76.2674,-.0718,1],[8.87449,134.10497,39.46318,0,6.85,-0,76.2803,-.07053,1],[8.69772,135.22667,39.33329,0,6.85,-0,76.2933,-.06925,1],[8.5202,136.35983,39.2013,0,6.85,-0,76.3065,-.06796,1],[8.34209,137.50369,39.06728,0,6.85,-0,76.3198,-.06666,1],[8.16353,138.65749,38.93132,0,6.85,-0,76.3332,-.06534,1],[7.98468,139.82047,38.79348,0,6.85,-0,76.3467,-.06402,1],[7.80569,140.99185,38.65385,0,6.85,-0,76.3604,-.06268,1],[7.62669,142.17088,38.51251,0,6.85,-0,76.3741,-.06134,1],[7.44783,143.35679,38.36953,0,6.85,-0,76.3879,-.05999,1],[7.26925,144.54881,38.22502,0,6.85,-0,76.4017,-.05863,1],[7.09107,145.74619,38.07905,0,6.85,-0,76.4157,-.05727,1],[6.91345,146.94815,37.93172,0,6.85,-0,76.4296,-.0559,1],[6.73649,148.15393,37.78311,0,6.85,-0,76.4437,-.05452,1],[6.56034,149.36277,37.63333,0,6.85,-0,76.4577,-.05314,1],[6.38511,150.57391,37.48246,0,6.85,-0,76.4718,-.05176,1],[6.21093,151.78657,37.33062,0,6.85,-0,76.4859,-.05038,1],[6.0379,153,37.1779,0,6.85,-0,76.5,-.049,1],[5.86615,154.21343,37.02439,0,6.85,-0,76.5141,-.04762,1],[5.69578,155.42609,36.87022,0,6.85,-0,76.5282,-.04624,1],[5.52691,156.63723,36.71548,0,6.85,-0,76.5423,-.04486,1],[5.35963,157.84607,36.56029,0,6.85,-0,76.5563,-.04348,1],[5.19405,159.05185,36.40474,0,6.85,-0,76.5704,-.0421,1],[5.03026,160.25381,36.24897,0,6.85,-0,76.5843,-.04073,1],[4.86835,161.45119,36.09307,0,6.85,-0,76.5983,-.03937,1],[4.70843,162.64321,35.93718,0,6.85,-0,76.6121,-.03801,1],[4.55057,163.82912,35.78139,0,6.85,-0,76.6259,-.03666,1],[4.39486,165.00815,35.62584,0,6.85,-0,76.6396,-.03532,1],[4.24138,166.17953,35.47064,0,6.85,-0,76.6533,-.03398,1],[4.09021,167.34251,35.31591,0,6.85,-0,76.6668,-.03266,1],[3.94143,168.49631,35.16178,0,6.85,-0,76.6802,-.03134,1],[3.79509,169.64017,35.00837,0,6.85,-0,76.6935,-.03004,1],[3.65129,170.77333,34.85581,0,6.85,-0,76.7067,-.02875,1],[3.51007,171.89503,34.70422,0,6.85,-0,76.7197,-.02747,1],[3.3715,173.00449,34.55373,0,6.85,-0,76.7326,-.0262,1],[3.23564,174.10096,34.40447,0,6.85,-0,76.7454,-.02495,1],[3.10256,175.18367,34.25657,0,6.85,-0,76.7579,-.02372,1],[2.97229,176.25185,34.11015,0,6.85,-0,76.7704,-.0225,1],[2.8449,177.30475,33.96535,0,6.85,-0,76.7826,-.0213,1],[2.72044,178.34159,33.82231,0,6.85,-0,76.7947,-.02012,1],[2.59895,179.36161,33.68114,0,6.85,-0,76.8065,-.01896,1],[2.48047,180.36405,33.54198,0,6.85,-0,76.8182,-.01782,1],[2.36505,181.34815,33.40498,0,6.85,-0,76.8296,-.0167,1],[2.25273,182.31313,33.27025,0,6.85,-0,76.8409,-.0156,1],[2.14355,183.25824,33.13793,0,6.85,-0,76.8518,-.01452,1],[2.03755,184.18271,33.00816,0,6.85,-0,76.8626,-.01347,1],[1.93476,185.08577,32.88107,0,6.85,-0,76.8731,-.01244,1],[1.83521,185.96667,32.7568,0,6.85,-0,76.8833,-.01143,1],[1.73893,186.82463,32.63547,0,6.85,-0,76.8933,-.01046,1],[1.64597,187.65889,32.51723,0,6.85,-0,76.903,-.0095,1],[1.55634,188.46869,32.4022,0,6.85,-0,76.9124,-.00858,1],[1.47008,189.25327,32.29052,0,6.85,-0,76.9215,-.00769,1],[1.38723,190.01185,32.18232,0,6.85,-0,76.9304,-.00682,1],[1.30779,190.74368,32.07774,0,6.85,-0,76.9389,-.00599,1],[1.23181,191.44799,31.97691,0,6.85,-0,76.9471,-.00519,1],[1.15932,192.12401,31.87996,0,6.85,-0,76.9549,-.00442,1],[1.09033,192.77099,31.78702,0,6.85,-0,76.9625,-.00368,1],[1.02489,193.38815,31.69823,0,6.85,-0,76.9696,-.00298,1],[.96302,193.97473,31.61371,0,6.85,-0,76.9765,-.00231,1],[.90474,194.52997,31.5336,0,6.85,-0,76.9829,-.00168,1],[.8501,195.05311,31.45802,0,6.85,-0,76.989,-.00108,1],[.79913,195.54337,31.3871,0,6.85,-0,76.9947,-52e-5,1],[.75194,195.99912,31.3211,0,6.85,-0,77,-0,1]]}];var Jn=["aerial","main-entrance","shankly","honours","crest","room","sign","tunnel","pitch","dalglish","main-stand","dugouts","anfield-road","upper","corner","kop","kop-view","gomez","jacquet","kerkez","frimpong","gravenberch","mac-allister","virgil","wirtz","szoboszlai","isak","gakpo","ekitike","bradley","endo","barcola","leoni"],ns=[["夜色中的安菲尔德。拖动球场，换个角度俯瞰四面看台。","Drag to orbit Anfield and see all four stands under the lights."],["从主看台红砖外墙上的利物浦队徽出发。","The tour starts beneath the crest on the red brick of the Main Stand."],["1982 年，为纪念比尔·香克利而建。","The gates opened in 1982 in honour of Bill Shankly."],["20 次英格兰顶级联赛冠军，6 次欧冠冠军。","20 English league titles and six European Cups."],["完整的盾徽铺在更衣室中央。","The full club crest sits at the centre of the dressing room."],["这里陈列着 2026/27 赛季的 16 件主场球衣。","Open the kit collection to see 16 home shirts from 2026/27."],["球员上场前，会从这块红底标牌下经过。","Players pass under this famous red sign on their way out."],["沿通道走出去，中线一直通向对面的达格利什看台。","The halfway line leads straight to the Sir Kenny Dalglish Stand."],["站上草坪边线，身后就是主看台和球员通道。","The Main Stand and the tunnel are just behind you."],["这里曾叫百年看台，2017 年改为现名。","The former Centenary Stand was renamed in 2017."],["从球场对面看，三层主看台下方就是球员通道。","Look across the pitch for the tunnel below the three tiers."],["主队和客队的替补席分列通道两侧。","The home and away dugouts flank the tunnel."],["扩建后的上层看台于 2023 年 12 月首次开放。","The new upper tier first opened in December 2023."],["从球门后方望去，正对面就是 Kop 看台。","Look over the goal to the white L.F.C. lettering on the Kop."],["2019 年对阵巴萨时，阿诺德在这里快发角球。","In 2019, Alexander-Arnold took his quick corner against Barça here."],["上世纪 60 年代，队歌在这里唱响。","The Kop began singing You’ll Never Walk Alone in the 1960s."],["从 Kop 望过去，远端就是安菲尔德路看台。","From the Kop, the Anfield Road Stand fills the far end."]];var Kn=[[],["main",9,48],["road",108,13],["main",9,62],["main",15,51],["main",15,51],["main",21,51],["main",25,51],["main",32,51],["sir",110,52],["main",14,54],["main",27,56],["road",62,16],["road",68,11],["kop",32,75],["kop",62,86],["kop",59,86]],is={lang:["切换到英文","Switch to Chinese"],watch:["播放导览","Play tour"],pause:["暂停导览","Pause"],resume:["继续导览","Resume"],switch:["查看球衣","View shirts"],room:["回到更衣室","Dressing room"],catalog:["全部机位","All views"],reset:["重置视角","Reset view"],full:["全屏","Full screen"],plus:["放大","Zoom in"],minus:["缩小","Zoom out"],share:["复制此机位链接","Copy link to this view"],next:["下一站","Next view"],prev:["上一站","Previous view"],mute:["静音","Mute"],sound:["打开声音","Unmute"],seek:["导览进度","Tour progress"],exit:["结束导览","Exit tour"],dismiss:["关闭","Close"],rail:["机位预览","Choose a view"],copied:["已复制此机位的链接","View link copied"],brand:["安菲尔德 · 3D 导览","3D STADIUM TOUR"],fact:["球迷制作 · 三维重建","Fan-made 3D tour"],title:["探索安菲尔德","Explore Anfield"],stage:["安菲尔德三维球场，可拖动和缩放","Anfield 3D model. Drag to look around and scroll to zoom."],credit:["球迷制作，场馆细节为近似重建。声音为合成球场环境声。","An unofficial 3D reconstruction by fans. The soundscape is synthesised stadium ambience."],lite:["当前为轻量视图，可继续切换机位","Still mode · Choose a view below"],hint:["拖动环顾 · 滚轮缩放 · 双击重置","Drag to look around · Scroll to zoom · Double-click to reset"],touch:["拖动环顾 · 双指缩放","Drag to look · Pinch to zoom"],silent:["音频暂时无法播放，已切换为无声导览","Audio unavailable. Continuing silently."],load:["正在载入 3D 球场","Loading the stadium"],copymanual:["复制此机位链接","Copy this link"],stadium:["球场","Stadium"],kits:["主场球衣","Home shirts"],shirt:["球衣","Shirts"],back:["更衣室","Room"],out:["退出全屏","Exit full screen"]};var _=r=>document.getElementById(r),ft=document.body,dt=_("stage"),Ue=_("world"),$=_("audio"),Fe=_("rail"),Ze=_("drawer"),Dt=()=>dt.clientWidth/dt.clientHeight<.84,ls=matchMedia("(pointer:coarse)").matches,je=(r,e,t)=>Math.min(t,Math.max(e,r)),se=+(new URLSearchParams(location.search).get("lang")!=="zh"),R=13,ge,O=!1,re=!1,Ke="loading",Ut=!1,Ft=!1,Nt=0,pt=0,cs=1,at,$e=1,ut=0,ss=0,mt=-1,fe=0,Ot=0,ve=!1,rs,ei=-1,$o=0,ot=0,as=13,q=r=>is[r][se];function Ce(r,e=r){let t=_(r);t.setAttribute("aria-label",q(e)),t.title=q(e)}function lt(r,e){_(r).querySelector("use").setAttribute("href","#i-"+e)}function hs(r){clearTimeout(rs),_("toast").textContent=r,_("toast").hidden=!1,rs=setTimeout(()=>_("toast").hidden=!0,2700)}function us(r){let e=he[r],t=e.cn.replace(/ 号 +/," 号 · "),n=e.kit?e.cn.split(" ")[0]+" · "+e.name:e.name;return se?[n,t]:[t,n]}function Qe(){let r=O?re?"resume":"pause":"watch";Ce("watch",r),Ce("toggle",r),Ce("mute",$.muted?"sound":"mute"),_("watch").querySelector("span").textContent=q(r),lt("watch",O&&!re?"pause":"play"),lt("toggle",re?"play":"pause"),lt("mute",$.muted?"mute":"sound"),_("mute").hidden=ve;let e=he[R].kit;Ce("switch",e?"room":"switch"),_("switch").querySelector("span").textContent=q(e?"back":"shirt"),lt("switch",e?"grid":"shirt")}function fs(){document.documentElement.lang=se?"en":"zh-CN",_("lang").textContent=se?"中":"EN";for(let r of["catalog","plus","minus","reset","prev","next","share","dismiss","stage","rail","lang","seek","exit"])Ce(r);Ce("full",document.fullscreenElement?"out":"full"),Ce("dismissShare","dismiss"),_("brand").textContent=q("brand"),_("loadText").textContent=q("load"),_("catalog").querySelector("span").textContent=q("catalog"),_("drawer-title").textContent=q("title"),_("viewsTab").textContent=q("stadium")+"  ·  17",_("kitsTab").textContent=q("kits")+"  ·  16",_("credit").textContent=q("fact"),_("about").textContent=q("credit"),_("sharetitle").textContent=q("copymanual"),ei=-1,Bt()}function Bt(){let r=he[R],e=kt(+r.kit).indexOf(R)+1,[t,n]=us(R),i=ns[R]?.[se]||"";Ft&&(t=se?"Anfield":"安菲尔德",n=se?"安菲尔德":"ANFIELD"),Ut&&(t=se?"You’ll Never Walk Alone":"你永远不会独行",n=se?"你永远不会独行":"You’ll Never Walk Alone",i=""),R===0&&Ke==="lite"&&!O&&(i=se?"Anfield under the floodlights.":"灯光下的安菲尔德全景。"),_("name").textContent=t,_("tag").textContent=n,_("fact").textContent=i.replace(/阿诺德|香克利|达格利什|维尔茨|安菲尔德|索博斯洛伊/g,c=>[...c].join("⁠")),_("count").textContent=q(r.kit?"shirt":"stadium")+"  "+String(e).padStart(2,"0")+" / "+(r.kit?16:17),_("hint").textContent=q(Ke==="lite"?"lite":ls?"touch":"hint"),_("still").alt=t+" · "+n;let[s,a,o]=Kn[R]||Kn[5];document.querySelectorAll("#map .here").forEach(c=>c.classList.remove("here")),s&&_(s).classList.add("here"),_("pin").style.visibility=s?"visible":"hidden",s&&_("pin").setAttribute("transform","translate("+a+" "+o+")"),Qe(),O||ps()}function zt(r){if(as===r&&_("poster").style.getPropertyValue("--poster"))return;as=r;let e="views/"+r+".webp";_("still").src=e,_("poster").style.setProperty("--poster","url("+e+")")}function ds(r,e){let t=document.createElement("button"),n=document.createElement("span"),i=us(r);if(t.type="button",t.dataset.view=r,t.className=e?"card":"thumb",t.title=i.join(" · "),t.setAttribute("aria-label",t.title),t.setAttribute("aria-current",String(r===R)),n.className="preview",n.style.setProperty("--x",r%3*50+"%"),n.style.setProperty("--y",Math.floor(r/3)*10+"%"),t.append(n),e){let s=document.createElement("b"),a=document.createElement("small");s.textContent=i[0],a.textContent=i[1],t.append(s,a)}return t.onclick=()=>{Ze.open&&Ze.close(),ue(r,!0)},t}var Qo=[13,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,0],jo=Array.from({length:16},(r,e)=>e+17).sort((r,e)=>parseInt(he[r].cn)-parseInt(he[e].cn));function kt(r){return r?jo:Qo}function ps(){let r=+he[R].kit,e=ei!==r;e&&(ei=r,Fe.replaceChildren(...kt(r).map(i=>ds(i,!1))));for(let i of Fe.children)i.setAttribute("aria-current",String(+i.dataset.view===R));let t=Fe.querySelector("[aria-current=true]"),n=t.offsetLeft+(t.offsetWidth-Fe.clientWidth)*.5;Fe.scrollTo({left:n,behavior:e||matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}function $n(r){$o=r,_("viewsTab").setAttribute("aria-pressed",String(!r)),_("kitsTab").setAttribute("aria-pressed",String(!!r)),_("cards").replaceChildren(...kt(r).map(n=>ds(n,!0)));let e=_("cards").parentElement,t=_("cards").querySelector("[aria-current=true]");e.scrollTop=t?Math.max(0,t.offsetTop-_("cards").offsetTop-e.clientHeight*.25):0}function ct(r){let e=kt(+he[R].kit);ue(e[(e.indexOf(R)+e.length+r)%e.length],!0)}function ms(){let r=location.hash.slice(1).toLowerCase();if(r==="kits")return 24;let e=Jn.indexOf(r);return e>=0?e:13}function gs(r){return location.origin+location.pathname+(se?"":"?lang=zh")+(r===13?"":"#"+Jn[r])}async function el(){let r=gs(R);try{await navigator.clipboard.writeText(r),hs(q("copied"))}catch{_("linkText").value=r,_("linkDialog").showModal(),_("linkText").focus(),_("linkText").select()}}function _s(r,e,t=!1){let n=dt.clientWidth/dt.clientHeight;return n<.57&&(e===9||!t&&R===4)?Math.min(112,360/Math.PI*Math.atan(Math.tan(r*Math.PI/360)*.57/n)):n<.56&&[14,15].includes(e)?Math.min(110,360/Math.PI*Math.atan(Math.tan(r*Math.PI/360)*.56/n)):t&&e===1&&n<.57&&Ie()<14.3?Math.min(108,r+7*je((14.3-Ie())/.8,0,1)):t&&n>1.1&&e===11?Math.max(70,r):r}function xs(){let r=he[R],e=r.p.map((n,i)=>r.q[i]-n);R===4&&Dt()&&(e[2]+=.21);let t=Math.hypot(...e);Nt=Math.atan2(e[0],-e[2]),pt=Math.asin(e[1]/t),at=R===0?r.q:r.p,cs=t,$e=1}function gt(){if(!ge)return;let r=he[R],e=Math.cos(pt),t=[Math.sin(Nt)*e,Math.sin(pt),-Math.cos(Nt)*e],n=at,i=at.map((a,o)=>a+t[o]),s=_s(Dt()?r.kit?r.fov+7:r.fov:r.wide,r.idx);R===0?(n=at.map((a,o)=>a-t[o]*cs*$e*(Dt()?1.41:1)),i=at):s=je(s*$e,16,111),ge.render({p:n,q:i,fov:s,idx:r.idx})}function ue(r,e=!1){if(ys(),R=r,Ft=!1,Ut=!1,mt=-1,e)try{history.replaceState(null,"",gs(R))}catch{}Ke!=="ready"&&zt(r),xs(),Bt(),gt()}function Je(r){O||!ge||($e=je($e*r,R===0?.53:.29,R===0?1.86:1.74),gt())}function Ie(){return ve?re?fe:(performance.now()-Ot)/1e3:$.currentTime}function _t(r){if(!O)return;if(r>=60){ys(),ue(0,!0);return}let e=Zn.findIndex(o=>r>=o.fromTime&&r<o.toTime),t=Zn[Math.max(0,e)],n=(r-t.fromTime)*20,i=je(Math.floor(n),0,t.frames.length-2),s=t.frames[i].map((o,c)=>o+(t.frames[i+1][c]-o)*(n-i)),a=t.spot+(t.idx===2&&r>=19.875?1:0);if((mt!==e||a!==R)&&(mt=e,R=a,Ft=e===0,Ut=e===14,ge||zt(a),Bt()),_("clock").textContent="0:"+String(Math.floor(r)).padStart(2,"0"),_("seek").value=r,_("seek").style.setProperty("--value",r/60*100+"%"),ge){let o=_s(Dt()?s[6]:Math.min(84,s[6]*.86),t.idx,!0);ge.render({p:s.slice(0,3),q:s.slice(3,6),roll:s[7],idx:t.idx,fov:o,gain:s[8],t:r})}}function vs(r){!O||re||(r-ss>29&&(ss=r,_t(Ie())),O&&(ut=requestAnimationFrame(vs)))}function ys(){O&&(O=!1,re=!1,Ft=!1,Ut=!1,mt=-1,ot++,$.pause(),cancelAnimationFrame(ut),ft.classList.remove("guided"))}function os(r){!O||ve||($.pause(),ve=!0,fe=r,Ot=performance.now()-r*1e3,Qe(),hs(q("silent")))}function ht(){if(O&&!re){fe=Ie(),re=!0,ot++,$.pause(),cancelAnimationFrame(ut),Qe();return}O||(O=!0,mt=-1,ve=!1,fe=0,$.currentTime=0,ft.classList.add("guided"),_t(0)),re=!1;let r=++ot;ve?Ot=performance.now()-1e3*fe:($.play().catch(()=>{r===ot&&os(fe)}),setTimeout(()=>{r===ot&&O&&!re&&!ve&&$.currentTime<=fe+.05&&os(fe)},4300)),Qe(),cancelAnimationFrame(ut),ut=requestAnimationFrame(vs)}function Qn(r){O&&(fe=je(r,0,59.999),ve?Ot=performance.now()-fe*1e3:$.currentTime=fe,_t(fe))}function tl(){_("watch").onclick=ht,_("toggle").onclick=ht,$.onended=()=>{O&&!ve&&ue(0,!0)},$.onpause=()=>{O&&!re&&!ve&&!$.ended&&$.paused&&(re=!0,Qe())},_("seek").oninput=()=>Qn(+_("seek").value),_("mute").onclick=()=>{$.muted=!$.muted,Qe()},_("exit").onclick=()=>ue(R,!0),_("lang").onclick=()=>{se=1-se,fs()},_("share").onclick=el,_("dismissShare").onclick=()=>_("linkDialog").close(),_("switch").onclick=()=>ue(he[R].kit?5:24,!0),_("catalog").onclick=()=>{Ze.showModal(),$n(+he[R].kit)},_("viewsTab").onclick=()=>$n(0),_("kitsTab").onclick=()=>$n(1),_("dismiss").onclick=()=>Ze.close();for(let r of[Ze,_("linkDialog")])r.onclick=e=>{if(e.target!==r)return;let t=r.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&r.close()};_("prev").onclick=()=>ct(-1),_("next").onclick=()=>ct(1),_("reset").onclick=()=>ue(R),_("plus").onclick=()=>Je(.8),_("minus").onclick=()=>Je(1.25),_("full").hidden=!document.fullscreenEnabled,_("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{_("full").hidden=!0}},document.addEventListener("fullscreenchange",()=>{lt("full",document.fullscreenElement?"collapse":"fs"),Ce("full",document.fullscreenElement?"out":"full")}),window.addEventListener("hashchange",()=>ue(ms())),Fe.addEventListener("wheel",r=>{Math.abs(r.deltaY)>Math.abs(r.deltaX)&&(r.preventDefault(),Fe.scrollLeft+=r.deltaY)},{passive:!1}),window.addEventListener("keydown",r=>{if(!(Ze.open||_("linkDialog").open||r.altKey||r.metaKey||r.ctrlKey||r.target.tagName==="INPUT"))switch(r.key){case"Escape":O&&ue(R,!0);break;case"ArrowRight":O?Qn(Ie()+4):ct(1);break;case"ArrowLeft":O?Qn(Ie()-4):ct(-1);break;case"Home":ue(13,!0);break;case"+":case"=":Je(.85);break;case"-":Je(1/.85);break;case" ":r.target.tagName!=="BUTTON"&&(r.preventDefault(),ht());break}}),window.addEventListener("resize",()=>{ge?.resize(),O?_t(Ie()):(gt(),ps())}),document.addEventListener("visibilitychange",()=>{document.hidden&&O&&!re&&ht()})}function nl(){let r=new Map;function e(){let[a,o]=r.values();return Math.hypot(a[0]-o[0],a[1]-o[1])}let t,n,i=!1,s=0;Ue.onpointerdown=a=>{a.button===0&&(r.size||(t=a.clientX,n=a.clientY,i=!1),Ue.setPointerCapture(a.pointerId),r.set(a.pointerId,[a.clientX,a.clientY]))},Ue.onpointermove=a=>{let o=r.get(a.pointerId);if(!o)return;let c=r.size===2,l=c?e():0;if(!i&&!c&&Math.hypot(a.clientX-t,a.clientY-n)<4||(i=!0,O&&ue(R,!0),r.set(a.pointerId,[a.clientX,a.clientY]),!ge))return;if(c){Je(l/Math.max(2,e()));return}let h=(ls?.005:.0038)*Math.min(1,$e);Nt-=(a.clientX-o[0])*h,pt=je(pt+(a.clientY-o[1])*h,-1.549,R===0?-.17:1.549),gt()},Ue.onpointerup=a=>{r.has(a.pointerId)&&(r.delete(a.pointerId),!r.size&&(i?!ge&&Math.abs(a.clientX-t)>45&&ct(a.clientX<t?1:-1):(O?ht():performance.now()-s<310&&ue(R),s=performance.now())))},Ue.onpointercancel=Ue.onlostpointercapture=a=>r.delete(a.pointerId),Ue.addEventListener("wheel",a=>{a.preventDefault(),Je(Math.exp(.001*a.deltaY))},{passive:!1})}function jn(){Ke="lite",ge=void 0,ft.classList.remove("ready"),ft.classList.add("lite"),zt(R),Bt()}async function il(){R=ms(),xs(),zt(R),tl(),fs(),nl();try{if(new URLSearchParams(location.search).get("lite")==="1"){jn();return}let r=await ts(dt,e=>{_("percent").textContent=e+"%",_("loading").style.setProperty("--progress",e+"%")},jn);if(Ke==="lite")return;ge=r,O?_t(Ie()):gt(),Ke="ready",ft.classList.add("ready")}catch(r){console.warn("Using rendered views",r),jn()}}il();})();
