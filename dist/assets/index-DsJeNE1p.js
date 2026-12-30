(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var _v={exports:{}},Eu={},yv={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hl=Symbol.for("react.element"),Wy=Symbol.for("react.portal"),Xy=Symbol.for("react.fragment"),qy=Symbol.for("react.strict_mode"),Yy=Symbol.for("react.profiler"),$y=Symbol.for("react.provider"),Ky=Symbol.for("react.context"),Zy=Symbol.for("react.forward_ref"),Jy=Symbol.for("react.suspense"),Qy=Symbol.for("react.memo"),jy=Symbol.for("react.lazy"),Pm=Symbol.iterator;function eM(n){return n===null||typeof n!="object"?null:(n=Pm&&n[Pm]||n["@@iterator"],typeof n=="function"?n:null)}var Mv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Sv=Object.assign,wv={};function ka(n,e,t){this.props=n,this.context=e,this.refs=wv,this.updater=t||Mv}ka.prototype.isReactComponent={};ka.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ka.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Ev(){}Ev.prototype=ka.prototype;function jd(n,e,t){this.props=n,this.context=e,this.refs=wv,this.updater=t||Mv}var ep=jd.prototype=new Ev;ep.constructor=jd;Sv(ep,ka.prototype);ep.isPureReactComponent=!0;var Lm=Array.isArray,Tv=Object.prototype.hasOwnProperty,tp={current:null},Av={key:!0,ref:!0,__self:!0,__source:!0};function bv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Tv.call(e,i)&&!Av.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:hl,type:n,key:s,ref:a,props:r,_owner:tp.current}}function tM(n,e){return{$$typeof:hl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function np(n){return typeof n=="object"&&n!==null&&n.$$typeof===hl}function nM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Im=/\/+/g;function qu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?nM(""+n.key):e.toString(36)}function yc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case hl:case Wy:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+qu(a,0):i,Lm(r)?(t="",n!=null&&(t=n.replace(Im,"$&/")+"/"),yc(r,e,t,"",function(c){return c})):r!=null&&(np(r)&&(r=tM(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Im,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Lm(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+qu(s,o);a+=yc(s,e,t,l,r)}else if(l=eM(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+qu(s,o++),a+=yc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function _l(n,e,t){if(n==null)return n;var i=[],r=0;return yc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function iM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Bn={current:null},Mc={transition:null},rM={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:Mc,ReactCurrentOwner:tp};function Rv(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:_l,forEach:function(n,e,t){_l(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return _l(n,function(){e++}),e},toArray:function(n){return _l(n,function(e){return e})||[]},only:function(n){if(!np(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=ka;lt.Fragment=Xy;lt.Profiler=Yy;lt.PureComponent=jd;lt.StrictMode=qy;lt.Suspense=Jy;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rM;lt.act=Rv;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Sv({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=tp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)Tv.call(e,l)&&!Av.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:hl,type:n.type,key:r,ref:s,props:i,_owner:a}};lt.createContext=function(n){return n={$$typeof:Ky,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:$y,_context:n},n.Consumer=n};lt.createElement=bv;lt.createFactory=function(n){var e=bv.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:Zy,render:n}};lt.isValidElement=np;lt.lazy=function(n){return{$$typeof:jy,_payload:{_status:-1,_result:n},_init:iM}};lt.memo=function(n,e){return{$$typeof:Qy,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=Mc.transition;Mc.transition={};try{n()}finally{Mc.transition=e}};lt.unstable_act=Rv;lt.useCallback=function(n,e){return Bn.current.useCallback(n,e)};lt.useContext=function(n){return Bn.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return Bn.current.useDeferredValue(n)};lt.useEffect=function(n,e){return Bn.current.useEffect(n,e)};lt.useId=function(){return Bn.current.useId()};lt.useImperativeHandle=function(n,e,t){return Bn.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return Bn.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return Bn.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return Bn.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return Bn.current.useReducer(n,e,t)};lt.useRef=function(n){return Bn.current.useRef(n)};lt.useState=function(n){return Bn.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return Bn.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return Bn.current.useTransition()};lt.version="18.3.1";yv.exports=lt;var So=yv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sM=So,aM=Symbol.for("react.element"),oM=Symbol.for("react.fragment"),lM=Object.prototype.hasOwnProperty,cM=sM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,uM={key:!0,ref:!0,__self:!0,__source:!0};function Cv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)lM.call(e,i)&&!uM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:aM,type:n,key:s,ref:a,props:r,_owner:cM.current}}Eu.Fragment=oM;Eu.jsx=Cv;Eu.jsxs=Cv;_v.exports=Eu;var Pv=_v.exports;const Sc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},hM="arcade-sdk",fM="arcade-host",Lv=2,of=/^[a-z][a-z0-9-]{1,23}$/,Iv=4096;let wc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Sc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Nm=!1,lf=new Set,cf="",uf=null,wo=!1,hf=null,fo=!1,Ec="",po=null;function us(n){window.parent!==window&&window.parent.postMessage({ns:hM,v:Lv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==fM||e.v!==Lv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(lf=new Set(e.owned.filter(t=>typeof t=="string"&&of.test(t))),typeof e.saved=="string"&&e.saved.length<=Iv&&(cf=e.saved),fo=e.store===!0,Ec=typeof e.coin=="string"&&of.test(e.coin)?e.coin:"",po==null||po(),po=null):e.type==="continue"&&wo&&uf?(wo=!1,uf()):e.type==="pause"&&hf&&hf())});function dM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);po=()=>{window.clearTimeout(t),e()},us({type:"hello"})})}const _n={ready(){Nm||(Nm=!0,us({type:"ready"}))},gameplayStart(){wo=!1,us({type:"gameplayStart"})},gameOver(n,e){wo=!e,us({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){wc=n},owns(n){return lf.has(n)},setOwnedForPreview(n){lf=new Set(n.filter(e=>of.test(e)))},onContinue(n){uf=n},onPause(n){hf=n},hasStore(){return fo},hasContinue(){return fo&&Ec!==""},openStore(){fo&&us({type:"store"})},offerContinue(){fo&&Ec&&wo&&us({type:"store",item:Ec})},loadSaved(){return cf},save(n){n.length>Iv||(cf=n,us({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...wc,stats:{...wc.stats},camera:[...wc.camera]}),writable:!1,configurable:!1});var Nv={exports:{}},li={},Dv={exports:{}},Uv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(k,z){var D=k.length;k.push(z);e:for(;0<D;){var B=D-1>>>1,Z=k[B];if(0<r(Z,z))k[B]=z,k[D]=Z,D=B;else break e}}function t(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var z=k[0],D=k.pop();if(D!==z){k[0]=D;e:for(var B=0,Z=k.length,ae=Z>>>1;B<ae;){var K=2*(B+1)-1,re=k[K],ce=K+1,fe=k[ce];if(0>r(re,D))ce<Z&&0>r(fe,re)?(k[B]=fe,k[ce]=D,B=ce):(k[B]=re,k[K]=D,B=K);else if(ce<Z&&0>r(fe,D))k[B]=fe,k[ce]=D,B=ce;else break e}}return z}function r(k,z){var D=k.sortIndex-z.sortIndex;return D!==0?D:k.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,f=null,h=3,d=!1,m=!1,_=!1,v=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(k){for(var z=t(c);z!==null;){if(z.callback===null)i(c);else if(z.startTime<=k)i(c),z.sortIndex=z.expirationTime,e(l,z);else break;z=t(c)}}function S(k){if(_=!1,y(k),!m)if(t(l)!==null)m=!0,G(w);else{var z=t(c);z!==null&&P(S,z.startTime-k)}}function w(k,z){m=!1,_&&(_=!1,p(M),M=-1),d=!0;var D=h;try{for(y(z),f=t(l);f!==null&&(!(f.expirationTime>z)||k&&!U());){var B=f.callback;if(typeof B=="function"){f.callback=null,h=f.priorityLevel;var Z=B(f.expirationTime<=z);z=n.unstable_now(),typeof Z=="function"?f.callback=Z:f===t(l)&&i(l),y(z)}else i(l);f=t(l)}if(f!==null)var ae=!0;else{var K=t(c);K!==null&&P(S,K.startTime-z),ae=!1}return ae}finally{f=null,h=D,d=!1}}var E=!1,x=null,M=-1,b=5,C=-1;function U(){return!(n.unstable_now()-C<b)}function L(){if(x!==null){var k=n.unstable_now();C=k;var z=!0;try{z=x(!0,k)}finally{z?O():(E=!1,x=null)}}else E=!1}var O;if(typeof g=="function")O=function(){g(L)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,F=I.port2;I.port1.onmessage=L,O=function(){F.postMessage(null)}}else O=function(){v(L,0)};function G(k){x=k,E||(E=!0,O())}function P(k,z){M=v(function(){k(n.unstable_now())},z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(k){k.callback=null},n.unstable_continueExecution=function(){m||d||(m=!0,G(w))},n.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<k?Math.floor(1e3/k):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(k){switch(h){case 1:case 2:case 3:var z=3;break;default:z=h}var D=h;h=z;try{return k()}finally{h=D}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(k,z){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var D=h;h=k;try{return z()}finally{h=D}},n.unstable_scheduleCallback=function(k,z,D){var B=n.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?B+D:B):D=B,k){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=D+Z,k={id:u++,callback:z,priorityLevel:k,startTime:D,expirationTime:Z,sortIndex:-1},D>B?(k.sortIndex=D,e(c,k),t(l)===null&&k===t(c)&&(_?(p(M),M=-1):_=!0,P(S,D-B))):(k.sortIndex=Z,e(l,k),m||d||(m=!0,G(w))),k},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(k){var z=h;return function(){var D=h;h=z;try{return k.apply(this,arguments)}finally{h=D}}}})(Uv);Dv.exports=Uv;var pM=Dv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mM=So,oi=pM;function be(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Fv=new Set,Oo={};function Is(n,e){Ta(n,e),Ta(n+"Capture",e)}function Ta(n,e){for(Oo[n]=e,n=0;n<e.length;n++)Fv.add(e[n])}var gr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ff=Object.prototype.hasOwnProperty,gM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Dm={},Um={};function vM(n){return ff.call(Um,n)?!0:ff.call(Dm,n)?!1:gM.test(n)?Um[n]=!0:(Dm[n]=!0,!1)}function xM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function _M(n,e,t,i){if(e===null||typeof e>"u"||xM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Gn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){mn[n]=new Gn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];mn[e]=new Gn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){mn[n]=new Gn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){mn[n]=new Gn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){mn[n]=new Gn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){mn[n]=new Gn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){mn[n]=new Gn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){mn[n]=new Gn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){mn[n]=new Gn(n,5,!1,n.toLowerCase(),null,!1,!1)});var ip=/[\-:]([a-z])/g;function rp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(ip,rp);mn[e]=new Gn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(ip,rp);mn[e]=new Gn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(ip,rp);mn[e]=new Gn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){mn[n]=new Gn(n,1,!1,n.toLowerCase(),null,!1,!1)});mn.xlinkHref=new Gn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){mn[n]=new Gn(n,1,!1,n.toLowerCase(),null,!0,!0)});function sp(n,e,t,i){var r=mn.hasOwnProperty(e)?mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(_M(e,t,r,i)&&(t=null),i||r===null?vM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var yr=mM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,yl=Symbol.for("react.element"),ia=Symbol.for("react.portal"),ra=Symbol.for("react.fragment"),ap=Symbol.for("react.strict_mode"),df=Symbol.for("react.profiler"),Ov=Symbol.for("react.provider"),zv=Symbol.for("react.context"),op=Symbol.for("react.forward_ref"),pf=Symbol.for("react.suspense"),mf=Symbol.for("react.suspense_list"),lp=Symbol.for("react.memo"),Pr=Symbol.for("react.lazy"),kv=Symbol.for("react.offscreen"),Fm=Symbol.iterator;function qa(n){return n===null||typeof n!="object"?null:(n=Fm&&n[Fm]||n["@@iterator"],typeof n=="function"?n:null)}var Wt=Object.assign,Yu;function mo(n){if(Yu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Yu=e&&e[1]||""}return`
`+Yu+n}var $u=!1;function Ku(n,e){if(!n||$u)return"";$u=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{$u=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?mo(n):""}function yM(n){switch(n.tag){case 5:return mo(n.type);case 16:return mo("Lazy");case 13:return mo("Suspense");case 19:return mo("SuspenseList");case 0:case 2:case 15:return n=Ku(n.type,!1),n;case 11:return n=Ku(n.type.render,!1),n;case 1:return n=Ku(n.type,!0),n;default:return""}}function gf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ra:return"Fragment";case ia:return"Portal";case df:return"Profiler";case ap:return"StrictMode";case pf:return"Suspense";case mf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case zv:return(n.displayName||"Context")+".Consumer";case Ov:return(n._context.displayName||"Context")+".Provider";case op:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case lp:return e=n.displayName||null,e!==null?e:gf(n.type)||"Memo";case Pr:e=n._payload,n=n._init;try{return gf(n(e))}catch{}}return null}function MM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return gf(e);case 8:return e===ap?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function $r(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Bv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function SM(n){var e=Bv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ml(n){n._valueTracker||(n._valueTracker=SM(n))}function Gv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Bv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Hc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function vf(n,e){var t=e.checked;return Wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Om(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=$r(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Hv(n,e){e=e.checked,e!=null&&sp(n,"checked",e,!1)}function xf(n,e){Hv(n,e);var t=$r(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?_f(n,e.type,t):e.hasOwnProperty("defaultValue")&&_f(n,e.type,$r(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function zm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function _f(n,e,t){(e!=="number"||Hc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var go=Array.isArray;function va(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+$r(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function yf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(be(91));return Wt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function km(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(be(92));if(go(t)){if(1<t.length)throw Error(be(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:$r(t)}}function Vv(n,e){var t=$r(e.value),i=$r(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Bm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Wv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Mf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Wv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Sl,Xv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Sl=Sl||document.createElement("div"),Sl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Sl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function zo(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Eo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},wM=["Webkit","ms","Moz","O"];Object.keys(Eo).forEach(function(n){wM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Eo[e]=Eo[n]})});function qv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Eo.hasOwnProperty(n)&&Eo[n]?(""+e).trim():e+"px"}function Yv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=qv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var EM=Wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Sf(n,e){if(e){if(EM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(be(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(be(62))}}function wf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ef=null;function cp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Tf=null,xa=null,_a=null;function Gm(n){if(n=pl(n)){if(typeof Tf!="function")throw Error(be(280));var e=n.stateNode;e&&(e=Cu(e),Tf(n.stateNode,n.type,e))}}function $v(n){xa?_a?_a.push(n):_a=[n]:xa=n}function Kv(){if(xa){var n=xa,e=_a;if(_a=xa=null,Gm(n),e)for(n=0;n<e.length;n++)Gm(e[n])}}function Zv(n,e){return n(e)}function Jv(){}var Zu=!1;function Qv(n,e,t){if(Zu)return n(e,t);Zu=!0;try{return Zv(n,e,t)}finally{Zu=!1,(xa!==null||_a!==null)&&(Jv(),Kv())}}function ko(n,e){var t=n.stateNode;if(t===null)return null;var i=Cu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(be(231,e,typeof t));return t}var Af=!1;if(gr)try{var Ya={};Object.defineProperty(Ya,"passive",{get:function(){Af=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{Af=!1}function TM(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var To=!1,Vc=null,Wc=!1,bf=null,AM={onError:function(n){To=!0,Vc=n}};function bM(n,e,t,i,r,s,a,o,l){To=!1,Vc=null,TM.apply(AM,arguments)}function RM(n,e,t,i,r,s,a,o,l){if(bM.apply(this,arguments),To){if(To){var c=Vc;To=!1,Vc=null}else throw Error(be(198));Wc||(Wc=!0,bf=c)}}function Ns(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function jv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Hm(n){if(Ns(n)!==n)throw Error(be(188))}function CM(n){var e=n.alternate;if(!e){if(e=Ns(n),e===null)throw Error(be(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Hm(r),n;if(s===i)return Hm(r),e;s=s.sibling}throw Error(be(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(be(189))}}if(t.alternate!==i)throw Error(be(190))}if(t.tag!==3)throw Error(be(188));return t.stateNode.current===t?n:e}function ex(n){return n=CM(n),n!==null?tx(n):null}function tx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=tx(n);if(e!==null)return e;n=n.sibling}return null}var nx=oi.unstable_scheduleCallback,Vm=oi.unstable_cancelCallback,PM=oi.unstable_shouldYield,LM=oi.unstable_requestPaint,qt=oi.unstable_now,IM=oi.unstable_getCurrentPriorityLevel,up=oi.unstable_ImmediatePriority,ix=oi.unstable_UserBlockingPriority,Xc=oi.unstable_NormalPriority,NM=oi.unstable_LowPriority,rx=oi.unstable_IdlePriority,Tu=null,Ki=null;function DM(n){if(Ki&&typeof Ki.onCommitFiberRoot=="function")try{Ki.onCommitFiberRoot(Tu,n,void 0,(n.current.flags&128)===128)}catch{}}var Oi=Math.clz32?Math.clz32:OM,UM=Math.log,FM=Math.LN2;function OM(n){return n>>>=0,n===0?32:31-(UM(n)/FM|0)|0}var wl=64,El=4194304;function vo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function qc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=vo(o):(s&=a,s!==0&&(i=vo(s)))}else a=t&~r,a!==0?i=vo(a):s!==0&&(i=vo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Oi(e),r=1<<t,i|=n[t],e&=~r;return i}function zM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Oi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=zM(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function Rf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function sx(){var n=wl;return wl<<=1,!(wl&4194240)&&(wl=64),n}function Ju(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function fl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Oi(e),n[e]=t}function BM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Oi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function hp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Oi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var At=0;function ax(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var ox,fp,lx,cx,ux,Cf=!1,Tl=[],Br=null,Gr=null,Hr=null,Bo=new Map,Go=new Map,Nr=[],GM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wm(n,e){switch(n){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":Gr=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":Bo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Go.delete(e.pointerId)}}function $a(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=pl(e),e!==null&&fp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function HM(n,e,t,i,r){switch(e){case"focusin":return Br=$a(Br,n,e,t,i,r),!0;case"dragenter":return Gr=$a(Gr,n,e,t,i,r),!0;case"mouseover":return Hr=$a(Hr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Bo.set(s,$a(Bo.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Go.set(s,$a(Go.get(s)||null,n,e,t,i,r)),!0}return!1}function hx(n){var e=ds(n.target);if(e!==null){var t=Ns(e);if(t!==null){if(e=t.tag,e===13){if(e=jv(t),e!==null){n.blockedOn=e,ux(n.priority,function(){lx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Tc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Pf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Ef=i,t.target.dispatchEvent(i),Ef=null}else return e=pl(t),e!==null&&fp(e),n.blockedOn=t,!1;e.shift()}return!0}function Xm(n,e,t){Tc(n)&&t.delete(e)}function VM(){Cf=!1,Br!==null&&Tc(Br)&&(Br=null),Gr!==null&&Tc(Gr)&&(Gr=null),Hr!==null&&Tc(Hr)&&(Hr=null),Bo.forEach(Xm),Go.forEach(Xm)}function Ka(n,e){n.blockedOn===e&&(n.blockedOn=null,Cf||(Cf=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,VM)))}function Ho(n){function e(r){return Ka(r,n)}if(0<Tl.length){Ka(Tl[0],n);for(var t=1;t<Tl.length;t++){var i=Tl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Br!==null&&Ka(Br,n),Gr!==null&&Ka(Gr,n),Hr!==null&&Ka(Hr,n),Bo.forEach(e),Go.forEach(e),t=0;t<Nr.length;t++)i=Nr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Nr.length&&(t=Nr[0],t.blockedOn===null);)hx(t),t.blockedOn===null&&Nr.shift()}var ya=yr.ReactCurrentBatchConfig,Yc=!0;function WM(n,e,t,i){var r=At,s=ya.transition;ya.transition=null;try{At=1,dp(n,e,t,i)}finally{At=r,ya.transition=s}}function XM(n,e,t,i){var r=At,s=ya.transition;ya.transition=null;try{At=4,dp(n,e,t,i)}finally{At=r,ya.transition=s}}function dp(n,e,t,i){if(Yc){var r=Pf(n,e,t,i);if(r===null)oh(n,e,i,$c,t),Wm(n,i);else if(HM(r,n,e,t,i))i.stopPropagation();else if(Wm(n,i),e&4&&-1<GM.indexOf(n)){for(;r!==null;){var s=pl(r);if(s!==null&&ox(s),s=Pf(n,e,t,i),s===null&&oh(n,e,i,$c,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else oh(n,e,i,null,t)}}var $c=null;function Pf(n,e,t,i){if($c=null,n=cp(i),n=ds(n),n!==null)if(e=Ns(n),e===null)n=null;else if(t=e.tag,t===13){if(n=jv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return $c=n,null}function fx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(IM()){case up:return 1;case ix:return 4;case Xc:case NM:return 16;case rx:return 536870912;default:return 16}default:return 16}}var Fr=null,pp=null,Ac=null;function dx(){if(Ac)return Ac;var n,e=pp,t=e.length,i,r="value"in Fr?Fr.value:Fr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Ac=r.slice(n,1<i?1-i:void 0)}function bc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Al(){return!0}function qm(){return!1}function ci(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Al:qm,this.isPropagationStopped=qm,this}return Wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mp=ci(Ba),dl=Wt({},Ba,{view:0,detail:0}),qM=ci(dl),Qu,ju,Za,Au=Wt({},dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Za&&(Za&&n.type==="mousemove"?(Qu=n.screenX-Za.screenX,ju=n.screenY-Za.screenY):ju=Qu=0,Za=n),Qu)},movementY:function(n){return"movementY"in n?n.movementY:ju}}),Ym=ci(Au),YM=Wt({},Au,{dataTransfer:0}),$M=ci(YM),KM=Wt({},dl,{relatedTarget:0}),eh=ci(KM),ZM=Wt({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),JM=ci(ZM),QM=Wt({},Ba,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),jM=ci(QM),e1=Wt({},Ba,{data:0}),$m=ci(e1),t1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},n1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},i1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function r1(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=i1[n])?!!e[n]:!1}function gp(){return r1}var s1=Wt({},dl,{key:function(n){if(n.key){var e=t1[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=bc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?n1[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gp,charCode:function(n){return n.type==="keypress"?bc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?bc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),a1=ci(s1),o1=Wt({},Au,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Km=ci(o1),l1=Wt({},dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gp}),c1=ci(l1),u1=Wt({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),h1=ci(u1),f1=Wt({},Au,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),d1=ci(f1),p1=[9,13,27,32],vp=gr&&"CompositionEvent"in window,Ao=null;gr&&"documentMode"in document&&(Ao=document.documentMode);var m1=gr&&"TextEvent"in window&&!Ao,px=gr&&(!vp||Ao&&8<Ao&&11>=Ao),Zm=" ",Jm=!1;function mx(n,e){switch(n){case"keyup":return p1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var sa=!1;function g1(n,e){switch(n){case"compositionend":return gx(e);case"keypress":return e.which!==32?null:(Jm=!0,Zm);case"textInput":return n=e.data,n===Zm&&Jm?null:n;default:return null}}function v1(n,e){if(sa)return n==="compositionend"||!vp&&mx(n,e)?(n=dx(),Ac=pp=Fr=null,sa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return px&&e.locale!=="ko"?null:e.data;default:return null}}var x1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!x1[n.type]:e==="textarea"}function vx(n,e,t,i){$v(i),e=Kc(e,"onChange"),0<e.length&&(t=new mp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var bo=null,Vo=null;function _1(n){Rx(n,0)}function bu(n){var e=la(n);if(Gv(e))return n}function y1(n,e){if(n==="change")return e}var xx=!1;if(gr){var th;if(gr){var nh="oninput"in document;if(!nh){var jm=document.createElement("div");jm.setAttribute("oninput","return;"),nh=typeof jm.oninput=="function"}th=nh}else th=!1;xx=th&&(!document.documentMode||9<document.documentMode)}function e0(){bo&&(bo.detachEvent("onpropertychange",_x),Vo=bo=null)}function _x(n){if(n.propertyName==="value"&&bu(Vo)){var e=[];vx(e,Vo,n,cp(n)),Qv(_1,e)}}function M1(n,e,t){n==="focusin"?(e0(),bo=e,Vo=t,bo.attachEvent("onpropertychange",_x)):n==="focusout"&&e0()}function S1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return bu(Vo)}function w1(n,e){if(n==="click")return bu(e)}function E1(n,e){if(n==="input"||n==="change")return bu(e)}function T1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ki=typeof Object.is=="function"?Object.is:T1;function Wo(n,e){if(ki(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!ff.call(e,r)||!ki(n[r],e[r]))return!1}return!0}function t0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function n0(n,e){var t=t0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=t0(t)}}function yx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?yx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Mx(){for(var n=window,e=Hc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Hc(n.document)}return e}function xp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function A1(n){var e=Mx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&yx(t.ownerDocument.documentElement,t)){if(i!==null&&xp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=n0(t,s);var a=n0(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var b1=gr&&"documentMode"in document&&11>=document.documentMode,aa=null,Lf=null,Ro=null,If=!1;function i0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;If||aa==null||aa!==Hc(i)||(i=aa,"selectionStart"in i&&xp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ro&&Wo(Ro,i)||(Ro=i,i=Kc(Lf,"onSelect"),0<i.length&&(e=new mp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=aa)))}function bl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var oa={animationend:bl("Animation","AnimationEnd"),animationiteration:bl("Animation","AnimationIteration"),animationstart:bl("Animation","AnimationStart"),transitionend:bl("Transition","TransitionEnd")},ih={},Sx={};gr&&(Sx=document.createElement("div").style,"AnimationEvent"in window||(delete oa.animationend.animation,delete oa.animationiteration.animation,delete oa.animationstart.animation),"TransitionEvent"in window||delete oa.transitionend.transition);function Ru(n){if(ih[n])return ih[n];if(!oa[n])return n;var e=oa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Sx)return ih[n]=e[t];return n}var wx=Ru("animationend"),Ex=Ru("animationiteration"),Tx=Ru("animationstart"),Ax=Ru("transitionend"),bx=new Map,r0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jr(n,e){bx.set(n,e),Is(e,[n])}for(var rh=0;rh<r0.length;rh++){var sh=r0[rh],R1=sh.toLowerCase(),C1=sh[0].toUpperCase()+sh.slice(1);Jr(R1,"on"+C1)}Jr(wx,"onAnimationEnd");Jr(Ex,"onAnimationIteration");Jr(Tx,"onAnimationStart");Jr("dblclick","onDoubleClick");Jr("focusin","onFocus");Jr("focusout","onBlur");Jr(Ax,"onTransitionEnd");Ta("onMouseEnter",["mouseout","mouseover"]);Ta("onMouseLeave",["mouseout","mouseover"]);Ta("onPointerEnter",["pointerout","pointerover"]);Ta("onPointerLeave",["pointerout","pointerover"]);Is("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Is("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Is("onBeforeInput",["compositionend","keypress","textInput","paste"]);Is("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Is("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Is("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),P1=new Set("cancel close invalid load scroll toggle".split(" ").concat(xo));function s0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,RM(i,e,void 0,n),n.currentTarget=null}function Rx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;s0(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;s0(r,o,c),s=l}}}if(Wc)throw n=bf,Wc=!1,bf=null,n}function Lt(n,e){var t=e[Of];t===void 0&&(t=e[Of]=new Set);var i=n+"__bubble";t.has(i)||(Cx(e,n,2,!1),t.add(i))}function ah(n,e,t){var i=0;e&&(i|=4),Cx(t,n,i,e)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function Xo(n){if(!n[Rl]){n[Rl]=!0,Fv.forEach(function(t){t!=="selectionchange"&&(P1.has(t)||ah(t,!1,n),ah(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Rl]||(e[Rl]=!0,ah("selectionchange",!1,e))}}function Cx(n,e,t,i){switch(fx(e)){case 1:var r=WM;break;case 4:r=XM;break;default:r=dp}t=r.bind(null,e,t,n),r=void 0,!Af||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function oh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ds(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Qv(function(){var c=s,u=cp(t),f=[];e:{var h=bx.get(n);if(h!==void 0){var d=mp,m=n;switch(n){case"keypress":if(bc(t)===0)break e;case"keydown":case"keyup":d=a1;break;case"focusin":m="focus",d=eh;break;case"focusout":m="blur",d=eh;break;case"beforeblur":case"afterblur":d=eh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=$M;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=c1;break;case wx:case Ex:case Tx:d=JM;break;case Ax:d=h1;break;case"scroll":d=qM;break;case"wheel":d=d1;break;case"copy":case"cut":case"paste":d=jM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Km}var _=(e&4)!==0,v=!_&&n==="scroll",p=_?h!==null?h+"Capture":null:h;_=[];for(var g=c,y;g!==null;){y=g;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,p!==null&&(S=ko(g,p),S!=null&&_.push(qo(g,S,y)))),v)break;g=g.return}0<_.length&&(h=new d(h,m,null,t,u),f.push({event:h,listeners:_}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",h&&t!==Ef&&(m=t.relatedTarget||t.fromElement)&&(ds(m)||m[vr]))break e;if((d||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,d?(m=t.relatedTarget||t.toElement,d=c,m=m?ds(m):null,m!==null&&(v=Ns(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=c),d!==m)){if(_=Ym,S="onMouseLeave",p="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(_=Km,S="onPointerLeave",p="onPointerEnter",g="pointer"),v=d==null?h:la(d),y=m==null?h:la(m),h=new _(S,g+"leave",d,t,u),h.target=v,h.relatedTarget=y,S=null,ds(u)===c&&(_=new _(p,g+"enter",m,t,u),_.target=y,_.relatedTarget=v,S=_),v=S,d&&m)t:{for(_=d,p=m,g=0,y=_;y;y=Os(y))g++;for(y=0,S=p;S;S=Os(S))y++;for(;0<g-y;)_=Os(_),g--;for(;0<y-g;)p=Os(p),y--;for(;g--;){if(_===p||p!==null&&_===p.alternate)break t;_=Os(_),p=Os(p)}_=null}else _=null;d!==null&&a0(f,h,d,_,!1),m!==null&&v!==null&&a0(f,v,m,_,!0)}}e:{if(h=c?la(c):window,d=h.nodeName&&h.nodeName.toLowerCase(),d==="select"||d==="input"&&h.type==="file")var w=y1;else if(Qm(h))if(xx)w=E1;else{w=S1;var E=M1}else(d=h.nodeName)&&d.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=w1);if(w&&(w=w(n,c))){vx(f,w,t,u);break e}E&&E(n,h,c),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&_f(h,"number",h.value)}switch(E=c?la(c):window,n){case"focusin":(Qm(E)||E.contentEditable==="true")&&(aa=E,Lf=c,Ro=null);break;case"focusout":Ro=Lf=aa=null;break;case"mousedown":If=!0;break;case"contextmenu":case"mouseup":case"dragend":If=!1,i0(f,t,u);break;case"selectionchange":if(b1)break;case"keydown":case"keyup":i0(f,t,u)}var x;if(vp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else sa?mx(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(px&&t.locale!=="ko"&&(sa||M!=="onCompositionStart"?M==="onCompositionEnd"&&sa&&(x=dx()):(Fr=u,pp="value"in Fr?Fr.value:Fr.textContent,sa=!0)),E=Kc(c,M),0<E.length&&(M=new $m(M,n,null,t,u),f.push({event:M,listeners:E}),x?M.data=x:(x=gx(t),x!==null&&(M.data=x)))),(x=m1?g1(n,t):v1(n,t))&&(c=Kc(c,"onBeforeInput"),0<c.length&&(u=new $m("onBeforeInput","beforeinput",null,t,u),f.push({event:u,listeners:c}),u.data=x))}Rx(f,e)})}function qo(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Kc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ko(n,t),s!=null&&i.unshift(qo(n,s,r)),s=ko(n,e),s!=null&&i.push(qo(n,s,r))),n=n.return}return i}function Os(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function a0(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=ko(t,s),l!=null&&a.unshift(qo(t,l,o))):r||(l=ko(t,s),l!=null&&a.push(qo(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var L1=/\r\n?/g,I1=/\u0000|\uFFFD/g;function o0(n){return(typeof n=="string"?n:""+n).replace(L1,`
`).replace(I1,"")}function Cl(n,e,t){if(e=o0(e),o0(n)!==e&&t)throw Error(be(425))}function Zc(){}var Nf=null,Df=null;function Uf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ff=typeof setTimeout=="function"?setTimeout:void 0,N1=typeof clearTimeout=="function"?clearTimeout:void 0,l0=typeof Promise=="function"?Promise:void 0,D1=typeof queueMicrotask=="function"?queueMicrotask:typeof l0<"u"?function(n){return l0.resolve(null).then(n).catch(U1)}:Ff;function U1(n){setTimeout(function(){throw n})}function lh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ho(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ho(e)}function Vr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function c0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ga=Math.random().toString(36).slice(2),Yi="__reactFiber$"+Ga,Yo="__reactProps$"+Ga,vr="__reactContainer$"+Ga,Of="__reactEvents$"+Ga,F1="__reactListeners$"+Ga,O1="__reactHandles$"+Ga;function ds(n){var e=n[Yi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[vr]||t[Yi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=c0(n);n!==null;){if(t=n[Yi])return t;n=c0(n)}return e}n=t,t=n.parentNode}return null}function pl(n){return n=n[Yi]||n[vr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function la(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(be(33))}function Cu(n){return n[Yo]||null}var zf=[],ca=-1;function Qr(n){return{current:n}}function Dt(n){0>ca||(n.current=zf[ca],zf[ca]=null,ca--)}function Ct(n,e){ca++,zf[ca]=n.current,n.current=e}var Kr={},Rn=Qr(Kr),Kn=Qr(!1),Ss=Kr;function Aa(n,e){var t=n.type.contextTypes;if(!t)return Kr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Zn(n){return n=n.childContextTypes,n!=null}function Jc(){Dt(Kn),Dt(Rn)}function u0(n,e,t){if(Rn.current!==Kr)throw Error(be(168));Ct(Rn,e),Ct(Kn,t)}function Px(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(be(108,MM(n)||"Unknown",r));return Wt({},t,i)}function Qc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Kr,Ss=Rn.current,Ct(Rn,n),Ct(Kn,Kn.current),!0}function h0(n,e,t){var i=n.stateNode;if(!i)throw Error(be(169));t?(n=Px(n,e,Ss),i.__reactInternalMemoizedMergedChildContext=n,Dt(Kn),Dt(Rn),Ct(Rn,n)):Dt(Kn),Ct(Kn,t)}var or=null,Pu=!1,ch=!1;function Lx(n){or===null?or=[n]:or.push(n)}function z1(n){Pu=!0,Lx(n)}function jr(){if(!ch&&or!==null){ch=!0;var n=0,e=At;try{var t=or;for(At=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}or=null,Pu=!1}catch(r){throw or!==null&&(or=or.slice(n+1)),nx(up,jr),r}finally{At=e,ch=!1}}return null}var ua=[],ha=0,jc=null,eu=0,pi=[],mi=0,ws=null,lr=1,cr="";function hs(n,e){ua[ha++]=eu,ua[ha++]=jc,jc=n,eu=e}function Ix(n,e,t){pi[mi++]=lr,pi[mi++]=cr,pi[mi++]=ws,ws=n;var i=lr;n=cr;var r=32-Oi(i)-1;i&=~(1<<r),t+=1;var s=32-Oi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,lr=1<<32-Oi(e)+r|t<<r|i,cr=s+n}else lr=1<<s|t<<r|i,cr=n}function _p(n){n.return!==null&&(hs(n,1),Ix(n,1,0))}function yp(n){for(;n===jc;)jc=ua[--ha],ua[ha]=null,eu=ua[--ha],ua[ha]=null;for(;n===ws;)ws=pi[--mi],pi[mi]=null,cr=pi[--mi],pi[mi]=null,lr=pi[--mi],pi[mi]=null}var ai=null,si=null,Ut=!1,Ii=null;function Nx(n,e){var t=vi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function f0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ai=n,si=Vr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ai=n,si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ws!==null?{id:lr,overflow:cr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=vi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ai=n,si=null,!0):!1;default:return!1}}function kf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bf(n){if(Ut){var e=si;if(e){var t=e;if(!f0(n,e)){if(kf(n))throw Error(be(418));e=Vr(t.nextSibling);var i=ai;e&&f0(n,e)?Nx(i,t):(n.flags=n.flags&-4097|2,Ut=!1,ai=n)}}else{if(kf(n))throw Error(be(418));n.flags=n.flags&-4097|2,Ut=!1,ai=n}}}function d0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ai=n}function Pl(n){if(n!==ai)return!1;if(!Ut)return d0(n),Ut=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Uf(n.type,n.memoizedProps)),e&&(e=si)){if(kf(n))throw Dx(),Error(be(418));for(;e;)Nx(n,e),e=Vr(e.nextSibling)}if(d0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(be(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){si=Vr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}si=null}}else si=ai?Vr(n.stateNode.nextSibling):null;return!0}function Dx(){for(var n=si;n;)n=Vr(n.nextSibling)}function ba(){si=ai=null,Ut=!1}function Mp(n){Ii===null?Ii=[n]:Ii.push(n)}var k1=yr.ReactCurrentBatchConfig;function Ja(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(be(309));var i=t.stateNode}if(!i)throw Error(be(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(be(284));if(!t._owner)throw Error(be(290,n))}return n}function Ll(n,e){throw n=Object.prototype.toString.call(e),Error(be(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function p0(n){var e=n._init;return e(n._payload)}function Ux(n){function e(p,g){if(n){var y=p.deletions;y===null?(p.deletions=[g],p.flags|=16):y.push(g)}}function t(p,g){if(!n)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=Yr(p,g),p.index=0,p.sibling=null,p}function s(p,g,y){return p.index=y,n?(y=p.alternate,y!==null?(y=y.index,y<g?(p.flags|=2,g):y):(p.flags|=2,g)):(p.flags|=1048576,g)}function a(p){return n&&p.alternate===null&&(p.flags|=2),p}function o(p,g,y,S){return g===null||g.tag!==6?(g=gh(y,p.mode,S),g.return=p,g):(g=r(g,y),g.return=p,g)}function l(p,g,y,S){var w=y.type;return w===ra?u(p,g,y.props.children,S,y.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Pr&&p0(w)===g.type)?(S=r(g,y.props),S.ref=Ja(p,g,y),S.return=p,S):(S=Dc(y.type,y.key,y.props,null,p.mode,S),S.ref=Ja(p,g,y),S.return=p,S)}function c(p,g,y,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=vh(y,p.mode,S),g.return=p,g):(g=r(g,y.children||[]),g.return=p,g)}function u(p,g,y,S,w){return g===null||g.tag!==7?(g=vs(y,p.mode,S,w),g.return=p,g):(g=r(g,y),g.return=p,g)}function f(p,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=gh(""+g,p.mode,y),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case yl:return y=Dc(g.type,g.key,g.props,null,p.mode,y),y.ref=Ja(p,null,g),y.return=p,y;case ia:return g=vh(g,p.mode,y),g.return=p,g;case Pr:var S=g._init;return f(p,S(g._payload),y)}if(go(g)||qa(g))return g=vs(g,p.mode,y,null),g.return=p,g;Ll(p,g)}return null}function h(p,g,y,S){var w=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:o(p,g,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case yl:return y.key===w?l(p,g,y,S):null;case ia:return y.key===w?c(p,g,y,S):null;case Pr:return w=y._init,h(p,g,w(y._payload),S)}if(go(y)||qa(y))return w!==null?null:u(p,g,y,S,null);Ll(p,y)}return null}function d(p,g,y,S,w){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(y)||null,o(g,p,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case yl:return p=p.get(S.key===null?y:S.key)||null,l(g,p,S,w);case ia:return p=p.get(S.key===null?y:S.key)||null,c(g,p,S,w);case Pr:var E=S._init;return d(p,g,y,E(S._payload),w)}if(go(S)||qa(S))return p=p.get(y)||null,u(g,p,S,w,null);Ll(g,S)}return null}function m(p,g,y,S){for(var w=null,E=null,x=g,M=g=0,b=null;x!==null&&M<y.length;M++){x.index>M?(b=x,x=null):b=x.sibling;var C=h(p,x,y[M],S);if(C===null){x===null&&(x=b);break}n&&x&&C.alternate===null&&e(p,x),g=s(C,g,M),E===null?w=C:E.sibling=C,E=C,x=b}if(M===y.length)return t(p,x),Ut&&hs(p,M),w;if(x===null){for(;M<y.length;M++)x=f(p,y[M],S),x!==null&&(g=s(x,g,M),E===null?w=x:E.sibling=x,E=x);return Ut&&hs(p,M),w}for(x=i(p,x);M<y.length;M++)b=d(x,p,M,y[M],S),b!==null&&(n&&b.alternate!==null&&x.delete(b.key===null?M:b.key),g=s(b,g,M),E===null?w=b:E.sibling=b,E=b);return n&&x.forEach(function(U){return e(p,U)}),Ut&&hs(p,M),w}function _(p,g,y,S){var w=qa(y);if(typeof w!="function")throw Error(be(150));if(y=w.call(y),y==null)throw Error(be(151));for(var E=w=null,x=g,M=g=0,b=null,C=y.next();x!==null&&!C.done;M++,C=y.next()){x.index>M?(b=x,x=null):b=x.sibling;var U=h(p,x,C.value,S);if(U===null){x===null&&(x=b);break}n&&x&&U.alternate===null&&e(p,x),g=s(U,g,M),E===null?w=U:E.sibling=U,E=U,x=b}if(C.done)return t(p,x),Ut&&hs(p,M),w;if(x===null){for(;!C.done;M++,C=y.next())C=f(p,C.value,S),C!==null&&(g=s(C,g,M),E===null?w=C:E.sibling=C,E=C);return Ut&&hs(p,M),w}for(x=i(p,x);!C.done;M++,C=y.next())C=d(x,p,M,C.value,S),C!==null&&(n&&C.alternate!==null&&x.delete(C.key===null?M:C.key),g=s(C,g,M),E===null?w=C:E.sibling=C,E=C);return n&&x.forEach(function(L){return e(p,L)}),Ut&&hs(p,M),w}function v(p,g,y,S){if(typeof y=="object"&&y!==null&&y.type===ra&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case yl:e:{for(var w=y.key,E=g;E!==null;){if(E.key===w){if(w=y.type,w===ra){if(E.tag===7){t(p,E.sibling),g=r(E,y.props.children),g.return=p,p=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Pr&&p0(w)===E.type){t(p,E.sibling),g=r(E,y.props),g.ref=Ja(p,E,y),g.return=p,p=g;break e}t(p,E);break}else e(p,E);E=E.sibling}y.type===ra?(g=vs(y.props.children,p.mode,S,y.key),g.return=p,p=g):(S=Dc(y.type,y.key,y.props,null,p.mode,S),S.ref=Ja(p,g,y),S.return=p,p=S)}return a(p);case ia:e:{for(E=y.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(p,g.sibling),g=r(g,y.children||[]),g.return=p,p=g;break e}else{t(p,g);break}else e(p,g);g=g.sibling}g=vh(y,p.mode,S),g.return=p,p=g}return a(p);case Pr:return E=y._init,v(p,g,E(y._payload),S)}if(go(y))return m(p,g,y,S);if(qa(y))return _(p,g,y,S);Ll(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(p,g.sibling),g=r(g,y),g.return=p,p=g):(t(p,g),g=gh(y,p.mode,S),g.return=p,p=g),a(p)):t(p,g)}return v}var Ra=Ux(!0),Fx=Ux(!1),tu=Qr(null),nu=null,fa=null,Sp=null;function wp(){Sp=fa=nu=null}function Ep(n){var e=tu.current;Dt(tu),n._currentValue=e}function Gf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ma(n,e){nu=n,Sp=fa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Yn=!0),n.firstContext=null)}function Mi(n){var e=n._currentValue;if(Sp!==n)if(n={context:n,memoizedValue:e,next:null},fa===null){if(nu===null)throw Error(be(308));fa=n,nu.dependencies={lanes:0,firstContext:n}}else fa=fa.next=n;return e}var ps=null;function Tp(n){ps===null?ps=[n]:ps.push(n)}function Ox(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Tp(e)):(t.next=r.next,r.next=t),e.interleaved=t,xr(n,i)}function xr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Lr=!1;function Ap(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function hr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Wr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,xr(n,t)}return r=i.interleaved,r===null?(e.next=e,Tp(i)):(e.next=r.next,r.next=e),i.interleaved=e,xr(n,t)}function Rc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,hp(n,t)}}function m0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function iu(n,e,t,i){var r=n.updateQueue;Lr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;a=0,u=c=l=null,o=s;do{var h=o.lane,d=o.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:d,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=n,_=o;switch(h=e,d=t,_.tag){case 1:if(m=_.payload,typeof m=="function"){f=m.call(d,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=_.payload,h=typeof m=="function"?m.call(d,f,h):m,h==null)break e;f=Wt({},f,h);break e;case 2:Lr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else d={eventTime:d,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=d,l=f):u=u.next=d,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ts|=a,n.lanes=a,n.memoizedState=f}}function g0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(be(191,r));r.call(i)}}}var ml={},Zi=Qr(ml),$o=Qr(ml),Ko=Qr(ml);function ms(n){if(n===ml)throw Error(be(174));return n}function bp(n,e){switch(Ct(Ko,e),Ct($o,n),Ct(Zi,ml),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Mf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Mf(e,n)}Dt(Zi),Ct(Zi,e)}function Ca(){Dt(Zi),Dt($o),Dt(Ko)}function kx(n){ms(Ko.current);var e=ms(Zi.current),t=Mf(e,n.type);e!==t&&(Ct($o,n),Ct(Zi,t))}function Rp(n){$o.current===n&&(Dt(Zi),Dt($o))}var Bt=Qr(0);function ru(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var uh=[];function Cp(){for(var n=0;n<uh.length;n++)uh[n]._workInProgressVersionPrimary=null;uh.length=0}var Cc=yr.ReactCurrentDispatcher,hh=yr.ReactCurrentBatchConfig,Es=0,Vt=null,Qt=null,on=null,su=!1,Co=!1,Zo=0,B1=0;function yn(){throw Error(be(321))}function Pp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ki(n[t],e[t]))return!1;return!0}function Lp(n,e,t,i,r,s){if(Es=s,Vt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Cc.current=n===null||n.memoizedState===null?W1:X1,n=t(i,r),Co){s=0;do{if(Co=!1,Zo=0,25<=s)throw Error(be(301));s+=1,on=Qt=null,e.updateQueue=null,Cc.current=q1,n=t(i,r)}while(Co)}if(Cc.current=au,e=Qt!==null&&Qt.next!==null,Es=0,on=Qt=Vt=null,su=!1,e)throw Error(be(300));return n}function Ip(){var n=Zo!==0;return Zo=0,n}function Xi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Vt.memoizedState=on=n:on=on.next=n,on}function Si(){if(Qt===null){var n=Vt.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var e=on===null?Vt.memoizedState:on.next;if(e!==null)on=e,Qt=n;else{if(n===null)throw Error(be(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},on===null?Vt.memoizedState=on=n:on=on.next=n}return on}function Jo(n,e){return typeof e=="function"?e(n):e}function fh(n){var e=Si(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=Qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((Es&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=f,a=i):l=l.next=f,Vt.lanes|=u,Ts|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,ki(i,e.memoizedState)||(Yn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Vt.lanes|=s,Ts|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function dh(n){var e=Si(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);ki(s,e.memoizedState)||(Yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Bx(){}function Gx(n,e){var t=Vt,i=Si(),r=e(),s=!ki(i.memoizedState,r);if(s&&(i.memoizedState=r,Yn=!0),i=i.queue,Np(Wx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||on!==null&&on.memoizedState.tag&1){if(t.flags|=2048,Qo(9,Vx.bind(null,t,i,r,e),void 0,null),ln===null)throw Error(be(349));Es&30||Hx(t,e,r)}return r}function Hx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Vx(n,e,t,i){e.value=t,e.getSnapshot=i,Xx(e)&&qx(n)}function Wx(n,e,t){return t(function(){Xx(e)&&qx(n)})}function Xx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ki(n,t)}catch{return!0}}function qx(n){var e=xr(n,1);e!==null&&zi(e,n,1,-1)}function v0(n){var e=Xi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jo,lastRenderedState:n},e.queue=n,n=n.dispatch=V1.bind(null,Vt,n),[e.memoizedState,n]}function Qo(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Yx(){return Si().memoizedState}function Pc(n,e,t,i){var r=Xi();Vt.flags|=n,r.memoizedState=Qo(1|e,t,void 0,i===void 0?null:i)}function Lu(n,e,t,i){var r=Si();i=i===void 0?null:i;var s=void 0;if(Qt!==null){var a=Qt.memoizedState;if(s=a.destroy,i!==null&&Pp(i,a.deps)){r.memoizedState=Qo(e,t,s,i);return}}Vt.flags|=n,r.memoizedState=Qo(1|e,t,s,i)}function x0(n,e){return Pc(8390656,8,n,e)}function Np(n,e){return Lu(2048,8,n,e)}function $x(n,e){return Lu(4,2,n,e)}function Kx(n,e){return Lu(4,4,n,e)}function Zx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Jx(n,e,t){return t=t!=null?t.concat([n]):null,Lu(4,4,Zx.bind(null,e,n),t)}function Dp(){}function Qx(n,e){var t=Si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Pp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function jx(n,e){var t=Si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Pp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function e_(n,e,t){return Es&21?(ki(t,e)||(t=sx(),Vt.lanes|=t,Ts|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Yn=!0),n.memoizedState=t)}function G1(n,e){var t=At;At=t!==0&&4>t?t:4,n(!0);var i=hh.transition;hh.transition={};try{n(!1),e()}finally{At=t,hh.transition=i}}function t_(){return Si().memoizedState}function H1(n,e,t){var i=qr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},n_(n))i_(e,t);else if(t=Ox(n,e,t,i),t!==null){var r=On();zi(t,n,i,r),r_(t,e,i)}}function V1(n,e,t){var i=qr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(n_(n))i_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,ki(o,a)){var l=e.interleaved;l===null?(r.next=r,Tp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Ox(n,e,r,i),t!==null&&(r=On(),zi(t,n,i,r),r_(t,e,i))}}function n_(n){var e=n.alternate;return n===Vt||e!==null&&e===Vt}function i_(n,e){Co=su=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function r_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,hp(n,t)}}var au={readContext:Mi,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},W1={readContext:Mi,useCallback:function(n,e){return Xi().memoizedState=[n,e===void 0?null:e],n},useContext:Mi,useEffect:x0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Pc(4194308,4,Zx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Pc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Pc(4,2,n,e)},useMemo:function(n,e){var t=Xi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Xi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=H1.bind(null,Vt,n),[i.memoizedState,n]},useRef:function(n){var e=Xi();return n={current:n},e.memoizedState=n},useState:v0,useDebugValue:Dp,useDeferredValue:function(n){return Xi().memoizedState=n},useTransition:function(){var n=v0(!1),e=n[0];return n=G1.bind(null,n[1]),Xi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Vt,r=Xi();if(Ut){if(t===void 0)throw Error(be(407));t=t()}else{if(t=e(),ln===null)throw Error(be(349));Es&30||Hx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,x0(Wx.bind(null,i,s,n),[n]),i.flags|=2048,Qo(9,Vx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Xi(),e=ln.identifierPrefix;if(Ut){var t=cr,i=lr;t=(i&~(1<<32-Oi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Zo++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=B1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},X1={readContext:Mi,useCallback:Qx,useContext:Mi,useEffect:Np,useImperativeHandle:Jx,useInsertionEffect:$x,useLayoutEffect:Kx,useMemo:jx,useReducer:fh,useRef:Yx,useState:function(){return fh(Jo)},useDebugValue:Dp,useDeferredValue:function(n){var e=Si();return e_(e,Qt.memoizedState,n)},useTransition:function(){var n=fh(Jo)[0],e=Si().memoizedState;return[n,e]},useMutableSource:Bx,useSyncExternalStore:Gx,useId:t_,unstable_isNewReconciler:!1},q1={readContext:Mi,useCallback:Qx,useContext:Mi,useEffect:Np,useImperativeHandle:Jx,useInsertionEffect:$x,useLayoutEffect:Kx,useMemo:jx,useReducer:dh,useRef:Yx,useState:function(){return dh(Jo)},useDebugValue:Dp,useDeferredValue:function(n){var e=Si();return Qt===null?e.memoizedState=n:e_(e,Qt.memoizedState,n)},useTransition:function(){var n=dh(Jo)[0],e=Si().memoizedState;return[n,e]},useMutableSource:Bx,useSyncExternalStore:Gx,useId:t_,unstable_isNewReconciler:!1};function Pi(n,e){if(n&&n.defaultProps){e=Wt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Hf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Wt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Iu={isMounted:function(n){return(n=n._reactInternals)?Ns(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=On(),r=qr(n),s=hr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(zi(e,n,r,i),Rc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=On(),r=qr(n),s=hr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(zi(e,n,r,i),Rc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=On(),i=qr(n),r=hr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Wr(n,r,i),e!==null&&(zi(e,n,i,t),Rc(e,n,i))}};function _0(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Wo(t,i)||!Wo(r,s):!0}function s_(n,e,t){var i=!1,r=Kr,s=e.contextType;return typeof s=="object"&&s!==null?s=Mi(s):(r=Zn(e)?Ss:Rn.current,i=e.contextTypes,s=(i=i!=null)?Aa(n,r):Kr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Iu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function y0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Iu.enqueueReplaceState(e,e.state,null)}function Vf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Ap(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Mi(s):(s=Zn(e)?Ss:Rn.current,r.context=Aa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Hf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Iu.enqueueReplaceState(r,r.state,null),iu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Pa(n,e){try{var t="",i=e;do t+=yM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function ph(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Wf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Y1=typeof WeakMap=="function"?WeakMap:Map;function a_(n,e,t){t=hr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){lu||(lu=!0,ed=i),Wf(n,e)},t}function o_(n,e,t){t=hr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Wf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Wf(n,e),typeof i!="function"&&(Xr===null?Xr=new Set([this]):Xr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function M0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Y1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=oS.bind(null,n,e,t),e.then(n,n))}function S0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function w0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=hr(-1,1),e.tag=2,Wr(t,e,1))),t.lanes|=1),n)}var $1=yr.ReactCurrentOwner,Yn=!1;function Dn(n,e,t,i){e.child=n===null?Fx(e,null,t,i):Ra(e,n.child,t,i)}function E0(n,e,t,i,r){t=t.render;var s=e.ref;return Ma(e,r),i=Lp(n,e,t,i,s,r),t=Ip(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,_r(n,e,r)):(Ut&&t&&_p(e),e.flags|=1,Dn(n,e,i,r),e.child)}function T0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Hp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,l_(n,e,s,i,r)):(n=Dc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Wo,t(a,i)&&n.ref===e.ref)return _r(n,e,r)}return e.flags|=1,n=Yr(s,i),n.ref=e.ref,n.return=e,e.child=n}function l_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Wo(s,i)&&n.ref===e.ref)if(Yn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Yn=!0);else return e.lanes=n.lanes,_r(n,e,r)}return Xf(n,e,t,i,r)}function c_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ct(pa,ti),ti|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ct(pa,ti),ti|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ct(pa,ti),ti|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ct(pa,ti),ti|=i;return Dn(n,e,r,t),e.child}function u_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Xf(n,e,t,i,r){var s=Zn(t)?Ss:Rn.current;return s=Aa(e,s),Ma(e,r),t=Lp(n,e,t,i,s,r),i=Ip(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,_r(n,e,r)):(Ut&&i&&_p(e),e.flags|=1,Dn(n,e,t,r),e.child)}function A0(n,e,t,i,r){if(Zn(t)){var s=!0;Qc(e)}else s=!1;if(Ma(e,r),e.stateNode===null)Lc(n,e),s_(e,t,i),Vf(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=Mi(c):(c=Zn(t)?Ss:Rn.current,c=Aa(e,c));var u=t.getDerivedStateFromProps,f=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&y0(e,a,i,c),Lr=!1;var h=e.memoizedState;a.state=h,iu(e,i,a,r),l=e.memoizedState,o!==i||h!==l||Kn.current||Lr?(typeof u=="function"&&(Hf(e,t,u,i),l=e.memoizedState),(o=Lr||_0(e,t,o,i,h,l,c))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,zx(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:Pi(e.type,o),a.props=c,f=e.pendingProps,h=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Mi(l):(l=Zn(t)?Ss:Rn.current,l=Aa(e,l));var d=t.getDerivedStateFromProps;(u=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==f||h!==l)&&y0(e,a,i,l),Lr=!1,h=e.memoizedState,a.state=h,iu(e,i,a,r);var m=e.memoizedState;o!==f||h!==m||Kn.current||Lr?(typeof d=="function"&&(Hf(e,t,d,i),m=e.memoizedState),(c=Lr||_0(e,t,c,i,h,m,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return qf(n,e,t,i,s,r)}function qf(n,e,t,i,r,s){u_(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&h0(e,t,!1),_r(n,e,s);i=e.stateNode,$1.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Ra(e,n.child,null,s),e.child=Ra(e,null,o,s)):Dn(n,e,o,s),e.memoizedState=i.state,r&&h0(e,t,!0),e.child}function h_(n){var e=n.stateNode;e.pendingContext?u0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&u0(n,e.context,!1),bp(n,e.containerInfo)}function b0(n,e,t,i,r){return ba(),Mp(r),e.flags|=256,Dn(n,e,t,i),e.child}var Yf={dehydrated:null,treeContext:null,retryLane:0};function $f(n){return{baseLanes:n,cachePool:null,transitions:null}}function f_(n,e,t){var i=e.pendingProps,r=Bt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ct(Bt,r&1),n===null)return Bf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Uu(a,i,0,null),n=vs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=$f(t),e.memoizedState=Yf,n):Up(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return K1(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Yr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Yr(o,s):(s=vs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?$f(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=Yf,i}return s=n.child,n=s.sibling,i=Yr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Up(n,e){return e=Uu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Il(n,e,t,i){return i!==null&&Mp(i),Ra(e,n.child,null,t),n=Up(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function K1(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=ph(Error(be(422))),Il(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Uu({mode:"visible",children:i.children},r,0,null),s=vs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ra(e,n.child,null,a),e.child.memoizedState=$f(a),e.memoizedState=Yf,s);if(!(e.mode&1))return Il(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(be(419)),i=ph(s,i,void 0),Il(n,e,a,i)}if(o=(a&n.childLanes)!==0,Yn||o){if(i=ln,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,xr(n,r),zi(i,n,r,-1))}return Gp(),i=ph(Error(be(421))),Il(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=lS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,si=Vr(r.nextSibling),ai=e,Ut=!0,Ii=null,n!==null&&(pi[mi++]=lr,pi[mi++]=cr,pi[mi++]=ws,lr=n.id,cr=n.overflow,ws=e),e=Up(e,i.children),e.flags|=4096,e)}function R0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Gf(n.return,e,t)}function mh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function d_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Dn(n,e,i.children,t),i=Bt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&R0(n,t,e);else if(n.tag===19)R0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ct(Bt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ru(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),mh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ru(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}mh(e,!0,t,null,s);break;case"together":mh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Lc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function _r(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ts|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(be(153));if(e.child!==null){for(n=e.child,t=Yr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Yr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Z1(n,e,t){switch(e.tag){case 3:h_(e),ba();break;case 5:kx(e);break;case 1:Zn(e.type)&&Qc(e);break;case 4:bp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ct(tu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ct(Bt,Bt.current&1),e.flags|=128,null):t&e.child.childLanes?f_(n,e,t):(Ct(Bt,Bt.current&1),n=_r(n,e,t),n!==null?n.sibling:null);Ct(Bt,Bt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return d_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ct(Bt,Bt.current),i)break;return null;case 22:case 23:return e.lanes=0,c_(n,e,t)}return _r(n,e,t)}var p_,Kf,m_,g_;p_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Kf=function(){};m_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ms(Zi.current);var s=null;switch(t){case"input":r=vf(n,r),i=vf(n,i),s=[];break;case"select":r=Wt({},r,{value:void 0}),i=Wt({},i,{value:void 0}),s=[];break;case"textarea":r=yf(n,r),i=yf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Zc)}Sf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Oo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Oo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Lt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};g_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Qa(n,e){if(!Ut)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Mn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function J1(n,e,t){var i=e.pendingProps;switch(yp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(e),null;case 1:return Zn(e.type)&&Jc(),Mn(e),null;case 3:return i=e.stateNode,Ca(),Dt(Kn),Dt(Rn),Cp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Pl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ii!==null&&(id(Ii),Ii=null))),Kf(n,e),Mn(e),null;case 5:Rp(e);var r=ms(Ko.current);if(t=e.type,n!==null&&e.stateNode!=null)m_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(be(166));return Mn(e),null}if(n=ms(Zi.current),Pl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Yi]=e,i[Yo]=s,n=(e.mode&1)!==0,t){case"dialog":Lt("cancel",i),Lt("close",i);break;case"iframe":case"object":case"embed":Lt("load",i);break;case"video":case"audio":for(r=0;r<xo.length;r++)Lt(xo[r],i);break;case"source":Lt("error",i);break;case"img":case"image":case"link":Lt("error",i),Lt("load",i);break;case"details":Lt("toggle",i);break;case"input":Om(i,s),Lt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Lt("invalid",i);break;case"textarea":km(i,s),Lt("invalid",i)}Sf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,o,n),r=["children",""+o]):Oo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Lt("scroll",i)}switch(t){case"input":Ml(i),zm(i,s,!0);break;case"textarea":Ml(i),Bm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Zc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Wv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Yi]=e,n[Yo]=i,p_(n,e,!1,!1),e.stateNode=n;e:{switch(a=wf(t,i),t){case"dialog":Lt("cancel",n),Lt("close",n),r=i;break;case"iframe":case"object":case"embed":Lt("load",n),r=i;break;case"video":case"audio":for(r=0;r<xo.length;r++)Lt(xo[r],n);r=i;break;case"source":Lt("error",n),r=i;break;case"img":case"image":case"link":Lt("error",n),Lt("load",n),r=i;break;case"details":Lt("toggle",n),r=i;break;case"input":Om(n,i),r=vf(n,i),Lt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Wt({},i,{value:void 0}),Lt("invalid",n);break;case"textarea":km(n,i),r=yf(n,i),Lt("invalid",n);break;default:r=i}Sf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Yv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Xv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&zo(n,l):typeof l=="number"&&zo(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Oo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Lt("scroll",n):l!=null&&sp(n,s,l,a))}switch(t){case"input":Ml(n),zm(n,i,!1);break;case"textarea":Ml(n),Bm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+$r(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?va(n,!!i.multiple,s,!1):i.defaultValue!=null&&va(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Zc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Mn(e),null;case 6:if(n&&e.stateNode!=null)g_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(be(166));if(t=ms(Ko.current),ms(Zi.current),Pl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Yi]=e,(s=i.nodeValue!==t)&&(n=ai,n!==null))switch(n.tag){case 3:Cl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Cl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Yi]=e,e.stateNode=i}return Mn(e),null;case 13:if(Dt(Bt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ut&&si!==null&&e.mode&1&&!(e.flags&128))Dx(),ba(),e.flags|=98560,s=!1;else if(s=Pl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(be(317));s[Yi]=e}else ba(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mn(e),s=!1}else Ii!==null&&(id(Ii),Ii=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Bt.current&1?jt===0&&(jt=3):Gp())),e.updateQueue!==null&&(e.flags|=4),Mn(e),null);case 4:return Ca(),Kf(n,e),n===null&&Xo(e.stateNode.containerInfo),Mn(e),null;case 10:return Ep(e.type._context),Mn(e),null;case 17:return Zn(e.type)&&Jc(),Mn(e),null;case 19:if(Dt(Bt),s=e.memoizedState,s===null)return Mn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Qa(s,!1);else{if(jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=ru(n),a!==null){for(e.flags|=128,Qa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ct(Bt,Bt.current&1|2),e.child}n=n.sibling}s.tail!==null&&qt()>La&&(e.flags|=128,i=!0,Qa(s,!1),e.lanes=4194304)}else{if(!i)if(n=ru(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Qa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Ut)return Mn(e),null}else 2*qt()-s.renderingStartTime>La&&t!==1073741824&&(e.flags|=128,i=!0,Qa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=qt(),e.sibling=null,t=Bt.current,Ct(Bt,i?t&1|2:t&1),e):(Mn(e),null);case 22:case 23:return Bp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(Mn(e),e.subtreeFlags&6&&(e.flags|=8192)):Mn(e),null;case 24:return null;case 25:return null}throw Error(be(156,e.tag))}function Q1(n,e){switch(yp(e),e.tag){case 1:return Zn(e.type)&&Jc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ca(),Dt(Kn),Dt(Rn),Cp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Rp(e),null;case 13:if(Dt(Bt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(be(340));ba()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Dt(Bt),null;case 4:return Ca(),null;case 10:return Ep(e.type._context),null;case 22:case 23:return Bp(),null;case 24:return null;default:return null}}var Nl=!1,Tn=!1,j1=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function da(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Xt(n,e,i)}else t.current=null}function Zf(n,e,t){try{t()}catch(i){Xt(n,e,i)}}var C0=!1;function eS(n,e){if(Nf=Yc,n=Mx(),xp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,f=n,h=null;t:for(;;){for(var d;f!==t||r!==0&&f.nodeType!==3||(o=a+r),f!==s||i!==0&&f.nodeType!==3||(l=a+i),f.nodeType===3&&(a+=f.nodeValue.length),(d=f.firstChild)!==null;)h=f,f=d;for(;;){if(f===n)break t;if(h===t&&++c===r&&(o=a),h===s&&++u===i&&(l=a),(d=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=d}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Df={focusedElem:n,selectionRange:t},Yc=!1,Ve=e;Ve!==null;)if(e=Ve,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ve=n;else for(;Ve!==null;){e=Ve;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var _=m.memoizedProps,v=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?_:Pi(e.type,_),v);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(be(163))}}catch(S){Xt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Ve=n;break}Ve=e.return}return m=C0,C0=!1,m}function Po(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Zf(e,t,s)}r=r.next}while(r!==i)}}function Nu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Jf(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function v_(n){var e=n.alternate;e!==null&&(n.alternate=null,v_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Yi],delete e[Yo],delete e[Of],delete e[F1],delete e[O1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function x_(n){return n.tag===5||n.tag===3||n.tag===4}function P0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||x_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Qf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Zc));else if(i!==4&&(n=n.child,n!==null))for(Qf(n,e,t),n=n.sibling;n!==null;)Qf(n,e,t),n=n.sibling}function jf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(jf(n,e,t),n=n.sibling;n!==null;)jf(n,e,t),n=n.sibling}var hn=null,Li=!1;function wr(n,e,t){for(t=t.child;t!==null;)__(n,e,t),t=t.sibling}function __(n,e,t){if(Ki&&typeof Ki.onCommitFiberUnmount=="function")try{Ki.onCommitFiberUnmount(Tu,t)}catch{}switch(t.tag){case 5:Tn||da(t,e);case 6:var i=hn,r=Li;hn=null,wr(n,e,t),hn=i,Li=r,hn!==null&&(Li?(n=hn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):hn.removeChild(t.stateNode));break;case 18:hn!==null&&(Li?(n=hn,t=t.stateNode,n.nodeType===8?lh(n.parentNode,t):n.nodeType===1&&lh(n,t),Ho(n)):lh(hn,t.stateNode));break;case 4:i=hn,r=Li,hn=t.stateNode.containerInfo,Li=!0,wr(n,e,t),hn=i,Li=r;break;case 0:case 11:case 14:case 15:if(!Tn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Zf(t,e,a),r=r.next}while(r!==i)}wr(n,e,t);break;case 1:if(!Tn&&(da(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Xt(t,e,o)}wr(n,e,t);break;case 21:wr(n,e,t);break;case 22:t.mode&1?(Tn=(i=Tn)||t.memoizedState!==null,wr(n,e,t),Tn=i):wr(n,e,t);break;default:wr(n,e,t)}}function L0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new j1),e.forEach(function(i){var r=cS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ti(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:hn=o.stateNode,Li=!1;break e;case 3:hn=o.stateNode.containerInfo,Li=!0;break e;case 4:hn=o.stateNode.containerInfo,Li=!0;break e}o=o.return}if(hn===null)throw Error(be(160));__(s,a,r),hn=null,Li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Xt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)y_(e,n),e=e.sibling}function y_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ti(e,n),Hi(n),i&4){try{Po(3,n,n.return),Nu(3,n)}catch(_){Xt(n,n.return,_)}try{Po(5,n,n.return)}catch(_){Xt(n,n.return,_)}}break;case 1:Ti(e,n),Hi(n),i&512&&t!==null&&da(t,t.return);break;case 5:if(Ti(e,n),Hi(n),i&512&&t!==null&&da(t,t.return),n.flags&32){var r=n.stateNode;try{zo(r,"")}catch(_){Xt(n,n.return,_)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Hv(r,s),wf(o,a);var c=wf(o,s);for(a=0;a<l.length;a+=2){var u=l[a],f=l[a+1];u==="style"?Yv(r,f):u==="dangerouslySetInnerHTML"?Xv(r,f):u==="children"?zo(r,f):sp(r,u,f,c)}switch(o){case"input":xf(r,s);break;case"textarea":Vv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?va(r,!!s.multiple,d,!1):h!==!!s.multiple&&(s.defaultValue!=null?va(r,!!s.multiple,s.defaultValue,!0):va(r,!!s.multiple,s.multiple?[]:"",!1))}r[Yo]=s}catch(_){Xt(n,n.return,_)}}break;case 6:if(Ti(e,n),Hi(n),i&4){if(n.stateNode===null)throw Error(be(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(_){Xt(n,n.return,_)}}break;case 3:if(Ti(e,n),Hi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ho(e.containerInfo)}catch(_){Xt(n,n.return,_)}break;case 4:Ti(e,n),Hi(n);break;case 13:Ti(e,n),Hi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(zp=qt())),i&4&&L0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Tn=(c=Tn)||u,Ti(e,n),Tn=c):Ti(e,n),Hi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ve=n,u=n.child;u!==null;){for(f=Ve=u;Ve!==null;){switch(h=Ve,d=h.child,h.tag){case 0:case 11:case 14:case 15:Po(4,h,h.return);break;case 1:da(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(_){Xt(i,t,_)}}break;case 5:da(h,h.return);break;case 22:if(h.memoizedState!==null){N0(f);continue}}d!==null?(d.return=h,Ve=d):N0(f)}u=u.sibling}e:for(u=null,f=n;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=qv("display",a))}catch(_){Xt(n,n.return,_)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(_){Xt(n,n.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ti(e,n),Hi(n),i&4&&L0(n);break;case 21:break;default:Ti(e,n),Hi(n)}}function Hi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(x_(t)){var i=t;break e}t=t.return}throw Error(be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(zo(r,""),i.flags&=-33);var s=P0(n);jf(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=P0(n);Qf(n,o,a);break;default:throw Error(be(161))}}catch(l){Xt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function tS(n,e,t){Ve=n,M_(n)}function M_(n,e,t){for(var i=(n.mode&1)!==0;Ve!==null;){var r=Ve,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Nl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Tn;o=Nl;var c=Tn;if(Nl=a,(Tn=l)&&!c)for(Ve=r;Ve!==null;)a=Ve,l=a.child,a.tag===22&&a.memoizedState!==null?D0(r):l!==null?(l.return=a,Ve=l):D0(r);for(;s!==null;)Ve=s,M_(s),s=s.sibling;Ve=r,Nl=o,Tn=c}I0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ve=s):I0(n)}}function I0(n){for(;Ve!==null;){var e=Ve;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Tn||Nu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Tn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Pi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&g0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}g0(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&Ho(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(be(163))}Tn||e.flags&512&&Jf(e)}catch(h){Xt(e,e.return,h)}}if(e===n){Ve=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function N0(n){for(;Ve!==null;){var e=Ve;if(e===n){Ve=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function D0(n){for(;Ve!==null;){var e=Ve;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Nu(4,e)}catch(l){Xt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Xt(e,r,l)}}var s=e.return;try{Jf(e)}catch(l){Xt(e,s,l)}break;case 5:var a=e.return;try{Jf(e)}catch(l){Xt(e,a,l)}}}catch(l){Xt(e,e.return,l)}if(e===n){Ve=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ve=o;break}Ve=e.return}}var nS=Math.ceil,ou=yr.ReactCurrentDispatcher,Fp=yr.ReactCurrentOwner,xi=yr.ReactCurrentBatchConfig,_t=0,ln=null,Kt=null,pn=0,ti=0,pa=Qr(0),jt=0,jo=null,Ts=0,Du=0,Op=0,Lo=null,Wn=null,zp=0,La=1/0,ar=null,lu=!1,ed=null,Xr=null,Dl=!1,Or=null,cu=0,Io=0,td=null,Ic=-1,Nc=0;function On(){return _t&6?qt():Ic!==-1?Ic:Ic=qt()}function qr(n){return n.mode&1?_t&2&&pn!==0?pn&-pn:k1.transition!==null?(Nc===0&&(Nc=sx()),Nc):(n=At,n!==0||(n=window.event,n=n===void 0?16:fx(n.type)),n):1}function zi(n,e,t,i){if(50<Io)throw Io=0,td=null,Error(be(185));fl(n,t,i),(!(_t&2)||n!==ln)&&(n===ln&&(!(_t&2)&&(Du|=t),jt===4&&Dr(n,pn)),Jn(n,i),t===1&&_t===0&&!(e.mode&1)&&(La=qt()+500,Pu&&jr()))}function Jn(n,e){var t=n.callbackNode;kM(n,e);var i=qc(n,n===ln?pn:0);if(i===0)t!==null&&Vm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Vm(t),e===1)n.tag===0?z1(U0.bind(null,n)):Lx(U0.bind(null,n)),D1(function(){!(_t&6)&&jr()}),t=null;else{switch(ax(i)){case 1:t=up;break;case 4:t=ix;break;case 16:t=Xc;break;case 536870912:t=rx;break;default:t=Xc}t=C_(t,S_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function S_(n,e){if(Ic=-1,Nc=0,_t&6)throw Error(be(327));var t=n.callbackNode;if(Sa()&&n.callbackNode!==t)return null;var i=qc(n,n===ln?pn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=uu(n,i);else{e=i;var r=_t;_t|=2;var s=E_();(ln!==n||pn!==e)&&(ar=null,La=qt()+500,gs(n,e));do try{sS();break}catch(o){w_(n,o)}while(!0);wp(),ou.current=s,_t=r,Kt!==null?e=0:(ln=null,pn=0,e=jt)}if(e!==0){if(e===2&&(r=Rf(n),r!==0&&(i=r,e=nd(n,r))),e===1)throw t=jo,gs(n,0),Dr(n,i),Jn(n,qt()),t;if(e===6)Dr(n,i);else{if(r=n.current.alternate,!(i&30)&&!iS(r)&&(e=uu(n,i),e===2&&(s=Rf(n),s!==0&&(i=s,e=nd(n,s))),e===1))throw t=jo,gs(n,0),Dr(n,i),Jn(n,qt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(be(345));case 2:fs(n,Wn,ar);break;case 3:if(Dr(n,i),(i&130023424)===i&&(e=zp+500-qt(),10<e)){if(qc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){On(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Ff(fs.bind(null,n,Wn,ar),e);break}fs(n,Wn,ar);break;case 4:if(Dr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Oi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*nS(i/1960))-i,10<i){n.timeoutHandle=Ff(fs.bind(null,n,Wn,ar),i);break}fs(n,Wn,ar);break;case 5:fs(n,Wn,ar);break;default:throw Error(be(329))}}}return Jn(n,qt()),n.callbackNode===t?S_.bind(null,n):null}function nd(n,e){var t=Lo;return n.current.memoizedState.isDehydrated&&(gs(n,e).flags|=256),n=uu(n,e),n!==2&&(e=Wn,Wn=t,e!==null&&id(e)),n}function id(n){Wn===null?Wn=n:Wn.push.apply(Wn,n)}function iS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!ki(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Dr(n,e){for(e&=~Op,e&=~Du,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Oi(e),i=1<<t;n[t]=-1,e&=~i}}function U0(n){if(_t&6)throw Error(be(327));Sa();var e=qc(n,0);if(!(e&1))return Jn(n,qt()),null;var t=uu(n,e);if(n.tag!==0&&t===2){var i=Rf(n);i!==0&&(e=i,t=nd(n,i))}if(t===1)throw t=jo,gs(n,0),Dr(n,e),Jn(n,qt()),t;if(t===6)throw Error(be(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,fs(n,Wn,ar),Jn(n,qt()),null}function kp(n,e){var t=_t;_t|=1;try{return n(e)}finally{_t=t,_t===0&&(La=qt()+500,Pu&&jr())}}function As(n){Or!==null&&Or.tag===0&&!(_t&6)&&Sa();var e=_t;_t|=1;var t=xi.transition,i=At;try{if(xi.transition=null,At=1,n)return n()}finally{At=i,xi.transition=t,_t=e,!(_t&6)&&jr()}}function Bp(){ti=pa.current,Dt(pa)}function gs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,N1(t)),Kt!==null)for(t=Kt.return;t!==null;){var i=t;switch(yp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Jc();break;case 3:Ca(),Dt(Kn),Dt(Rn),Cp();break;case 5:Rp(i);break;case 4:Ca();break;case 13:Dt(Bt);break;case 19:Dt(Bt);break;case 10:Ep(i.type._context);break;case 22:case 23:Bp()}t=t.return}if(ln=n,Kt=n=Yr(n.current,null),pn=ti=e,jt=0,jo=null,Op=Du=Ts=0,Wn=Lo=null,ps!==null){for(e=0;e<ps.length;e++)if(t=ps[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}ps=null}return n}function w_(n,e){do{var t=Kt;try{if(wp(),Cc.current=au,su){for(var i=Vt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}su=!1}if(Es=0,on=Qt=Vt=null,Co=!1,Zo=0,Fp.current=null,t===null||t.return===null){jt=1,jo=e,Kt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=pn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var d=S0(a);if(d!==null){d.flags&=-257,w0(d,a,o,s,e),d.mode&1&&M0(s,c,e),e=d,l=c;var m=e.updateQueue;if(m===null){var _=new Set;_.add(l),e.updateQueue=_}else m.add(l);break e}else{if(!(e&1)){M0(s,c,e),Gp();break e}l=Error(be(426))}}else if(Ut&&o.mode&1){var v=S0(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),w0(v,a,o,s,e),Mp(Pa(l,o));break e}}s=l=Pa(l,o),jt!==4&&(jt=2),Lo===null?Lo=[s]:Lo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=a_(s,l,e);m0(s,p);break e;case 1:o=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Xr===null||!Xr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=o_(s,o,e);m0(s,S);break e}}s=s.return}while(s!==null)}A_(t)}catch(w){e=w,Kt===t&&t!==null&&(Kt=t=t.return);continue}break}while(!0)}function E_(){var n=ou.current;return ou.current=au,n===null?au:n}function Gp(){(jt===0||jt===3||jt===2)&&(jt=4),ln===null||!(Ts&268435455)&&!(Du&268435455)||Dr(ln,pn)}function uu(n,e){var t=_t;_t|=2;var i=E_();(ln!==n||pn!==e)&&(ar=null,gs(n,e));do try{rS();break}catch(r){w_(n,r)}while(!0);if(wp(),_t=t,ou.current=i,Kt!==null)throw Error(be(261));return ln=null,pn=0,jt}function rS(){for(;Kt!==null;)T_(Kt)}function sS(){for(;Kt!==null&&!PM();)T_(Kt)}function T_(n){var e=R_(n.alternate,n,ti);n.memoizedProps=n.pendingProps,e===null?A_(n):Kt=e,Fp.current=null}function A_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=Q1(t,e),t!==null){t.flags&=32767,Kt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{jt=6,Kt=null;return}}else if(t=J1(t,e,ti),t!==null){Kt=t;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=n}while(e!==null);jt===0&&(jt=5)}function fs(n,e,t){var i=At,r=xi.transition;try{xi.transition=null,At=1,aS(n,e,t,i)}finally{xi.transition=r,At=i}return null}function aS(n,e,t,i){do Sa();while(Or!==null);if(_t&6)throw Error(be(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(be(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(BM(n,s),n===ln&&(Kt=ln=null,pn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Dl||(Dl=!0,C_(Xc,function(){return Sa(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=xi.transition,xi.transition=null;var a=At;At=1;var o=_t;_t|=4,Fp.current=null,eS(n,t),y_(t,n),A1(Df),Yc=!!Nf,Df=Nf=null,n.current=t,tS(t),LM(),_t=o,At=a,xi.transition=s}else n.current=t;if(Dl&&(Dl=!1,Or=n,cu=r),s=n.pendingLanes,s===0&&(Xr=null),DM(t.stateNode),Jn(n,qt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(lu)throw lu=!1,n=ed,ed=null,n;return cu&1&&n.tag!==0&&Sa(),s=n.pendingLanes,s&1?n===td?Io++:(Io=0,td=n):Io=0,jr(),null}function Sa(){if(Or!==null){var n=ax(cu),e=xi.transition,t=At;try{if(xi.transition=null,At=16>n?16:n,Or===null)var i=!1;else{if(n=Or,Or=null,cu=0,_t&6)throw Error(be(331));var r=_t;for(_t|=4,Ve=n.current;Ve!==null;){var s=Ve,a=s.child;if(Ve.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ve=c;Ve!==null;){var u=Ve;switch(u.tag){case 0:case 11:case 15:Po(8,u,s)}var f=u.child;if(f!==null)f.return=u,Ve=f;else for(;Ve!==null;){u=Ve;var h=u.sibling,d=u.return;if(v_(u),u===c){Ve=null;break}if(h!==null){h.return=d,Ve=h;break}Ve=d}}}var m=s.alternate;if(m!==null){var _=m.child;if(_!==null){m.child=null;do{var v=_.sibling;_.sibling=null,_=v}while(_!==null)}}Ve=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ve=a;else e:for(;Ve!==null;){if(s=Ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Po(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Ve=p;break e}Ve=s.return}}var g=n.current;for(Ve=g;Ve!==null;){a=Ve;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,Ve=y;else e:for(a=g;Ve!==null;){if(o=Ve,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Nu(9,o)}}catch(w){Xt(o,o.return,w)}if(o===a){Ve=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,Ve=S;break e}Ve=o.return}}if(_t=r,jr(),Ki&&typeof Ki.onPostCommitFiberRoot=="function")try{Ki.onPostCommitFiberRoot(Tu,n)}catch{}i=!0}return i}finally{At=t,xi.transition=e}}return!1}function F0(n,e,t){e=Pa(t,e),e=a_(n,e,1),n=Wr(n,e,1),e=On(),n!==null&&(fl(n,1,e),Jn(n,e))}function Xt(n,e,t){if(n.tag===3)F0(n,n,t);else for(;e!==null;){if(e.tag===3){F0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Xr===null||!Xr.has(i))){n=Pa(t,n),n=o_(e,n,1),e=Wr(e,n,1),n=On(),e!==null&&(fl(e,1,n),Jn(e,n));break}}e=e.return}}function oS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=On(),n.pingedLanes|=n.suspendedLanes&t,ln===n&&(pn&t)===t&&(jt===4||jt===3&&(pn&130023424)===pn&&500>qt()-zp?gs(n,0):Op|=t),Jn(n,e)}function b_(n,e){e===0&&(n.mode&1?(e=El,El<<=1,!(El&130023424)&&(El=4194304)):e=1);var t=On();n=xr(n,e),n!==null&&(fl(n,e,t),Jn(n,t))}function lS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),b_(n,t)}function cS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(be(314))}i!==null&&i.delete(e),b_(n,t)}var R_;R_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Kn.current)Yn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Yn=!1,Z1(n,e,t);Yn=!!(n.flags&131072)}else Yn=!1,Ut&&e.flags&1048576&&Ix(e,eu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Lc(n,e),n=e.pendingProps;var r=Aa(e,Rn.current);Ma(e,t),r=Lp(null,e,i,n,r,t);var s=Ip();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Zn(i)?(s=!0,Qc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ap(e),r.updater=Iu,e.stateNode=r,r._reactInternals=e,Vf(e,i,n,t),e=qf(null,e,i,!0,s,t)):(e.tag=0,Ut&&s&&_p(e),Dn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Lc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=hS(i),n=Pi(i,n),r){case 0:e=Xf(null,e,i,n,t);break e;case 1:e=A0(null,e,i,n,t);break e;case 11:e=E0(null,e,i,n,t);break e;case 14:e=T0(null,e,i,Pi(i.type,n),t);break e}throw Error(be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),Xf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),A0(n,e,i,r,t);case 3:e:{if(h_(e),n===null)throw Error(be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,zx(n,e),iu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Pa(Error(be(423)),e),e=b0(n,e,i,t,r);break e}else if(i!==r){r=Pa(Error(be(424)),e),e=b0(n,e,i,t,r);break e}else for(si=Vr(e.stateNode.containerInfo.firstChild),ai=e,Ut=!0,Ii=null,t=Fx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(ba(),i===r){e=_r(n,e,t);break e}Dn(n,e,i,t)}e=e.child}return e;case 5:return kx(e),n===null&&Bf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Uf(i,r)?a=null:s!==null&&Uf(i,s)&&(e.flags|=32),u_(n,e),Dn(n,e,a,t),e.child;case 6:return n===null&&Bf(e),null;case 13:return f_(n,e,t);case 4:return bp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Ra(e,null,i,t):Dn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),E0(n,e,i,r,t);case 7:return Dn(n,e,e.pendingProps,t),e.child;case 8:return Dn(n,e,e.pendingProps.children,t),e.child;case 12:return Dn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Ct(tu,i._currentValue),i._currentValue=a,s!==null)if(ki(s.value,a)){if(s.children===r.children&&!Kn.current){e=_r(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=hr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Gf(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(be(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),Gf(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Dn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ma(e,t),r=Mi(r),i=i(r),e.flags|=1,Dn(n,e,i,t),e.child;case 14:return i=e.type,r=Pi(i,e.pendingProps),r=Pi(i.type,r),T0(n,e,i,r,t);case 15:return l_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),Lc(n,e),e.tag=1,Zn(i)?(n=!0,Qc(e)):n=!1,Ma(e,t),s_(e,i,r),Vf(e,i,r,t),qf(null,e,i,!0,n,t);case 19:return d_(n,e,t);case 22:return c_(n,e,t)}throw Error(be(156,e.tag))};function C_(n,e){return nx(n,e)}function uS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,e,t,i){return new uS(n,e,t,i)}function Hp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function hS(n){if(typeof n=="function")return Hp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===op)return 11;if(n===lp)return 14}return 2}function Yr(n,e){var t=n.alternate;return t===null?(t=vi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Dc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")Hp(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ra:return vs(t.children,r,s,e);case ap:a=8,r|=8;break;case df:return n=vi(12,t,e,r|2),n.elementType=df,n.lanes=s,n;case pf:return n=vi(13,t,e,r),n.elementType=pf,n.lanes=s,n;case mf:return n=vi(19,t,e,r),n.elementType=mf,n.lanes=s,n;case kv:return Uu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ov:a=10;break e;case zv:a=9;break e;case op:a=11;break e;case lp:a=14;break e;case Pr:a=16,i=null;break e}throw Error(be(130,n==null?n:typeof n,""))}return e=vi(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function vs(n,e,t,i){return n=vi(7,n,i,e),n.lanes=t,n}function Uu(n,e,t,i){return n=vi(22,n,i,e),n.elementType=kv,n.lanes=t,n.stateNode={isHidden:!1},n}function gh(n,e,t){return n=vi(6,n,null,e),n.lanes=t,n}function vh(n,e,t){return e=vi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function fS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ju(0),this.expirationTimes=Ju(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ju(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Vp(n,e,t,i,r,s,a,o,l){return n=new fS(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=vi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ap(s),n}function dS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ia,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function P_(n){if(!n)return Kr;n=n._reactInternals;e:{if(Ns(n)!==n||n.tag!==1)throw Error(be(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(be(171))}if(n.tag===1){var t=n.type;if(Zn(t))return Px(n,t,e)}return e}function L_(n,e,t,i,r,s,a,o,l){return n=Vp(t,i,!0,n,r,s,a,o,l),n.context=P_(null),t=n.current,i=On(),r=qr(t),s=hr(i,r),s.callback=e??null,Wr(t,s,r),n.current.lanes=r,fl(n,r,i),Jn(n,i),n}function Fu(n,e,t,i){var r=e.current,s=On(),a=qr(r);return t=P_(t),e.context===null?e.context=t:e.pendingContext=t,e=hr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Wr(r,e,a),n!==null&&(zi(n,r,a,s),Rc(n,r,a)),a}function hu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function O0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Wp(n,e){O0(n,e),(n=n.alternate)&&O0(n,e)}function pS(){return null}var I_=typeof reportError=="function"?reportError:function(n){console.error(n)};function Xp(n){this._internalRoot=n}Ou.prototype.render=Xp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(be(409));Fu(n,e,null,null)};Ou.prototype.unmount=Xp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;As(function(){Fu(null,n,null,null)}),e[vr]=null}};function Ou(n){this._internalRoot=n}Ou.prototype.unstable_scheduleHydration=function(n){if(n){var e=cx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Nr.length&&e!==0&&e<Nr[t].priority;t++);Nr.splice(t,0,n),t===0&&hx(n)}};function qp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function zu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function z0(){}function mS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=hu(a);s.call(c)}}var a=L_(e,i,n,0,null,!1,!1,"",z0);return n._reactRootContainer=a,n[vr]=a.current,Xo(n.nodeType===8?n.parentNode:n),As(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=hu(l);o.call(c)}}var l=Vp(n,0,!1,null,null,!1,!1,"",z0);return n._reactRootContainer=l,n[vr]=l.current,Xo(n.nodeType===8?n.parentNode:n),As(function(){Fu(e,l,t,i)}),l}function ku(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=hu(a);o.call(l)}}Fu(e,a,n,r)}else a=mS(t,e,n,r,i);return hu(a)}ox=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=vo(e.pendingLanes);t!==0&&(hp(e,t|1),Jn(e,qt()),!(_t&6)&&(La=qt()+500,jr()))}break;case 13:As(function(){var i=xr(n,1);if(i!==null){var r=On();zi(i,n,1,r)}}),Wp(n,1)}};fp=function(n){if(n.tag===13){var e=xr(n,134217728);if(e!==null){var t=On();zi(e,n,134217728,t)}Wp(n,134217728)}};lx=function(n){if(n.tag===13){var e=qr(n),t=xr(n,e);if(t!==null){var i=On();zi(t,n,e,i)}Wp(n,e)}};cx=function(){return At};ux=function(n,e){var t=At;try{return At=n,e()}finally{At=t}};Tf=function(n,e,t){switch(e){case"input":if(xf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Cu(i);if(!r)throw Error(be(90));Gv(i),xf(i,r)}}}break;case"textarea":Vv(n,t);break;case"select":e=t.value,e!=null&&va(n,!!t.multiple,e,!1)}};Zv=kp;Jv=As;var gS={usingClientEntryPoint:!1,Events:[pl,la,Cu,$v,Kv,kp]},ja={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},vS={bundleType:ja.bundleType,version:ja.version,rendererPackageName:ja.rendererPackageName,rendererConfig:ja.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:yr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ex(n),n===null?null:n.stateNode},findFiberByHostInstance:ja.findFiberByHostInstance||pS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ul.isDisabled&&Ul.supportsFiber)try{Tu=Ul.inject(vS),Ki=Ul}catch{}}li.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gS;li.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qp(e))throw Error(be(200));return dS(n,e,null,t)};li.createRoot=function(n,e){if(!qp(n))throw Error(be(299));var t=!1,i="",r=I_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Vp(n,1,!1,null,null,t,!1,i,r),n[vr]=e.current,Xo(n.nodeType===8?n.parentNode:n),new Xp(e)};li.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(be(188)):(n=Object.keys(n).join(","),Error(be(268,n)));return n=ex(e),n=n===null?null:n.stateNode,n};li.flushSync=function(n){return As(n)};li.hydrate=function(n,e,t){if(!zu(e))throw Error(be(200));return ku(null,n,e,!0,t)};li.hydrateRoot=function(n,e,t){if(!qp(n))throw Error(be(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=I_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=L_(e,null,n,1,t??null,r,!1,s,a),n[vr]=e.current,Xo(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Ou(e)};li.render=function(n,e,t){if(!zu(e))throw Error(be(200));return ku(null,n,e,!1,t)};li.unmountComponentAtNode=function(n){if(!zu(n))throw Error(be(40));return n._reactRootContainer?(As(function(){ku(null,null,n,!1,function(){n._reactRootContainer=null,n[vr]=null})}),!0):!1};li.unstable_batchedUpdates=kp;li.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!zu(t))throw Error(be(200));if(n==null||n._reactInternals===void 0)throw Error(be(38));return ku(n,e,t,!1,i)};li.version="18.3.1-next-f1338f8080-20240426";function N_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N_)}catch(n){console.error(n)}}N_(),Nv.exports=li;var xS=Nv.exports,D_,k0=xS;D_=k0.createRoot,k0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="187",_S=0,B0=1,yS=2,Uc=1,U_=2,_o=3,bs=0,An=1,Xn=2,xs=0,No=1,_i=2,G0=3,H0=4,MS=5,na=100,SS=101,wS=102,ES=103,TS=104,AS=200,bS=201,RS=202,CS=203,F_=204,O_=205,PS=206,LS=207,IS=208,NS=209,DS=210,US=211,FS=212,OS=213,zS=214,rd=0,sd=1,ad=2,el=3,od=4,ld=5,cd=6,ud=7,Bu=0,kS=1,BS=2,fr=0,$p=1,Kp=2,Zp=3,Gu=4,Jp=5,Qp=6,jp=7,z_=300,Ia=301,tl=302,xh=303,_h=304,nl=1e3,ur=1001,hd=1002,dn=1003,GS=1004,Fl=1005,$n=1006,yh=1007,zr=1008,ri=1009,k_=1010,B_=1011,il=1012,em=1013,Qi=1014,Di=1015,zn=1016,tm=1017,nm=1018,Na=1020,G_=35902,H_=35899,V_=1021,W_=1022,$i=1023,Zr=1026,kr=1027,im=1028,rm=1029,Rs=1030,sm=1031,am=1033,Fc=33776,Oc=33777,zc=33778,kc=33779,fd=35840,dd=35841,pd=35842,md=35843,gd=36196,vd=37492,xd=37496,_d=37488,yd=37489,fu=37490,Md=37491,Sd=37808,wd=37809,Ed=37810,Td=37811,Ad=37812,bd=37813,Rd=37814,Cd=37815,Pd=37816,Ld=37817,Id=37818,Nd=37819,Dd=37820,Ud=37821,Fd=36492,Od=36494,zd=36495,kd=36283,Bd=36284,du=36285,Gd=36286,HS=3200,Da=0,VS=1,Ur="",ni="srgb",pu="srgb-linear",mu="linear",Et="srgb",Mh=7680,WS=519,XS=512,qS=513,YS=514,X_=515,$S=516,KS=517,q_=518,Y_=519,$_=35044,_s=35048,V0="300 es",Ui=2e3,rl=2001;function ZS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function gu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function JS(){const n=gu("canvas");return n.style.display="block",n}const W0={};function vu(...n){const e="THREE."+n.shift();console.log(e,...n)}function K_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=K_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=K_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wa(...n){const e=n.join(" ");e in W0||(W0[e]=!0,tt(...n))}function QS(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const jS={[rd]:rd,[ad]:cd,[od]:od,[el]:ld,[sd]:sd,[cd]:ad,[ud]:ud,[ld]:el};class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=Math.PI/180,Hd=180/Math.PI;function es(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function ew(n,e){return(n%e+e)%e}function wh(n,e,t){return(1-t)*n+t*e}function tw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Z_(n,e){if(e.constructor===Float32Array)return n;const t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function J_(n,e){if(e.constructor===Float32Array)return n;const t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const ym=class ym{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ym.prototype.isVector2=!0;let _e=ym;class Mr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],m=s[a+2],_=s[a+3];if(f!==_||l!==h||c!==d||u!==m){let v=l*h+c*d+u*m+f*_;v<0&&(h=-h,d=-d,m=-m,_=-_,v=-v);let p=1-o;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);p=Math.sin(p*g)/y,o=Math.sin(o*g)/y,l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+_*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+_*o;const g=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=g,c*=g,u*=g,f*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-o*d,e[t+2]=c*m+u*d+o*h-l*f,e[t+3]=u*m-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mm=class Mm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(X0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(X0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mm.prototype.isVector3=!0;let H=Mm;const Eh=new H,X0=new Mr,Sm=class Sm{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],_=r[0],v=r[3],p=r[6],g=r[1],y=r[4],S=r[7],w=r[2],E=r[5],x=r[8];return s[0]=a*_+o*g+l*w,s[3]=a*v+o*y+l*E,s[6]=a*p+o*S+l*x,s[1]=c*_+u*g+f*w,s[4]=c*v+u*y+f*E,s[7]=c*p+u*S+f*x,s[2]=h*_+d*g+m*w,s[5]=h*v+d*y+m*E,s[8]=h*p+d*S+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,m=t*f+i*h+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(o*i-r*a)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sm.prototype.isMatrix3=!0;let it=Sm;const Th=new it,q0=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y0=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nw(){const n={enabled:!0,workingColorSpace:pu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Et&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(r.r=Ea(r.r),r.g=Ea(r.g),r.b=Ea(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ur?mu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pu]:{primaries:e,whitePoint:i,transfer:mu,toXYZ:q0,fromXYZ:Y0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:q0,fromXYZ:Y0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}const ft=nw();function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zs;class iw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zs===void 0&&(zs=gu("canvas")),zs.width=e.width,zs.height=e.height;const r=zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=zs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dr(t[i]/255)*255):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rw=0;class om{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rw++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ah(r[a].image)):s.push(Ah(r[a]))}else s=Ah(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?iw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let sw=0;const bh=new H;class bn extends Ds{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,i=ur,r=ur,s=$n,a=zr,o=$i,l=ri,c=bn.DEFAULT_ANISOTROPY,u=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=es(),this.name="",this.source=new om(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==z_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nl:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nl:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=z_;bn.DEFAULT_ANISOTROPY=1;const wm=class wm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],_=l[2],v=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(d+1)/2,w=(p+1)/2,E=(u+h)/4,x=(f+_)/4,M=(m+v)/4;return y>S&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=x/i):S>w?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=x/s,r=M/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-_)/g,this.z=(h-u)/g,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wm.prototype.isVector4=!0;let Gt=wm;class aw extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new bn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new om(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends aw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Q_ extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ow extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const wu=class wu{constructor(e,t,i,r,s,a,o,l,c,u,f,h,d,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,h,d,m,_,v)}set(e,t,i,r,s,a,o,l,c,u,f,h,d,m,_,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=_,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ks.setFromMatrixColumn(e,0).length(),s=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*u,d=a*f,m=o*u,_=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,m=c*u,_=c*f;t[0]=h+_*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,m=c*u,_=c*f;t[0]=h-_*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,d=a*f,m=o*u,_=o*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-_*f}else if(e.order==="XZY"){const h=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lw,e,cw)}lookAt(e,t,i){const r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Er.crossVectors(i,jn),Er.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Er.crossVectors(i,jn)),Er.normalize(),Ol.crossVectors(jn,Er),r[0]=Er.x,r[4]=Ol.x,r[8]=jn.x,r[1]=Er.y,r[5]=Ol.y,r[9]=jn.y,r[2]=Er.z,r[6]=Ol.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],_=i[6],v=i[10],p=i[14],g=i[3],y=i[7],S=i[11],w=i[15],E=r[0],x=r[4],M=r[8],b=r[12],C=r[1],U=r[5],L=r[9],O=r[13],I=r[2],F=r[6],G=r[10],P=r[14],k=r[3],z=r[7],D=r[11],B=r[15];return s[0]=a*E+o*C+l*I+c*k,s[4]=a*x+o*U+l*F+c*z,s[8]=a*M+o*L+l*G+c*D,s[12]=a*b+o*O+l*P+c*B,s[1]=u*E+f*C+h*I+d*k,s[5]=u*x+f*U+h*F+d*z,s[9]=u*M+f*L+h*G+d*D,s[13]=u*b+f*O+h*P+d*B,s[2]=m*E+_*C+v*I+p*k,s[6]=m*x+_*U+v*F+p*z,s[10]=m*M+_*L+v*G+p*D,s[14]=m*b+_*O+v*P+p*B,s[3]=g*E+y*C+S*I+w*k,s[7]=g*x+y*U+S*F+w*z,s[11]=g*M+y*L+S*G+w*D,s[15]=g*b+y*O+S*P+w*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],_=e[7],v=e[11],p=e[15],g=l*d-c*h,y=o*d-c*f,S=o*h-l*f,w=a*d-c*u,E=a*h-l*u,x=a*f-o*u;return t*(_*g-v*y+p*S)-i*(m*g-v*w+p*E)+r*(m*y-_*w+p*x)-s*(m*S-_*E+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],_=e[13],v=e[14],p=e[15],g=t*o-i*a,y=t*l-r*a,S=t*c-s*a,w=i*l-r*o,E=i*c-s*o,x=r*c-s*l,M=u*_-f*m,b=u*v-h*m,C=u*p-d*m,U=f*v-h*_,L=f*p-d*_,O=h*p-d*v,I=g*O-y*L+S*U+w*C-E*b+x*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/I;return e[0]=(o*O-l*L+c*U)*F,e[1]=(r*L-i*O-s*U)*F,e[2]=(_*x-v*E+p*w)*F,e[3]=(h*E-f*x-d*w)*F,e[4]=(l*C-a*O-c*b)*F,e[5]=(t*O-r*C+s*b)*F,e[6]=(v*S-m*x-p*y)*F,e[7]=(u*x-h*S+d*y)*F,e[8]=(a*L-o*C+c*M)*F,e[9]=(i*C-t*L-s*M)*F,e[10]=(m*E-_*S+p*g)*F,e[11]=(f*S-u*E-d*g)*F,e[12]=(o*b-a*U-l*M)*F,e[13]=(t*U-i*b+r*M)*F,e[14]=(_*y-m*w-v*g)*F,e[15]=(u*w-f*y+h*g)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,m=s*f,_=a*u,v=a*f,p=o*f,g=l*c,y=l*u,S=l*f,w=i.x,E=i.y,x=i.z;return r[0]=(1-(_+p))*w,r[1]=(d+S)*w,r[2]=(m-y)*w,r[3]=0,r[4]=(d-S)*E,r[5]=(1-(h+p))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+y)*x,r[9]=(v-g)*x,r[10]=(1-(h+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ks.set(r[0],r[1],r[2]).length();const o=ks.set(r[4],r[5],r[6]).length(),l=ks.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ai.copy(this);const c=1/a,u=1/o,f=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,t.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Ui,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===Ui)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===rl)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ui,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===Ui)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===rl)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wu.prototype.isMatrix4=!0;let yt=wu;const ks=new H,Ai=new yt,lw=new H(0,0,0),cw=new H(1,1,1),Er=new H,Ol=new H,jn=new H,$0=new yt,K0=new Mr;class Bi{constructor(e=0,t=0,i=0,r=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $0.makeRotationFromQuaternion(e),this.setFromRotationMatrix($0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return K0.setFromEuler(this),this.setFromQuaternion(K0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class j_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uw=0;const Z0=new H,Bs=new Mr,tr=new yt,zl=new H,eo=new H,hw=new H,fw=new Mr,J0=new H(1,0,0),Q0=new H(0,1,0),j0=new H(0,0,1),eg={type:"added"},dw={type:"removed"},Gs={type:"childadded",child:null},Rh={type:"childremoved",child:null};class Jt extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new H,t=new Bi,i=new Mr,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new it}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new j_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis(Q0,e)}rotateZ(e){return this.rotateOnAxis(j0,e)}translateOnAxis(e,t){return Z0.copy(e).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis(Q0,e)}translateZ(e){return this.translateOnAxis(j0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zl.copy(e):zl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(eo,zl,this.up):tr.lookAt(zl,eo,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(tr),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eg),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dw),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eg),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,hw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,fw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new H(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fn extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pw={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),p=this._getHandJoint(c,_);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ey={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function Ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=ew(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ph(a,s,e+1/3),this.g=Ph(a,s,e),this.b=Ph(a,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const i=ey[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ft.workingToColorSpace(wn.copy(this),e),Math.round(at(wn.r*255,0,255))*65536+Math.round(at(wn.g*255,0,255))*256+Math.round(at(wn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(wn.copy(this),t);const i=wn.r,r=wn.g,s=wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ni){ft.workingToColorSpace(wn.copy(this),e);const t=wn.r,i=wn.g,r=wn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(kl);const i=wh(Tr.h,kl.h,t),r=wh(Tr.s,kl.s,t),s=wh(Tr.l,kl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Ke;Ke.NAMES=ey;class xu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new xu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lm extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bi=new H,nr=new H,Lh=new H,ir=new H,Hs=new H,Vs=new H,tg=new H,Ih=new H,Nh=new H,Dh=new H,Uh=new Gt,Fh=new Gt,Oh=new Gt;class gi{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bi.subVectors(e,t),r.cross(bi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bi.subVectors(r,t),nr.subVectors(i,t),Lh.subVectors(e,t);const a=bi.dot(bi),o=bi.dot(nr),l=bi.dot(Lh),c=nr.dot(nr),u=nr.dot(Lh),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(a,ir.y),l.addScaledVector(o,ir.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Uh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,i),Oh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uh,s.x),a.addScaledVector(Fh,s.y),a.addScaledVector(Oh,s.z),a}static isFrontFacing(e,t,i,r){return bi.subVectors(i,t),nr.subVectors(e,t),bi.cross(nr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),bi.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return gi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Hs.subVectors(r,i),Vs.subVectors(s,i),Ih.subVectors(e,i);const l=Hs.dot(Ih),c=Vs.dot(Ih);if(l<=0&&c<=0)return t.copy(i);Nh.subVectors(e,r);const u=Hs.dot(Nh),f=Vs.dot(Nh);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Hs,a);Dh.subVectors(e,s);const d=Hs.dot(Dh),m=Vs.dot(Dh);if(m>=0&&d<=m)return t.copy(s);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Vs,o);const v=u*m-d*f;if(v<=0&&f-u>=0&&d-m>=0)return tg.subVectors(s,r),o=(f-u)/(f-u+(d-m)),t.copy(r).addScaledVector(tg,o);const p=1/(v+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ts{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(s,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Gl.subVectors(this.max,to),Ws.subVectors(e.a,to),Xs.subVectors(e.b,to),qs.subVectors(e.c,to),Ar.subVectors(Xs,Ws),br.subVectors(qs,Xs),rs.subVectors(Ws,qs);let t=[0,-Ar.z,Ar.y,0,-br.z,br.y,0,-rs.z,rs.y,Ar.z,0,-Ar.x,br.z,0,-br.x,rs.z,0,-rs.x,-Ar.y,Ar.x,0,-br.y,br.x,0,-rs.y,rs.x,0];return!zh(t,Ws,Xs,qs,Gl)||(t=[1,0,0,0,1,0,0,0,1],!zh(t,Ws,Xs,qs,Gl))?!1:(Hl.crossVectors(Ar,br),t=[Hl.x,Hl.y,Hl.z],zh(t,Ws,Xs,qs,Gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new H,new H,new H,new H,new H,new H,new H,new H],Ri=new H,Bl=new ts,Ws=new H,Xs=new H,qs=new H,Ar=new H,br=new H,rs=new H,to=new H,Gl=new H,Hl=new H,ss=new H;function zh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ss.fromArray(n,s);const o=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const $t=new H,Vl=new _e;let mw=0;class cn extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$_,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Z_(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):J_(e,this.array)}}class ty extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ny extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const gw=new ts,no=new H,kh=new H;class Us{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):gw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(no,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(kh)),this.expandByPoint(no.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let vw=0;const ui=new yt,Bh=new Jt,Ys=new H,ei=new ts,io=new ts,rn=new H;class Ft extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vw++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ZS(e)?ny:ty)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];io.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(ei.min,io.min),ei.expandByPoint(rn),rn.addVectors(ei.max,io.max),ei.expandByPoint(rn)):(ei.expandByPoint(io.min),ei.expandByPoint(io.max))}ei.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)rn.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),rn.add(Ys)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)o[b]=new H,l[b]=new H;const u=new H,f=new H,h=new H,d=new _e,m=new _e,_=new _e,v=new H,p=new H;function g(b,C,U){c[b]=c[C]=c[U]=1,u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,U),f.sub(u),h.sub(u),m.sub(d),_.sub(d);const L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(L),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(L),o[b].add(v),o[C].add(v),o[U].add(v),l[b].add(p),l[C].add(p),l[U].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,C=y.length;b<C;++b){const U=y[b],L=U.start,O=U.count;for(let I=L,F=L+O;I<F;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new H,w=new H,E=new H,x=new H;function M(b){E.fromBufferAttribute(r,b),x.copy(E);const C=o[b];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(x,C);const L=w.dot(l[b])<0?-1:1;a.setXYZW(b,S.x,S.y,S.z,L)}for(let b=0,C=i.count;b<C;++b)c[b]&&M(b);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),_=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let d=0,m=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new cn(h,u,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$_,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ng(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ng(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ng(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=es()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Ln=new H;class _u{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Hu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){vu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _u(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Z_(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):J_(e,this.data.array)}}const Gh=new H,_w=new H,yw=new it;class Ir{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Gh.subVectors(i,t).cross(_w.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Gh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||yw.getNormalMatrix(e),r=this.coplanarPoint(Gh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Mw=0;class Gi extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mw++}),this.uuid=es(),this.name="",this.type="Material",this.blending=No,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=F_,this.blendDst=O_,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=WS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ir().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class iy extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $s;const ro=new H,Ks=new H,Zs=new H,Js=new _e,so=new _e,ry=new yt,Wl=new H,ao=new H,Xl=new H,ig=new _e,Hh=new _e,rg=new _e;class Sw extends Jt{constructor(e=new iy){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xw(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new _u(i,3,0,!1)),$s.setAttribute("uv",new _u(i,2,3,!1))}this.geometry=$s,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),ry.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Zs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;ql(Wl.set(-.5,-.5,0),Zs,a,Ks,r,s),ql(ao.set(.5,-.5,0),Zs,a,Ks,r,s),ql(Xl.set(.5,.5,0),Zs,a,Ks,r,s),ig.set(0,0),Hh.set(1,0),rg.set(1,1);let o=e.ray.intersectTriangle(Wl,ao,Xl,!1,ro);if(o===null&&(ql(ao.set(-.5,.5,0),Zs,a,Ks,r,s),Hh.set(0,1),o=e.ray.intersectTriangle(Wl,Xl,ao,!1,ro),o===null))return;const l=e.ray.origin.distanceTo(ro);l<e.near||l>e.far||t.push({distance:l,point:ro.clone(),uv:gi.getInterpolation(ro,Wl,ao,Xl,ig,Hh,rg,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ql(n,e,t,i,r,s){Js.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(so.x=s*Js.x-r*Js.y,so.y=r*Js.x+s*Js.y):so.copy(Js),n.copy(e),n.x+=so.x,n.y+=so.y,n.applyMatrix4(ry)}const sr=new H,Vh=new H,Yl=new H,$l=new H;class cm{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vh.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),$l.copy(this.origin).sub(Vh);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Yl),o=$l.dot(this.direction),l=-$l.dot(Yl),c=$l.lengthSq(),u=Math.abs(1-a*a);let f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=s*u,f>=0)if(h>=-m)if(h<=m){const _=1/u;f*=_,h*=_,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vh).addScaledVector(Yl,h),d}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);const i=sr.dot(this.direction),r=sr.dot(sr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,_=t.y-a.y,v=t.z-a.z,p=i.x-a.x,g=i.y-a.y,y=i.z-a.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let x,M,b,C,U,L,O,I,F,G,P,k;if(S>=w&&S>=E?(b=l,L=f,F=m,k=p,l>=0?(x=c,M=u,C=h,U=d,O=_,I=v,G=g,P=y):(x=u,M=c,C=d,U=h,O=v,I=_,G=y,P=g)):w>=E?(b=c,L=h,F=_,k=g,c>=0?(x=u,M=l,C=d,U=f,O=v,I=m,G=y,P=p):(x=l,M=u,C=f,U=d,O=m,I=v,G=p,P=y)):(b=u,L=d,F=v,k=y,u>=0?(x=l,M=c,C=f,U=h,O=m,I=_,G=p,P=g):(x=c,M=l,C=h,U=f,O=_,I=m,G=g,P=p)),b===0)return null;const z=x/b,D=M/b,B=1/b,Z=C-z*L,ae=U-D*L,K=O-z*F,re=I-D*F,ce=G-z*k,fe=P-D*k,de=ce*re-fe*K,Le=Z*fe-ae*ce,Qe=K*ae-re*Z;if(r){if(de<0||Le<0||Qe<0)return null}else if((de<0||Le<0||Qe<0)&&(de>0||Le>0||Qe>0))return null;const Fe=de+Le+Qe;if(Fe===0)return null;const qe=B*(de*L+Le*F+Qe*k);return(Fe>0?qe<0:qe>0)?null:this.at(qe/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qn extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sg=new yt,as=new cm,Kl=new Us,ag=new H,Zl=new H,Jl=new H,Ql=new H,Wh=new H,jl=new H,og=new H,ec=new H;class Mt extends Jt{constructor(e=new Ft,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){jl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(Wh.fromBufferAttribute(f,e),a?jl.addScaledVector(Wh,u):jl.addScaledVector(Wh.sub(t),u))}t.add(jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(Kl.containsPoint(as.origin)===!1&&(as.intersectSphere(Kl,ag)===null||as.origin.distanceToSquared(ag)>(e.far-e.near)**2))&&(sg.copy(s).invert(),as.copy(e.ray).applyMatrix4(sg),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const v=h[m],p=a[v.materialIndex],g=Math.max(v.start,d.start),y=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let S=g,w=y;S<w;S+=3){const E=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);r=tc(this,p,e,i,c,u,f,E,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let v=m,p=_;v<p;v+=3){const g=o.getX(v),y=o.getX(v+1),S=o.getX(v+2);r=tc(this,a,e,i,c,u,f,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const v=h[m],p=a[v.materialIndex],g=Math.max(v.start,d.start),y=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let S=g,w=y;S<w;S+=3){const E=S,x=S+1,M=S+2;r=tc(this,p,e,i,c,u,f,E,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let v=m,p=_;v<p;v+=3){const g=v,y=v+1,S=v+2;r=tc(this,a,e,i,c,u,f,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function ww(n,e,t,i,r,s,a,o){let l;if(e.side===An?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===bs,o),l===null)return null;ec.copy(o),ec.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ec);return c<t.near||c>t.far?null:{distance:c,point:ec.clone(),object:n}}function tc(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Zl),n.getVertexPosition(l,Jl),n.getVertexPosition(c,Ql);const u=ww(n,e,t,i,Zl,Jl,Ql,og);if(u){const f=new H;gi.getBarycoord(og,Zl,Jl,Ql,f),r&&(u.uv=gi.getInterpolatedAttribute(r,o,l,c,f,new _e)),s&&(u.uv1=gi.getInterpolatedAttribute(s,o,l,c,f,new _e)),a&&(u.normal=gi.getInterpolatedAttribute(a,o,l,c,f,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new H,materialIndex:0};gi.getNormal(Zl,Jl,Ql,h.normal),u.face=h,u.barycoord=f}return u}class sy extends bn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=dn,u=dn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lg extends cn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qs=new yt,cg=new yt,nc=[],ug=new ts,Ew=new yt,oo=new Mt,lo=new Us;class di extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ew)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),ug.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(ug)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),lo.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(i),e.ray.intersectsSphere(lo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qs),cg.multiplyMatrices(i,Qs),oo.matrixWorld=cg,oo.raycast(e,nc);for(let a=0,o=nc.length;a<o;a++){const l=nc[a];l.instanceId=s,l.object=this,t.push(l)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new sy(new Float32Array(r*this.count),r,this.count,im,Di));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const os=new Us,Tw=new _e(.5,.5),ic=new H;class sl{constructor(e=new Ir,t=new Ir,i=new Ir,r=new Ir,s=new Ir,a=new Ir){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],m=s[8],_=s[9],v=s[10],p=s[11],g=s[12],y=s[13],S=s[14],w=s[15];if(r[0].setComponents(c-a,d-u,p-m,w-g).normalize(),r[1].setComponents(c+a,d+u,p+m,w+g).normalize(),r[2].setComponents(c+o,d+f,p+_,w+y).normalize(),r[3].setComponents(c-o,d-f,p-_,w-y).normalize(),i)r[4].setComponents(l,h,v,S).normalize(),r[5].setComponents(c-l,d-h,p-v,w-S).normalize();else if(r[4].setComponents(c-l,d-h,p-v,w-S).normalize(),t===Ui)r[5].setComponents(c+l,d+h,p+v,w+S).normalize();else if(t===rl)r[5].setComponents(l,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const t=Tw.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const hg=new yt;class um{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];hg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new sl),i[r].setFromProjectionMatrix(hg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new um().copy(this)}}class ay extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yu=new H,Mu=new H,fg=new yt,co=new cm,rc=new Us,Xh=new H,dg=new H;let Aw=class extends Jt{constructor(e=new Ft,t=new ay){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)yu.fromBufferAttribute(t,r-1),Mu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=yu.distanceTo(Mu);e.setAttribute("lineDistance",new ot(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),rc.radius+=s,e.ray.intersectsSphere(rc)===!1)return;fg.copy(r).invert(),co.copy(e.ray).applyMatrix4(fg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=d,v=m-1;_<v;_+=c){const p=u.getX(_),g=u.getX(_+1),y=sc(this,e,co,l,p,g,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(m-1),v=u.getX(d),p=sc(this,e,co,l,_,v,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,v=m-1;_<v;_+=c){const p=sc(this,e,co,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=sc(this,e,co,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function sc(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(yu.fromBufferAttribute(o,r),Mu.fromBufferAttribute(o,s),t.distanceSqToSegment(yu,Mu,Xh,dg)>i)return;Xh.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Xh);if(!(c<e.near||c>e.far))return{distance:c,point:dg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const pg=new H,mg=new H;class gg extends Aw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)pg.fromBufferAttribute(t,r),mg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+pg.distanceTo(mg);e.setAttribute("lineDistance",new ot(i,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bw extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vg=new yt,Vd=new cm,ac=new Us,oc=new H;class Rw extends Jt{constructor(e=new Ft,t=new bw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(r),ac.radius+=s,e.ray.intersectsSphere(ac)===!1)return;vg.copy(r).invert(),Vd.copy(e.ray).applyMatrix4(vg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,_=d;m<_;m++){const v=c.getX(m);oc.fromBufferAttribute(f,v),xg(oc,v,l,r,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,_=d;m<_;m++)oc.fromBufferAttribute(f,m),xg(oc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function xg(n,e,t,i,r,s,a){const o=Vd.distanceSqToPoint(n);if(o<t){const l=new H;Vd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class oy extends bn{constructor(e=[],t=Ia,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gl extends bn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ua extends bn{constructor(e,t,i=Qi,r,s,a,o=dn,l=dn,c,u=Zr,f=1){if(u!==Zr&&u!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new om(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ly extends Ua{constructor(e,t=Qi,i=Ia,r,s,a=dn,o=dn,l,c=Zr){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cy extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zt extends Ft{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2));function m(_,v,p,g,y,S,w,E,x,M,b){const C=S/x,U=w/M,L=S/2,O=w/2,I=E/2,F=x+1,G=M+1;let P=0,k=0;const z=new H;for(let D=0;D<G;D++){const B=D*U-O;for(let Z=0;Z<F;Z++){const ae=Z*C-L;z[_]=ae*g,z[v]=B*y,z[p]=I,c.push(z.x,z.y,z.z),z[_]=0,z[v]=0,z[p]=E>0?1:-1,u.push(z.x,z.y,z.z),f.push(Z/x),f.push(1-D/M),P+=1}}for(let D=0;D<M;D++)for(let B=0;B<x;B++){const Z=h+B+F*D,ae=h+B+F*(D+1),K=h+(B+1)+F*(D+1),re=h+(B+1)+F*D;l.push(Z,ae,re),l.push(ae,K,re),k+=6}o.addGroup(d,k,b),d+=k,h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ys extends Ft{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,m=i*2+s,_=r+1,v=new H,p=new H;for(let g=0;g<=m;g++){let y=0,S=0,w=0,E=0;if(g<=i){const b=g/i,C=b*Math.PI/2;S=-u-e*Math.cos(C),w=e*Math.sin(C),E=-e*Math.cos(C),y=b*f}else if(g<=i+s){const b=(g-i)/s;S=-u+b*t,w=e,E=0,y=f+b*h}else{const b=(g-i-s)/i,C=b*Math.PI/2;S=u+e*Math.sin(C),w=e*Math.cos(C),E=e*Math.sin(C),y=f+h+b*f}const x=Math.max(0,Math.min(1,y/d));let M=0;g===0?M=.5/r:g===m&&(M=-.5/r);for(let b=0;b<=r;b++){const C=b/r,U=C*Math.PI*2,L=Math.sin(U),O=Math.cos(U);p.x=-w*O,p.y=S,p.z=w*L,o.push(p.x,p.y,p.z),v.set(-w*O,E,w*L),v.normalize(),l.push(v.x,v.y,v.z),c.push(C+M,x)}if(g>0){const b=(g-1)*_;for(let C=0;C<r;C++){const U=b+C,L=b+C+1,O=g*_+C,I=g*_+C+1;a.push(U,L,O),a.push(L,I,O)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ha extends Ft{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new H,u=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Nt extends Ft{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let m=0;const _=[],v=i/2;let p=0;g(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2));function g(){const S=new H,w=new H;let E=0;const x=(t-e)/i;for(let M=0;M<=s;M++){const b=[],C=M/s,U=C*(t-e)+e;for(let L=0;L<=r;L++){const O=L/r,I=O*l+o,F=Math.sin(I),G=Math.cos(I);w.x=U*F,w.y=-C*i+v,w.z=U*G,f.push(w.x,w.y,w.z),S.set(F,x,G).normalize(),h.push(S.x,S.y,S.z),d.push(O,1-C),b.push(m++)}_.push(b)}for(let M=0;M<r;M++)for(let b=0;b<s;b++){const C=_[b][M],U=_[b+1][M],L=_[b+1][M+1],O=_[b][M+1];(e>0||b!==0)&&(u.push(C,U,O),E+=3),(t>0||b!==s-1)&&(u.push(U,L,O),E+=3)}c.addGroup(p,E,0),p+=E}function y(S){const w=m,E=new _e,x=new H;let M=0;const b=S===!0?e:t,C=S===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,v*C,0),h.push(0,C,0),d.push(.5,.5),m++;const U=m;for(let L=0;L<=r;L++){const I=L/r*l+o,F=Math.cos(I),G=Math.sin(I);x.x=b*G,x.y=v*C,x.z=b*F,f.push(x.x,x.y,x.z),h.push(0,C,0),E.x=F*.5+.5,E.y=G*.5*C+.5,d.push(E.x,E.y),m++}for(let L=0;L<r;L++){const O=w+L,I=U+L;S===!0?u.push(I,I+1,O):u.push(I+1,I,O),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ji extends Nt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ji(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(a-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new _e:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new H,r=[],s=[],a=[],o=new H,l=new yt;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new H)}s[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(at(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(at(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class hm extends ji{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cw extends hm{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fm(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const _g=new H,yg=new H,qh=new fm,Yh=new fm,$h=new fm;class Pw extends ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(yg.subVectors(r[0],r[1]).add(r[0]),c=yg);const f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(_g.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=_g),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),qh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,_,v),Yh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,_,v),$h.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,_,v)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Yh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),$h.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(qh.calc(l),Yh.calc(l),$h.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mg(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function Lw(n,e){const t=1-n;return t*t*e}function Iw(n,e){return 2*(1-n)*n*e}function Nw(n,e){return n*n*e}function Do(n,e,t,i){return Lw(n,e)+Iw(n,t)+Nw(n,i)}function Dw(n,e){const t=1-n;return t*t*t*e}function Uw(n,e){const t=1-n;return 3*t*t*n*e}function Fw(n,e){return 3*(1-n)*n*n*e}function Ow(n,e){return n*n*n*e}function Uo(n,e,t,i,r){return Dw(n,e)+Uw(n,t)+Fw(n,i)+Ow(n,r)}class uy extends ji{constructor(e=new _e,t=new _e,i=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new _e){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Uo(e,r.x,s.x,a.x,o.x),Uo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zw extends ji{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Uo(e,r.x,s.x,a.x,o.x),Uo(e,r.y,s.y,a.y,o.y),Uo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hy extends ji{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kw extends ji{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fy extends ji{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Do(e,r.x,s.x,a.x),Do(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bw extends ji{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Do(e,r.x,s.x,a.x),Do(e,r.y,s.y,a.y),Do(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dy extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(Mg(o,l.x,c.x,u.x,f.x),Mg(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new _e().fromArray(r))}return this}}var Wd=Object.freeze({__proto__:null,ArcCurve:Cw,CatmullRomCurve3:Pw,CubicBezierCurve:uy,CubicBezierCurve3:zw,EllipseCurve:hm,LineCurve:hy,LineCurve3:kw,QuadraticBezierCurve:fy,QuadraticBezierCurve3:Bw,SplineCurve:dy});class Gw extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Wd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Sg extends Gw{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new hy(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new fy(this.currentPoint.clone(),new _e(e,t),new _e(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new uy(this.currentPoint.clone(),new _e(e,t),new _e(i,r),new _e(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new dy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new hm(e,t,i,r,s,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class py extends Sg{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Sg().fromJSON(r))}return this}}function Hw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=my(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Yw(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let h=t;h<r;h+=t){const d=n[h],m=n[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return al(s,a,t,o,l,c,0),a}function my(n,e,t,i,r){let s;if(r===rE(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=wg(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=wg(a/i|0,n[a],n[a+1],s);return s&&Fa(s,s.next)&&(ll(s),s=s.next),s}function Cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fa(t,t.next)||Ht(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function al(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Qw(n,i,r,s);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Ww(n,i,r,s):Vw(n)){e.push(l.i,n.i,c.i),ll(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Xw(Cs(n),e),al(n,e,t,i,r,s,2)):a===2&&qw(n,e,t,i,r,s):al(Cs(n),e,t,i,r,s,1);break}}}function Vw(n){const e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,s,a),f=Math.min(o,l,c),h=Math.max(r,s,a),d=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&yo(r,o,s,l,a,c,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ww(n,e,t,i){const r=n.prev,s=n,a=n.next;if(Ht(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,f,h),_=Math.max(o,l,c),v=Math.max(u,f,h),p=Xd(d,m,e,t,i),g=Xd(_,v,e,t,i);let y=n.prevZ,S=n.nextZ;for(;y&&y.z>=p&&S&&S.z<=g;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=v&&y!==r&&y!==a&&yo(o,u,l,f,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=_&&S.y>=m&&S.y<=v&&S!==r&&S!==a&&yo(o,u,l,f,c,h,S.x,S.y)&&Ht(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=v&&y!==r&&y!==a&&yo(o,u,l,f,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=g;){if(S.x>=d&&S.x<=_&&S.y>=m&&S.y<=v&&S!==r&&S!==a&&yo(o,u,l,f,c,h,S.x,S.y)&&Ht(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Xw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Fa(i,r)&&vy(i,t,t.next,r)&&ol(i,r)&&ol(r,i)&&(e.push(i.i,t.i,r.i),ll(t),ll(t.next),t=n=r),t=t.next}while(t!==n);return Cs(t)}function qw(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tE(a,o)){let l=xy(a,o);a=Cs(a,a.next),l=Cs(l,l.next),al(a,e,t,i,r,s,0),al(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Yw(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=my(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(eE(c))}r.sort($w);for(let s=0;s<r.length;s++)t=Kw(r[s],t);return t}function $w(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Kw(n,e){const t=Zw(n,e);if(!t)return e;const i=xy(t,n);return Cs(i,i.next),Cs(t,t.next)}function Zw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(Fa(n,t))return t;do{if(Fa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&gy(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);ol(t,n)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Jw(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Jw(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function Qw(n,e,t,i){let r=n;do r.z===0&&(r.z=Xd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,jw(r)}function jw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Xd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function eE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function gy(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function yo(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&gy(n,e,t,i,r,s,a,o)}function tE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nE(n,e)&&(ol(n,e)&&ol(e,n)&&iE(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||Fa(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fa(n,e){return n.x===e.x&&n.y===e.y}function vy(n,e,t,i){const r=cc(Ht(n,e,t)),s=cc(Ht(n,e,i)),a=cc(Ht(t,i,n)),o=cc(Ht(t,i,e));return!!(r!==s&&a!==o||r===0&&lc(n,t,e)||s===0&&lc(n,i,e)||a===0&&lc(t,n,i)||o===0&&lc(t,e,i))}function lc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cc(n){return n>0?1:n<0?-1:0}function nE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&vy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ol(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function iE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function xy(n,e){const t=qd(n.i,n.x,n.y),i=qd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function wg(n,e,t,i){const r=qd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rE(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class sE{static triangulate(e,t,i=2){return Hw(e,t,i)}}class ma{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ma.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Eg(e),Tg(i,e);let a=e.length;t.forEach(Eg);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Tg(i,t[l]);const o=sE.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Eg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class dm extends Ft{constructor(e=new py([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:aE;let y,S=!1,w,E,x,M;if(p){y=p.getSpacedPoints(u),S=!0,h=!1;const ne=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,ne),E=new H,x=new H,M=new H}h||(v=0,d=0,m=0,_=0);const b=o.extractPoints(c);let C=b.shape;const U=b.holes;if(!ma.isClockWise(C)){C=C.reverse();for(let ne=0,Me=U.length;ne<Me;ne++){const ge=U[ne];ma.isClockWise(ge)&&(U[ne]=ge.reverse())}}function O(ne){const ge=10000000000000001e-36;let xe=ne[0];for(let Re=1;Re<=ne.length;Re++){const Ze=Re%ne.length,Ge=ne[Ze],he=Ge.x-xe.x,pe=Ge.y-xe.y,Ne=he*he+pe*pe,V=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(xe.x),Math.abs(xe.y)),Ee=ge*V*V;if(Ne<=Ee){ne.splice(Ze,1),Re--;continue}xe=Ge}}O(C),U.forEach(O);const I=U.length,F=C;for(let ne=0;ne<I;ne++){const Me=U[ne];C=C.concat(Me)}function G(ne,Me,ge){return Me||xt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(Me,ge)}const P=C.length;function k(ne,Me,ge){let xe,Re,Ze;const Ge=ne.x-Me.x,he=ne.y-Me.y,pe=ge.x-ne.x,Ne=ge.y-ne.y,V=Ge*Ge+he*he,Ee=Ge*Ne-he*pe;if(Math.abs(Ee)>Number.EPSILON){const $=Math.sqrt(V),et=Math.sqrt(pe*pe+Ne*Ne),Se=Me.x-he/$,dt=Me.y+Ge/$,He=ge.x-Ne/et,je=ge.y+pe/et,N=((He-Se)*Ne-(je-dt)*pe)/(Ge*Ne-he*pe);xe=Se+Ge*N-ne.x,Re=dt+he*N-ne.y;const T=xe*xe+Re*Re;if(T<=2)return new _e(xe,Re);Ze=Math.sqrt(T/2)}else{let $=!1;Ge>Number.EPSILON?pe>Number.EPSILON&&($=!0):Ge<-Number.EPSILON?pe<-Number.EPSILON&&($=!0):Math.sign(he)===Math.sign(Ne)&&($=!0),$?(xe=-he,Re=Ge,Ze=Math.sqrt(V)):(xe=Ge,Re=he,Ze=Math.sqrt(V/2))}return new _e(xe/Ze,Re/Ze)}const z=[];for(let ne=0,Me=F.length,ge=Me-1,xe=ne+1;ne<Me;ne++,ge++,xe++)ge===Me&&(ge=0),xe===Me&&(xe=0),z[ne]=k(F[ne],F[ge],F[xe]);const D=[];let B,Z=z.concat();for(let ne=0,Me=I;ne<Me;ne++){const ge=U[ne];B=[];for(let xe=0,Re=ge.length,Ze=Re-1,Ge=xe+1;xe<Re;xe++,Ze++,Ge++)Ze===Re&&(Ze=0),Ge===Re&&(Ge=0),B[xe]=k(ge[xe],ge[Ze],ge[Ge]);D.push(B),Z=Z.concat(B)}let ae;if(v===0)ae=ma.triangulateShape(F,U);else{const ne=[],Me=[];for(let ge=0;ge<v;ge++){const xe=ge/v,Re=d*Math.cos(xe*Math.PI/2),Ze=m*Math.sin(xe*Math.PI/2)+_;for(let Ge=0,he=F.length;Ge<he;Ge++){const pe=G(F[Ge],z[Ge],Ze);Le(pe.x,pe.y,-Re),xe===0&&ne.push(pe)}for(let Ge=0,he=I;Ge<he;Ge++){const pe=U[Ge];B=D[Ge];const Ne=[];for(let V=0,Ee=pe.length;V<Ee;V++){const $=G(pe[V],B[V],Ze);Le($.x,$.y,-Re),xe===0&&Ne.push($)}xe===0&&Me.push(Ne)}}ae=ma.triangulateShape(ne,Me)}const K=ae.length,re=m+_;for(let ne=0;ne<P;ne++){const Me=h?G(C[ne],Z[ne],re):C[ne];S?(x.copy(w.normals[0]).multiplyScalar(Me.x),E.copy(w.binormals[0]).multiplyScalar(Me.y),M.copy(y[0]).add(x).add(E),Le(M.x,M.y,M.z)):Le(Me.x,Me.y,0)}for(let ne=1;ne<=u;ne++)for(let Me=0;Me<P;Me++){const ge=h?G(C[Me],Z[Me],re):C[Me];S?(x.copy(w.normals[ne]).multiplyScalar(ge.x),E.copy(w.binormals[ne]).multiplyScalar(ge.y),M.copy(y[ne]).add(x).add(E),Le(M.x,M.y,M.z)):Le(ge.x,ge.y,f/u*ne)}for(let ne=v-1;ne>=0;ne--){const Me=ne/v,ge=d*Math.cos(Me*Math.PI/2),xe=m*Math.sin(Me*Math.PI/2)+_;for(let Re=0,Ze=F.length;Re<Ze;Re++){const Ge=G(F[Re],z[Re],xe);Le(Ge.x,Ge.y,f+ge)}for(let Re=0,Ze=U.length;Re<Ze;Re++){const Ge=U[Re];B=D[Re];for(let he=0,pe=Ge.length;he<pe;he++){const Ne=G(Ge[he],B[he],xe);S?Le(Ne.x,Ne.y+y[u-1].y,y[u-1].x+ge):Le(Ne.x,Ne.y,f+ge)}}}ce(),fe();function ce(){const ne=r.length/3;if(h){let Me=0,ge=P*Me;for(let xe=0;xe<K;xe++){const Re=ae[xe];Qe(Re[2]+ge,Re[1]+ge,Re[0]+ge)}Me=u+v*2,ge=P*Me;for(let xe=0;xe<K;xe++){const Re=ae[xe];Qe(Re[0]+ge,Re[1]+ge,Re[2]+ge)}}else{for(let Me=0;Me<K;Me++){const ge=ae[Me];Qe(ge[2],ge[1],ge[0])}for(let Me=0;Me<K;Me++){const ge=ae[Me];Qe(ge[0]+P*u,ge[1]+P*u,ge[2]+P*u)}}i.addGroup(ne,r.length/3-ne,0)}function fe(){const ne=r.length/3;let Me=0;de(F,Me),Me+=F.length;for(let ge=0,xe=U.length;ge<xe;ge++){const Re=U[ge];de(Re,Me),Me+=Re.length}i.addGroup(ne,r.length/3-ne,1)}function de(ne,Me){let ge=ne.length;for(;--ge>=0;){const xe=ge;let Re=ge-1;Re<0&&(Re=ne.length-1);for(let Ze=0,Ge=u+v*2;Ze<Ge;Ze++){const he=P*Ze,pe=P*(Ze+1),Ne=Me+xe+he,V=Me+Re+he,Ee=Me+Re+pe,$=Me+xe+pe;Fe(Ne,V,Ee,$)}}}function Le(ne,Me,ge){l.push(ne),l.push(Me),l.push(ge)}function Qe(ne,Me,ge){qe(ne),qe(Me),qe(ge);const xe=r.length/3,Re=g.generateTopUV(i,r,xe-3,xe-2,xe-1);We(Re[0]),We(Re[1]),We(Re[2])}function Fe(ne,Me,ge,xe){qe(ne),qe(Me),qe(xe),qe(Me),qe(ge),qe(xe);const Re=r.length/3,Ze=g.generateSideWallUV(i,r,Re-6,Re-3,Re-2,Re-1);We(Ze[0]),We(Ze[1]),We(Ze[3]),We(Ze[1]),We(Ze[2]),We(Ze[3])}function qe(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function We(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return oE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Wd[r.type]().fromJSON(r)),new dm(i,e.options)}}const aE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new _e(s,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],d=e[r*3+1],m=e[r*3+2],_=e[s*3],v=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-f),new _e(h,1-m),new _e(_,1-p)]:[new _e(o,1-l),new _e(u,1-f),new _e(d,1-m),new _e(v,1-p)]}};function oE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pm extends Ft{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,f=new H,h=new _e,d=new H,m=new H,_=new H;let v=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-v,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-v,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let g=0;g<=t;g++){const y=i+g*u*r,S=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*S,f.y=e[E].y,f.z=e[E].x*w,a.push(f.x,f.y,f.z),h.x=g/t,h.y=E/(e.length-1),o.push(h.x,h.y);const x=l[3*E+0]*S,M=l[3*E+1],b=l[3*E+0]*w;c.push(x,M,b)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const S=y+g*e.length,w=S,E=S+e.length,x=S+e.length+1,M=S+1;s.push(w,E,M),s.push(x,M,E)}this.setIndex(s),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pm(e.points,e.segments,e.phiStart,e.phiLength)}}class Fi extends Ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],m=[],_=[],v=[];for(let p=0;p<u;p++){const g=p*h-a;for(let y=0;y<c;y++){const S=y*f-s;m.push(S,-g,0),_.push(0,0,1),v.push(y/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<o;g++){const y=g+c*p,S=g+c*(p+1),w=g+1+c*(p+1),E=g+1+c*p;d.push(y,S,E),d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class It extends Ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new H,h=new H,d=[],m=[],_=[],v=[];for(let p=0;p<=i;p++){const g=[],y=p/i,S=a+y*o,w=e*Math.cos(S),E=Math.sqrt(e*e-w*w);let x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const b=M/t,C=r+b*s;f.x=-E*Math.cos(C),f.y=w,f.z=E*Math.sin(C),m.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),v.push(b+x,1-y),g.push(c++)}u.push(g)}for(let p=0;p<i;p++)for(let g=0;g<t;g++){const y=u[p][g+1],S=u[p][g],w=u[p+1][g],E=u[p+1][g+1];(p!==0||a>0)&&d.push(y,S,E),(p!==i-1||l<Math.PI)&&d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ps extends Ft{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],f=[],h=new H,d=new H,m=new H;for(let _=0;_<=i;_++){const v=a+_/i*o;for(let p=0;p<=r;p++){const g=p/r*s;d.x=(e+t*Math.cos(v))*Math.cos(g),d.y=(e+t*Math.cos(v))*Math.sin(g),d.z=t*Math.sin(v),c.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(d,h).normalize(),u.push(m.x,m.y,m.z),f.push(p/r),f.push(_/i)}}for(let _=1;_<=i;_++)for(let v=1;v<=r;v++){const p=(r+1)*_+v-1,g=(r+1)*(_-1)+v-1,y=(r+1)*(_-1)+v,S=(r+1)*_+v;l.push(p,g,S),l.push(g,y,S)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Oa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Ag(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ag(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nn(n){const e={};for(let t=0;t<n.length;t++){const i=Oa(n[t]);for(const r in i)e[r]=i[r]}return e}function Ag(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _y(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const cl={clone:Oa,merge:Nn};var cE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cE,this.fragmentShader=uE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oa(e.uniforms),this.uniformsGroups=lE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class yy extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ht extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hE extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fE extends Gi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Bu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bg extends Gi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class dE extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Bu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pE extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=HS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mE extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Vu extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class My extends Vu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Kh=new yt,Rg=new H,Cg=new H;class Sy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Rg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rg),Cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===rl||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uc=new H,hc=new Mr,Vi=new H;class wy extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,hc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uc,hc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new H,Pg=new _e,Lg=new _e;class ii extends wy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hd*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Pg,Lg),t.subVectors(Lg,Pg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gE extends Sy{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0}}class Ey extends Vu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new gE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class mm extends wy{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vE extends Sy{constructor(){super(new mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yd extends Vu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new vE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const js=-90,ea=1;class $d extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ii(js,ea,e,t);r.layers=this.layers,this.add(r);const s=new ii(js,ea,e,t);s.layers=this.layers,this.add(s);const a=new ii(js,ea,e,t);a.layers=this.layers,this.add(a);const o=new ii(js,ea,e,t);o.layers=this.layers,this.add(o);const l=new ii(js,ea,e,t);l.layers=this.layers,this.add(l);const c=new ii(js,ea,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class xE extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _E{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=yE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function yE(){this._document.hidden===!1&&this.reset()}function Ig(n,e,t,i){const r=ME(i);switch(t){case V_:return n*e;case im:return n*e/r.components*r.byteLength;case rm:return n*e/r.components*r.byteLength;case Rs:return n*e*2/r.components*r.byteLength;case sm:return n*e*2/r.components*r.byteLength;case W_:return n*e*3/r.components*r.byteLength;case $i:return n*e*4/r.components*r.byteLength;case am:return n*e*4/r.components*r.byteLength;case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dd:case md:return Math.max(n,16)*Math.max(e,8)/4;case fd:case pd:return Math.max(n,8)*Math.max(e,8)/2;case gd:case vd:case _d:case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xd:case fu:case Md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fd:case Od:case zd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kd:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case du:case Gd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ME(n){switch(n){case ri:case k_:return{byteLength:1,components:1};case il:case B_:case zn:return{byteLength:2,components:1};case tm:case nm:return{byteLength:2,components:4};case Qi:case em:case Di:return{byteLength:4,components:1};case G_:case H_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ty(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function SE(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const _=f[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var wE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EE=`#ifdef USE_ALPHAHASH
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
#endif`,TE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,RE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CE=`#ifdef USE_AOMAP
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
#endif`,PE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,LE=`#ifdef USE_BATCHING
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
#endif`,IE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FE=`#ifdef USE_IRIDESCENCE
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
#endif`,OE=`#ifdef USE_BUMPMAP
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
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,VE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,WE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qE=`#define PI 3.141592653589793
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
} // validated`,YE=`vec3 transformedNormal = objectNormal;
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
#endif`,$E=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QE="gl_FragColor = linearToOutputTexel( gl_FragColor );",jE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r2=`#ifdef USE_ENVMAP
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
#endif`,s2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c2=`#ifdef USE_GRADIENTMAP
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
}`,u2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_2=`PhysicalMaterial material;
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
#endif`,y2=`uniform sampler2D dfgLUT;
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
}`,M2=`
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
#endif`,S2=`#if defined( RE_IndirectDiffuse )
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
#endif`,w2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I2=`#if defined( USE_POINTS_UV )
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
#endif`,N2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F2=`#if defined( USE_MORPHCOLORS )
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
#endif`,O2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`#ifdef USE_MORPHTARGETS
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
#endif`,k2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X2=`#ifdef USE_NORMALMAP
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
#endif`,q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oT=`float getShadowMask() {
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
}`,lT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cT=`#ifdef USE_SKINNING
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
#endif`,uT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hT=`#ifdef USE_SKINNING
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
#endif`,fT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gT=`#ifdef USE_TRANSMISSION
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
#endif`,vT=`#ifdef USE_TRANSMISSION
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
#endif`,xT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ST=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wT=`uniform sampler2D t2D;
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
}`,ET=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TT=`uniform float backgroundBlurriness;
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
}`,AT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RT=`#include <common>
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
}`,CT=`#if DEPTH_PACKING == 3200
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
}`,PT=`#define DISTANCE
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
}`,LT=`#define DISTANCE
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
}`,IT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DT=`uniform float scale;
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
}`,UT=`uniform vec3 diffuse;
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
}`,FT=`#include <common>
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
}`,OT=`uniform vec3 diffuse;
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
}`,zT=`#define LAMBERT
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
}`,kT=`#define LAMBERT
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
}`,BT=`#define MATCAP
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
}`,GT=`#define MATCAP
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
}`,HT=`#define NORMAL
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
}`,VT=`#define NORMAL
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
}`,WT=`#define PHONG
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
}`,XT=`#define PHONG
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
}`,qT=`#define STANDARD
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
}`,YT=`#define STANDARD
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
}`,$T=`#define TOON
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
}`,KT=`#define TOON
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
}`,ZT=`uniform float size;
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
}`,JT=`uniform vec3 diffuse;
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
}`,QT=`#include <common>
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
}`,jT=`uniform vec3 color;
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
}`,eA=`uniform float rotation;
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
}`,tA=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:wE,alphahash_pars_fragment:EE,alphamap_fragment:TE,alphamap_pars_fragment:AE,alphatest_fragment:bE,alphatest_pars_fragment:RE,aomap_fragment:CE,aomap_pars_fragment:PE,batching_pars_vertex:LE,batching_vertex:IE,begin_vertex:NE,beginnormal_vertex:DE,bsdfs:UE,iridescence_fragment:FE,bumpmap_pars_fragment:OE,clipping_planes_fragment:zE,clipping_planes_pars_fragment:kE,clipping_planes_pars_vertex:BE,clipping_planes_vertex:GE,color_fragment:HE,color_pars_fragment:VE,color_pars_vertex:WE,color_vertex:XE,common:qE,defaultnormal_vertex:YE,displacementmap_pars_vertex:$E,displacementmap_vertex:KE,emissivemap_fragment:ZE,emissivemap_pars_fragment:JE,colorspace_fragment:QE,colorspace_pars_fragment:jE,envmap_fragment:e2,envmap_common_pars_fragment:t2,envmap_pars_fragment:n2,envmap_pars_vertex:i2,envmap_physical_pars_fragment:p2,envmap_vertex:r2,fog_vertex:s2,fog_pars_vertex:a2,fog_fragment:o2,fog_pars_fragment:l2,gradientmap_pars_fragment:c2,lightmap_pars_fragment:u2,lights_lambert_fragment:h2,lights_lambert_pars_fragment:f2,lights_pars_begin:d2,lights_toon_fragment:m2,lights_toon_pars_fragment:g2,lights_phong_fragment:v2,lights_phong_pars_fragment:x2,lights_physical_fragment:_2,lights_physical_pars_fragment:y2,lights_fragment_begin:M2,lights_fragment_maps:S2,lights_fragment_end:w2,lightprobes_pars_fragment:E2,logdepthbuf_fragment:T2,logdepthbuf_pars_fragment:A2,logdepthbuf_pars_vertex:b2,logdepthbuf_vertex:R2,map_fragment:C2,map_pars_fragment:P2,map_particle_fragment:L2,map_particle_pars_fragment:I2,metalnessmap_fragment:N2,metalnessmap_pars_fragment:D2,morphinstance_vertex:U2,morphcolor_vertex:F2,morphnormal_vertex:O2,morphtarget_pars_vertex:z2,morphtarget_vertex:k2,normal_fragment_begin:B2,normal_fragment_maps:G2,normal_pars_fragment:H2,normal_pars_vertex:V2,normal_vertex:W2,normalmap_pars_fragment:X2,clearcoat_normal_fragment_begin:q2,clearcoat_normal_fragment_maps:Y2,clearcoat_pars_fragment:$2,iridescence_pars_fragment:K2,opaque_fragment:Z2,packing:J2,premultiplied_alpha_fragment:Q2,project_vertex:j2,dithering_fragment:eT,dithering_pars_fragment:tT,roughnessmap_fragment:nT,roughnessmap_pars_fragment:iT,shadowmap_pars_fragment:rT,shadowmap_pars_vertex:sT,shadowmap_vertex:aT,shadowmask_pars_fragment:oT,skinbase_vertex:lT,skinning_pars_vertex:cT,skinning_vertex:uT,skinnormal_vertex:hT,specularmap_fragment:fT,specularmap_pars_fragment:dT,tonemapping_fragment:pT,tonemapping_pars_fragment:mT,transmission_fragment:gT,transmission_pars_fragment:vT,uv_pars_fragment:xT,uv_pars_vertex:_T,uv_vertex:yT,worldpos_vertex:MT,background_vert:ST,background_frag:wT,backgroundCube_vert:ET,backgroundCube_frag:TT,cube_vert:AT,cube_frag:bT,depth_vert:RT,depth_frag:CT,distance_vert:PT,distance_frag:LT,equirect_vert:IT,equirect_frag:NT,linedashed_vert:DT,linedashed_frag:UT,meshbasic_vert:FT,meshbasic_frag:OT,meshlambert_vert:zT,meshlambert_frag:kT,meshmatcap_vert:BT,meshmatcap_frag:GT,meshnormal_vert:HT,meshnormal_frag:VT,meshphong_vert:WT,meshphong_frag:XT,meshphysical_vert:qT,meshphysical_frag:YT,meshtoon_vert:$T,meshtoon_frag:KT,points_vert:ZT,points_frag:JT,shadow_vert:QT,shadow_frag:jT,sprite_vert:eA,sprite_frag:tA},ke={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},qi={basic:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Nn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Nn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Nn([ke.points,ke.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Nn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Nn([ke.common,ke.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Nn([ke.sprite,ke.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Nn([ke.common,ke.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Nn([ke.lights,ke.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};qi.physical={uniforms:Nn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const fc={r:0,b:0,g:0},nA=new yt,Ay=new it;Ay.set(-1,0,0,0,1,0,0,0,1);function iA(n,e,t,i,r,s){const a=new Ke(0);let o=r===!0?0:1,l,c,u=null,f=0,h=null;function d(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const S=g.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(g){let y=!1;const S=d(g);S===null?v(a,o):S&&S.isColor&&(v(S,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(g,y){const S=d(y);S&&S.isCubeTexture?(c===void 0&&(c=new Mt(new Zt(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Oa(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nA.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ay),c.material.toneMapped=ft.getTransfer(S.colorSpace)!==Et,(u!==S||f!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Mt(new Fi(2,2),new Un({name:"BackgroundMaterial",uniforms:Oa(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(fc,_y(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,y,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,y=1){a.set(g),o=y,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,v(a,o)},render:m,addToRenderList:_,dispose:p}}function rA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(U,L,O,I,F){let G=!1;const P=f(U,I,O,L);s!==P&&(s=P,c(s.object)),G=d(U,I,O,F),G&&m(U,I,O,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(U,L,O,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function f(U,L,O,I){const F=I.wireframe===!0;let G=i[L.id];G===void 0&&(G={},i[L.id]=G);const P=U.isInstancedMesh===!0?U.id:0;let k=G[P];k===void 0&&(k={},G[P]=k);let z=k[O.id];z===void 0&&(z={},k[O.id]=z);let D=z[F];return D===void 0&&(D=h(l()),z[F]=D),D}function h(U){const L=[],O=[],I=[];for(let F=0;F<t;F++)L[F]=0,O[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:I,object:U,attributes:{},index:null}}function d(U,L,O,I){const F=s.attributes,G=L.attributes;let P=0;const k=O.getAttributes();for(const z in k)if(k[z].location>=0){const B=F[z];let Z=G[z];if(Z===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),B===void 0||B.attribute!==Z||Z&&B.data!==Z.data)return!0;P++}return s.attributesNum!==P||s.index!==I}function m(U,L,O,I){const F={},G=L.attributes;let P=0;const k=O.getAttributes();for(const z in k)if(k[z].location>=0){let B=G[z];B===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(B=U.instanceColor));const Z={};Z.attribute=B,B&&B.data&&(Z.data=B.data),F[z]=Z,P++}s.attributes=F,s.attributesNum=P,s.index=I}function _(){const U=s.newAttributes;for(let L=0,O=U.length;L<O;L++)U[L]=0}function v(U){p(U,0)}function p(U,L){const O=s.newAttributes,I=s.enabledAttributes,F=s.attributeDivisors;O[U]=1,I[U]===0&&(n.enableVertexAttribArray(U),I[U]=1),F[U]!==L&&(n.vertexAttribDivisor(U,L),F[U]=L)}function g(){const U=s.newAttributes,L=s.enabledAttributes;for(let O=0,I=L.length;O<I;O++)L[O]!==U[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function y(U,L,O,I,F,G,P){P===!0?n.vertexAttribIPointer(U,L,O,F,G):n.vertexAttribPointer(U,L,O,I,F,G)}function S(U,L,O,I){_();const F=I.attributes,G=O.getAttributes(),P=L.defaultAttributeValues;for(const k in G){const z=G[k];if(z.location>=0){let D=F[k];if(D===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(D=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(D=U.instanceColor)),D!==void 0){const B=D.normalized,Z=D.itemSize,ae=e.get(D);if(ae===void 0)continue;const K=ae.buffer,re=ae.type,ce=ae.bytesPerElement,fe=re===n.INT||re===n.UNSIGNED_INT||D.gpuType===em;if(D.isInterleavedBufferAttribute){const de=D.data,Le=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Qe=D.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Fe=0;Fe<z.locationSize;Fe++)p(z.location+Fe,de.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Fe=0;Fe<z.locationSize;Fe++)v(z.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Fe=0;Fe<z.locationSize;Fe++)y(z.location+Fe,Z/z.locationSize,re,B,Le*ce,(Qe+Z/z.locationSize*Fe)*ce,fe)}else{if(D.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)p(z.location+de,D.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let de=0;de<z.locationSize;de++)v(z.location+de);n.bindBuffer(n.ARRAY_BUFFER,K);for(let de=0;de<z.locationSize;de++)y(z.location+de,Z/z.locationSize,re,B,Z*ce,Z/z.locationSize*de*ce,fe)}}else if(P!==void 0){const B=P[k];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(z.location,B);break;case 3:n.vertexAttrib3fv(z.location,B);break;case 4:n.vertexAttrib4fv(z.location,B);break;default:n.vertexAttrib1fv(z.location,B)}}}}g()}function w(){b();for(const U in i){const L=i[U];for(const O in L){const I=L[O];for(const F in I){const G=I[F];for(const P in G)u(G[P].object),delete G[P];delete I[F]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const L=i[U.id];for(const O in L){const I=L[O];for(const F in I){const G=I[F];for(const P in G)u(G[P].object),delete G[P];delete I[F]}}delete i[U.id]}function x(U){for(const L in i){const O=i[L];for(const I in O){const F=O[I];if(F[U.id]===void 0)continue;const G=F[U.id];for(const P in G)u(G[P].object),delete G[P];delete F[U.id]}}}function M(U){for(const L in i){const O=i[L],I=U.isInstancedMesh===!0?U.id:0,F=O[I];if(F!==void 0){for(const G in F){const P=F[G];for(const k in P)u(P[k].object),delete P[k];delete F[G]}delete O[I],Object.keys(O).length===0&&delete i[L]}}}function b(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:b,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:g}}function sA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function aA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==$i&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Di&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:S,maxSamples:w,samples:E}}function oA(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ir,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,p=n.get(f);if(!r||m===null||m.length===0||s&&!v)s?u(null):c();else{const g=s?0:i,y=g*4;let S=p.clippingState||null;l.value=S,S=u(m,h,y,d);for(let w=0;w!==y;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,m){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=l.value,m!==!0||v===null){const p=d+_*4,g=h.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,S=d;y!==_;++y,S+=4)a.copy(f[y]).applyMatrix4(g,o),a.normal.toArray(v,S),v[S+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}class gm extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new oy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zt(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:Oa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:xs});s.uniforms.tEquirect.value=t;const a=new Mt(r,s),o=t.minFilter;return t.minFilter===zr&&(t.minFilter=$n),new $d(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Ng=256,lA=3,cA=20,by=256,Ry=16,uA=3,hA=new H,fA=new Ke;class ul{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $d(1,10,null),this._boxMesh=new Mt(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=hA}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(fA));const v=new $d(i,r,u);return v.position.copy(o),v.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ug(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ng,tw(e))}_fromTexture(e,t){e.mapping===Ia||e.mapping===tl?this._setSize(e.image.length===0?Ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Dg(e,!1,!1),i=Math.log2(e)-lA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ia||e.mapping===tl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ug()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dA(),this._integrationMaterial=pA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ry);for(let a=0;a<=i;a++){const o=ul.lodToRoughness(a,i);if(a>i-uA)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(by*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Dg(n,e,t){return new gm(n,{minFilter:zr,generateMipmaps:e,type:zn,colorSpace:pu,depthBuffer:t})}function vl(n,e,t){return new Un({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:An,blending:xs,depthTest:!1,depthWrite:!1})}function dA(){return vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${by}u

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
	`)}function pA(){return vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ry}},`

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
	`)}function mA(){return vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cA}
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
	`)}function Ug(){return vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fg(){return vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===xh||d===_h)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new gm(m.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,m=d===xh||d===_h,_=d===Ia||d===tl;if(m||_){let v=t.get(h);const p=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new ul(n)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const g=h.image;return m&&g&&g.height>0||_&&g&&l(g)?(i===null&&(i=new ul(n)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function o(h,d){return d===xh?h.mapping=Ia:d===_h&&(h.mapping=tl),h}function l(h){let d=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&d++;return d===m}function c(h){const d=h.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function vA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&wa("WebGLRenderer: "+i+" extension not supported."),r}}}function xA(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function f(m){const _=m.index,v=m.attributes.position;let p=0;if(v===void 0)return;const g=_!==null?_.array.length:v.array.length/3-1,y=v.count>=65535?ny:ty,S=new y(Math.ceil(g/3)*6,1),w=S.array;if(_!==null){const x=_.array;p=_.version;for(let M=0,b=0;M<g;M+=3){const C=x[M+0],U=x[M+1],L=x[M+2];w[b++]=C,w[b++]=U,w[b++]=U,w[b++]=L,w[b++]=L,w[b++]=C}}else{p=v.version;for(let x=0,M=0;x<g;x+=3){const b=x+0,C=x+1,U=x+2;w[M++]=b,w[M++]=C,w[M++]=C,w[M++]=U,w[M++]=U,w[M++]=b}}S.version=p;const E=s.get(m);E&&e.remove(E),s.set(m,S)}function h(m){const _=s.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&f(m)}else f(m);return s.get(m)}function d(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function _A(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let _=0;for(let v=0;v<d;v++)_+=h[v];t.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function MA(n,e,t){const i=new WeakMap,r=new Gt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let C=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var d=C;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),v===!0&&(S=3);let w=o.attributes.position.count*S,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const x=new Float32Array(w*E*4*f),M=new Q_(x,w,E,f);M.type=Di,M.needsUpdate=!0;const b=S*4;for(let U=0;U<f;U++){const L=p[U],O=g[U],I=y[U],F=w*E*4*U;for(let G=0;G<L.count;G++){const P=G*b;m===!0&&(r.fromBufferAttribute(L,G),x[F+P+0]=r.x,x[F+P+1]=r.y,x[F+P+2]=r.z,x[F+P+3]=0),_===!0&&(r.fromBufferAttribute(O,G),x[F+P+4]=r.x,x[F+P+5]=r.y,x[F+P+6]=r.z,x[F+P+7]=0),v===!0&&(r.fromBufferAttribute(I,G),x[F+P+8]=r.x,x[F+P+9]=r.y,x[F+P+10]=r.z,x[F+P+11]=I.itemSize===4?r.w:1)}}h={count:f,texture:M,size:new _e(w,E)},i.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function SA(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const wA={[$p]:"LINEAR_TONE_MAPPING",[Kp]:"REINHARD_TONE_MAPPING",[Zp]:"CINEON_TONE_MAPPING",[Gu]:"ACES_FILMIC_TONE_MAPPING",[Qp]:"AGX_TONE_MAPPING",[jp]:"NEUTRAL_TONE_MAPPING",[Jp]:"CUSTOM_TONE_MAPPING"};function EA(n,e,t,i,r,s){const a=new kn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ft;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));const f=new yy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Mt(u,f),d=new mm(-1,1,1,-1,0,1);let m=null,_=null,v=!1,p,g=null,y=[],S=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<y.length;x++){const M=y[x];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){y=w,S=y.length>0&&y[0].isRenderPass===!0;const E=a.width,x=a.height;y.length>0&&o===null&&(o=new kn(E,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new kn(E,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(b=>b.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ua(E,x),s===!0&&(c.format=kr,c.type=Na)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let b=0;b<y.length;b++){const C=y[b];C.setSize&&C.setSize(E,x),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===fr&&y.length===0)return!1;if(g=E,E!==null){const x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=fr,!0},this.hasRenderPass=function(){return S},this.end=function(w,E){w.toneMapping=p,v=!0;let x=a,M=o;for(let b=0;b<y.length;b++){const C=y[b];C.enabled!==!1&&(C.render(w,M,x,E),C.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,f.defines={},ft.getTransfer(m)===Et&&(f.defines.SRGB_TRANSFER="");const b=wA[_];b&&(f.defines[b]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(g),w.render(h,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const Cy=new bn,Py=new Ua(1,1),Ly=new ly(1),Iy=new Q_,Ny=new ow,Dy=new oy,Og=[],zg=[],kg=new Float32Array(16),Bg=new Float32Array(9),Gg=new Float32Array(4);function Va(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Og[r];if(s===void 0&&(s=new Float32Array(r),Og[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wu(n,e){let t=zg[e];t===void 0&&(t=new Int32Array(e),zg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function TA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function AA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function bA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function RA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function CA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Gg.set(i),n.uniformMatrix2fv(this.addr,!1,Gg),tn(t,i)}}function PA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Bg.set(i),n.uniformMatrix3fv(this.addr,!1,Bg),tn(t,i)}}function LA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;kg.set(i),n.uniformMatrix4fv(this.addr,!1,kg),tn(t,i)}}function IA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function NA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function DA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function UA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function FA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function OA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function zA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function kA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Xu(n){return n.version===0&&(n.compareFunction=Y_,n.needsUpdate=!0),n}function BA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Xu(Py):s=Cy,t.setTexture2D(e||s,r)}function GA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ny,r)}function HA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Xu(Ly):s=Dy,t.setTextureCube(e||s,r)}function VA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Iy,r)}function WA(n){switch(n){case 5126:return TA;case 35664:return AA;case 35665:return bA;case 35666:return RA;case 35674:return CA;case 35675:return PA;case 35676:return LA;case 5124:case 35670:return IA;case 35667:case 35671:return NA;case 35668:case 35672:return DA;case 35669:case 35673:return UA;case 5125:return FA;case 36294:return OA;case 36295:return zA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return BA;case 35679:case 36299:case 36307:return GA;case 35680:case 36300:case 36308:case 36293:return HA;case 36289:case 36303:case 36311:case 36292:return VA}}function XA(n,e){n.uniform1fv(this.addr,e)}function qA(n,e){const t=Va(e,this.size,2);n.uniform2fv(this.addr,t)}function YA(n,e){const t=Va(e,this.size,3);n.uniform3fv(this.addr,t)}function $A(n,e){const t=Va(e,this.size,4);n.uniform4fv(this.addr,t)}function KA(n,e){const t=Va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ZA(n,e){const t=Va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function JA(n,e){const t=Va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function QA(n,e){n.uniform1iv(this.addr,e)}function jA(n,e){n.uniform2iv(this.addr,e)}function eb(n,e){n.uniform3iv(this.addr,e)}function tb(n,e){n.uniform4iv(this.addr,e)}function nb(n,e){n.uniform1uiv(this.addr,e)}function ib(n,e){n.uniform2uiv(this.addr,e)}function rb(n,e){n.uniform3uiv(this.addr,e)}function sb(n,e){n.uniform4uiv(this.addr,e)}function ab(n,e,t){const i=this.cache,r=e.length,s=Wu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xu(Py):a=Cy;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function ob(n,e,t){const i=this.cache,r=e.length,s=Wu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ny,s[a])}function lb(n,e,t){const i=this.cache,r=e.length,s=Wu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xu(Ly):a=Dy;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function cb(n,e,t){const i=this.cache,r=e.length,s=Wu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Iy,s[a])}function ub(n){switch(n){case 5126:return XA;case 35664:return qA;case 35665:return YA;case 35666:return $A;case 35674:return KA;case 35675:return ZA;case 35676:return JA;case 5124:case 35670:return QA;case 35667:case 35671:return jA;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return rb;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}class hb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=WA(t.type)}}class fb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}}class db{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Zh=/(\w+)(\])?(\[|\.)?/g;function Hg(n,e){n.seq.push(e),n.map[e.id]=e}function pb(n,e,t){const i=n.name,r=i.length;for(Zh.lastIndex=0;;){const s=Zh.exec(i),a=Zh.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Hg(t,c===void 0?new hb(o,n,e):new fb(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new db(o),Hg(t,f)),t=f}}}class Bc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);pb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Vg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const mb=37297;let gb=0;function vb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Wg=new it;function xb(n){ft._getMatrix(Wg,ft.workingColorSpace,n);const e=`mat3( ${Wg.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case mu:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+vb(n.getShaderSource(e),o)}else return s}function _b(n,e){const t=xb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yb={[$p]:"Linear",[Kp]:"Reinhard",[Zp]:"Cineon",[Gu]:"ACESFilmic",[Qp]:"AgX",[jp]:"Neutral",[Jp]:"Custom"};function Mb(n,e){const t=yb[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dc=new H;function Sb(){ft.getLuminanceCoefficients(dc);const n=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function Eb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Mo(n){return n!==""}function qg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(n){return n.replace(Ab,bb)}function bb(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kd(t)}const Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $g(n){return n.replace(Rb,Cb)}function Cb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kg(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Pb={[Uc]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function Lb(n){return Pb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ib={[tl]:"ENVMAP_MODE_REFRACTION"};function Nb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ib[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Db={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[kS]:"ENVMAP_BLENDING_MIX",[BS]:"ENVMAP_BLENDING_ADD"};function Ub(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Db[n.combine]||"ENVMAP_BLENDING_NONE"}function Fb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Lb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nb(t),f=Ub(t),h=wb(t),d=Eb(s),m=r.createProgram();let _,v,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),v.length>0&&(v+=`
`)):(_=[Kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),v=[Kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?st.tonemapping_pars_fragment:"",t.toneMapping!==fr?Mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,_b("linearToOutputTexel",t.outputColorSpace),Sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),a=Kd(a),a=qg(a,t),a=Yg(a,t),o=Kd(o),o=qg(o,t),o=Yg(o,t),a=$g(a),o=$g(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===V0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===V0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=p+_+a,y=p+v+o,S=Vg(r,r.VERTEX_SHADER,g),w=Vg(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,w),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(C){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(m)||"",L=r.getShaderInfoLog(S)||"",O=r.getShaderInfoLog(w)||"",I=U.trim(),F=L.trim(),G=O.trim();let P=!0,k=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,w);else{const z=Xg(r,S,"vertex"),D=Xg(r,w,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+z+`
`+D)}else I!==""?tt("WebGLProgram: Program Info Log:",I):(F===""||G==="")&&(k=!1);k&&(C.diagnostics={runnable:P,programLog:I,vertexShader:{log:F,prefix:_},fragmentShader:{log:G,prefix:v}})}r.deleteShader(S),r.deleteShader(w),x=new Bc(r,m),M=Tb(r,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(m,mb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}let Ob=0;class zb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new kb(e),t.set(e,i)),i}}class kb{constructor(e){this.id=Ob++,this.code=e,this.usedTimes=0}}function Bb(n){return n===Rs||n===fu||n===du}function Gb(n,e,t,i,r,s){const a=new j_,o=new zb,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,b,C,U,L){const O=C.fog,I=U.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||F,G),k=h[x.type];let z=i.precision;x.precision!==null&&(z=i.getMaxPrecision(x.precision),z!==x.precision&&tt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));const D=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,B=D!==void 0?D.length:0;let Z=0;I.morphAttributes.position!==void 0&&(Z=1),I.morphAttributes.normal!==void 0&&(Z=2),I.morphAttributes.color!==void 0&&(Z=3);let ae,K,re,ce;if(k){const ye=qi[k];ae=ye.vertexShader,K=ye.fragmentShader}else{ae=x.vertexShader,K=x.fragmentShader;const ye=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,ye,nt),re=ye.id,ce=nt.id}const fe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Le=U.isInstancedMesh===!0,Qe=U.isBatchedMesh===!0,Fe=!!x.map,qe=!!x.matcap,We=!!P,ne=We&&P.isPMREMTexture===!0,Me=!!x.aoMap,ge=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,Re=!!x.normalMap,Ze=!!x.displacementMap,Ge=!!x.emissiveMap,he=!!x.metalnessMap,pe=!!x.roughnessMap,Ne=x.anisotropy>0,V=x.clearcoat>0,Ee=x.diffuseRoughness>0,$=x.dispersion>0,et=x.retroreflectivity>0,Se=x.iridescence>0,dt=x.sheen>0,He=x.transmission>0,je=Ne&&!!x.anisotropyMap,N=V&&!!x.clearcoatMap,T=V&&!!x.clearcoatNormalMap,J=V&&!!x.clearcoatRoughnessMap,me=Ee&&!!x.diffuseRoughnessMap,ue=Se&&!!x.iridescenceMap,Ce=Se&&!!x.iridescenceThicknessMap,Te=dt&&!!x.sheenColorMap,se=dt&&!!x.sheenRoughnessMap,le=!!x.specularMap,Ae=!!x.specularColorMap,W=!!x.specularIntensityMap,oe=He&&!!x.transmissionMap,ie=He&&!!x.thicknessMap,Pe=!!x.gradientMap,we=!!x.alphaMap,R=x.alphaTest>0,X=!!x.alphaHash,ee=!!x.extensions;let q=fr;x.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(q=n.toneMapping);const ve=ne?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ie={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:ae,fragmentShader:K,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Qe,batchingColor:Qe&&U._colorsTexture!==null,instancing:Le,instancingColor:Le&&U.instanceColor!==null,instancingMorph:Le&&U.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:qe,envMap:We,envMapMode:We&&P.mapping,envMapPMREM:ne,envMapMaxLod:ne?ve.length-1:null,envMapSize:ne?ve[0].width:null,aoMap:Me,lightMap:ge,bumpMap:xe,normalMap:Re,displacementMap:Ze,emissiveMap:Ge,normalMapObjectSpace:Re&&x.normalMapType===VS,normalMapTangentSpace:Re&&x.normalMapType===Da,packedNormalMap:Re&&x.normalMapType===Da&&Bb(x.normalMap.format),metalnessMap:he,roughnessMap:pe,anisotropy:Ne,anisotropyMap:je,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:Ee,diffuseRoughnessMap:me,dispersion:$,retroreflection:et,iridescence:Se,iridescenceMap:ue,iridescenceThicknessMap:Ce,sheen:dt,sheenColorMap:Te,sheenRoughnessMap:se,specularMap:le,specularColorMap:Ae,specularIntensityMap:W,transmission:He,transmissionMap:oe,thicknessMap:ie,gradientMap:Pe,opaque:x.transparent===!1&&x.blending===No&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:R,alphaHash:X,combine:x.combine,mapUv:Fe&&d(x.map.channel),aoMapUv:Me&&d(x.aoMap.channel),lightMapUv:ge&&d(x.lightMap.channel),bumpMapUv:xe&&d(x.bumpMap.channel),normalMapUv:Re&&d(x.normalMap.channel),displacementMapUv:Ze&&d(x.displacementMap.channel),emissiveMapUv:Ge&&d(x.emissiveMap.channel),metalnessMapUv:he&&d(x.metalnessMap.channel),roughnessMapUv:pe&&d(x.roughnessMap.channel),anisotropyMapUv:je&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(x.sheenRoughnessMap.channel),specularMapUv:le&&d(x.specularMap.channel),specularColorMapUv:Ae&&d(x.specularColorMap.channel),specularIntensityMapUv:W&&d(x.specularIntensityMap.channel),transmissionMapUv:oe&&d(x.transmissionMap.channel),thicknessMapUv:ie&&d(x.thicknessMap.channel),alphaMapUv:we&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Re||Ne),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Fe||we),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xn,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function _(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const b in x.defines)M.push(b),M.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(v(M,x),p(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function v(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function g(x){const M=h[x.type];let b;if(M){const C=qi[M];b=cl.clone(C.uniforms)}else b=x.uniforms;return b}function y(x,M){let b=u.get(M);return b!==void 0?++b.usedTimes:(b=new Fb(n,M,x,r),c.push(b),u.set(M,b)),b}function S(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:g,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function Hb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Vb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,_,v,p){let g=n[e];return g===void 0?(g={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:v,group:p},n[e]=g):(g.id=h.id,g.object=h,g.geometry=d,g.material=m,g.materialVariant=a(h),g.groupOrder=_,g.renderOrder=h.renderOrder,g.z=v,g.group=p),e++,g}function l(h,d,m,_,v,p,g){g.reversedDepth===!0&&(v=-v);const y=o(h,d,m,_,v,p);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(h,d,m,_,v,p){const g=o(h,d,m,_,v,p);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function u(h,d){t.length>1&&t.sort(h||Vb),i.length>1&&i.sort(d||Zg),r.length>1&&r.sort(d||Zg)}function f(){for(let h=e,d=n.length;h<d;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function Wb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Jg,n.set(i,[a])):r>=s.length?(a=new Jg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ke};break;case"SpotLight":t={position:new H,direction:new H,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function qb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Yb=0;function $b(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kb(n){const e=new Xb,t=qb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const r=new H,s=new yt,a=new yt;function o(c){let u=0,f=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,m=0,_=0,v=0,p=0,g=0,y=0,S=0,w=0,E=0,x=0,M=0,b=0,C=0;c.sort($b);for(let L=0,O=c.length;L<O;L++){const I=c[L],F=I.color,G=I.intensity,P=I.distance;let k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Rs?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*G,f+=F.g*G,h+=F.b*G;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],G);C++}else if(I.isSunLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[m]=B,i.sunShadowMap[m]=k;const Z=D.getViewportCount();for(let ae=0;ae<Z;ae++)i.sunShadowMatrix[_+ae]=D.getMatrix(ae),i.sunShadowCascade[_+ae]=D._cascadeData[ae];_+=Z,m++}i.sun[d]=z,d++}else if(I.isDirectionalLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,i.directionalShadow[v]=B,i.directionalShadowMap[v]=k,i.directionalShadowMatrix[v]=I.shadow.matrix,w++}i.directional[v]=z,v++}else if(I.isSpotLight){const z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(F).multiplyScalar(G),z.distance=P,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[g]=z;const D=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,D.updateMatrices(I),I.castShadow&&b++),i.spotLightMatrix[g]=D.matrix,I.castShadow){const B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=k,x++}g++}else if(I.isRectAreaLight){const z=e.get(I);z.color.copy(F).multiplyScalar(G),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=z,y++}else if(I.isPointLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,B.shadowCameraNear=D.camera.near,B.shadowCameraFar=D.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=I.shadow.matrix,E++}i.point[p]=z,p++}else if(I.isHemisphereLight){const z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(G),z.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[S]=z,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const U=i.hash;(U.sunLength!==d||U.directionalLength!==v||U.pointLength!==p||U.spotLength!==g||U.rectAreaLength!==y||U.hemiLength!==S||U.numSunShadows!==m||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==M||U.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=p,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=C,U.sunLength=d,U.directionalLength=v,U.pointLength=p,U.spotLength=g,U.rectAreaLength=y,U.hemiLength=S,U.numSunShadows=m,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=M,U.numLightProbes=C,i.version=Yb++)}function l(c,u){let f=0,h=0,d=0,m=0,_=0,v=0;const p=u.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const S=c[g];if(S.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),f++}else if(S.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),h++}else if(S.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Qg(n){const e=new Kb(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zb(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Qg(n),e.set(r,[o])):s>=a.length?(o=new Qg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jb=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],eR=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],jg=new yt,uo=new H,Jh=new H;function tR(n,e,t){let i=new sl;const r=new _e,s=new _e,a=new Gt,o=new pE,l=new mE,c={},u=t.maxTextureSize,f={[bs]:An,[An]:bs,[Xn]:Xn},h=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Jb,fragmentShader:Qb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ft;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Mt(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(E,x,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===U_&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uc);const b=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),L=n.state;L.setBlending(xs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const O=p!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=E.length;I<F;I++){const G=E[I],P=G.shadow;if(P===void 0){tt("WebGLShadowMap:",G,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);const k=P.getFrameExtents();r.multiply(k),s.copy(P.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,P.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,P.mapSize.y=s.y));const z=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=z,P.map===null||O===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===_o){if(G.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new kn(r.x,r.y,{format:Rs,type:zn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),P.map.texture.name=G.name+".shadowMap",P.map.depthTexture=new Ua(r.x,r.y,Di),P.map.depthTexture.name=G.name+".shadowMapDepth",P.map.depthTexture.format=Zr,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=dn,P.map.depthTexture.magFilter=dn}else G.isPointLight?(P.map=new gm(r.x),P.map.depthTexture=new ly(r.x,Qi)):(P.map=new kn(r.x,r.y),P.map.depthTexture=new Ua(r.x,r.y,Qi)),P.map.depthTexture.name=G.name+".shadowMap",P.map.depthTexture.format=Zr,this.type===Uc?(P.map.depthTexture.compareFunction=z?q_:X_,P.map.depthTexture.minFilter=$n,P.map.depthTexture.magFilter=$n):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=dn,P.map.depthTexture.magFilter=dn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==r.x||P.map.height!==r.y)&&P.map.setSize(r.x,r.y);const D=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();G.isPointLight!==!0&&P.updateMatrices(G,M);const B=P.camera.layers.mask&4294967294?P.camera.layers:M.layers;for(let Z=0;Z<D;Z++){const ae=P.getCamera(Z);if(G.isPointLight){const K=P.camera,re=P.matrix,ce=G.distance||K.far;ce!==K.far&&(K.far=ce,K.updateProjectionMatrix()),uo.setFromMatrixPosition(G.matrixWorld),K.position.copy(uo),Jh.copy(K.position),Jh.add(jb[Z]),K.up.copy(eR[Z]),K.lookAt(Jh),K.updateMatrixWorld(),re.makeTranslation(-uo.x,-uo.y,-uo.z),jg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),P._frustum.setFromProjectionMatrix(jg,K.coordinateSystem,K.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(P.map),n.clear());const K=P.getViewport(Z);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),L.viewport(a)}i=P.getFrustum(Z),S(x,M,ae,G,B,this.type)}P.isPointLightShadow!==!0&&this.type===_o&&g(P,M),P.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(b,C,U)};function g(E,x){const M=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new kn(r.x,r.y,{format:Rs,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,M,h,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,M,d,_,null)}function y(E,x,M,b){let C=null;const U=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const L=C.uuid,O=x.uuid;let I=c[L];I===void 0&&(I={},c[L]=I);let F=I[O];F===void 0&&(F=C.clone(),I[O]=F,x.addEventListener("dispose",w)),C=F}if(C.visible=x.visible,C.wireframe=x.wireframe,b===_o?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const L=n.properties.get(C);L.light=M}return C}function S(E,x,M,b,C,U){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===_o)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const I=e.update(E),F=E.material;if(Array.isArray(F)){const G=I.groups;for(let P=0,k=G.length;P<k;P++){const z=G[P],D=F[z.materialIndex];if(D&&D.visible){const B=y(E,D,b,U);E.onBeforeShadow(n,E,x,M,I,B,z),n.renderBufferDirect(M,null,I,B,E,z),E.onAfterShadow(n,E,x,M,I,B,z)}}}else if(F.visible){const G=y(E,F,b,U);E.onBeforeShadow(n,E,x,M,I,G,null),n.renderBufferDirect(M,null,I,G,E,null),E.onAfterShadow(n,E,x,M,I,G,null)}}const O=E.children;for(let I=0,F=O.length;I<F;I++)S(O[I],x,M,b,C,U)}function w(E){E.target.removeEventListener("dispose",w);for(const M in c){const b=c[M],C=E.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}function nR(n,e){function t(){let W=!1;const oe=new Gt;let ie=null;const Pe=new Gt(0,0,0,0);return{setMask:function(we){ie!==we&&!W&&(n.colorMask(we,we,we,we),ie=we)},setLocked:function(we){W=we},setClear:function(we,R,X,ee,q){q===!0&&(we*=ee,R*=ee,X*=ee),oe.set(we,R,X,ee),Pe.equals(oe)===!1&&(n.clearColor(we,R,X,ee),Pe.copy(oe))},reset:function(){W=!1,ie=null,Pe.set(-1,0,0,0)}}}function i(){let W=!1,oe=!1,ie=null,Pe=null,we=null;return{setReversed:function(R){if(oe!==R){const X=e.get("EXT_clip_control");R?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),oe=R;const ee=we;we=null,this.setClear(ee)}},getReversed:function(){return oe},setTest:function(R){R?de(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(R){ie!==R&&!W&&(n.depthMask(R),ie=R)},setFunc:function(R){if(oe&&(R=jS[R]),Pe!==R){switch(R){case rd:n.depthFunc(n.NEVER);break;case sd:n.depthFunc(n.ALWAYS);break;case ad:n.depthFunc(n.LESS);break;case el:n.depthFunc(n.LEQUAL);break;case od:n.depthFunc(n.EQUAL);break;case ld:n.depthFunc(n.GEQUAL);break;case cd:n.depthFunc(n.GREATER);break;case ud:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=R}},setLocked:function(R){W=R},setClear:function(R){we!==R&&(we=R,oe&&(R=1-R),n.clearDepth(R))},reset:function(){W=!1,ie=null,Pe=null,we=null,oe=!1}}}function r(){let W=!1,oe=null,ie=null,Pe=null,we=null,R=null,X=null,ee=null,q=null;return{setTest:function(ve){W||(ve?de(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(ve){oe!==ve&&!W&&(n.stencilMask(ve),oe=ve)},setFunc:function(ve,Ie,ye){(ie!==ve||Pe!==Ie||we!==ye)&&(n.stencilFunc(ve,Ie,ye),ie=ve,Pe=Ie,we=ye)},setOp:function(ve,Ie,ye){(R!==ve||X!==Ie||ee!==ye)&&(n.stencilOp(ve,Ie,ye),R=ve,X=Ie,ee=ye)},setLocked:function(ve){W=ve},setClear:function(ve){q!==ve&&(n.clearStencil(ve),q=ve)},reset:function(){W=!1,oe=null,ie=null,Pe=null,we=null,R=null,X=null,ee=null,q=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},f={},h={},d=new WeakMap,m=[],_=null,v=!1,p=null,g=null,y=null,S=null,w=null,E=null,x=null,M=new Ke(0,0,0),b=0,C=!1,U=null,L=null,O=null,I=null,F=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,k=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=k>=2);let D=null,B={};const Z=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),K=new Gt().fromArray(Z),re=new Gt().fromArray(ae);function ce(W,oe,ie,Pe){const we=new Uint8Array(4),R=n.createTexture();n.bindTexture(W,R),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<ie;X++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(oe+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return R}const fe={};fe[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(el),xe(!1),Re(B0),de(n.CULL_FACE),Me(xs);function de(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function Le(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function Qe(W,oe){return h[W]!==oe?(n.bindFramebuffer(W,oe),h[W]=oe,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Fe(W,oe){let ie=m,Pe=!1;if(W){ie=d.get(oe),ie===void 0&&(ie=[],d.set(oe,ie));const we=W.textures;if(ie.length!==we.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let R=0,X=we.length;R<X;R++)ie[R]=n.COLOR_ATTACHMENT0+R;ie.length=we.length,Pe=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ie)}function qe(W){return _!==W?(n.useProgram(W),_=W,!0):!1}const We={[na]:n.FUNC_ADD,[SS]:n.FUNC_SUBTRACT,[wS]:n.FUNC_REVERSE_SUBTRACT};We[ES]=n.MIN,We[TS]=n.MAX;const ne={[AS]:n.ZERO,[bS]:n.ONE,[RS]:n.SRC_COLOR,[F_]:n.SRC_ALPHA,[DS]:n.SRC_ALPHA_SATURATE,[IS]:n.DST_COLOR,[PS]:n.DST_ALPHA,[CS]:n.ONE_MINUS_SRC_COLOR,[O_]:n.ONE_MINUS_SRC_ALPHA,[NS]:n.ONE_MINUS_DST_COLOR,[LS]:n.ONE_MINUS_DST_ALPHA,[US]:n.CONSTANT_COLOR,[FS]:n.ONE_MINUS_CONSTANT_COLOR,[OS]:n.CONSTANT_ALPHA,[zS]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(W,oe,ie,Pe,we,R,X,ee,q,ve){if(W===xs){v===!0&&(Le(n.BLEND),v=!1);return}if(v===!1&&(de(n.BLEND),v=!0),W!==MS){if(W!==p||ve!==C){if((g!==na||w!==na)&&(n.blendEquation(n.FUNC_ADD),g=na,w=na),ve)switch(W){case No:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFunc(n.ONE,n.ONE);break;case G0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case H0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",W);break}else switch(W){case No:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case G0:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case H0:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",W);break}y=null,S=null,E=null,x=null,M.set(0,0,0),b=0,p=W,C=ve}return}we=we||oe,R=R||ie,X=X||Pe,(oe!==g||we!==w)&&(n.blendEquationSeparate(We[oe],We[we]),g=oe,w=we),(ie!==y||Pe!==S||R!==E||X!==x)&&(n.blendFuncSeparate(ne[ie],ne[Pe],ne[R],ne[X]),y=ie,S=Pe,E=R,x=X),(ee.equals(M)===!1||q!==b)&&(n.blendColor(ee.r,ee.g,ee.b,q),M.copy(ee),b=q),p=W,C=!1}function ge(W,oe){W.side===Xn?Le(n.CULL_FACE):de(n.CULL_FACE);let ie=W.side===An;oe&&(ie=!ie),xe(ie),W.blending===No&&W.transparent===!1?Me(xs):Me(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);const Pe=W.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ge(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(W){U!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),U=W)}function Re(W){W!==_S?(de(n.CULL_FACE),W!==L&&(W===B0?n.cullFace(n.BACK):W===yS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),L=W}function Ze(W){W!==O&&(P&&n.lineWidth(W),O=W)}function Ge(W,oe,ie){W?(de(n.POLYGON_OFFSET_FILL),(I!==oe||F!==ie)&&(I=oe,F=ie,a.getReversed()&&(oe=-oe,ie=-ie),n.polygonOffset(oe,ie))):Le(n.POLYGON_OFFSET_FILL)}function he(W){W?de(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function pe(W){W===void 0&&(W=n.TEXTURE0+G-1),D!==W&&(n.activeTexture(W),D=W)}function Ne(W,oe,ie){ie===void 0&&(D===null?ie=n.TEXTURE0+G-1:ie=D);let Pe=B[ie];Pe===void 0&&(Pe={type:void 0,texture:void 0},B[ie]=Pe),(Pe.type!==W||Pe.texture!==oe)&&(D!==ie&&(n.activeTexture(ie),D=ie),n.bindTexture(W,oe||fe[W]),Pe.type=W,Pe.texture=oe)}function V(){const W=B[D];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(W){xt("WebGLState:",W)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(W){xt("WebGLState:",W)}}function et(){try{n.texSubImage2D(...arguments)}catch(W){xt("WebGLState:",W)}}function Se(){try{n.texSubImage3D(...arguments)}catch(W){xt("WebGLState:",W)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){xt("WebGLState:",W)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(W){xt("WebGLState:",W)}}function je(){try{n.texStorage2D(...arguments)}catch(W){xt("WebGLState:",W)}}function N(){try{n.texStorage3D(...arguments)}catch(W){xt("WebGLState:",W)}}function T(){try{n.texImage2D(...arguments)}catch(W){xt("WebGLState:",W)}}function J(){try{n.texImage3D(...arguments)}catch(W){xt("WebGLState:",W)}}function me(W){return f[W]!==void 0?f[W]:n.getParameter(W)}function ue(W,oe){f[W]!==oe&&(n.pixelStorei(W,oe),f[W]=oe)}function Ce(W){K.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),K.copy(W))}function Te(W){re.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),re.copy(W))}function se(W,oe){let ie=c.get(oe);ie===void 0&&(ie=new WeakMap,c.set(oe,ie));let Pe=ie.get(W);Pe===void 0&&(Pe=n.getUniformBlockIndex(oe,W.name),n.uniformBlockBinding(oe,Pe,Pe),ie.set(W,Pe))}function le(W,oe,ie){const we=c.get(oe).get(W);l[we]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,ie),l[we]=ie)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},D=null,B={},h={},l={},d=new WeakMap,m=[],_=null,v=!1,p=null,g=null,y=null,S=null,w=null,E=null,x=null,M=new Ke(0,0,0),b=0,C=!1,U=null,L=null,O=null,I=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Le,bindFramebuffer:Qe,drawBuffers:Fe,useProgram:qe,setBlending:Me,setMaterial:ge,setFlipSided:xe,setCullFace:Re,setLineWidth:Ze,setPolygonOffset:Ge,setScissorTest:he,activeTexture:pe,bindTexture:Ne,unbindTexture:V,compressedTexImage2D:Ee,compressedTexImage3D:$,texImage2D:T,texImage3D:J,pixelStorei:ue,getParameter:me,updateUBOMapping:se,uniformBlockBinding:le,texStorage2D:je,texStorage3D:N,texSubImage2D:et,texSubImage3D:Se,compressedTexSubImage2D:dt,compressedTexSubImage3D:He,scissor:Ce,viewport:Te,reset:Ae}}function iR(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,f=new Set;let h;const d=new WeakMap,m=new Set,_=new FinalizationRegistry(N=>m.delete(N));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,T){return v?new OffscreenCanvas(N,T):gu("canvas")}function g(N,T,J){let me=1;const ue=je(N);if((ue.width>J||ue.height>J)&&(me=J/Math.max(ue.width,ue.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Ce=Math.floor(me*ue.width),Te=Math.floor(me*ue.height);h===void 0&&(h=p(Ce,Te));const se=T?p(Ce,Te):h;return se.width=Ce,se.height=Te,se.getContext("2d").drawImage(N,0,0,Ce,Te),tt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ce+"x"+Te+")."),se}else return"data"in N&&tt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){n.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(N,T,J,me,ue,Ce=!1){if(N!==null){if(n[N]!==void 0)return n[N];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Te;me&&(Te=e.get("EXT_texture_norm16"),Te||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===n.RED&&(J===n.FLOAT&&(se=n.R32F),J===n.HALF_FLOAT&&(se=n.R16F),J===n.UNSIGNED_BYTE&&(se=n.R8),J===n.UNSIGNED_SHORT&&Te&&(se=Te.R16_EXT),J===n.SHORT&&Te&&(se=Te.R16_SNORM_EXT)),T===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.R8UI),J===n.UNSIGNED_SHORT&&(se=n.R16UI),J===n.UNSIGNED_INT&&(se=n.R32UI),J===n.BYTE&&(se=n.R8I),J===n.SHORT&&(se=n.R16I),J===n.INT&&(se=n.R32I)),T===n.RG&&(J===n.FLOAT&&(se=n.RG32F),J===n.HALF_FLOAT&&(se=n.RG16F),J===n.UNSIGNED_BYTE&&(se=n.RG8),J===n.UNSIGNED_SHORT&&Te&&(se=Te.RG16_EXT),J===n.SHORT&&Te&&(se=Te.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RG8UI),J===n.UNSIGNED_SHORT&&(se=n.RG16UI),J===n.UNSIGNED_INT&&(se=n.RG32UI),J===n.BYTE&&(se=n.RG8I),J===n.SHORT&&(se=n.RG16I),J===n.INT&&(se=n.RG32I)),T===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGB8UI),J===n.UNSIGNED_SHORT&&(se=n.RGB16UI),J===n.UNSIGNED_INT&&(se=n.RGB32UI),J===n.BYTE&&(se=n.RGB8I),J===n.SHORT&&(se=n.RGB16I),J===n.INT&&(se=n.RGB32I)),T===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),J===n.UNSIGNED_INT&&(se=n.RGBA32UI),J===n.BYTE&&(se=n.RGBA8I),J===n.SHORT&&(se=n.RGBA16I),J===n.INT&&(se=n.RGBA32I)),T===n.RGB&&(J===n.UNSIGNED_SHORT&&Te&&(se=Te.RGB16_EXT),J===n.SHORT&&Te&&(se=Te.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),T===n.RGBA){const le=Ce?mu:ft.getTransfer(ue);J===n.FLOAT&&(se=n.RGBA32F),J===n.HALF_FLOAT&&(se=n.RGBA16F),J===n.UNSIGNED_BYTE&&(se=le===Et?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Te&&(se=Te.RGBA16_EXT),J===n.SHORT&&Te&&(se=Te.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(N,T){let J;return N?T===null||T===Qi||T===Na?J=n.DEPTH24_STENCIL8:T===Di?J=n.DEPTH32F_STENCIL8:T===il&&(J=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===Na?J=n.DEPTH_COMPONENT24:T===Di?J=n.DEPTH_COMPONENT32F:T===il&&(J=n.DEPTH_COMPONENT16),J}function M(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==dn&&N.minFilter!==$n?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function b(N){const T=new WeakRef(N);i.get(N).__ref=T,m.add(T),_.register(N,T,T)}function C(N){const T=i.get(N).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function U(N){O(N.target)}function L(N){I(N.target)}function O(N){N.removeEventListener("dispose",U),C(N),G(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function I(N){N.removeEventListener("dispose",L),C(N),k(N)}function F(){for(const N of m){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):O(T))}m.clear(),f.clear()}function G(N){const T=i.get(N);if(T.__webglInit===void 0)return;const J=N.source,me=d.get(J);if(me){const ue=me[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&P(N),Object.keys(me).length===0&&d.delete(J)}i.remove(N)}function P(N){const T=i.get(N);n.deleteTexture(T.__webglTexture);const J=N.source,me=d.get(J);delete me[T.__cacheKey],a.memory.textures--}function k(N){const T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=N.depthTexture;if(J&&J.renderTarget===N&&O(J),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let Ce=0;Ce<T.__webglFramebuffer[ue].length;Ce++)n.deleteFramebuffer(T.__webglFramebuffer[ue][Ce]);else n.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ue]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const me=N.textures;for(let ue=0,Ce=me.length;ue<Ce;ue++){const Te=i.get(me[ue]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),a.memory.textures--),i.remove(me[ue])}i.remove(N)}let z=0;function D(){z=0}function B(){return z}function Z(N){z=N}function ae(){const N=z;return N>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,N}function K(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function re(N,T){const J=i.get(N);if(N.isVideoTexture&&dt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){const me=N.image;if(me===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(J,N,T);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+T)}function ce(N,T){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){ge(J,N,T);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+T)}function fe(N,T){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){ge(J,N,T);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+T)}function de(N,T){const J=i.get(N);if(N.version>0&&J.__version!==N.version){xe(J,N,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+T)}const Le={[nl]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[hd]:n.MIRRORED_REPEAT},Qe={[dn]:n.NEAREST,[GS]:n.NEAREST_MIPMAP_NEAREST,[Fl]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[yh]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},Fe={[XS]:n.NEVER,[Y_]:n.ALWAYS,[qS]:n.LESS,[X_]:n.LEQUAL,[YS]:n.EQUAL,[q_]:n.GEQUAL,[$S]:n.GREATER,[KS]:n.NOTEQUAL};function qe(N,T){if(T.type===Di&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===$n||T.magFilter===yh||T.magFilter===Fl||T.magFilter===zr||T.minFilter===$n||T.minFilter===yh||T.minFilter===Fl||T.minFilter===zr)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Le[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Le[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Le[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Qe[T.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Qe[T.minFilter]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==Fl&&T.minFilter!==zr||T.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function We(N,T){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",U),b(T));const me=T.source;let ue=d.get(me);ue===void 0&&(ue={},d.set(me,ue));const Ce=K(T);if(Ce!==N.__cacheKey){ue[Ce]===void 0&&(ue[Ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ue[Ce].usedTimes++;const Te=ue[N.__cacheKey];Te!==void 0&&(ue[N.__cacheKey].usedTimes--,Te.usedTimes===0&&P(T)),N.__cacheKey=Ce,N.__webglTexture=ue[Ce].texture}return J}function ne(N,T,J){return Math.floor(Math.floor(N/J)/T)}function Me(N,T,J,me){const Ce=N.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,J,me,T.data);else{Ce.sort((W,oe)=>W.start-oe.start);let Te=0;for(let W=1;W<Ce.length;W++){const oe=Ce[Te],ie=Ce[W],Pe=oe.start+oe.count,we=ne(ie.start,T.width,4),R=ne(oe.start,T.width,4);ie.start<=Pe+1&&we===R&&ne(ie.start+ie.count-1,T.width,4)===we?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++Te,Ce[Te]=ie)}Ce.length=Te+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let W=0,oe=Ce.length;W<oe;W++){const ie=Ce[W],Pe=Math.floor(ie.start/4),we=Math.ceil(ie.count/4),R=Pe%T.width,X=Math.floor(Pe/T.width),ee=we,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,R),t.pixelStorei(n.UNPACK_SKIP_ROWS,X),t.texSubImage2D(n.TEXTURE_2D,0,R,X,ee,q,J,me,T.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function ge(N,T,J){let me=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=n.TEXTURE_3D);const ue=We(N,T),Ce=T.source;t.bindTexture(me,N.__webglTexture,n.TEXTURE0+J);const Te=i.get(Ce);if(Ce.version!==Te.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const q=ft.getPrimaries(ft.workingColorSpace),ve=T.colorSpace===Ur?null:ft.getPrimaries(T.colorSpace),Ie=T.colorSpace===Ur||q===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let le=g(T.image,!1,r.maxTextureSize);le=He(T,le);const Ae=s.convert(T.format,T.colorSpace),W=s.convert(T.type);let oe=E(T.internalFormat,Ae,W,T.normalized,T.colorSpace,T.isVideoTexture);qe(me,T);let ie;const Pe=T.mipmaps,we=T.isVideoTexture!==!0,R=Te.__version===void 0||ue===!0,X=Ce.dataReady,ee=M(T,le);if(T.isDepthTexture)oe=x(T.format===kr,T.type),R&&(we?t.texStorage2D(n.TEXTURE_2D,1,oe,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,oe,le.width,le.height,0,Ae,W,null));else if(T.isDataTexture)if(Pe.length>0){we&&R&&t.texStorage2D(n.TEXTURE_2D,ee,oe,Pe[0].width,Pe[0].height);for(let q=0,ve=Pe.length;q<ve;q++)ie=Pe[q],we?X&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,Ae,W,ie.data):t.texImage2D(n.TEXTURE_2D,q,oe,ie.width,ie.height,0,Ae,W,ie.data);T.generateMipmaps=!1}else we?(R&&t.texStorage2D(n.TEXTURE_2D,ee,oe,le.width,le.height),X&&Me(T,le,Ae,W)):t.texImage2D(n.TEXTURE_2D,0,oe,le.width,le.height,0,Ae,W,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){we&&R&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ee,oe,Pe[0].width,Pe[0].height,le.depth);for(let q=0,ve=Pe.length;q<ve;q++)if(ie=Pe[q],T.format!==$i)if(Ae!==null)if(we){if(X)if(T.layerUpdates.size>0){const Ie=Ig(ie.width,ie.height,T.format,T.type);for(const ye of T.layerUpdates){const nt=ie.data.subarray(ye*Ie/ie.data.BYTES_PER_ELEMENT,(ye+1)*Ie/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,ye,ie.width,ie.height,1,Ae,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ie.width,ie.height,le.depth,Ae,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,oe,ie.width,ie.height,le.depth,0,ie.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ie.width,ie.height,le.depth,Ae,W,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,oe,ie.width,ie.height,le.depth,0,Ae,W,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{we&&R&&t.texStorage2D(n.TEXTURE_2D,ee,oe,Pe[0].width,Pe[0].height);for(let q=0,ve=Pe.length;q<ve;q++)ie=Pe[q],T.format!==$i?Ae!==null?we?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,Ae,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,q,oe,ie.width,ie.height,0,ie.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?X&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,Ae,W,ie.data):t.texImage2D(n.TEXTURE_2D,q,oe,ie.width,ie.height,0,Ae,W,ie.data)}else if(T.isDataArrayTexture)if(we){if(R&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ee,oe,le.width,le.height,le.depth),X)if(T.layerUpdates.size>0){const q=Ig(le.width,le.height,T.format,T.type);for(const ve of T.layerUpdates){const Ie=le.data.subarray(ve*q/le.data.BYTES_PER_ELEMENT,(ve+1)*q/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,le.width,le.height,1,Ae,W,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ae,W,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,le.width,le.height,le.depth,0,Ae,W,le.data);else if(T.isData3DTexture)we?(R&&t.texStorage3D(n.TEXTURE_3D,ee,oe,le.width,le.height,le.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ae,W,le.data)):t.texImage3D(n.TEXTURE_3D,0,oe,le.width,le.height,le.depth,0,Ae,W,le.data);else if(T.isFramebufferTexture){if(R)if(we)t.texStorage2D(n.TEXTURE_2D,ee,oe,le.width,le.height);else{let q=le.width,ve=le.height;for(let Ie=0;Ie<ee;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,oe,q,ve,0,Ae,W,null),q>>=1,ve>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),le.parentNode!==q){q.appendChild(le),f.add(T),q.onpaint=ve=>{const Ie=ve.changedElements;for(const ye of f)Ie.includes(ye.image)&&(ye.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{const Ie=n.RGBA,ye=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,ye,nt,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&R){const q=je(Pe[0]);t.texStorage2D(n.TEXTURE_2D,ee,oe,q.width,q.height)}for(let q=0,ve=Pe.length;q<ve;q++)ie=Pe[q],we?X&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ae,W,ie):t.texImage2D(n.TEXTURE_2D,q,oe,Ae,W,ie);T.generateMipmaps=!1}else if(we){if(R){const q=je(le);t.texStorage2D(n.TEXTURE_2D,ee,oe,q.width,q.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,W,le)}else t.texImage2D(n.TEXTURE_2D,0,oe,Ae,W,le);y(T)&&T.mipmapsAutoUpdate===!0&&S(me),Te.__version=Ce.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function xe(N,T,J){if(T.image.length!==6)return;const me=We(N,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);const Ce=i.get(ue);if(ue.version!==Ce.__version||me===!0){t.activeTexture(n.TEXTURE0+J);const Te=ft.getPrimaries(ft.workingColorSpace),se=T.colorSpace===Ur?null:ft.getPrimaries(T.colorSpace),le=T.colorSpace===Ur||Te===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let ye=0;ye<6;ye++)!Ae&&!W?oe[ye]=g(T.image[ye],!0,r.maxCubemapSize):oe[ye]=W?T.image[ye].image:T.image[ye],oe[ye]=He(T,oe[ye]);const ie=oe[0],Pe=s.convert(T.format,T.colorSpace),we=s.convert(T.type);let R=E(T.internalFormat,Pe,we,T.normalized,T.colorSpace);const X=T.isVideoTexture!==!0,ee=Ce.__version===void 0||me===!0,q=ue.dataReady;let ve=M(T,ie);qe(n.TEXTURE_CUBE_MAP,T);let Ie;if(T.isDepthTexture){if(R=x(T.format===kr,T.type),ee)if(X)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,R,ie.width,ie.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,R,ie.width,ie.height,0,Pe,we,null)}else if(Ae){X&&ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,R,ie.width,ie.height);for(let ye=0;ye<6;ye++){Ie=oe[ye].mipmaps;for(let nt=0;nt<Ie.length;nt++){const pt=Ie[nt];T.format!==$i?Pe!==null?X?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,pt.width,pt.height,Pe,pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,R,pt.width,pt.height,0,pt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,pt.width,pt.height,Pe,we,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,R,pt.width,pt.height,0,Pe,we,pt.data)}}}else{if(Ie=T.mipmaps,X&&ee){Ie.length>0&&ve++;const ye=je(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,R,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(W){X?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,oe[ye].width,oe[ye].height,Pe,we,oe[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,R,oe[ye].width,oe[ye].height,0,Pe,we,oe[ye].data);for(let nt=0;nt<Ie.length;nt++){const mt=Ie[nt].image[ye].image;X?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,mt.width,mt.height,Pe,we,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,R,mt.width,mt.height,0,Pe,we,mt.data)}}else{X?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Pe,we,oe[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,R,Pe,we,oe[ye]);for(let nt=0;nt<Ie.length;nt++){const pt=Ie[nt];X?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,Pe,we,pt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,R,Pe,we,pt.image[ye])}}}y(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Ce.__version=ue.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Re(N,T,J,me,ue,Ce){const Te=s.convert(J.format,J.colorSpace),se=s.convert(J.type),le=E(J.internalFormat,Te,se,J.normalized,J.colorSpace),Ae=i.get(T),W=i.get(J);if(W.__renderTarget=T,!Ae.__hasExternalTextures){const oe=Math.max(1,T.width>>Ce),ie=Math.max(1,T.height>>Ce);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ce,le,oe,ie,T.depth,0,Te,se,null):t.texImage2D(ue,Ce,le,oe,ie,0,Te,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ue,W.__webglTexture,0,et(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ue,W.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(N,T,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){const me=T.depthTexture,ue=me&&me.isDepthTexture?me.type:null,Ce=x(T.stencilBuffer,ue),Te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(T),Ce,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(T),Ce,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,N)}else{const me=T.textures;for(let ue=0;ue<me.length;ue++){const Ce=me[ue],Te=s.convert(Ce.format,Ce.colorSpace),se=s.convert(Ce.type),le=E(Ce.internalFormat,Te,se,Ce.normalized,Ce.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(T),le,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(T),le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(N,T,J){const me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const Ce=me?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||Ce.width!==T.width||Ce.height!==T.height)&&(Ce.width=T.width,Ce.height=T.height,T.depthTexture.needsUpdate=!0),me?de(T.depthTexture,0):re(T.depthTexture,0);const Te=ue.__webglTexture,se=et(T),le=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Ae=T.depthTexture.format===kr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zr)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,le,Te,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,le,Te,0);else if(T.depthTexture.format===kr)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,le,Te,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,le,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(N){const T=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const me=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",ue)};me.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=me}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let me=0;me<6;me++)Ge(T.__webglFramebuffer[me],N,me);else N.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],N,0):Ge(T.__webglFramebuffer,N,0);else if(J){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=n.createRenderbuffer(),Ze(T.__webglDepthbuffer[me],N,!1);else{const ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ce)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ze(T.__webglDepthbuffer,N,!1);else{const ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(N,T,J){const me=i.get(N);T!==void 0&&Re(me.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&he(N)}function Ne(N){const T=N.texture,J=i.get(N),me=i.get(T);N.addEventListener("dispose",L),b(N);const ue=N.textures,Ce=N.isWebGLCubeRenderTarget===!0,Te=ue.length>1;if(Te||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=T.version,a.memory.textures++),Ce){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let le=0;le<T.mipmaps.length;le++)J.__webglFramebuffer[se][le]=n.createFramebuffer()}else J.__webglFramebuffer[se]=n.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)J.__webglFramebuffer[se]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Te)for(let se=0,le=ue.length;se<le;se++){const Ae=i.get(ue[se]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Se(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<ue.length;se++){const le=ue[se];J.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const Ae=s.convert(le.format,le.colorSpace),W=s.convert(le.type),oe=E(le.internalFormat,Ae,W,le.normalized,le.colorSpace,N.isXRRenderTarget===!0),ie=et(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,oe,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,J.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),qe(n.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)Re(J.__webglFramebuffer[se][le],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,le);else Re(J.__webglFramebuffer[se],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let se=0,le=ue.length;se<le;se++){const Ae=ue[se],W=i.get(Ae);let oe=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,W.__webglTexture),qe(oe,Ae),Re(J.__webglFramebuffer,N,Ae,n.COLOR_ATTACHMENT0+se,oe,0),y(Ae)&&S(oe)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,me.__webglTexture),qe(se,T),T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)Re(J.__webglFramebuffer[le],N,T,n.COLOR_ATTACHMENT0,se,le);else Re(J.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,se,0);y(T)?S(se):T.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&he(N)}function V(N){const T=N.textures;for(let J=0,me=T.length;J<me;J++){const ue=T[J];if(y(ue)&&ue.mipmapsAutoUpdate===!0){const Ce=w(N),Te=i.get(ue).__webglTexture;t.bindTexture(Ce,Te),S(Ce),t.unbindTexture()}}}const Ee=[];function $(N){if(N.samples>0){if(Se(N)===!1){const T=N.textures,J=N.width,me=N.height;let ue=n.COLOR_BUFFER_BIT;const Ce=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(N),se=T.length>1;if(se)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);const W=i.get(T[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,J,me,0,0,J,me,ue,n.NEAREST),l===!0&&(Ee.length=0,Ee.push(n.COLOR_ATTACHMENT0+Ae),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ee.push(Ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);const W=i.get(T[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,W,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function et(N){return Math.min(r.maxSamples,N.samples)}function Se(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(N){const T=a.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function He(N,T){const J=N.colorSpace,me=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==pu&&J!==Ur&&(ft.getTransfer(J)===Et?(me!==$i||ue!==ri)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",J)),T}function je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=D,this.getTextureUnits=B,this.setTextureUnits=Z,this.setTexture2D=re,this.setTexture2DArray=ce,this.setTexture3D=fe,this.setTextureCube=de,this.rebindTextures=pe,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Se,this.dispose=F}function rR(n,e){function t(i,r=Ur){let s;const a=ft.getTransfer(r);if(i===ri)return n.UNSIGNED_BYTE;if(i===tm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===G_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===H_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===k_)return n.BYTE;if(i===B_)return n.SHORT;if(i===il)return n.UNSIGNED_SHORT;if(i===em)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===V_)return n.ALPHA;if(i===W_)return n.RGB;if(i===$i)return n.RGBA;if(i===Zr)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===im)return n.RED;if(i===rm)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===sm)return n.RG_INTEGER;if(i===am)return n.RGBA_INTEGER;if(i===Fc||i===Oc||i===zc||i===kc)if(a===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fd||i===dd||i===pd||i===md)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===md)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gd||i===vd||i===xd||i===_d||i===yd||i===fu||i===Md)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gd||i===vd)return a===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===_d)return s.COMPRESSED_R11_EAC;if(i===yd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fu)return s.COMPRESSED_RG11_EAC;if(i===Md)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ed)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Td)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ad)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ld)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Id)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dd)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ud)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fd||i===Od||i===zd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fd)return a===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Od)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kd||i===Bd||i===du||i===Gd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===kd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aR=`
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

}`;class oR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new cy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Un({vertexShader:sR,fragmentShader:aR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lR extends Ds{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",v=new oR,p={},g=t.getContextAttributes();let y=null,S=null;const w=[],E=[],x=new _e;let M=null,b=null;const C=new ii;C.viewport=new Gt;const U=new ii;U.viewport=new Gt;const L=[C,U],O=new xE;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=w[K];return re===void 0&&(re=new Ch,w[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=w[K];return re===void 0&&(re=new Ch,w[K]=re),re.getGripSpace()},this.getHand=function(K){let re=w[K];return re===void 0&&(re=new Ch,w[K]=re),re.getHandSpace()};function G(K){const re=E.indexOf(K.inputSource);if(re===-1)return;const ce=w[re];ce!==void 0&&(ce.update(K.inputSource,K.frame,c||a),ce.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",k);for(let K=0;K<w.length;K++){const re=E[K];re!==null&&(E[K]=null,w[K].disconnect(re))}I=null,F=null,v.reset();for(const K in p)delete p[K];if(e.setRenderTarget(y),d=null,h=null,f=null,r=null,S=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),b!==null){const K=b.camera;K.fov=b.fov,K.zoom=b.zoom,K.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",P),r.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,fe=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=g.stencil?kr:Zr,fe=g.stencil?Na:Qi);const Le={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new kn(h.textureWidth,h.textureHeight,{format:$i,type:ri,depthTexture:new Ua(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new kn(d.framebufferWidth,d.framebufferHeight,{format:$i,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(K){for(let re=0;re<K.removed.length;re++){const ce=K.removed[re],fe=E.indexOf(ce);fe>=0&&(E[fe]=null,w[fe].disconnect(ce))}for(let re=0;re<K.added.length;re++){const ce=K.added[re];let fe=E.indexOf(ce);if(fe===-1){for(let Le=0;Le<w.length;Le++)if(Le>=E.length){E.push(ce),fe=Le;break}else if(E[Le]===null){E[Le]=ce,fe=Le;break}if(fe===-1)break}const de=w[fe];de&&de.connect(ce)}}function z(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let re=K.near,ce=K.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),O.near=U.near=C.near=re,O.far=U.far=C.far=ce,(I!==O.near||F!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,F=O.far),O.layers.mask=K.layers.mask|6,C.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;const fe=K.parent,de=O.cameras;z(O,fe);for(let Le=0;Le<de.length;Le++)z(de[Le],fe);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),b===null&&K.isPerspectiveCamera&&(b={camera:K,fov:K.fov,zoom:K.zoom}),D(K,O,fe)};function D(K,re,ce){ce===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Hd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(K){return p[K]};let B=null;function Z(K,re){if(u=re.getViewerPose(c||a),m=re,u!==null){const ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let fe=!1;ce.length!==O.cameras.length&&(O.cameras.length=0,fe=!0);for(let Fe=0;Fe<ce.length;Fe++){const qe=ce[Fe];let We=null;if(d!==null)We=d.getViewport(qe);else{const Me=f.getViewSubImage(h,qe);We=Me.viewport,Fe===0&&(e.setRenderTargetTextures(S,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(S))}let ne=L[Fe];ne===void 0&&(ne=new ii,ne.layers.enable(Fe),ne.viewport=new Gt,L[Fe]=ne),ne.matrix.fromArray(qe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(qe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(We.x,We.y,We.width,We.height),Fe===0&&(O.matrix.copy(ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),fe===!0&&O.cameras.push(ne)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const Fe=f.getDepthInformation(ce[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(Fe,r.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Fe=0;Fe<ce.length;Fe++){const qe=ce[Fe].camera;if(qe){let We=p[qe];We||(We=new cy,p[qe]=We);const ne=f.getCameraImage(qe);We.sourceTexture=ne}}}}for(let ce=0;ce<w.length;ce++){const fe=E[ce],de=w[ce];fe!==null&&de!==void 0&&de.update(fe,re,c||a)}B&&B(K,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}const ae=new Ty;ae.setAnimationLoop(Z),this.setAnimationLoop=function(K){B=K},this.dispose=function(){}}}const cR=new yt,Uy=new it;Uy.set(-1,0,0,0,1,0,0,0,1);function uR(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,_y(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,g,y,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(v,p):p.isMeshLambertMaterial?(s(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(v,p),f(v,p)):p.isMeshPhongMaterial?(s(v,p),u(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(v,p),h(v,p),p.isMeshPhysicalMaterial&&d(v,p,S)):p.isMeshMatcapMaterial?(s(v,p),m(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),_(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,g,y):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===An&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===An&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const g=e.get(p),y=g.envMap,S=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(cR.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Uy),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,g,y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*g,v.scale.value=y*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function f(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function h(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,g){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function _(v,p){const g=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hR(n,e,t,i){let r={},s={};function a(g,y){const S=y.program;i.uniformBlockBinding(g,S,r[g.id])}function o(g,y){let S=r[g.id];S===void 0&&(m(g),S=l(g),r[g.id]=S,g.addEventListener("dispose",v));const w=y.program;i.updateUBOMapping(g,w);const E=e.render.frame;s[g.id]!==E&&(c(g),s[g.id]=E)}function l(g){const y=n.createBuffer(),S=g.__size,w=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(g){const y=r[g.id],S=g.uniforms,w=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,x=S.length;E<x;E++){const M=S[E];if(Array.isArray(M))for(let b=0,C=M.length;b<C;b++)u(M[b],E,b,w);else u(M,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(g,y,S,w){if(h(g,y,S,w)===!0){const E=g.__offset,x=g.value;if(Array.isArray(x)){let M=0;for(let b=0;b<x.length;b++){const C=x[b],U=_(C,!0);f(C,g.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,g.__data)}}function f(g,y,S){typeof g=="number"||typeof g=="boolean"?y[S]=g:g.isMatrix3?(y[S]=g.elements[0],y[S+1]=g.elements[1],y[S+2]=g.elements[2],y[S+3]=0,y[S+4]=g.elements[3],y[S+5]=g.elements[4],y[S+6]=g.elements[5],y[S+7]=0,y[S+8]=g.elements[6],y[S+9]=g.elements[7],y[S+10]=g.elements[8],y[S+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-S),S):g.toArray(y,S)}function h(g,y,S,w){const E=g.value,x=y+"_"+S;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);const M=w[x];let b=!1;for(let C=0;C<E.length;C++)d(E[C],M,C)===!0&&(b=!0);return b}return d(E,w,x)}function d(g,y,S){if(y[S]===void 0)return typeof g=="number"||typeof g=="boolean"?y[S]=g:ArrayBuffer.isView(g)?y[S]=g.slice():y[S]=g.clone(),!0;{const w=y[S];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return y[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function m(g){const y=g.uniforms;let S=0;const w=16;for(let x=0,M=y.length;x<M;x++){const b=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,U=b.length;C<U;C++){const L=b[C],O=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(y[x])||Array.isArray(L.value);let F=S;for(let P=0,k=O.length;P<k;P++){const z=O[P],D=_(z,I),B=S%w,Z=B%D.boundary,ae=B+Z;S+=Z,ae!==0&&w-ae<D.storage&&(S+=w-ae),P===0&&(F=S),S+=D.storage}const G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((S-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}const E=S%w;return E>0&&(S+=w-E),g.__size=S,g.__cache={},this}function _(g,y){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(g){const y=g.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:p}}const fR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function dR(){return Wi===null&&(Wi=new sy(fR,16,16,Rs,zn),Wi.name="DFG_LUT",Wi.minFilter=$n,Wi.magFilter=$n,Wi.wrapS=ur,Wi.wrapT=ur,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class pR{constructor(e={}){const{canvas:t=JS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ri}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=d,v=new Set([am,sm,rm]),p=new Set([ri,Qi,il,Na,tm,nm]),g=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const x=[],M=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,L=null,O=null,I=null,F=null;this._outputColorSpace=ni;let G=0,P=0,k=null,z=-1,D=null;const B=new Gt,Z=new Gt;let ae=null;const K=new Ke(0);let re=0,ce=t.width,fe=t.height,de=1,Le=null,Qe=null;const Fe=new Gt(0,0,ce,fe),qe=new Gt(0,0,ce,fe);let We=!1;const ne=new sl,Me=new um;let ge=!1,xe=!1;const Re=new yt,Ze=new H,Ge=new Gt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Ne(){return k===null?de:1}let V=i;function Ee(A,Y){return t.getContext(A,Y)}let $,et,Se,dt,He,je,N,T,J,me,ue,Ce,Te,se,le,Ae,W,oe,ie,Pe,we,R,X;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yp}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){const Y="webgl2";if(V=Ee(Y,A),V===null)throw Ee(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(A){throw t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),xt("WebGLRenderer: "+A.message),A}function ee(){$=new vA(V),$.init(),we=new rR(V,$),et=new aA(V,$,e,we),Se=new nR(V,$),et.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),O=V.createFramebuffer(),I=V.createFramebuffer(),F=V.createFramebuffer(),dt=new yA(V),He=new Hb,je=new iR(V,$,Se,He,et,we,dt),N=new gA(C),T=new SE(V),R=new rA(V,T),J=new xA(V,T,dt,R),me=new SA(V,J,T,R,dt),oe=new MA(V,et,je),le=new oA(He),ue=new Gb(C,N,$,et,R,le),Ce=new uR(C,He),Te=new Wb,se=new Zb($),W=new iA(C,N,Se,me,m,l),Ae=new tR(C,me,et),X=new hR(V,dt,et,Se),ie=new sA(V,$,dt),Pe=new _A(V,$,dt),dt.programs=ue.programs,C.capabilities=et,C.extensions=$,C.properties=He,C.renderLists=Te,C.shadowMap=Ae,C.state=Se,C.info=dt}_!==ri&&(b=new EA(_,t.width,t.height,o,r,s));const q=new lR(C,V);this.xr=q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=$.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A!==void 0&&(de=A,this.setSize(ce,fe,!1))},this.getSize=function(A){return A.set(ce,fe)},this.setSize=function(A,Y,te=!0){if(q.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,fe=Y,t.width=Math.floor(A*de),t.height=Math.floor(Y*de),te===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(ce*de,fe*de).floor()},this.setDrawingBufferSize=function(A,Y,te){ce=A,fe=Y,de=te,t.width=Math.floor(A*te),t.height=Math.floor(Y*te),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(_===ri){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,Y,te,Q){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,Y,te,Q),Se.viewport(B.copy(Fe).multiplyScalar(Ne()).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,Y,te,Q){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,Y,te,Q),Se.scissor(Z.copy(qe).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(A){Se.setScissorTest(We=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){Qe=A},this.getClearColor=function(A){return A.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,te=!0){let Q=0;if(A){let j=!1;if(k!==null){const Ue=k.texture.format;j=v.has(Ue)}if(j){const Ue=k.texture.type,Xe=p.has(Ue),De=W.getClearColor(),Be=W.getClearAlpha(),Je=De.r,rt=De.g,ct=De.b;Xe?(g[0]=Je,g[1]=rt,g[2]=ct,g[3]=Be,V.clearBufferuiv(V.COLOR,0,g)):(y[0]=Je,y[1]=rt,y[2]=ct,y[3]=Be,V.clearBufferiv(V.COLOR,0,y))}else Q|=V.COLOR_BUFFER_BIT}Y&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),W.dispose(),Te.dispose(),se.dispose(),je.dispose(),He.dispose(),N.dispose(),me.dispose(),J.dispose(),R.dispose(),X.dispose(),ue.dispose(),q.dispose(),q.removeEventListener("sessionstart",Hn),q.removeEventListener("sessionend",gn),wt.stop()};function ve(A){A.preventDefault(),vu("WebGLRenderer: Context Lost."),U=!0}function Ie(){vu("WebGLRenderer: Context Restored."),U=!1;const A=dt.autoReset,Y=Ae.enabled,te=Ae.autoUpdate,Q=Ae.needsUpdate,j=Ae.type;ee(),dt.autoReset=A,Ae.enabled=Y,Ae.autoUpdate=te,Ae.needsUpdate=Q,Ae.type=j}function ye(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){const Y=A.target;Y.removeEventListener("dispose",nt),pt(Y)}function pt(A){mt(A),He.remove(A)}function mt(A){const Y=He.get(A).programs;Y!==void 0&&(Y.forEach(function(te){ue.releaseProgram(te)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,te,Q,j,Ue){Y===null&&(Y=he);const Xe=j.isMesh&&j.matrixWorld.determinantAffine()<0,De=Gy(A,Y,te,Q,j);Se.setMaterial(Q,Xe);let Be=te.index,Je=1;if(Q.wireframe===!0){if(Be=J.getWireframeAttribute(te),Be===void 0)return;Je=2}const rt=te.drawRange,ct=te.attributes.position;let Ye=rt.start*Je,ut=(rt.start+rt.count)*Je;Ue!==null&&(Ye=Math.max(Ye,Ue.start*Je),ut=Math.min(ut,(Ue.start+Ue.count)*Je)),Be!==null?(Ye=Math.max(Ye,0),ut=Math.min(ut,Be.count)):ct!=null&&(Ye=Math.max(Ye,0),ut=Math.min(ut,ct.count));const Yt=ut-Ye;if(Yt<0||Yt===1/0)return;R.setup(j,Q,De,te,Be);let Rt,bt=ie;if(Be!==null&&(Rt=T.get(Be),bt=Pe,bt.setIndex(Rt)),j.isMesh)Q.wireframe===!0?(Se.setLineWidth(Q.wireframeLinewidth*Ne()),bt.setMode(V.LINES)):bt.setMode(V.TRIANGLES);else if(j.isLine){let vn=Q.linewidth;vn===void 0&&(vn=1),Se.setLineWidth(vn*Ne()),j.isLineSegments?bt.setMode(V.LINES):j.isLineLoop?bt.setMode(V.LINE_LOOP):bt.setMode(V.LINE_STRIP)}else j.isPoints?bt.setMode(V.POINTS):j.isSprite&&bt.setMode(V.TRIANGLES);if(j.isBatchedMesh)if($.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const vn=j._multiDrawStarts,$e=j._multiDrawCounts,Pn=j._multiDrawCount,St=Be?T.get(Be).bytesPerElement:1,ns=He.get(Q).currentProgram.getUniforms();for(let xn=0;xn<Pn;xn++)ns.setValue(V,"_gl_DrawID",xn),bt.render(vn[xn]/St,$e[xn])}else if(j.isInstancedMesh)bt.renderInstances(Ye,Yt,j.count);else if(te.isInstancedBufferGeometry){const vn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,$e=Math.min(te.instanceCount,vn);bt.renderInstances(Ye,Yt,$e)}else bt.render(Ye,Yt)};function Pt(A,Y,te,Q){L!==null&&A.isNodeMaterial&&L.setObject(Q,A),ge===!0&&le.setState(A,te,!1),A.transparent===!0&&A.side===Xn&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Xa(A,Y,Q),A.side=bs,A.needsUpdate=!0,Xa(A,Y,Q),A.side=Xn):Xa(A,Y,Q)}this.compile=function(A,Y,te=null){te===null&&(te=A),L!==null&&L.renderStart(A,Y,te),E=se.get(te),E.init(Y),M.push(E),te.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),A!==te&&A.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),xe=this.localClippingEnabled,ge=le.init(this.clippingPlanes,xe),ge===!0&&le.setGlobalState(this.clippingPlanes,Y),L!==null&&Ae.render(E.state.shadowsArray,te,Y);const Q=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ue=j.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){const De=Ue[Xe];Pt(De,te,Y,j),Q.add(De)}else Pt(Ue,te,Y,j),Q.add(Ue)}),E=M.pop(),L!==null&&L.renderEnd(),Q},this.compileAsync=function(A,Y,te=null){const Q=this.compile(A,Y,te);return new Promise(j=>{function Ue(){if(Q.forEach(function(Xe){const Be=He.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&Q.delete(Xe)}),Q.size===0){j(A);return}setTimeout(Ue,10)}$.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Tt=null;function Oe(A){Tt&&Tt(A)}function Hn(){wt.stop()}function gn(){wt.start()}const wt=new Ty;wt.setAnimationLoop(Oe),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(A){Tt=A,q.setAnimationLoop(A),A===null?wt.stop():wt.start()},q.addEventListener("sessionstart",Hn),q.addEventListener("sessionend",gn),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;L!==null&&L.renderStart(A,Y);const te=q.enabled===!0&&q.isPresenting===!0,Q=b!==null&&(k===null||te)&&b.begin(C,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(Y),Y=q.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,Y,k),E=se.get(A,M.length),E.init(Y),E.state.textureUnits=je.getTextureUnits(),M.push(E),Re.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Me.setFromArrayCamera(Y):ne.setFromProjectionMatrix(Re,Ui,Y.reversedDepth),xe=this.localClippingEnabled,ge=le.init(this.clippingPlanes,xe),w=Te.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Xe=C.xr.getDepthSensingMesh();Xe!==null&&Ot(Xe,Y,-1/0,C.sortObjects)}Ot(A,Y,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Le,Qe),pe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,pe&&W.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ge===!0&&le.beginShadows();const j=E.state.shadowsArray;if(Ae.render(j,A,Y),ge===!0&&le.endShadows(),(Q&&b.hasRenderPass())===!1){const Xe=w.opaque,De=w.transmissive;if(E.setupLights(),Y.isArrayCamera){const Be=Y.cameras;if(De.length>0)for(let Je=0,rt=Be.length;Je<rt;Je++){const ct=Be[Je];Cn(Xe,De,A,ct)}pe&&W.render(A);for(let Je=0,rt=Be.length;Je<rt;Je++){const ct=Be[Je];Qn(w,A,ct,ct.viewport)}}else De.length>0&&Cn(Xe,De,A,Y),pe&&W.render(A),Qn(w,A,Y)}k!==null&&P===0&&(je.updateMultisampleRenderTarget(k),je.updateRenderTargetMipmap(k)),Q&&b.end(C),A.isScene===!0&&A.onAfterRender(C,A,Y),R.resetDefaultState(),z=-1,D=null,M.pop(),M.length>0?(E=M[M.length-1],je.setTextureUnits(E.state.textureUnits),ge===!0&&le.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function Ot(A,Y,te,Q){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Xe=Y.isArrayCamera?Me:ne;if(!A.frustumCulled||A.intersectsFrustum(Xe)){Q&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Re);const De=me.update(A),Be=A.material;Be.visible&&w.push(A,De,Be,te,Ge.z,null,Y)}}else if(A.isMesh||A.isLine||A.isPoints){const Xe=Y.isArrayCamera?Me:ne;if(!A.frustumCulled||A.intersectsFrustum(Xe)){const De=me.update(A),Be=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ge.copy(De.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(Re)),Array.isArray(Be)){const Je=De.groups;for(let rt=0,ct=Je.length;rt<ct;rt++){const Ye=Je[rt],ut=Be[Ye.materialIndex];ut&&ut.visible&&w.push(A,De,ut,te,Ge.z,Ye,Y)}}else Be.visible&&w.push(A,De,Be,te,Ge.z,null,Y)}}}const Ue=A.children;for(let Xe=0,De=Ue.length;Xe<De;Xe++)Ot(Ue[Xe],Y,te,Q)}function Qn(A,Y,te,Q){const{opaque:j,transmissive:Ue,transparent:Xe}=A;E.setupLightsView(te),ge===!0&&le.setGlobalState(C.clippingPlanes,te),Q&&Se.viewport(B.copy(Q)),j.length>0&&wi(j,Y,te),Ue.length>0&&wi(Ue,Y,te),Xe.length>0&&wi(Xe,Y,te),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Cn(A,Y,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){const Ye=$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new kn(1,1,{generateMipmaps:!0,type:Ye?zn:ri,minFilter:zr,samples:Math.max(4,et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Ue=E.state.transmissionRenderTarget[Q.id],Xe=Q.viewport||B;Ue.setSize(Xe.z*C.transmissionResolutionScale,Xe.w*C.transmissionResolutionScale);const De=C.getRenderTarget(),Be=C.getActiveCubeFace(),Je=C.getActiveMipmapLevel();C.setRenderTarget(Ue),C.getClearColor(K),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),pe&&W.render(te);const rt=C.toneMapping;C.toneMapping=fr;const ct=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),ge===!0&&le.setGlobalState(C.clippingPlanes,Q),wi(A,te,Q),je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue),$.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ut=0,Yt=Y.length;ut<Yt;ut++){const Rt=Y[ut],{object:bt,geometry:vn,material:$e,group:Pn}=Rt;if($e.side===Xn&&bt.layers.test(Q.layers)){const St=$e.side;$e.side=An,$e.needsUpdate=!0,Em(bt,te,Q,vn,$e,Pn),$e.side=St,$e.needsUpdate=!0,Ye=!0}}Ye===!0&&(je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue))}C.setRenderTarget(De,Be,Je),C.setClearColor(K,re),ct!==void 0&&(Q.viewport=ct),C.toneMapping=rt}function wi(A,Y,te){const Q=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Ue=A.length;j<Ue;j++){const Xe=A[j],{object:De,geometry:Be,group:Je}=Xe;let rt=Xe.material;rt.allowOverride===!0&&Q!==null&&(rt=Q),De.layers.test(te.layers)&&Em(De,Y,te,Be,rt,Je)}}function Em(A,Y,te,Q,j,Ue){L!==null&&j.isNodeMaterial&&L.setObject(A,j),A.onBeforeRender(C,Y,te,Q,j,Ue),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(C,Y,te,Q,A,Ue),j.transparent===!0&&j.side===Xn&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,C.renderBufferDirect(te,Y,Q,j,A,Ue),j.side=bs,j.needsUpdate=!0,C.renderBufferDirect(te,Y,Q,j,A,Ue),j.side=Xn):C.renderBufferDirect(te,Y,Q,j,A,Ue),A.onAfterRender(C,Y,te,Q,j,Ue)}function Tm(A){let Y=0;for(const te of A)te.texture!==null&&Y++;return Y}function Xa(A,Y,te){Y.isScene!==!0&&(Y=he);const Q=He.get(A),j=E.state.lights,Ue=E.state.shadowsArray,Xe=j.state.version,De=ue.getParameters(A,j.state,Ue,Y,te,E.state.lightProbeGridArray),Be=ue.getProgramCacheKey(De);let Je=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;const rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=N.get(A.envMap||Q.environment,rt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",nt),Je=new Map,Q.programs=Je,Q.programVariants=new Map);let ct=Je.get(Be);if(ct!==void 0){if(Q.currentProgram===ct&&Q.lightsStateVersion===Xe)return bm(A,De),ct}else De.uniforms=ue.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,te,De),A.onBeforeCompile(De,C),ct=ue.acquireProgram(De,Be),Je.set(Be,ct),Q.uniforms=De.uniforms;const Ye=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=le.uniform),bm(A,De),Q.needsLights=Vy(A),Q.lightsStateVersion=Xe,Q.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.lightProbe.value=j.state.probe,Ye.sunLights.value=j.state.sun,Ye.sunLightShadows.value=j.state.sunShadow,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.sunShadowMatrix.value=j.state.sunShadowMatrix,Ye.sunShadowCascade.value=j.state.sunShadowCascade,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.numLightProbeGrids=Tm(E.state.lightProbeGridArray),Q.currentProgram=ct,Q.uniformsList=null,ct}function By(A,Y,te,Q,j){const Ue=He.get(A),Xe=Ue.currentProgram.id+","+Q+","+j;let De=Ue.programVariants.get(Xe);return De===void 0?(De=Xa(A,Y,te),Ue.programVariants.set(Xe,De)):(Ue.currentProgram=De,Ue.uniformsList=null,Ue.outputColorSpace=Q,Ue.toneMapping=j),De}function Am(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=Bc.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function bm(A,Y){const te=He.get(A);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function Gy(A,Y,te,Q,j){Y.isScene!==!0&&(Y=he),je.resetTextureUnits();const Ue=Y.fog,Xe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,De=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ft.workingColorSpace,Be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Je=N.get(Q.envMap||Xe,Be),rt=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ct=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ye=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,Yt=!!te.morphAttributes.color;let Rt=fr;Q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Rt=C.toneMapping);const bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,vn=bt!==void 0?bt.length:0,$e=He.get(Q),Pn=E.state.lights;if(ge===!0&&(xe===!0||A!==D)){const zt=A===D&&Q.id===z;le.setState(Q,A,zt)}let St=!1,ns=!1;Q.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Pn.state.version||j.isBatchedMesh&&$e.batching===!1||!j.isBatchedMesh&&$e.batching===!0||j.isBatchedMesh&&$e.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&$e.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&$e.instancing===!1||!j.isInstancedMesh&&$e.instancing===!0||j.isSkinnedMesh&&$e.skinning===!1||!j.isSkinnedMesh&&$e.skinning===!0||j.isInstancedMesh&&$e.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$e.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$e.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$e.instancingMorph===!1&&j.morphTexture!==null||$e.envMap!==Je||Q.fog===!0&&$e.fog!==Ue||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==le.numPlanes||$e.numIntersection!==le.numIntersection)||$e.vertexAlphas!==rt||$e.vertexTangents!==ct||$e.morphTargets!==Ye||$e.morphNormals!==ut||$e.morphColors!==Yt||$e.morphTargetsCount!==vn||$e.numLightProbeGrids!==Tm(E.state.lightProbeGridArray)?St=!0:($e.outputColorSpace!==De||$e.toneMapping!==Rt)&&(ns=!0):(St=!0,$e.__version=Q.version);let xn=$e.currentProgram;(St===!0||ns===!0)&&(xn=ns===!0?By(Q,Y,j,De,Rt):Xa(Q,Y,j),L&&Q.isNodeMaterial&&L.onUpdateProgram(Q,xn,$e));let xl=!1,Sr=!1,is=!1;const gt=xn.getUniforms(),un=$e.uniforms;if(Se.useProgram(xn.program)&&(xl=!0,Sr=!0,is=!0),Q.id!==z&&(z=Q.id,Sr=!0),xl||D!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(V,"projectionMatrix",A.projectionMatrix),gt.setValue(V,"viewMatrix",A.matrixWorldInverse);const nn=gt.map.cameraPosition;nn!==void 0&&nn.setValue(V,Ze.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&gt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&gt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),D!==A&&(D=A,Sr=!0,is=!0)}if($e.needsLights&&(Pn.state.sunShadowMap.length>0&&gt.setValue(V,"sunShadowMap",Pn.state.sunShadowMap,je),Pn.state.directionalShadowMap.length>0&&gt.setValue(V,"directionalShadowMap",Pn.state.directionalShadowMap,je),Pn.state.spotShadowMap.length>0&&gt.setValue(V,"spotShadowMap",Pn.state.spotShadowMap,je),Pn.state.pointShadowMap.length>0&&gt.setValue(V,"pointShadowMap",Pn.state.pointShadowMap,je)),j.isSkinnedMesh){gt.setOptional(V,j,"bindMatrix"),gt.setOptional(V,j,"bindMatrixInverse");const zt=j.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),gt.setValue(V,"boneTexture",zt.boneTexture,je))}j.isBatchedMesh&&(gt.setOptional(V,j,"batchingTexture"),gt.setValue(V,"batchingTexture",j._matricesTexture,je),gt.setOptional(V,j,"batchingIdTexture"),gt.setValue(V,"batchingIdTexture",j._indirectTexture,je),gt.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(V,"batchingColorTexture",j._colorsTexture,je));const Ei=te.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&oe.update(j,te,xn),(Sr||$e.receiveShadow!==j.receiveShadow)&&($e.receiveShadow=j.receiveShadow,gt.setValue(V,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(un.envMapIntensity.value=Y.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=dR()),Sr){if(gt.setValue(V,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&Hy(un,is),Ue&&Q.fog===!0&&Ce.refreshFogUniforms(un,Ue),Ce.refreshMaterialUniforms(un,Q,de,fe,E.state.transmissionRenderTarget[A.id]),$e.needsLights&&$e.numLightProbeGrids>0){const zt=S;let nn=0;for(const er of E.state.lightProbeGridArray)er.texture!==null&&(zt.textures[nn]=er.texture,zt.min[nn]=er.boundingBox.min,zt.max[nn]=er.boundingBox.max,zt.resolution[nn]=er.resolution,nn++);for(const er in zt)zt[er].length=nn;un.probesSH.value=zt.textures,un.probesMin.value=zt.min,un.probesMax.value=zt.max,un.probesResolution.value=zt.resolution}Bc.upload(V,Am($e),un,je)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Bc.upload(V,Am($e),un,je),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&gt.setValue(V,"center",j.center),gt.setValue(V,"modelViewMatrix",j.modelViewMatrix),gt.setValue(V,"normalMatrix",j.normalMatrix),gt.setValue(V,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){const zt=Q.uniformsGroups;for(let nn=0,er=zt.length;nn<er;nn++){const Cm=zt[nn];X.update(Cm,xn),X.bind(Cm,xn)}}return xn}function Hy(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Vy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,Y,te){const Q=He.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=Y,He.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){const te=He.get(A);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,te=0){k=A,G=Y,P=te;let Q=null,j=!1,Ue=!1;if(A){const De=He.get(A);if(De.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(V.FRAMEBUFFER,De.__webglFramebuffer),B.copy(A.viewport),Z.copy(A.scissor),ae=A.scissorTest,Se.viewport(B),Se.scissor(Z),Se.setScissorTest(ae),z=-1;return}else if(De.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(De.__hasExternalTextures)je.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(De.__boundDepthTexture!==rt){if(rt!==null&&He.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}const Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ue=!0);const Je=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[Y])?Q=Je[Y][te]:Q=Je[Y],j=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?Q=He.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?Q=Je[te]:Q=Je,B.copy(A.viewport),Z.copy(A.scissor),ae=A.scissorTest}else B.copy(Fe).multiplyScalar(de).floor(),Z.copy(qe).multiplyScalar(de).floor(),ae=We;if(te!==0&&(Q=O),Se.bindFramebuffer(V.FRAMEBUFFER,Q)&&Se.drawBuffers(A,Q),Se.viewport(B),Se.scissor(Z),Se.setScissorTest(ae),j){const De=He.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,te)}else if(Ue){const De=Y;for(let Be=0;Be<A.textures.length;Be++){const Je=He.get(A.textures[Be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Be,Je.__webglTexture,te,De)}}else if(A!==null&&te!==0){const De=He.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,te)}z=-1};function Rm(A){const Y=He.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=et.textureFormatReadable(A.format),Y.__typeReadable=et.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,te,Q,j,Ue,Xe,De=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be){Se.bindFramebuffer(V.FRAMEBUFFER,Be);try{const Je=A.textures[De],rt=Je.format,ct=Je.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const Ye=Rm(Je);if(Ye.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-Q&&te>=0&&te<=A.height-j&&V.readPixels(Y,te,Q,j,we.convert(rt),we.convert(ct),Ue)}finally{const Je=k!==null?He.get(k).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,Y,te,Q,j,Ue,Xe,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be)if(Y>=0&&Y<=A.width-Q&&te>=0&&te<=A.height-j){Se.bindFramebuffer(V.FRAMEBUFFER,Be);const Je=A.textures[De],rt=Je.format,ct=Je.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const Ye=Rm(Je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.bufferData(V.PIXEL_PACK_BUFFER,Ue.byteLength,V.STREAM_READ),V.readPixels(Y,te,Q,j,we.convert(rt),we.convert(ct),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Yt=k!==null?He.get(k).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,Yt);const Rt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await QS(V,Rt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ut),V.deleteSync(Rt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,te=0){const Q=Math.pow(2,-te),j=Math.floor(A.image.width*Q),Ue=Math.floor(A.image.height*Q),Xe=Y!==null?Y.x:0,De=Y!==null?Y.y:0;je.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,Xe,De,j,Ue),Se.unbindTexture()},this.copyTextureToTexture=function(A,Y,te=null,Q=null,j=0,Ue=0){let Xe,De,Be,Je,rt,ct,Ye,ut,Yt;const Rt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(te!==null)Xe=te.max.x-te.min.x,De=te.max.y-te.min.y,Be=te.isBox3?te.max.z-te.min.z:1,Je=te.min.x,rt=te.min.y,ct=te.isBox3?te.min.z:0;else{const gt=Math.pow(2,-j);Xe=Math.floor(Rt.width*gt),De=Math.floor(Rt.height*gt),A.isDataArrayTexture?Be=Rt.depth:A.isData3DTexture?Be=Math.floor(Rt.depth*gt):Be=1,Je=0,rt=0,ct=0}Q!==null?(Ye=Q.x,ut=Q.y,Yt=Q.z):(Ye=0,ut=0,Yt=0);const bt=we.convert(Y.format),vn=we.convert(Y.type);let $e;Y.isData3DTexture?(je.setTexture3D(Y,0),$e=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(je.setTexture2DArray(Y,0),$e=V.TEXTURE_2D_ARRAY):(je.setTexture2D(Y,0),$e=V.TEXTURE_2D),Se.activeTexture(V.TEXTURE0),Se.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),Se.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Se.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);const Pn=Se.getParameter(V.UNPACK_ROW_LENGTH),St=Se.getParameter(V.UNPACK_IMAGE_HEIGHT),ns=Se.getParameter(V.UNPACK_SKIP_PIXELS),xn=Se.getParameter(V.UNPACK_SKIP_ROWS),xl=Se.getParameter(V.UNPACK_SKIP_IMAGES);Se.pixelStorei(V.UNPACK_ROW_LENGTH,Rt.width),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Rt.height),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,Je),Se.pixelStorei(V.UNPACK_SKIP_ROWS,rt),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,ct);const Sr=A.isDataArrayTexture||A.isData3DTexture,is=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){const gt=He.get(A),un=He.get(Y),Ei=He.get(gt.__renderTarget),zt=He.get(un.__renderTarget);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let nn=0;nn<Be;nn++)Sr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.get(A).__webglTexture,j,ct+nn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.get(Y).__webglTexture,Ue,Yt+nn)),V.blitFramebuffer(Je,rt,Je+Xe,rt+De,Ye,ut,Ye+Xe,ut+De,V.DEPTH_BUFFER_BIT,V.NEAREST);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||He.has(A)){const gt=He.get(A),un=He.get(Y);Se.bindFramebuffer(V.READ_FRAMEBUFFER,I),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let Ei=0;Ei<Be;Ei++)Sr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gt.__webglTexture,j,ct+Ei):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gt.__webglTexture,j),is?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,un.__webglTexture,Ue,Yt+Ei):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,un.__webglTexture,Ue),j!==0?V.blitFramebuffer(Je,rt,Je+Xe,rt+De,Ye,ut,Ye+Xe,ut+De,V.COLOR_BUFFER_BIT,V.NEAREST):is?V.copyTexSubImage3D($e,Ue,Ye,ut,Yt+Ei,Je,rt,Xe,De):V.copyTexSubImage2D($e,Ue,Ye,ut,Je,rt,Xe,De);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else is?A.isDataTexture||A.isData3DTexture?V.texSubImage3D($e,Ue,Ye,ut,Yt,Xe,De,Be,bt,vn,Rt.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D($e,Ue,Ye,ut,Yt,Xe,De,Be,bt,Rt.data):V.texSubImage3D($e,Ue,Ye,ut,Yt,Xe,De,Be,bt,vn,Rt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ue,Ye,ut,Xe,De,bt,vn,Rt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ue,Ye,ut,Rt.width,Rt.height,bt,Rt.data):V.texSubImage2D(V.TEXTURE_2D,Ue,Ye,ut,Xe,De,bt,vn,Rt);Se.pixelStorei(V.UNPACK_ROW_LENGTH,Pn),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,St),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,ns),Se.pixelStorei(V.UNPACK_SKIP_ROWS,xn),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,xl),Ue===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&V.generateMipmap($e),Se.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){G=0,P=0,k=null,Se.reset(),R.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const Gc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Wa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mR=new mm(-1,1,1,-1,0,1);class gR extends Ft{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const vR=new gR;class vm{constructor(e){this._mesh=new Mt(vR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class xR extends Wa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cl.clone(e.uniforms),this.material=new Un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ev extends Wa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class _R extends Wa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new _e);this._width=i.width,this._height=i.height,t=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xR(Gc),this.copyPass.material.blending=xs,this.timer=new _E}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ev!==void 0&&(a instanceof ev?i=!0:a instanceof _R&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class MR extends Wa{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ke}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const SR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class za extends Wa{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(s,a,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new kn(s,a,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new kn(s,a,{type:zn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=SR;this.highPassUniforms=cl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Un({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _e(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cl.clone(Gc.uniforms),this.blendMaterial=new Un({uniforms:this.copyUniforms,vertexShader:Gc.vertexShader,fragmentShader:Gc.fragmentShader,premultipliedAlpha:!0,blending:_i,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ke,this._oldClearAlpha=1,this._basic=new qn,this._fsQuad=new vm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new _e(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=za.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=za.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new Un({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}za.BlurDirectionX=new _e(1,0);za.BlurDirectionY=new _e(0,1);const pc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class wR extends Wa{constructor(){super(),this.isOutputPass=!0,this.uniforms=cl.clone(pc.uniforms),this.material=new yy({name:pc.name,uniforms:this.uniforms,vertexShader:pc.vertexShader,fragmentShader:pc.fragmentShader}),this._fsQuad=new vm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$p?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ER=73.42,hi=n=>ER*Math.pow(2,n/12),TR=[0,-4,3,-5],tv=[0,7,3,7,0,8,3,7],nv=[24,22,19,20,27,24,22,19];function AR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9;const r=e.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=4,i.connect(r).connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.8),e.sampleRate);for(let F=0;F<2;F+=1){const G=s.getChannelData(F);let P=0;for(let k=0;k<G.length;k+=1){const z=k/G.length;P+=(Math.random()*2-1-P)*(.75-z*.5),G[k]=P*Math.pow(1-z,3)}}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.5,a.connect(o).connect(r);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let F=0;F<c.length;F+=1)c[F]=Math.random()*2-1;const u=()=>{const F=e.createBufferSource();return F.buffer=l,F.loop=!0,F.start(),F},f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=380,f.Q.value=.8;const h=e.createGain();h.gain.value=.07,u().connect(f).connect(h).connect(i);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=95;const m=e.createGain();m.gain.value=.2,u().connect(d).connect(m).connect(i);const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=380;const v=e.createGain();v.gain.value=0,_.connect(v).connect(i),v.connect(a);const p=[0,7,12,15],g=p.map((F,G)=>[-6,5].map(P=>{const k=e.createOscillator();return k.type="sawtooth",k.frequency.value=hi(F),k.detune.value=P+G,k.connect(_),k.start(),k})),y=e.createOscillator();y.type="sawtooth",y.frequency.value=30;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=420;const w=e.createGain();w.gain.value=0,y.connect(S).connect(w).connect(i),y.start();const E=e.createOscillator();E.type="triangle",E.frequency.value=110;const x=e.createGain();x.gain.value=0,E.connect(x).connect(i),E.start();const M=(F,G,P,k,z,D,B=.25,Z=.006)=>{const ae=e.createOscillator(),K=e.createGain();if(ae.type=F,ae.frequency.setValueAtTime(G,k),P!==G&&ae.frequency.exponentialRampToValueAtTime(Math.max(18,P),k+z),K.gain.setValueAtTime(1e-4,k),K.gain.exponentialRampToValueAtTime(D,k+Z),K.gain.exponentialRampToValueAtTime(1e-4,k+z),ae.connect(K).connect(i),B>0){const re=e.createGain();re.gain.value=B,K.connect(re).connect(a)}ae.start(k),ae.stop(k+z+.05)},b=(F,G,P,k,z,D,B=.2,Z=.006,ae=.8)=>{const K=e.createBufferSource();K.buffer=l,K.loop=!0;const re=e.createBiquadFilter();re.type=F,re.Q.value=ae,re.frequency.setValueAtTime(G,k),P!==G&&re.frequency.exponentialRampToValueAtTime(P,k+z);const ce=e.createGain();if(ce.gain.setValueAtTime(1e-4,k),ce.gain.exponentialRampToValueAtTime(D,k+Z),ce.gain.exponentialRampToValueAtTime(1e-4,k+z),K.connect(re).connect(ce).connect(i),B>0){const fe=e.createGain();fe.gain.value=B,ce.connect(fe).connect(a)}K.start(k,Math.random()),K.stop(k+z+.05)},C=(F,G,P,k,z)=>{const D=e.createOscillator();D.type="sawtooth",D.frequency.value=F;const B=e.createBiquadFilter();B.type="lowpass",B.Q.value=2,B.frequency.setValueAtTime(z,G),B.frequency.exponentialRampToValueAtTime(160,G+P);const Z=e.createGain();Z.gain.setValueAtTime(1e-4,G),Z.gain.exponentialRampToValueAtTime(k,G+.018),Z.gain.exponentialRampToValueAtTime(1e-4,G+P),D.connect(B).connect(Z).connect(i);const ae=e.createGain();ae.gain.value=.35,Z.connect(ae).connect(a),D.start(G),D.stop(G+P+.05)},U=(F,G)=>{for(let P=0;P<7;P+=1){const k=F+P*.135+(P>3?.06:0),z=330-P*21+P%2*34,D=e.createOscillator();D.type="sawtooth",D.frequency.setValueAtTime(z*1.12,k),D.frequency.exponentialRampToValueAtTime(z*.82,k+.1);const B=e.createGain();B.gain.setValueAtTime(1e-4,k),B.gain.exponentialRampToValueAtTime(G*(1-P*.07),k+.014),B.gain.exponentialRampToValueAtTime(1e-4,k+.115);for(const[ae,K]of[[820,7],[1350,9]]){const re=e.createBiquadFilter();re.type="bandpass",re.frequency.value=ae,re.Q.value=K,D.connect(re).connect(B)}B.connect(i);const Z=e.createGain();Z.gain.value=.9,B.connect(Z).connect(a),D.start(k),D.stop(k+.14),b("highpass",2200,1800,k,.05,G*.12,.4)}};let L=0,O=0,I=0;return{update(F,G){I+=F;const P=e.currentTime;f.frequency.setTargetAtTime(330+G.wind*900+Math.sin(I*.31)*90,P,.15),h.gain.setTargetAtTime(.05+G.wind*.34+Math.sin(I*.47)*.015,P,.12),_.frequency.setTargetAtTime(300+G.lit*190+G.danger*260,P,.8),v.gain.setTargetAtTime(G.playing?.026+G.lit*.004:.034,P,1),x.gain.setTargetAtTime(G.hum*.05,P,.2),O<P-.5&&(O=P+.05);const k=G.danger>.3?.21:.245;for(;O<P+.14;){const z=Math.floor(L/8)%4,D=L%8,B=TR[z];if(D===0&&g.forEach((Z,ae)=>Z.forEach(K=>K.frequency.setTargetAtTime(hi(B+p[ae]),O,.25))),G.playing){const Z=D%4===0;C(hi(B+tv[D]),O,k*.95,Z?.12:.07,520+G.danger*900+G.lit*120),G.lit>0&&D%2===0&&C(hi(B+12+tv[(D+3)%8]),O,k*1.6,.03+G.lit*.008,900+G.lit*260),G.lit>1&&L%32>=16&&D%4===0&&M("triangle",hi(nv[Math.floor(L/4)%8]),hi(nv[Math.floor(L/4)%8]),O,1.5,.05,1,.06),(D===0||G.danger>.3&&(D===3||D===6))&&(M("sine",92,38,O,.34,.3+G.danger*.16,.2,.004),b("lowpass",320,90,O,.16,.16,.2)),G.danger>.3&&D%2===1&&b("bandpass",3800,3e3,O,.05,.05,.1,.002)}L+=1,O+=k}},crank(F){const G=e.currentTime;w.gain.setTargetAtTime(F>0?.1+F*.08:0,G,.05),y.frequency.setTargetAtTime(24+F*62+Math.sin(I*24)*6*(1-F),G,.05),S.frequency.setTargetAtTime(300+F*900,G,.08)},play(F,G=1){const P=e.currentTime+.004,k=Math.max(.02,Math.min(1,G));if(F==="jump")b("bandpass",380,900,P,.16,.14,.05),M("sine",120,190,P,.1,.09,0);else if(F==="cape")b("lowpass",1500,260,P,.34,.5,.2,.012),b("bandpass",240,520,P+.03,.3,.34,.1),M("sine",82,58,P,.2,.22,0);else if(F==="fold")b("lowpass",900,200,P,.18,.24,.05);else if(F==="land")M("sine",110,42,P,.17,.3*k,.1),b("lowpass",700,160,P,.14,.3*k,.1);else if(F==="heavy")M("sine",92,28,P,.42,.55,.3),b("lowpass",900,110,P,.34,.6,.3);else if(F==="fire")b("highpass",1200,4200,P,.1,.3,.2,.002),M("square",420,120,P,.08,.1,.1),b("bandpass",2600,5400,P+.04,.24,.12,.2,.02,5);else if(F==="latch")M("triangle",1700,1250,P,.14,.17,.6,.002),M("square",640,620,P,.04,.09,.3,.002),M("sawtooth",110,430,P+.03,.5,.045,.1,.06);else if(F==="boost")b("bandpass",420,2400,P,.4,.42,.3,.02,1.2),M("sine",130,330,P,.24,.14,.2);else if(F==="empty")M("square",150,118,P,.07,.055,0);else if(F==="throw")for(let z=0;z<4;z+=1)b("bandpass",1500+z*330,1e3,P+z*.055,.06,.24-z*.045,.2,.01,3);else if(F==="clink")M("triangle",2700,2300,P,.22,.1,.8,.002),M("triangle",4100,3900,P,.12,.05,.6,.002);else if(F==="strike")b("bandpass",320,1500,P,.2,.44,.1,.02,1.3);else if(F==="hit")M("sine",160,52,P,.16,.6,.15,.002),b("lowpass",1900,220,P,.12,.65,.2,.002);else if(F==="down")M("sine",120,34,P,.34,.6,.35,.002),b("lowpass",2300,160,P,.22,.7,.35,.002),b("lowpass",420,90,P+.3,.2,.3,.2);else if(F==="pop")b("highpass",700,3e3,P,.07,.7*k,.6,.001),M("sine",480,90,P,.12,.32*k,.3,.001),b("bandpass",3400,1500,P+.04,.9,.12*k,.3,.03);else if(F==="laugh")U(P,.42*k);else if(F==="spotted")M("sawtooth",294,311,P,.42,.13,.6,.004),M("sawtooth",415,440,P,.42,.1,.6,.004);else if(F==="swing")b("bandpass",280,1e3,P,.17,.32,.1,.03,1.6);else if(F==="shot")b("lowpass",5200,380,P,.11,.65*k,.6,.001),M("square",210,60,P,.07,.22*k,.3,.001);else if(F==="hurt")M("sawtooth",190,62,P,.28,.24,.2,.003),b("lowpass",1100,150,P,.24,.6,.2,.002),M("sine",72,36,P,.36,.5,.1);else if(F==="power")b("lowpass",3e3,130,P,.8,.6,.6,.004),M("sine",58,41,P,1.3,.55,.3),[0,7,12,15,19,24].forEach((z,D)=>C(hi(z+12),P+D*.05,2.4,.09,2600));else if(F==="district")for(let z=0;z<7;z+=1){const D=P+z*.3+z%2*.06;M("square",86,44,D,.11,.16-z*.014,.8,.002),b("lowpass",1500,200,D,.12,.34-z*.03,.8,.002)}else F==="signal"?([0,7,12,19,24].forEach((z,D)=>C(hi(z),P+D*.02,3.4,.13,1900)),b("bandpass",260,1500,P,1.8,.24,.6,.9,1)):F==="ready"?M("sine",hi(36),hi(36),P,.14,.05,.3):F==="door"?(b("lowpass",900,160,P,.22,.55,.6,.002),M("square",74,52,P,.16,.18,.5,.002)):F==="win"?([0,7,12,16,19,24,28].forEach((z,D)=>C(hi(z+12),P+D*.11,3.6,.13,3e3)),M("sine",62,36,P,1.4,.5,.4)):([12,8,3,0].forEach((z,D)=>C(hi(z),P+D*.28,2.1,.17,800)),M("sine",66,26,P,1.6,.5,.4),U(P+1.2,.32))}}}function Fs(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function pr(n,e,t,i){const r=new Float32Array(n*n),s=Fs(i);let a=.5,o=0,l=e;for(let c=0;c<t;c+=1){const u=new Float32Array(l*l);for(let h=0;h<u.length;h+=1)u[h]=s();const f=n/l;for(let h=0;h<n;h+=1){const d=h/f,m=Math.floor(d)%l,_=(m+1)%l;let v=d-Math.floor(d);v=v*v*(3-2*v);for(let p=0;p<n;p+=1){const g=p/f,y=Math.floor(g)%l,S=(y+1)%l;let w=g-Math.floor(g);w=w*w*(3-2*w);const E=u[m*l+y],x=u[m*l+S],M=u[_*l+y],b=u[_*l+S];r[h*n+p]+=a*(E+(x-E)*w+(M-E)*v+(E-x-M+b)*w*v)}}o+=a,a*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=o;return r}function Fn(n,e,t){const i=new gl(n);return e&&(i.wrapS=nl,i.wrapT=nl),t&&(i.colorSpace=ni),i.anisotropy=4,i.needsUpdate=!0,i}function yi(n){return n.getContext("2d")}function Ms(n,e,t,i,r){const s=n.createImageData(e,e),a=[0,0,0];for(let o=0;o<e*e;o+=1)r(t[o],i[o],a),s.data[o*4]=Math.max(0,Math.min(255,a[0])),s.data[o*4+1]=Math.max(0,Math.min(255,a[1])),s.data[o*4+2]=Math.max(0,Math.min(255,a[2])),s.data[o*4+3]=255;n.putImageData(s,0,0)}const Qh=28;function jh(n,e,t){const i=n.quality==="low"?512:1024,r=()=>yi(n.canvas2d(i,i)),s=r(),a=r(),o=r(),l=r(),c=Fs(t),u=i/2,f=pr(u,5,5,t+3),h=pr(u,128,2,t+9),d={brick:[104,66,56],deco:[118,114,108],glass:[46,58,74]},[m,_,v]=d[e];Ms(s,u,f,h,(E,x,M)=>{const b=.55+E*.75+(x-.5)*.35;M[0]=m*b,M[1]=_*b,M[2]=v*b});for(const[E,x]of[[u,0],[0,u],[u,u]])s.drawImage(s.canvas,0,0,u,u,E,x,u,u);if(a.fillStyle="#909090",a.fillRect(0,0,i,i),l.fillStyle=e==="glass"?"#8a8a8a":"#e8e8e8",l.fillRect(0,0,i,i),o.fillStyle="#000",o.fillRect(0,0,i,i),e==="brick"){const E=i/96;for(let x=0;x<96;x+=1){s.fillStyle="rgba(20, 16, 16, 0.42)",s.fillRect(0,x*E,i,Math.max(1,E*.16)),a.fillStyle="rgba(60, 60, 60, 0.7)",a.fillRect(0,x*E,i,Math.max(1,E*.18));const M=i/40;for(let b=0;b<40;b+=1){const C=b*M+x%2*M*.5;s.fillStyle=`rgba(${c()<.5?"10, 8, 8":"190, 120, 96"}, ${(c()*.14).toFixed(3)})`,s.fillRect(C,x*E,M,E),a.fillStyle="rgba(60, 60, 60, 0.5)",a.fillRect(C,x*E,1,E)}}}const p=8,g=e==="glass"?14:e==="deco"?12:10,y=i/p,S=i/g,w=i/1024;for(let E=0;E<p;E+=1){e!=="glass"&&(s.fillStyle=e==="deco"?"rgba(170, 164, 150, 0.35)":"rgba(150, 140, 128, 0.3)",s.fillRect(0,E*y,i,8*w),a.fillStyle="#d8d8d8",a.fillRect(0,E*y,i,8*w),s.fillStyle="rgba(0, 0, 0, 0.4)",s.fillRect(0,E*y+8*w,i,5*w));const x=c()<.35;for(let M=0;M<g;M+=1){const b=e==="glass"?.9:e==="deco"?.44:.5,C=e==="glass"?.84:e==="deco"?.68:.56,U=M*S+S*(1-b)/2,L=E*y+y*(e==="glass"?.08:.2),O=S*b,I=y*C;s.fillStyle=e==="brick"?"rgba(150, 142, 130, 0.75)":e==="deco"?"rgba(74, 70, 66, 0.9)":"rgba(20, 26, 34, 0.9)",s.fillRect(U-5*w,L-5*w,O+10*w,I+10*w);const F=s.createLinearGradient(0,L,0,L+I);if(F.addColorStop(0,"#1d2838"),F.addColorStop(1,"#0b1018"),s.fillStyle=F,s.fillRect(U,L,O,I),a.fillStyle="#c8c8c8",a.fillRect(U-5*w,L-5*w,O+10*w,I+10*w),a.fillStyle="#3c3c3c",a.fillRect(U,L,O,I),l.fillStyle="#3a3a3a",l.fillRect(U,L,O,I),s.fillStyle="rgba(120, 128, 138, 0.35)",e!=="glass"&&(s.fillRect(U+O/2-w,L,2*w,I),s.fillRect(U,L+I/2-w,O,2*w),s.fillStyle="rgba(170, 164, 152, 0.7)",s.fillRect(U-8*w,L+I+4*w,O+16*w,6*w),a.fillStyle="#f0f0f0",a.fillRect(U-8*w,L+I+4*w,O+16*w,6*w)),c()<(x?.85:e==="glass"?.42:.5)){const G=c(),P=.5+c()*.5,k=Math.round(255*P),z=Math.round((G<.75?186:214)*P),D=Math.round((G<.75?104:238)*P),B=o.createLinearGradient(0,L,0,L+I);B.addColorStop(0,`rgb(${k}, ${z}, ${D})`),B.addColorStop(1,`rgb(${Math.round(k*.5)}, ${Math.round(z*.45)}, ${Math.round(D*.4)})`),o.fillStyle=B,o.fillRect(U,L,O,I),o.fillStyle="rgba(0, 0, 0, 0.7)",c()<.4&&o.fillRect(U,L,O,I*(.2+c()*.4)),e!=="glass"&&(o.fillRect(U+O/2-w,L,2*w,I),o.fillRect(U,L+I/2-w,O,2*w))}}}if(e==="deco")for(let E=0;E<g;E+=2)a.fillStyle="#ececec",a.fillRect(E*S-7*w,0,14*w,i),s.fillStyle="rgba(176, 170, 156, 0.4)",s.fillRect(E*S-7*w,0,14*w,i);for(let E=0;E<70;E+=1){const x=c()*i,M=c()*i,b=i*(.05+c()*.2),C=s.createLinearGradient(0,M,0,M+b);C.addColorStop(0,`rgba(8, 9, 12, ${(.15+c()*.25).toFixed(3)})`),C.addColorStop(1,"rgba(8, 9, 12, 0)"),s.fillStyle=C,s.fillRect(x,M,(3+c()*12)*w,b)}return{map:Fn(s.canvas,!0,!0),bump:Fn(a.canvas,!0,!1),glow:Fn(o.canvas,!0,!0),rough:Fn(l.canvas,!0,!1)}}function bR(n){const t=pr(512,4,6,71),i=pr(512,3,4,77),r=pr(512,128,2,79),s=yi(n.canvas2d(512,512)),a=yi(n.canvas2d(512,512)),o=yi(n.canvas2d(512,512)),l=f=>Math.min(1,Math.max(0,(i[f]-.56)*12));let c=0;Ms(s,512,t,r,(f,h,d)=>{const m=(.6+f*.55+(h-.5)*.3)*(1-l(c)*.45);d[0]=88*m,d[1]=92*m,d[2]=102*m,c+=1}),c=0,Ms(a,512,t,r,(f,h,d)=>{const m=(110+f*50+(h-.5)*70)*(1-l(c))+70*l(c);d[0]=m,d[1]=m,d[2]=m,c+=1}),c=0,Ms(o,512,t,r,(f,h,d)=>{const m=235*(1-l(c))+34*l(c)+(h-.5)*20+f*4;d[0]=m,d[1]=m,d[2]=m,c+=1});const u=Fs(83);for(let f=0;f<4;f+=1)s.fillStyle="rgba(14, 15, 19, 0.6)",s.fillRect(0,f*128+3,512,4),a.fillStyle="#d0d0d0",a.fillRect(0,f*128+3,512,5);for(let f=0;f<7;f+=1)s.fillStyle=`rgba(${u()<.5?"20, 21, 26":"118, 120, 128"}, 0.3)`,s.fillRect(u()*512,u()*512,40+u()*70,30+u()*60);return{map:Fn(s.canvas,!0,!0),bump:Fn(a.canvas,!0,!1),rough:Fn(o.canvas,!0,!1)}}function mr(n,e,t){const r=pr(256,4,5,t),s=pr(256,64,2,t+1),a=yi(n.canvas2d(256,256)),o=yi(n.canvas2d(256,256)),l=e==="metal"?.35:.6;if(Ms(a,256,r,s,(c,u,f)=>{const h=255*Math.min(1,1-l*.75+c*l+(u-.5)*.3);f[0]=h,f[1]=h,f[2]=h}),Ms(o,256,r,s,(c,u,f)=>{const h=128+(c-.5)*120+(u-.5)*90;f[0]=h,f[1]=h,f[2]=h}),e==="cloth")for(let c=0;c<256;c+=4)o.fillStyle="rgba(0, 0, 0, 0.28)",o.fillRect(c,0,1,256),o.fillRect(0,c,256,1);if(e==="wood")for(let c=0;c<8;c+=1)a.fillStyle="rgba(0, 0, 0, 0.6)",a.fillRect(c*32,0,3,256),o.fillStyle="#000",o.fillRect(c*32,0,3,256);if(e==="metal"){const c=Fs(t+4);for(let u=0;u<50;u+=1){a.strokeStyle=`rgba(${c()<.5?"0, 0, 0":"255, 255, 255"}, 0.12)`,a.beginPath();const f=c()*256,h=c()*256;a.moveTo(f,h),a.lineTo(f+(c()-.5)*60,h+(c()-.5)*60),a.stroke()}}return{map:Fn(a.canvas,!0,!0),bump:Fn(o.canvas,!0,!1)}}function RR(n,e,t){const r=yi(n.canvas2d(512,512)),s=yi(n.canvas2d(512,512)),a=pr(512,6,5,91),o=pr(512,128,2,93);Ms(r,512,a,o,(u,f,h)=>{const d=.5+u*.6+(f-.5)*.4;h[0]=50*d,h[1]=54*d,h[2]=62*d});const l=512/e,c=(e-t)/2*l;r.fillStyle="rgba(120, 124, 130, 0.45)",r.fillRect(c,c,512-c*2,512-c*2),r.fillStyle="rgba(200, 190, 140, 0.7)";for(let u=0;u<12;u+=1)u<2||u>9||(r.fillRect(u/12*512,0,512/24,2),r.fillRect(0,u/12*512,2,512/24),r.fillRect(u/12*512,510,512/24,2),r.fillRect(510,u/12*512,2,512/24));s.fillStyle="#000",s.fillRect(0,0,512,512);for(const[u,f]of[[.28,.1],[.72,.1],[.28,.9],[.72,.9],[.1,.28],[.1,.72],[.9,.28],[.9,.72]]){const h=s.createRadialGradient(u*512,f*512,0,u*512,f*512,66.56);h.addColorStop(0,"rgba(255, 190, 110, 0.95)"),h.addColorStop(.3,"rgba(210, 130, 60, 0.45)"),h.addColorStop(1,"rgba(120, 60, 20, 0)"),s.fillStyle=h,s.fillRect(0,0,512,512)}return{map:Fn(r.canvas,!0,!0),glow:Fn(s.canvas,!0,!0)}}function CR(n){const e=yi(n.canvas2d(512,256)),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#d9f7a4"),t.addColorStop(.55,"#7ed348"),t.addColorStop(1,"#2f6f2a"),e.fillStyle=t,e.fillRect(0,0,512,256);const i=128;e.fillStyle="#1b1024";for(const r of[-1,1])e.save(),e.translate(i+r*30,100),e.rotate(r*.35),e.beginPath(),e.ellipse(0,0,13,22,0,0,Math.PI*2),e.fill(),e.restore();e.fillStyle="#c2132b",e.beginPath(),e.moveTo(i-70,122),e.quadraticCurveTo(i,238,i+70,122),e.quadraticCurveTo(i,176,i-70,122),e.fill(),e.fillStyle="#fff6da",e.beginPath(),e.moveTo(i-54,142),e.quadraticCurveTo(i,212,i+54,142),e.quadraticCurveTo(i,182,i-54,142),e.fill(),e.strokeStyle="#1b1024",e.lineWidth=2;for(let r=-4;r<=4;r+=1)e.beginPath(),e.moveTo(i+r*11,146),e.lineTo(i+r*10,200),e.stroke();return Fn(e.canvas,!1,!0)}function xm(n){const e=yi(n.canvas2d(128,128)),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.3,"rgba(255, 255, 255, 0.42)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Fn(e.canvas,!1,!0)}function Fy(n,e){const t=[[0,-.2],[.07,-.24],[.1,-.42],[.17,-.24],[.3,-.2],[.36,-.42],[.72,-.4],[1,-.02],[.72,.02],[.56,.18],[.36,.1],[.16,.2],[0,.46]];n.beginPath(),t.forEach(([i,r],s)=>{s===0?n.moveTo(i*e,r*e):n.lineTo(i*e,r*e)});for(let i=t.length-2;i>=0;i-=1)n.lineTo(-t[i][0]*e,t[i][1]*e);n.closePath()}function PR(n){const e=yi(n.canvas2d(512,512)),t=e.createRadialGradient(256,256,60,256,256,250);return t.addColorStop(0,"rgba(255, 246, 206, 1)"),t.addColorStop(.72,"rgba(255, 236, 176, 0.92)"),t.addColorStop(.86,"rgba(255, 226, 150, 0.35)"),t.addColorStop(1,"rgba(255, 220, 140, 0)"),e.fillStyle=t,e.fillRect(0,0,512,512),e.save(),e.globalCompositeOperation="destination-out",e.fillStyle="#000",e.translate(256,250),e.scale(1,1.05),Fy(e,176),e.fill(),e.restore(),Fn(e.canvas,!1,!0)}function LR(n,e){const t=yi(n.canvas2d(512,128));t.fillStyle="#000",t.fillRect(0,0,512,128),t.textAlign="center",t.textBaseline="middle";let i=104;for(t.font=`800 ${i}px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif`;t.measureText(e).width>470&&i>30;)i-=4,t.font=`800 ${i}px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif`;return t.strokeStyle="#ffffff",t.lineWidth=5,t.strokeText(e,256,68),t.fillStyle="rgba(255, 255, 255, 0.35)",t.fillText(e,256,68),Fn(t.canvas,!1,!0)}const Vn=9,an=38,Ni=Vn*an/2,IR=2.2,Fo=.45,Ls=[{name:"The Narrows",colour:16752717,generator:0,style:"brick"},{name:"Diamond District",colour:8377599,generator:0,style:"glass"},{name:"Old Gotham",colour:16767370,generator:0,style:"deco"}],ef=[[1,5,44],[7,5,60],[4,1,56]],ta=[4,7];class Su{constructor(){this.buildings=[],this.generators=[],this.cells=[],this.tiers=[],this.from=new H,this.toward=new H,this.spots=[];const e=Fs(1939);for(let t=0;t<Vn;t+=1)for(let i=0;i<Vn;i+=1){const r=t*Vn+i,s=(i-(Vn-1)/2)*an,a=(t-(Vn-1)/2)*an,o=Math.atan2(s,-a),l=Math.abs(o)<Math.PI/3?2:o>0?1:0,c=ef.findIndex(([E,x])=>E===i&&x===t);let u="plain";c>=0?u="generator":i===ta[0]&&t===ta[1]?u="start":i===4&&t===4&&(u="signal");const f=ef.some(([E,x])=>Math.abs(E-i)+Math.abs(x-t)<=1)||Math.abs(i-4)+Math.abs(t-4)<=1||Math.abs(i-ta[0])+Math.abs(t-ta[1])<=1;u==="plain"&&!f&&e()<.17&&(u="spire");const h=[[25,41],[36,62],[34,56]];let d=h[l][0]+e()*(h[l][1]-h[l][0]);u==="generator"?d=ef[c][2]:u==="start"?d=46:u==="signal"?d=72:i===4&&t===6?d=34:u==="spire"&&(d=84+e()*26);const m=Ls[l].style,_=u==="signal"?"deco":e()<.72?m:e()<.5?"brick":"deco",v=u==="plain"?21+e()*6:27,p=u==="plain"?21+e()*6:27,g=[],y=(E,x,M)=>{const b={x0:s-v/2+E,x1:s+v/2-E,y0:x,y1:M,z0:a-p/2+E,z1:a+p/2-E,roof:!0,building:r};g.push(b)};u==="spire"?(y(0,0,d*.42),y(3.6,d*.42,d*.72),y(7,d*.72,d)):u==="signal"?(y(0,0,50),y(3.2,50,d)):u==="plain"&&e()<.4?(y(0,0,d*(.68+e()*.12)),y(3.4,g[0].y1,d)):y(0,0,d);const S={id:r,i,j:t,x:s,z:a,style:_,district:l,tiers:g,roof:d,props:[],role:u,door:{x:s,z:a}};this.buildings.push(S),this.tiers.push(...g);const w=[...g];this.furnish(S,w,e),this.cells.push(w),c>=0&&(this.generators[c]=S,Ls[l].generator=r)}this.start=this.buildings[ta[1]*Vn+ta[0]],this.signal=this.buildings[4*Vn+4]}furnish(e,t,i){const r=e.tiers[e.tiers.length-1],s=r.x1-r.x0,a=r.z1-r.z0,o=r.y1,l=(S,w,E,x,M,b,C=1,U=0)=>{e.props.push({kind:S,x:w,y:o,z:E,turn:U,size:C}),b>0&&t.push({x0:w-x,x1:w+x,y0:o,y1:o+b,z0:E-M,z1:E+M,roof:!1,building:e.id})};if(e.role==="spire"){l("mast",e.x,e.z,.5,.5,6,1.5),e.door={x:e.x,z:r.z1-1.5};return}const c=[[-1,-1],[1,-1],[1,1],[-1,1]],u=e.role==="start"?0:Math.floor(i()*4),f=(S,w,E)=>{const[x,M]=c[(u+S)%4];return[e.x+x*(s/2-w),e.z+M*(a/2-E)]},[h,d]=f(0,3.4,3.6);if(l("stairs",h,d,1.6,2,2.9),e.door={x:h+(h<e.x?2.6:-2.6),z:d},e.role==="generator"&&t.push({x0:e.x-3.1,x1:e.x+3.1,y0:o,y1:o+2.6,z0:e.z-1.3,z1:e.z+1.3,roof:!1,building:e.id}),e.role==="signal"&&t.push({x0:e.x-1.6,x1:e.x+1.6,y0:o,y1:o+3,z0:e.z-1.1,z1:e.z+1.1,roof:!1,building:e.id}),e.role==="signal"){const[S,w]=f(2,3,3);l("mast",S,w,.4,.4,5,1.2);return}const[m,_]=f(2,3.8,3.8);e.role!=="generator"&&(e.style==="brick"?i()<.75:i()<.25)?l("tank",m,_,1.9,1.9,6.4):i()<.5?l("mast",m,_,.4,.4,5):l("chimney",m,_,.9,.9,3.2);const[v,p]=f(1,3.2,3);if(l("ac",v,p,1.5,1,1.5),i()<.6&&l("ac",v,p+(p<e.z?3:-3),1.5,1,1.5),e.role==="generator")return;const[g,y]=f(3,3.4,3.4);i()<.5?l("skylight",g,y,1.8,1.8,1.1):(l("vent",g,y,.5,.5,1.4),l("vent",g+(g<e.x?1.8:-1.8),y,.5,.5,1.4)),e.role==="plain"&&i()<.34&&l("sign",e.x,e.z>0?r.z0+.6:r.z1-.6,5,.25,0,1,e.z>0?Math.PI:0)}cell(e,t){const i=Math.floor((e+Ni)/an),r=Math.floor((t+Ni)/an);return i<0||r<0||i>=Vn||r>=Vn?null:this.cells[r*Vn+i]}buildingAt(e,t){const i=Math.floor((e+Ni)/an),r=Math.floor((t+Ni)/an);if(i<0||r<0||i>=Vn||r>=Vn)return null;const s=this.buildings[r*Vn+i],a=s.tiers[0],o=.6;return e>a.x0-o&&e<a.x1+o&&t>a.z0-o&&t<a.z1+o?s:null}ground(e,t,i,r=.35){const s=this.cell(e,t);let a=0;if(!s)return a;for(const o of s){if(e<o.x0-r||e>o.x1+r||t<o.z0-r||t>o.z1+r)continue;let l=o.y1;o.roof&&Math.min(e-o.x0,o.x1-e,t-o.z0,o.z1-t)<.62&&(l+=Fo),l<=i+.55&&l>a&&(a=l)}return a}resolve(e,t,i){const r=this.cell(e.x,e.z);let s=null;if(!r)return s;for(const a of r){const o=a.roof?a.y1+Fo:a.y1;if(e.y+.55>=o||e.y+i<=a.y0)continue;const l=a.x0-t,c=a.x1+t,u=a.z0-t,f=a.z1+t;if(e.x<=l||e.x>=c||e.z<=u||e.z>=f)continue;const h=e.x-l,d=c-e.x,m=e.z-u,_=f-e.z,v=Math.min(h,d,m,_);v===h?e.x=l:v===d?e.x=c:v===m?e.z=u:e.z=f,s=a}return s}static enter(e,t,i,r,s,a,o,l,c){let u=0,f=l;const h=(d,m,_,v)=>{if(Math.abs(m)<1e-7)return d>=_&&d<=v;let p=(_-d)/m,g=(v-d)/m;if(p>g){const y=p;p=g,g=y}return u=Math.max(u,p),f=Math.min(f,g),u<=f};return!h(t,s,e.x0-c,e.x1+c)||!h(i,a,e.y0-c,e.y1+c)||!h(r,o,e.z0-c,e.z1+c)?1/0:u}ray(e,t,i,r=0){let s=i;for(const a of this.tiers){const o=(a.x0+a.x1)/2-e.x,l=(a.z0+a.z1)/2-e.z;if(o*o+l*l>(i+22)*(i+22))continue;const c=Su.enter(a,e.x,e.y,e.z,t.x,t.y,t.z,s,r);c<s&&(s=c)}return s}rayAll(e,t,i,r){let s=this.ray(e,t,i,r);const a=this.cell(e.x,e.z);if(a)for(const o of a){if(o.roof)continue;const l=Su.enter(o,e.x,e.y,e.z,t.x,t.y,t.z,s,r);l<s&&(s=l)}return s}clear(e,t,i,r,s,a){this.from.set(e,t,i),this.toward.set(r-e,s-t,a-i);const o=this.toward.length();return o<.01?!0:(this.toward.multiplyScalar(1/o),this.ray(this.from,this.toward,o)>=o-.05)}ledge(e,t,i,r,s,a){this.spots.length=0;const o=Math.cos(s);for(const l of this.tiers){const c=Math.max(l.x0,Math.min(l.x1,i.x))-i.x,u=Math.max(l.z0,Math.min(l.z1,i.z))-i.z,f=l.y1-i.y;if(!(c*c+u*u+f*f>r*r))for(let h=0;h<4;h+=1){const d=h===0?-1:h===1?1:0,m=h===2?-1:h===3?1:0;for(let _=0;_<=6;_+=1){const v=.04+_/6*.92,p=d<0?l.x0:d>0?l.x1:l.x0+(l.x1-l.x0)*v,g=m<0?l.z0:m>0?l.z1:l.z0+(l.z1-l.z0)*v,y=p-i.x,S=l.y1-i.y,w=g-i.z,E=Math.sqrt(y*y+S*S+w*w);if(E>r||E<6||y*d+w*m>0)continue;const x=p-e.x,M=l.y1-e.y,b=g-e.z,C=(x*t.x+M*t.y+b*t.z)/Math.max(.001,Math.sqrt(x*x+M*M+b*b));C<o||this.spots.push({x:p,y:l.y1+Fo,z:g,nx:d,nz:m,score:Math.acos(Math.min(1,C))+E*.003-(S>0?.05:0)})}}}this.spots.sort((l,c)=>l.score-c.score);for(let l=0;l<Math.min(10,this.spots.length);l+=1){const c=this.spots[l];if(this.clear(i.x,i.y,i.z,c.x+c.nx*.7,c.y+.6,c.z+c.nz*.7))return a.x=c.x,a.y=c.y,a.z=c.z,a.nx=c.nx,a.nz=c.nz,!0}return!1}}const Oy=4.2,NR=4;class DR{constructor(e,t,i,r){this.particles=r,this.list=[],this.clouds=[],this.matrix=new yt,this.spin=new Mr,this.lean=new Bi,this.size=new H,this.looseIn=6;const s=Fs(1940),a=[],o=(_,v,p)=>{this.list.push({home:new H(_,v,p),at:new H(_,v,p),size:1.05+s()*.45,phase:s()*20,alive:!0,loose:!1})};for(const _ of i.buildings){for(const[v,p]of[[1,0],[0,1]]){const g=i.buildings.find(G=>G.i===_.i+v&&G.j===_.j+p);if(!g||_.role==="start"||g.role==="start"||_.role==="signal"||g.role==="signal")continue;const y=_.tiers[0],S=g.tiers[0];if(Math.abs(y.y1-S.y1)>16||s()>.52)continue;const w=(s()-.5)*12,E=v?y.x1:_.x+w,x=v?_.z+w:y.z1,M=v?S.x0:_.x+w,b=v?_.z+w:S.z0,C=y.y1+.5,U=S.y1+.5;let L=E,O=C,I=x;for(let G=1;G<=8;G+=1){const P=G/8,k=E+(M-E)*P,z=C+(U-C)*P-Math.sin(P*Math.PI)*.7,D=x+(b-x)*P;a.push(L,O,I,k,z,D),L=k,O=z,I=D}const F=2+Math.floor(s()*2);for(let G=0;G<F;G+=1){const P=(G+.7)/(F+.4);o(E+(M-E)*P+(s()-.5),C+(U-C)*P+3+s()*3.4,x+(b-x)*P+(s()-.5))}}if(_.role!=="start"&&_.role!=="signal"&&_.role!=="spire"&&s()<.3){const v=_.x+(s()-.5)*8,p=_.z+(s()-.5)*8,g=_.roof+11+s()*10;for(let y=0;y<3;y+=1)o(v+Math.cos(y*2.1)*1.9,g+y*.8,p+Math.sin(y*2.1)*1.9);a.push(v,_.roof,p,v,g-3.2,p)}}const l=new Ft;l.setAttribute("position",new ot(a,3));const c=new ay({color:10129272});t.add(new gg(l,c));const u=new Ft;this.tethers=new cn(new Float32Array(this.list.length*6),3).setUsage(_s),u.setAttribute("position",this.tethers);const f=new gg(u,c);f.frustumCulled=!1,t.add(f);const h=CR(e),d=new hE({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.42,roughness:.22,clearcoat:.8,envMapIntensity:2});this.mesh=new di(new It(1,16,11).scale(1,1.14,1),d,this.list.length),this.knots=new di(new Ji(.16,.26,6).translate(0,-1.24,0),new ht({color:6040198,roughness:.5}),this.list.length);const m=[16777215,16777215,14263551,16773242];this.list.forEach((_,v)=>this.mesh.setColorAt(v,new Ke(m[Math.floor(s()*m.length)])));for(const _ of[this.mesh,this.knots])_.instanceMatrix.setUsage(_s),_.frustumCulled=!1,t.add(_);this.mesh.castShadow=!0}reset(){for(const e of this.list)e.alive=!0,e.loose=!1,e.at.copy(e.home);this.clouds.length=0,this.looseIn=6}get loose(){let e=0;for(const t of this.list)t.alive&&t.loose&&(e+=1);return e}pop(e){e.alive=!1,this.clouds.push({x:e.at.x,y:e.at.y,z:e.at.z,age:0,hot:!0}),this.particles.burst(e.at.x,e.at.y,e.at.z,26,7,.7,.55,.5,1.4,.25),this.particles.burst(e.at.x,e.at.y,e.at.z,10,9,.5,.2,1.1,.3,1.5,-8)}nearest(e,t,i,r){let s=null;for(const a of this.list){if(!a.alive)continue;const o=a.at.x-e.x,l=a.at.y-e.y,c=a.at.z-e.z,u=Math.hypot(o,l,c);if(u>i)continue;const f=Math.acos(Math.min(1,(o*t.x+l*t.y+c*t.z)/Math.max(.01,u)));f<r&&(!s||f<s.angle)&&(s={balloon:a,angle:f})}return s}update(e,t,i,r,s){let a=null;if(this.looseIn-=e,this.looseIn<=0&&r>0&&(this.looseIn=9,this.loose<r)){let o=null,l=60;for(const c of this.list){const u=c.at.distanceTo(i);c.alive&&!c.loose&&u>20&&u<l&&(l=u,o=c)}o&&(o.loose=!0)}this.list.forEach((o,l)=>{if(o.alive){if(o.loose){const m=i.x-o.at.x,_=i.y-o.at.y,v=i.z-o.at.z,p=Math.hypot(m,_,v)||1;p>an*3&&(o.loose=!1);const g=s*e/p;o.at.x+=m*g,o.at.y+=_*g*.9+Math.sin(t*1.7+o.phase)*e*.6,o.at.z+=v*g}else o.at.set(o.home.x+Math.sin(t*.6+o.phase)*.7,o.home.y+Math.sin(t*.9+o.phase*2)*.45,o.home.z+Math.cos(t*.5+o.phase)*.7);const u=o.size+.75,f=i.x-o.at.x,h=(i.y-o.at.y)*.8,d=i.z-o.at.z;f*f+h*h+d*d<u*u&&(a=o)}const c=l*2;if(o.alive){this.lean.set(Math.sin(t*.8+o.phase)*.12,Math.atan2(i.x-o.at.x,i.z-o.at.z),Math.sin(t*.7+o.phase)*.14),this.spin.setFromEuler(this.lean),this.size.setScalar(o.size),this.matrix.compose(o.at,this.spin,this.size),this.tethers.setXYZ(c,o.at.x,o.at.y-o.size*1.3,o.at.z);const u=o.loose?1.6:3.4;this.tethers.setXYZ(c+1,o.loose?o.at.x+Math.sin(t*2+o.phase)*.3:o.home.x,o.at.y-o.size-u,o.loose?o.at.z:o.home.z)}else this.matrix.makeScale(0,0,0),this.tethers.setXYZ(c,0,-50,0),this.tethers.setXYZ(c+1,0,-50,0);this.mesh.setMatrixAt(l,this.matrix),this.knots.setMatrixAt(l,this.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.knots.instanceMatrix.needsUpdate=!0,this.tethers.needsUpdate=!0;for(let o=this.clouds.length-1;o>=0;o-=1){const l=this.clouds[o];if(l.age+=e,l.age>NR){this.clouds.splice(o,1);continue}if(Math.random()<e*34){const c=Math.random()*Math.PI*2,u=Math.random()*Oy*.8;this.particles.emit({x:l.x+Math.cos(c)*u,y:l.y+(Math.random()-.6)*2.4,z:l.z+Math.sin(c)*u,vx:0,vy:-.4,vz:0,life:1.4,size:2.4,r:.07,g:.24,b:.05,drag:.5})}}return a}}function En(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=iv(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][h]);const m=iv(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function iv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new cn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){const _=u.getComponent(h,m);o.setComponent(h+f,m,_)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}const tf=30,rv=40,UR=19,sv=.5;function sn(n,e){const t=new Ke(e),i=n.getAttribute("position").count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=t.r,r[s*3+1]=t.g,r[s*3+2]=t.b;return n.setAttribute("color",new cn(r,3)),n.index?n.toNonIndexed():n}class FR{constructor(e,t,i,r){this.city=i,this.particles=r,this.list=[],this.pace=1,this.damage=.14,this.models=[],this.rounds=[],this.matrix=new yt,this.quaternion=new Mr,this.a=new H,this.b=new H,this.stretch=new H,this.forward=new H(0,0,1),this.aims=new Map;const s=mr(e,"cloth",311),a=new ht({vertexColors:!0,map:s.map,bumpMap:s.bump,bumpScale:1,roughness:.82,envMapIntensity:1.4}),o=new ht({color:4870234,map:s.map,roughness:.4,metalness:.7}),l=new ht({color:10119740,map:s.map,roughness:.7}),c=new ht({color:2236962,emissive:16770736,emissiveIntensity:4}),u=e.canvas2d(32,128),f=u.getContext("2d"),h=f.createLinearGradient(0,0,0,128);h.addColorStop(0,"rgba(255, 255, 255, 1)"),h.addColorStop(.35,"rgba(255, 255, 255, 0.35)"),h.addColorStop(1,"rgba(255, 255, 255, 0)"),f.fillStyle=h,f.fillRect(0,0,32,128);const d=new gl(u),m=xm(e),_=new Ji(Math.tan(sv*.62)*11,11,20,1,!0);_.translate(0,-5.5,0).rotateX(-Math.PI/2);const v=(w,E,x)=>{const M=new It(.145,14,10).scale(.92,1.12,.96).translate(0,1.66,.015),b=[sn(new Nt(.26,.19,.6,12).scale(1.1,1,.72).translate(0,1.2,0),w),sn(new Nt(.2,.29,.36,12).scale(1.05,1,.8).translate(0,.82,0),w),sn(new It(.28,12,8).scale(1.1,.42,.72).translate(0,1.48,0),w),sn(new Nt(.07,.08,.14,8).translate(0,1.54,0),15328214),sn(M,15920610),sn(new Ps(.075,.018,5,12,Math.PI).rotateZ(Math.PI).scale(1,.75,1).translate(0,1.62,.14),12850476),sn(new It(.028,8,6).translate(0,1.665,.16),14164026),sn(new It(.024,6,5).translate(-.052,1.71,.128),1314844),sn(new It(.024,6,5).translate(.052,1.71,.128),1314844),sn(new It(.1,8,6).translate(-.12,1.75,-.03),x),sn(new It(.1,8,6).translate(.12,1.75,-.03),x),sn(new It(.12,8,6).translate(0,1.8,-.05),x),sn(new Zt(.05,.34,.02).translate(0,1.28,.175),14729788),sn(new ys(.068,.4,4,8).rotateZ(-.16).translate(-.33,1.2,0),w)],C=En([sn(new ys(.088,.56,4,8).translate(0,-.36,0),E),sn(new Zt(.13,.1,.28).translate(0,-.76,.05),1447452)]),U=En([sn(new ys(.068,.42,4,8).rotateX(-Math.PI/2).translate(0,0,.26),w),sn(new It(.066,8,6).translate(0,0,.54),15328214)]);return{body:En(b),leg:C,arm:U}},p={thug:v(7158432,2964012,4177738),gunner:v(3115594,3680074,14832684)},g=new Nt(.052,.028,.85,8).rotateX(-.5).translate(0,.36,.72),y=En([new Zt(.07,.11,.62).translate(0,0,.72),new Nt(.1,.1,.06,12).rotateZ(Math.PI/2).translate(0,-.1,.74),new Nt(.025,.025,.34,8).rotateX(Math.PI/2).translate(0,.02,1.18)]),S=new Nt(.05,.035,.2,10).rotateX(Math.PI/2);for(let w=0;w<tf;w+=1){const E=w%5<3?"thug":"gunner",x=p[E],M=new fn;M.name=`foe-${w}`;const b=(z,D,B,Z,ae,K)=>{const re=new Mt(z,D);return re.position.set(Z,ae,K),re.castShadow=!0,re.receiveShadow=!0,B.add(re),re},C=b(x.body,a,M,0,0,0),U=b(x.leg,a,M,-.12,.8,0),L=b(x.leg,a,M,.12,.8,0),O=new fn;O.position.set(.31,1.4,.02),C.add(O),b(x.arm,a,O,0,0,0);const I=b(y,o,O,0,0,0),F=b(g,l,O,0,0,0);I.visible=E==="gunner",F.visible=E==="thug",b(S,o,C,-.36,1.02,.18);const G=b(new Ha(.045,10),c,C,-.36,1.02,.285);G.castShadow=!1;const P=new Mt(_,new qn({map:d,color:16768926,transparent:!0,opacity:.12,blending:_i,depthWrite:!1,side:Xn,fog:!1}));P.position.set(-.36,1.02,.3),P.rotation.x=.09,C.add(P);const k=new Mt(new Fi(6,9).rotateX(-Math.PI/2),new qn({map:m,color:16767120,transparent:!0,opacity:.34,blending:_i,depthWrite:!1,fog:!1}));k.position.set(-.3,.07,7.4),M.add(k),M.visible=!1,t.add(M),this.models.push({detour:0,group:M,body:C,legL:U,legR:L,arm:O,gun:I,bat:F,cone:P,pool:k,swing:0,walk:0}),this.list.push({id:w,kind:E,used:!1,at:new H,facing:0,state:"patrol",timer:0,hp:1,alert:0,region:i.start.tiers[0],home:0})}this.tracers=new di(new Zt(.06,.06,1.6),new qn({color:new Ke(5,3.4,1.4)}),rv),this.tracers.frustumCulled=!1,this.tracers.count=0,this.sights=new di(new Zt(.025,.025,1).translate(0,0,.5),new qn({color:new Ke(3,.2,.15),transparent:!0,opacity:.55,blending:_i,depthWrite:!1}),tf),this.sights.frustumCulled=!1,this.sights.count=0,t.add(this.tracers,this.sights)}clear(){for(const e of this.list)e.used=!1;for(const e of this.models)e.group.visible=!1;this.rounds.length=0,this.aims.clear(),this.tracers.count=0,this.sights.count=0}get hunting(){let e=0;for(const t of this.list)t.used&&t.state!=="patrol"&&t.state!=="down"&&(e+=1);return e}get attacking(){let e=0;for(const t of this.list)t.used&&(t.state==="windup"||t.state==="aim")&&(e+=1);return e}spawn(e,t,i,r,s){for(const a of this.list){if(a.used||a.kind!==e)continue;a.used=!0,a.region=t,a.at.set(Math.max(t.x0+1,Math.min(t.x1-1,i)),t.y1,Math.max(t.z0+1,Math.min(t.z1-1,r))),a.facing=Math.random()*Math.PI*2,a.state="patrol",a.timer=Math.random()*2,a.hp=e==="thug"?2:1,a.alert=0,a.home=s;const o=this.models[a.id];return o.group.visible=!0,o.body.rotation.set(0,0,0),o.group.rotation.set(0,0,0),o.swing=0,a}return null}garrison(e,t,i){const r=e.tiers[e.tiers.length-1];for(let s=0;s<t+i;s+=1){const a=s/(t+i)*Math.PI*2+e.id;this.spawn(s<t?"thug":"gunner",r,e.x+Math.cos(a)*7,e.z+Math.sin(a)*7,s)}}call(e,t,i,r){let s=e.tiers[e.tiers.length-1];for(const c of e.tiers)Math.abs(t.at.y-c.y1)<1.6&&(s=c);const a=s===e.tiers[e.tiers.length-1],o=t.at.y-s.y1>1.6?i:0;let l=0;for(let c=0;c<i+r;c+=1){const u=a?e.door.x+c%2*1.2:t.at.x>e.x?s.x0+1.5:s.x1-1.5,f=a?e.door.z+Math.floor(c/2)*1.2:t.at.z>e.z?s.z0+1.5:s.z1-1.5,h=this.spawn(c<i-o?"thug":"gunner",s,u,f,c);h&&(h.state="hunt",h.alert=1,h.timer=0,h.facing=Math.atan2(t.at.x-h.at.x,t.at.z-h.at.z),this.particles.burst(h.at.x,h.at.y+1,h.at.z,10,2,.7,.5,.25,.4,.2),l+=1)}return l}near(e,t,i){let r=null,s=1/0;for(const a of this.list){if(!a.used||a.state==="down")continue;const o=a.at.x-e.x,l=a.at.y-e.y,c=a.at.z-e.z,u=Math.hypot(o,l,c);if(u>i||l>3)continue;const f=(-Math.sin(t)*o-Math.cos(t)*c)/Math.max(.01,Math.hypot(o,c));if(f<.1&&u>3)continue;const h=u-f*3;h<s&&(s=h,r=a)}return r}hit(e,t,i){const r=e.state==="patrol"&&e.alert<1,s=e.state==="stunned"||e.state==="laughing";e.hp-=r||s?2:1,e.facing=Math.atan2(t-e.at.x,i-e.at.z);const a=Math.hypot(e.at.x-t,e.at.z-i)||1;return e.at.x+=(e.at.x-t)/a*.6,e.at.z+=(e.at.z-i)/a*.6,e.hp<=0?(e.state="down",e.timer=5,r?"silent":"down"):(e.state="stunned",e.timer=.6,e.alert=1,"hurt")}stun(e,t){e.state!=="down"&&(e.state="stunned",e.timer=Math.max(e.timer,t),e.alert=1)}gas(e,t,i,r){let s=0;for(const a of this.list)!a.used||a.state==="down"||a.state==="laughing"||Math.hypot(a.at.x-e,a.at.y+1-t,a.at.z-i)>r||(a.state="laughing",a.timer=5,a.alert=1,s+=1);return s}walk(e,t,i,r,s){const a=t-e.at.x,o=i-e.at.z,l=Math.hypot(a,o);if(this.face(e,Math.atan2(a,o),s*7),l<.05)return l;const c=Math.min(l,r*s),u=this.models[e.id];u.detour=Math.max(0,u.detour-s);const f=u.detour>0?e.id%2?1.25:-1.25:0,h=(a*Math.cos(f)-o*Math.sin(f))/l,d=(a*Math.sin(f)+o*Math.cos(f))/l,m=e.at.x,_=e.at.z;e.at.x+=h*c,e.at.z+=d*c,this.city.resolve(e.at,.4,1.8),l>1.5&&Math.hypot(e.at.x-m,e.at.z-_)<c*.75&&(u.detour=.9);const v=e.region;return e.at.x=Math.max(v.x0+.9,Math.min(v.x1-.9,e.at.x)),e.at.z=Math.max(v.z0+.9,Math.min(v.z1-.9,e.at.z)),e.at.y=v.y1,this.models[e.id].walk+=c*2.6,l}face(e,t,i){let r=t-e.facing;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;e.facing+=r*Math.min(1,i)}update(e,t,i,r){let s=0;for(const a of this.list){if(!a.used)continue;const o=this.models[a.id];a.timer-=e;const l=i.at.x-a.at.x,c=i.at.z-a.at.z,u=i.at.y-a.at.y,f=Math.hypot(l,c),h=Math.hypot(f,u),d=Math.atan2(l,c),m=Math.abs(u)<2&&i.at.x>a.region.x0-1&&i.at.x<a.region.x1+1&&i.at.z>a.region.z0-1&&i.at.z<a.region.z1+1;let _=!1;h<60&&a.state!=="down"&&(_=this.city.clear(a.at.x,a.at.y+1.6,a.at.z,i.chest.x,i.chest.y,i.chest.z));const v=this.attacking;if(a.state==="patrol"){const x=(a.region.x1-a.region.x0)/2-3,M=(a.region.z1-a.region.z0)/2-3,b=Math.floor(t/9+a.home*1.4+a.id)%4,C=(a.region.x0+a.region.x1)/2+(b===0||b===3?-x:x)*.72,U=(a.region.z0+a.region.z1)/2+(b<2?-M:M)*.72;this.walk(a,C,U,1.7,e)<.6&&(a.facing+=Math.sin(t*1.1+a.id)*e*1.2);let L=d-a.facing;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;const O=_&&h<UR&&Math.abs(L)<sv&&u>-6&&u<7,I=_&&i.grounded&&h<3.6&&Math.hypot(i.velocity.x,i.velocity.z)>5;if(a.alert=Math.max(0,Math.min(1,a.alert+(O?e*(h<8?3.4:1.9)*this.pace:I?e*1.6:-e*.4))),a.alert>=1){a.state="hunt",a.timer=.35,r.spotted(a);for(const F of this.list)F.used&&F!==a&&F.state==="patrol"&&F.region===a.region&&(F.alert=Math.max(F.alert,.7))}}else if(a.state==="hunt")!_&&!m?(a.alert-=e*.16,a.alert<=0&&(a.state="patrol",a.alert=0)):a.alert=1,a.kind==="thug"?m?(this.walk(a,i.at.x,i.at.z,5.4*(.85+this.pace*.15),e),f<1.9&&Math.abs(u)<1.7&&a.timer<=0&&v<2&&(a.state="windup",a.timer=.55/this.pace)):_&&this.walk(a,i.at.x,i.at.z,3.4,e):(this.face(a,d,e*6),m&&f<5&&this.walk(a,a.at.x-l,a.at.z-c,2.2,e),this.face(a,d,e*8),_&&h<46&&a.timer<=0&&v<2&&(a.state="aim",a.timer=1.05/this.pace,this.aims.set(a.id,new H().copy(i.chest))));else if(a.state==="windup")this.face(a,d,e*5),o.swing=Math.min(1,o.swing+e*4),a.timer<=0&&(r.swing(),o.swing=-1,f<2.4&&Math.abs(u)<1.7&&r.hurt(this.damage,a.at.x,a.at.z,"thug"),a.state="hunt",a.timer=1/this.pace);else if(a.state==="aim"){this.face(a,d,e*8);const x=this.aims.get(a.id);x&&a.timer>.3&&x.lerp(i.chest,Math.min(1,e*9)),!_&&a.timer>.3?(a.state="hunt",a.timer=.6):a.timer<=0&&(a.state="fire",a.timer=.34,o.swing=3)}else if(a.state==="fire"){const x=Math.ceil(Math.max(0,a.timer)/.12),M=this.aims.get(a.id);if(M&&o.swing>x&&this.rounds.length<rv){o.swing=x,this.a.set(a.at.x+Math.sin(a.facing)*1.2,a.at.y+1.42,a.at.z+Math.cos(a.facing)*1.2),this.b.subVectors(M,this.a).normalize(),this.b.x+=(Math.random()-.5)*.025,this.b.y+=(Math.random()-.5)*.02;const b=Math.min(70,this.city.ray(this.a,this.b,70));this.rounds.push({x:this.a.x,y:this.a.y,z:this.a.z,dx:this.b.x,dy:this.b.y,dz:this.b.z,left:b,fromX:a.at.x,fromZ:a.at.z}),this.particles.burst(this.a.x,this.a.y,this.a.z,4,3,.12,.5,3,2,.8),r.shot(a)}a.timer<=0&&(a.state="hunt",a.timer=(1.7+Math.random()*.8)/this.pace,o.swing=0)}else if(a.state==="stunned"||a.state==="laughing")a.timer<=0&&(a.state="hunt",a.timer=.3);else if(a.state==="down"&&a.timer<=0){a.used=!1,o.group.visible=!1;continue}if(o.group.visible=h<170,!o.group.visible)continue;const p=a.state==="down",g=a.state==="laughing";o.group.position.copy(a.at),o.group.rotation.y=a.facing;const y=p?Math.min(1,(5-a.timer)*4.5):0;o.body.rotation.x+=((p?0:a.state==="stunned"?.4:g?.45+Math.sin(t*17)*.13:a.state==="hunt"?.12:0)-o.body.rotation.x)*Math.min(1,e*10),o.group.rotation.x=-y*1.5,o.group.position.y=a.at.y+y*.22,o.body.position.y=g?Math.abs(Math.sin(t*17))*.06:0;const S=Math.sin(o.walk)*(p?.1:.62);if(o.legL.rotation.x=S,o.legR.rotation.x=-S,a.kind==="thug")o.swing<0&&(o.swing=Math.min(0,o.swing+e*3)),o.arm.rotation.x=a.state==="windup"?-o.swing*1.7:o.swing<0?.9*-o.swing:.35,o.arm.rotation.y=o.swing<0?o.swing*1.1:0;else{const x=this.aims.get(a.id),M=x&&(a.state==="aim"||a.state==="fire")?Math.atan2(x.y-a.at.y-1.4,Math.hypot(x.x-a.at.x,x.z-a.at.z)):-.45;o.arm.rotation.x+=(-M-o.arm.rotation.x)*Math.min(1,e*12)}const w=!p&&!g;o.cone.visible=w,o.pool.visible=w&&a.state!=="stunned";const E=a.state==="patrol"?a.alert:1;for(const x of[o.cone,o.pool])x.material instanceof qn&&x.material.color.setRGB(1,.85-E*.5,.56-E*.42);if(a.state==="aim"&&s<tf){const x=this.aims.get(a.id);if(x){this.a.set(a.at.x+Math.sin(a.facing)*1.1,a.at.y+1.42,a.at.z+Math.cos(a.facing)*1.1),this.b.subVectors(x,this.a);const M=this.b.length();this.quaternion.setFromUnitVectors(this.forward,this.b.normalize());const b=a.timer<.3?2.6:1;this.sights.setMatrixAt(s,this.matrix.compose(this.a,this.quaternion,this.stretch.set(b,b,M))),s+=1}}}this.sights.count=s,this.sights.instanceMatrix.needsUpdate=!0;for(let a=this.rounds.length-1;a>=0;a-=1){const o=this.rounds[a],l=58*e,c=i.chest.x-o.x,u=i.chest.y-.25-o.y,f=i.chest.z-o.z,h=Math.max(0,Math.min(l,c*o.dx+u*o.dy+f*o.dz)),d=Math.hypot(c-o.dx*h,(u-o.dy*h)*.6,f-o.dz*h);o.x+=o.dx*l,o.y+=o.dy*l,o.z+=o.dz*l,o.left-=l,d<.55?(r.hurt(this.damage*.6,o.fromX,o.fromZ,"gunner"),this.rounds.splice(a,1)):o.left<=0&&(this.particles.burst(o.x,o.y,o.z,5,4,.25,.14,2,1.4,.7,-9),this.rounds.splice(a,1))}this.rounds.forEach((a,o)=>{this.quaternion.setFromUnitVectors(this.forward,this.a.set(a.dx,a.dy,a.dz).normalize()),this.tracers.setMatrixAt(o,this.matrix.compose(this.b.set(a.x,a.y,a.z),this.quaternion,this.stretch.set(1,1,1)))}),this.tracers.count=this.rounds.length,this.tracers.instanceMatrix.needsUpdate=!0}}const Zd=46,OR=52;class zR{constructor(e,t,i,r){this.city=i,this.particles=r,this.flights=[],this.meshes=[],this.to=new H;const s=new py,a=[[0,.1],[.05,.16],[.09,.09],[.26,.12],[.42,-.04],[.26,-.01],[.17,-.09],[.08,-.04],[0,-.14]];a.forEach(([u,f],h)=>{h===0?s.moveTo(u,f):s.lineTo(u,f)});for(let u=a.length-2;u>0;u-=1)s.lineTo(-a[u][0],a[u][1]);const o=new dm(s,{depth:.02,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1});o.rotateX(-Math.PI/2),o.scale(1.5,1.5,1.5);const l=mr(e,"metal",401),c=new ht({color:10135226,map:l.map,roughness:.25,metalness:.85,emissive:2770288,emissiveIntensity:.8});for(let u=0;u<4;u+=1){const f=new Mt(o,c);f.visible=!1,t.add(f),this.meshes.push(f),this.flights.push({on:!1,at:new H,way:new H,left:0,foe:null,balloon:null,spin:0})}}clear(){for(const e of this.flights)e.on=!1;for(const e of this.meshes)e.visible=!1}throwFrom(e,t,i,r){const s=this.flights.find(a=>!a.on);s&&(s.on=!0,s.at.copy(e),s.way.copy(t).normalize(),s.left=Zd+6,s.foe=i,s.balloon=r)}update(e,t){this.flights.forEach((i,r)=>{const s=this.meshes[r];if(s.visible=i.on,!i.on)return;const a=OR*e;if(i.foe&&(!i.foe.used||i.foe.state==="down")&&(i.foe=null),i.balloon&&!i.balloon.alive&&(i.balloon=null),i.foe||i.balloon){i.foe?this.to.copy(i.foe.at).setY(i.foe.at.y+1.35):i.balloon&&this.to.copy(i.balloon.at),this.to.sub(i.at);const o=this.to.length();if(o<=a+.7){i.on=!1,s.visible=!1,i.foe?t.foe(i.foe):i.balloon&&t.balloon(i.balloon);return}i.way.copy(this.to).multiplyScalar(1/o)}else if(this.city.ray(i.at,i.way,a)<a){i.on=!1,s.visible=!1,t.wall(i.at.x,i.at.y,i.at.z);return}if(i.at.addScaledVector(i.way,a),i.left-=a,i.left<=0){i.on=!1,s.visible=!1;return}i.spin+=e*34,s.position.copy(i.at),s.rotation.set(.25,i.spin,.2),this.particles.emit({x:i.at.x,y:i.at.y,z:i.at.z,vx:0,vy:0,vz:0,life:.22,size:.35,r:.25,g:.4,b:.75})})}}class kR{constructor(e){this.a=new H,this.b=new H,this.axis=new H(0,1,0);const t=new ht({color:11450568,roughness:.4,metalness:.6,emissive:8163504,emissiveIntensity:.7});this.mesh=new Mt(new Nt(.022,.022,1,5).translate(0,.5,0),t),this.claw=new Mt(new Ji(.11,.3,4),t),this.mesh.frustumCulled=!1,e.add(this.mesh,this.claw),this.hide()}hide(){this.mesh.visible=!1,this.claw.visible=!1}draw(e,t,i,r,s){this.a.set(t-e.x,i-e.y,r-e.z);const a=this.a.length()*s;this.a.normalize(),this.b.copy(e).addScaledVector(this.a,a),this.mesh.position.copy(e),this.mesh.quaternion.setFromUnitVectors(this.axis,this.a),this.mesh.scale.set(1,Math.max(.01,a),1),this.claw.position.copy(this.b),this.claw.quaternion.copy(this.mesh.quaternion),this.mesh.visible=!0,this.claw.visible=!0}}function BR(n,e,t){const i=mr(n,"metal",421),r=new ht({color:12618282,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.5,metalness:.45}),s=new ht({color:3949132,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.5,metalness:.7}),a=new ht({color:11823162,map:i.map,roughness:.35,metalness:.85}),o=new Nt(1.05,1.05,3.3,24).rotateZ(Math.PI/2).translate(0,1.5,0),l=En([o,new Zt(1.5,1.5,1.7).translate(2.15,1.25,0)].map(S=>S.toNonIndexed())),c=[new Zt(6.4,.4,2.8).translate(0,.2,0)];for(const S of[-1.4,-.7,0,.7,1.4])c.push(new Ps(1.1,.055,6,28).rotateY(Math.PI/2).translate(S,1.5,0));c.push(new Nt(.16,.16,2.2,10).translate(.9,3.2,.3),new Nt(.16,.16,2.6,10).translate(1.4,3.4,-.3),new Zt(.9,1.5,.35).translate(-1,1.1,1.35),new Nt(1.02,1.02,.12,24,1,!0).rotateZ(Math.PI/2).translate(-1.95,1.5,0));const u=En(c.map(S=>S.index?S.toNonIndexed():S)),f=En([-2.5,-2.9].map(S=>new Ps(.62,.12,8,20).rotateY(Math.PI/2).translate(S,1.4,0))),h=En([0,1,2,3,4,5].map(S=>new Zt(.05,.86,.3).rotateY(.5).translate(0,.45,0).rotateX(S*Math.PI/3))),d=xm(n),m=n.canvas2d(16,256),_=m.getContext("2d"),v=_.createLinearGradient(0,0,0,256);v.addColorStop(0,"rgba(255, 255, 255, 0)"),v.addColorStop(1,"rgba(255, 255, 255, 1)"),_.fillStyle=v,_.fillRect(0,0,16,256);const p=new gl(m),g=new Ey(16728096,40,26,1.8);e.add(g);let y=1/0;return t.generators.map((S,w)=>{const E=new fn;E.name=`generator-${w}`,E.position.set(S.x,S.roof,S.z);const x=(B,Z)=>{const ae=new Mt(B,Z);return ae.castShadow=!0,ae.receiveShadow=!0,E.add(ae),ae};x(l,r),x(u,s),x(f,a);const M=x(h,s);M.position.set(-1.96,1.5,0);const b=new ht({color:3342336,emissive:16719888,emissiveIntensity:3});x(new It(.2,12,8),b).position.set(-1,2,1.4);const U=new ht({color:1052688,emissive:16726560,emissiveIntensity:1.4});for(const B of[-1.25,-.95])x(new Ha(.11,14),U).position.set(B,1.45,1.54);const L=new iy({map:d,color:16723992,transparent:!0,opacity:.6,blending:_i,depthWrite:!1}),O=new Sw(L);O.position.set(-1,2,1.6),O.scale.setScalar(2.4),E.add(O);const I=new qn({map:p,color:16726560,transparent:!0,opacity:.3,blending:_i,depthWrite:!1,side:Xn,fog:!1}),F=new Mt(new Nt(2.2,.35,70,20,1,!0).translate(0,38,0),I);E.add(F),e.add(E);const G=new Ke(Ls[w].colour),P=new Ke(16723992);let k=0,z=0;const D={building:S,district:w,x:S.x,y:S.roof,z:S.z,on:!1,group:E,update(B,Z,ae,K,re){k+=((D.on?1:ae*.5)-k)*Math.min(1,B*2),z+=B*k*26,M.rotation.x=z;const ce=K?.7:.35+.65*Math.max(0,Math.sin(Z*4+w)),fe=D.on?1:ce;b.emissive.copy(D.on?G:P),b.emissiveIntensity=1+fe*3,U.emissive.copy(D.on?G:P),L.color.copy(D.on?G:P),L.opacity=.2+fe*.45,I.color.copy(D.on?G:P),I.opacity=(D.on?.1:.16+ce*.12)*Math.max(0,Math.min(1,(re-16)/40)),w===0&&(y=1/0),re<y&&(y=re,g.position.set(S.x,S.roof+4.2,S.z+2.6),g.color.copy(D.on?G:P),g.intensity=D.on?130:24+ce*40+ae*60),E.position.x=S.x+(k>.1&&!K?Math.sin(Z*61)*.008*k:0)}};return D})}function GR(n,e,t){const i=t.signal,r=new H(i.x,i.roof,i.z),s=mr(n,"metal",431),a=new ht({color:4870752,map:s.map,bumpMap:s.bump,bumpScale:.7,roughness:.45,metalness:.7}),o=new fn;o.name="signal",o.position.copy(r);const l=(b,C,U)=>{const L=new Mt(b,C);return L.castShadow=!0,L.receiveShadow=!0,U.add(L),L};l(new Nt(1.7,1.9,.35,28).translate(0,.17,0),a,o),l(new Zt(.25,2.3,.6).translate(-1.55,1.3,0),a,o),l(new Zt(.25,2.3,.6).translate(1.55,1.3,0),a,o);const c=new fn;c.position.y=2.1;const u=new H(r.x+34,168,r.z-150);c.lookAt(u.x-r.x,u.y-r.y-2.1,u.z-r.z),o.add(c),l(new Nt(1.35,1.1,1.1,30,1,!0).rotateX(Math.PI/2),a,c),l(new Ps(1.36,.09,8,34).translate(0,0,.55),a,c),l(new It(1.1,24,10,0,Math.PI*2,0,Math.PI/2).rotateX(-Math.PI/2).translate(0,0,-.5),a,c);const f=PR(n),h=new ht({color:2106412,emissive:16772800,emissiveMap:f,emissiveIntensity:0,roughness:.15,metalness:.2}),d=l(new Ha(1.28,34).translate(0,0,.5),h,c);d.castShadow=!1;const m=u.distanceTo(r)-6,_=n.canvas2d(16,256),v=_.getContext("2d"),p=v.createLinearGradient(0,0,0,256);p.addColorStop(0,"rgba(255, 255, 255, 0.05)"),p.addColorStop(.8,"rgba(255, 255, 255, 0.4)"),p.addColorStop(.97,"rgba(255, 255, 255, 0.75)"),p.addColorStop(1,"rgba(255, 255, 255, 0.2)"),v.fillStyle=p,v.fillRect(0,0,16,256);const g=new qn({map:new gl(_),color:16772536,transparent:!0,opacity:0,blending:_i,depthWrite:!1,side:Xn,fog:!1}),y=new Mt(new Nt(20,1.2,m,36,1,!0).translate(0,m/2,0).rotateX(Math.PI/2),g);c.add(y);const S=new qn({map:f,color:16773060,transparent:!0,opacity:0,blending:_i,depthWrite:!1,fog:!1,side:Xn}),w=new Mt(new Fi(74,74),S);w.position.copy(u),w.lookAt(r.x,r.y,r.z),w.renderOrder=11,e.add(w);const E=new Ey(16770732,0,34,1.7);E.position.set(0,4.5,3),o.add(E),e.add(o);let x=!1,M=0;return{at:r,set(b){x=b,b||(M=0)},update(b,C){M+=((x?1:0)-M)*Math.min(1,b*1.4);const U=.94+Math.sin(C*2.1)*.04+Math.sin(C*5.3)*.02;h.emissiveIntensity=M*1.3,g.opacity=M*.26*U,S.opacity=M*.85*U,E.intensity=M*80,y.visible=M>.01,w.visible=M>.01}}}const fi=18,ls=9;function HR(n){const e=mr(n,"cloth",211),t=mr(n,"metal",213),i=new ht({color:5923184,map:e.map,bumpMap:e.bump,bumpScale:1.2,roughness:.62,metalness:.1,envMapIntensity:2}),r=new ht({color:2304051,map:t.map,bumpMap:t.bump,bumpScale:.5,roughness:.38,metalness:.45,envMapIntensity:2.4}),s=new ht({color:14196780,map:t.map,roughness:.35,metalness:.75,envMapIntensity:2,emissive:3810304,emissiveIntensity:.6}),a=new ht({color:12884608,map:e.map,roughness:.7}),o=new ht({color:16777215,emissive:14674687,emissiveIntensity:1.6}),l=new ht({color:2765122,map:e.map,bumpMap:e.bump,bumpScale:.8,roughness:.5,metalness:.12,side:Xn,envMapIntensity:2.2}),c=new fn;c.name="batman";const u=new fn;u.position.y=.96,c.add(u);const f=(D,B,Z,ae=0,K=0,re=0)=>{const ce=new Mt(D,B);return ce.position.set(ae,K,re),ce.castShadow=!0,ce.receiveShadow=!0,Z.add(ce),ce},h=[[.001,0],[.17,0],[.165,.1],[.155,.18],[.2,.34],[.245,.48],[.225,.56],[.1,.63],[.001,.64]].map(([D,B])=>new _e(D,B));f(new pm(h,20),i,u).scale.set(1.12,1,.74),f(new It(.12,14,10),r,u,-.27,.51,0).scale.set(1.05,.85,.95),f(new It(.12,14,10),r,u,.27,.51,0).scale.set(1.05,.85,.95),f(new Ps(.175,.034,8,24).rotateX(Math.PI/2),s,u,0,.06,0).scale.set(1.12,1,.78),f(new Zt(.1,.075,.05),s,u,0,.06,.15);for(const D of[-.14,.14])f(new Nt(.03,.03,.09,8),s,u,D,.05,.115);f(new Nt(.16,.14,.18,14),r,u,0,-.06,0).scale.set(1.1,1,.8);const m=n.canvas2d(256,128),_=m.getContext("2d");_.translate(128,66),_.fillStyle="#ffffff",Fy(_,118),_.fill();const v=new gl(m),p=f(new Fi(.34,.17),new ht({color:460811,alphaMap:v,alphaTest:.5,roughness:.4}),u,0,.43,.182);p.rotation.x=-.14;const g=new fn;g.position.set(0,.74,.01),u.add(g),f(new Nt(.085,.13,.16,12),r,g,0,-.1,-.01),f(new It(.135,18,14),r,g,0,.04,0).scale.set(.92,1.15,1.05),f(new It(.1,14,10),a,g,0,-.035,.048).scale.set(.86,.72,.92),f(new Ji(.03,.08,4).rotateX(Math.PI/2+.5),r,g,0,.025,.145);for(const D of[-1,1]){const B=f(new Ji(.036,.23,5),r,g,D*.083,.24,-.015);B.rotation.z=-D*.06;const Z=f(new It(.02,8,6),o,g,D*.048,.055,.126);Z.scale.set(1.35,.55,.5),Z.rotation.z=D*.35}const y=(D,B,Z,ae,K,re)=>{const ce=new fn;ce.position.set(D,B,0),u.add(ce),f(new ys(K,Z-K,5,12),i,ce,0,-Z/2,0);const fe=new fn;fe.position.y=-Z,ce.add(fe),f(new ys(K*.92,ae-K,5,12),r,fe,0,-ae/2,0);const de=new fn;if(de.position.y=-ae,fe.add(de),re){f(new It(.062,10,8),r,de,0,-.03,.01);for(let Le=0;Le<3;Le+=1){const Qe=f(new Ji(.024,.13,4),r,fe,(D<0?-1:1)*.075,-.1-Le*.07,-.02);Qe.rotation.z=(D<0?1:-1)*.9}}else f(new Zt(.115,.09,.27),r,de,0,-.02,.06),f(new Nt(.094,.076,.16,10),r,fe,0,-.09,0);return{root:ce,joint:fe,end:de}},S=y(-.31,.5,.31,.29,.066,!0),w=y(.31,.5,.31,.29,.066,!0),E=y(-.1,-.06,.44,.44,.09,!1),x=y(.1,-.06,.44,.44,.09,!1),M=new Float32Array((fi+1)*(ls+1)*3),b=new Float32Array((fi+1)*(ls+1)*2),C=[];for(let D=0;D<=ls;D+=1)for(let B=0;B<=fi;B+=1){const Z=D*(fi+1)+B;b[Z*2]=B/fi*3,b[Z*2+1]=D/ls*2,D<ls&&B<fi&&C.push(Z,Z+fi+1,Z+1,Z+1,Z+fi+1,Z+fi+2)}const U=new Ft,L=new cn(M,3).setUsage(_s);U.setAttribute("position",L),U.setAttribute("uv",new cn(b,2)),U.setIndex(C);const O=new Mt(U,l);O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1,u.add(O);let I=0,F=0,G=0,P=0;const k=D=>{const B=I*I*(3-2*I);for(let Z=0;Z<=ls;Z+=1){const ae=Z/ls;for(let K=0;K<=fi;K+=1){const re=K/fi*2-1,ce=Math.abs(re),fe=(Z*(fi+1)+K)*3,de=1-re*re,Le=Math.sin(re*11+.6)*.055*ae,Qe=Math.sin(D*9-ae*4+re*2)*.05*ae*(.25+F*1.4),Fe=re*(.36+.17*ae+F*.12*ae),qe=.63-ce*ce*.07-1.34*ae+F*ae*ae*.6+G*ae*ae*.5,We=-.05-de*.13-.1*ae+Le+Qe-F*ae*(.75+.2*ae)-G*ae*.35,ne=Math.abs(Math.sin(re*Math.PI*2.5)),Me=re*(2.15-.35*ae*ce),ge=.62-ce*ce*.12-ae*(1.42-ce*.72-ne*.3*ae),xe=-.12+Math.sin(ae*Math.PI)*-.16-ce*ce*.32+Math.sin(D*13+re*5+ae*3)*.028*(ae+ce);M[fe]=Fe+(Me-Fe)*B,M[fe+1]=qe+(ge-qe)*B,M[fe+2]=We+(xe-We)*B}}L.needsUpdate=!0,U.computeVertexNormals()},z=(D,B,Z,ae)=>{D.rotation.x+=(B-D.rotation.x)*ae,D.rotation.z+=(Z-D.rotation.z)*ae};return{group:c,hand:w.end,update(D,B){const Z=1-Math.exp(-D*14),ae=B.mode==="glide";I+=((ae?1:B.mode==="air"&&B.rise<-4?.22:0)-I)*(1-Math.exp(-D*9));const K=Math.min(1,B.speed/9);F+=((B.mode==="ground"?K:B.mode==="reel"||B.mode==="strike"?1.3:.5)-F)*(1-Math.exp(-D*6)),G+=(Math.max(0,Math.min(1.2,-B.rise/16))*(ae?0:1)-G)*(1-Math.exp(-D*6)),P+=D*(4+B.speed*1.25);let re=0,ce=0,fe=0,de=[0,.12,-.25],Le=[0,-.12,-.25],Qe=[0,.05],Fe=[0,.05];if(B.mode==="ground"){const qe=Math.sin(P)*K,We=Math.sin(B.time*1.8)*.03*(1-K);re=K*.3,fe=Math.abs(Math.cos(P))*.06*K+We*.3,de=[qe*.95-K*.1,.16,-.25-K*1.1],Le=[-qe*.95-K*.1,-.16,-.25-K*1.1],Qe=[-qe*1.05-K*.2,.08+K*(.55+Math.cos(P)*.6)],Fe=[qe*1.05-K*.2,.08+K*(.55-Math.cos(P)*.6)];const ne=Math.max(B.crouch,B.perched&&K<.2?.75:0,B.working*.35);ne>.02&&(fe+=ne*.36,re+=ne*.55,Qe=[Qe[0]-ne*1.35,Qe[1]+ne*1.75],Fe=[Fe[0]-ne*.95,Fe[1]+ne*1.7]),B.working>.05&&(de=[-1.2+Math.sin(B.time*11)*.12,.05,-.5],Le=[-1.25-Math.sin(B.time*11)*.12,-.05,-.5])}else ae?(re=1.2-B.pitch*.9,ce=B.bank*.55,de=[-.15,-1.5,-.12],Le=[-.15,1.5,-.12],Qe=[.1,.12],Fe=[.02,.2]):B.mode==="reel"?(re=.35,Le=[-2.75,-.1,-.08],de=[.5,.35,-.6],Qe=[.25,.5],Fe=[-.5,1.1]):B.mode==="strike"?(re=-.35,Fe=[-1.55,.05],Qe=[-.5,1.7],de=[.6,.7,-.9],Le=[.7,-.7,-.9]):(re=B.rise>0?.25:.05,de=[-.35,-.75,-.5],Le=[-.35,.75,-.5],Qe=[-.85,1.25],Fe=[-.1,.6]);B.throwing>.02&&(Le=[-1.9+B.throwing*-.9,.35-B.throwing*1.1,-.3]),u.rotation.x+=(re-u.rotation.x)*Z,u.rotation.z+=(ce-u.rotation.z)*Z,u.position.y+=(.96-fe-u.position.y)*Z,g.rotation.x+=(-u.rotation.x*(ae?.75:.7)-g.rotation.x)*Z,z(S.root,de[0],de[1],Z),z(w.root,Le[0],Le[1],Z),z(S.joint,de[2],0,Z),z(w.joint,Le[2],0,Z),z(E.root,Qe[0],-.03,Z),z(x.root,Fe[0],.03,Z),z(E.joint,Qe[1],0,Z),z(x.joint,Fe[1],0,Z),k(B.time)}}}function nf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let av=null,mc=null;function zy(n){if(mc&&n===av)return mc;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,a=nf(n.objective,i.left,i.top),o=nf(n.pause,s,i.top),l=nf(n.actions,s,t-i.bottom);let c=s;for(const f of[n.pause,n.counters])f&&f.top+f.bottom<t&&f.left>a.r&&(c=Math.min(c,f.left));const u=n.shape==="upright";return av=n,mc={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},mc}function VR(n,e){const t=e.free,i=zy(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const kt=new H,rf=new H,WR="600 13px system-ui, -apple-system, Segoe UI, sans-serif",Cr=[];function XR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function qR(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const a=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=a,i.fillRect(0,0,r,s);const o=Math.max(0,.55-t.health)/.55,l=t.reducedMotion?.8:.7+.3*Math.sin(t.time*5),c=Math.min(.75,o*.4*l+(t.reducedMotion?0:t.hurt*.5));if(c>.01){const L=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);L.addColorStop(0,"rgba(190, 30, 20, 0)"),L.addColorStop(1,`rgba(190, 30, 20, ${c.toFixed(3)})`),i.fillStyle=L,i.fillRect(0,0,r,s)}if(t.gas>.01){const L=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.2,r/2,s/2,Math.hypot(r,s)*.55);L.addColorStop(0,"rgba(110, 220, 60, 0)"),L.addColorStop(1,`rgba(96, 210, 50, ${(t.gas*.5).toFixed(3)})`),i.fillStyle=L,i.fillRect(0,0,r,s)}const u=t.camera;u.getWorldDirection(rf);const f=Math.atan2(rf.x,-rf.z),h=zy(e);let d=Math.min(360,r*.5),m=r/2,_=h.slot.t+10,v=h.clear.t;const p=h.slot.r-h.slot.l;(h.shape!=="wide"||m-d/2<h.slot.l||m+d/2>h.slot.r)&&(h.shape!=="upright"&&p>=150?(d=Math.min(360,p),m=h.shape==="wide"?Math.min(h.slot.r-d/2,Math.max(h.slot.l+d/2,r/2)):(h.slot.l+h.slot.r)/2):(d=Math.min(360,h.clear.r-h.clear.l),m=(h.clear.l+h.clear.r)/2,_=h.clear.t+10)),v=Math.max(v,_+24);const g=0,y=h.shape==="upright"?r:h.clear.r,S=Math.max(v+60,h.clear.b);i.font=WR,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.6)",i.fillRect(m-d/2,_-10,d,20);const w=Math.PI*.6,E=L=>{let O=L-f;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;return Math.abs(O)>w?null:m+O/w*(d/2-8)},x=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[L,O]of x){const I=E(O);I!==null&&(i.fillStyle=L==="N"?"rgba(255, 220, 130, 0.95)":"rgba(224, 232, 246, 0.85)",i.fillText(L,I,_))}for(let L=0;L<8;L+=1){const O=E(L/8*Math.PI*2+Math.PI/8);O!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(O-.5,_-4,1,8))}i.fillStyle="rgba(255, 220, 130, 0.9)",i.beginPath(),i.moveTo(m,_+15),i.lineTo(m-5,_+21),i.lineTo(m+5,_+21),i.closePath(),i.fill();const M=h.shape==="wide"?46:34;Cr.length=0;const b=Math.tan(u.fov*Math.PI/360);for(const L of t.markers){if(Math.hypot(L.x-t.playerX,L.z-t.playerZ)<6||(kt.set(L.x,L.y,L.z).applyMatrix4(u.matrixWorldInverse),kt.z>=-.1))continue;const O=r/2+kt.x/(-kt.z*b*u.aspect)*(r/2),I=s/2-kt.y/(-kt.z*b)*(s/2);O>g+M&&O<y-M&&I>v+12&&I<S-26&&Cr.push(O,I+9,24,16)}const C=(L,O,I,F)=>{for(let G=0;G<Cr.length;G+=4)if(Math.abs(Cr[G]-L)<Cr[G+2]+I&&Math.abs(Cr[G+1]-O)<Cr[G+3]+F)return!0;return!1};for(const L of t.markers){const O=Math.hypot(L.x-t.playerX,L.z-t.playerZ),I=Math.atan2(L.x-u.position.x,-(L.z-u.position.z)),F=E(I);i.fillStyle=L.color,F!==null&&(i.beginPath(),i.arc(F,_+6,3,0,Math.PI*2),i.fill()),kt.set(L.x,L.y,L.z).applyMatrix4(u.matrixWorldInverse);const G=-kt.z;let P=0,k=0,z=!1;if(G>.1&&(P=r/2+kt.x/(G*b*u.aspect)*(r/2),k=s/2-kt.y/(G*b)*(s/2),z=P>g+M&&P<y-M&&k>v+12&&k<S-26),O<6)continue;const D=L.urgent&&!t.reducedMotion?1+.15*Math.sin(t.time*6):1;if(z){const B=6*D;i.globalAlpha=Math.min(1,.35+O/40),i.beginPath(),i.moveTo(P,k-B),i.lineTo(P+B,k),i.lineTo(P,k+B),i.lineTo(P-B,k),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(O)} m`,P,k+B+11),i.globalAlpha=1}else{let B=kt.x,Z=-kt.y;G<=.1&&(Z=Math.abs(Z)+Math.abs(kt.z)*.5+.001,Math.abs(B)<.001&&(B=.001));const ae=Math.atan2(Z,B),K=(y-g)/2-M,re=Math.max(20,(S-v)/2-18),ce=1/Math.max(Math.abs(Math.cos(ae))/K,Math.abs(Math.sin(ae))/re),fe=(g+y)/2+Math.cos(ae)*ce;let de=(v+S)/2+Math.sin(ae)*ce;const Le=`${Math.round(O)} m`,Qe=fe-Math.cos(ae)*26,Fe=-Math.sin(ae)*20;let qe=!1;{const We=i.measureText(Le).width/2+3;for(let ne=0;ne<28&&!qe;ne+=1)for(const Me of ne===0?[1]:[1,-1]){const ge=de+Me*ne*8;if(!(ge<v+10||ge>S-10)&&!(C(fe,ge,13,10)||C(Qe,ge+Fe,We,9))){de=ge,qe=!0;break}}qe&&Cr.push(fe,de,13,10,Qe,de+Fe,We,9)}i.save(),i.translate(fe,de),i.rotate(ae),i.beginPath(),i.moveTo(11*D,0),i.lineTo(-6,-7*D),i.lineTo(-2,0),i.lineTo(-6,7*D),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",qe&&i.fillText(Le,Qe,de+Fe)}}const U=(L,O,I)=>(kt.set(L,O,I).applyMatrix4(u.matrixWorldInverse),kt.z>-.1?null:{x:r/2+kt.x/(-kt.z*b*u.aspect)*(r/2),y:s/2-kt.y/(-kt.z*b)*(s/2)});if(i.save(),VR(i,e),t.ledge){const L=U(t.ledge.x,t.ledge.y,t.ledge.z);if(L){const O=13+(t.reducedMotion?0:Math.sin(t.time*5)*1.5);i.lineWidth=5,i.lineCap="round";for(const I of[0,1]){i.strokeStyle=I===0?"rgba(6, 10, 18, 0.65)":"rgba(150, 226, 255, 0.98)",i.lineWidth=I===0?5:2.4,i.beginPath();for(const[F,G]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.moveTo(L.x+F*O,L.y+G*O*.4),i.lineTo(L.x+F*O,L.y+G*O),i.lineTo(L.x+F*O*.4,L.y+G*O);i.stroke()}i.fillStyle="rgba(150, 226, 255, 0.98)",i.beginPath(),i.arc(L.x,L.y,2.4,0,Math.PI*2),i.fill()}}for(const L of t.alerts){const O=U(L.x,L.y,L.z);if(!O)continue;const I=L.level>=1;i.fillStyle="rgba(8, 10, 16, 0.75)",i.beginPath(),i.arc(O.x,O.y,10,0,Math.PI*2),i.fill(),i.lineWidth=2.5,i.strokeStyle=I?"rgba(255, 84, 64, 1)":"rgba(255, 208, 96, 1)",i.beginPath(),i.arc(O.x,O.y,10,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.05,L.level)),i.stroke(),i.fillStyle=i.strokeStyle,i.fillText(I?"!":"?",O.x,O.y+.5)}if(i.restore(),t.channel){kt.set(t.channel.x,t.channel.y,t.channel.z).applyMatrix4(u.matrixWorldInverse);const L=-kt.z;if(L>.1){const O=r/2+kt.x/(L*b*u.aspect)*(r/2),I=s/2-kt.y/(L*b)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(O,I,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(O,I,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.channel.progress)),i.stroke()}}}const YR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,$R=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ga=class ga{constructor(e){this.count=0,this.geometry=new Ft,this.capacity=e,this.data=new Float32Array(e*ga.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new cn(this.positions,3).setUsage(_s)),this.geometry.setAttribute("aColor",new cn(this.colors,4).setUsage(_s)),this.geometry.setAttribute("aSize",new cn(this.sizes,1).setUsage(_s)),this.material=new Un({vertexShader:YR,fragmentShader:$R,uniforms:{uScale:{value:600}},blending:_i,depthWrite:!1,transparent:!0}),this.points=new Rw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*ga.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,a,o,l,c,u,f=0){for(let h=0;h<r;h+=1){const d=Math.random()*Math.PI*2,m=Math.random()*2-1,_=Math.sqrt(1-m*m),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(d)*_*v,vy:m*v*.6+s*.2,vz:Math.sin(d)*_*v,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:u,lift:f,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=ga.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const f=this.count*s;if(f!==o)for(let h=0;h<s;h+=1)r[o+h]=r[f+h];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const c=r[o+6]/r[o+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=u,this.sizes[a]=r[o+8]*(.6+.4*c),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};ga.STRIDE=14;let Jd=ga;const ky=9.5,KR=17,ov=52,ZR=11.5,lv=26,cv=.45,uv=1.8,hv=23,fv=.26,JR=.75;class QR{constructor(e,t){this.city=e,this.events=t,this.at=new H,this.velocity=new H,this.chest=new H,this.mode="ground",this.facing=0,this.bank=0,this.pitch=0,this.speed=0,this.crouch=0,this.throwing=0,this.perched=!1,this.grounded=!0,this.ledge={x:0,y:0,z:0,nx:0,nz:0},this.aimed=!1,this.hook={x:0,y:0,z:0,nx:0,nz:0},this.lineOut=0,this.strikeWait=0,this.strikeLeft=0,this.struck=new Set,this.air=0,this.coyote=0,this.reeling=0,this.grappleWait=0,this.push=new H}place(e,t,i,r){this.at.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.facing=r,this.bank=0,this.pitch=0,this.speed=0,this.crouch=0,this.throwing=0,this.grounded=!0,this.aimed=!1,this.lineOut=0,this.strikeWait=0,this.strikeLeft=0,this.coyote=0,this.reeling=0,this.grappleWait=0,this.struck.clear(),this.chest.set(e,t+1.3,i)}knock(e,t,i){(this.mode==="reel"||this.mode==="glide"||this.mode==="strike")&&(this.mode="air",this.lineOut=0),this.velocity.x+=e,this.velocity.y=Math.max(this.velocity.y,t),this.velocity.z+=i,t>1&&(this.grounded=!1,this.mode==="ground"&&(this.mode="air"))}strikeAt(e,t,i){if(this.strikeWait=JR,this.strikeLeft=fv,this.struck.clear(),this.lineOut=0,e){this.push.subVectors(e,this.at),this.grounded&&(this.push.y=0);const r=this.push.length();this.strikeLeft=Math.min(fv*1.6,Math.max(.08,(r-.8)/hv)),this.push.normalize()}else this.grounded&&Math.hypot(i.x,i.y)>.2?this.push.set(-Math.sin(t)*i.y+Math.cos(t)*i.x,0,-Math.cos(t)*i.y-Math.sin(t)*i.x).normalize():this.push.set(Math.sin(this.facing),this.grounded?0:-.25,Math.cos(this.facing)).normalize();this.mode="strike",this.events.strike()}turnTo(e,t){let i=e-this.facing;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;this.facing+=i*t}update(e,t,i,r,s){const a=this.velocity;this.strikeWait=Math.max(0,this.strikeWait-e),this.grappleWait=Math.max(0,this.grappleWait-e),this.crouch=Math.max(0,this.crouch-e*3.5),this.throwing=Math.max(0,this.throwing-e*4);let o=-Math.sin(i)*t.move.y+Math.cos(i)*t.move.x,l=-Math.cos(i)*t.move.y-Math.sin(i)*t.move.x;if(s!==0&&Math.hypot(o,l)>.1){const u=Math.cos(s),f=Math.sin(s),h=o*u-l*f;l=o*f+l*u,o=h}const c=Math.hypot(o,l);if(t.pressed("primary")&&this.mode!=="reel"&&r>.6&&(this.aimed&&this.grappleWait<=0?(this.hook.x=this.ledge.x,this.hook.y=this.ledge.y,this.hook.z=this.ledge.z,this.hook.nx=this.ledge.nx,this.hook.nz=this.ledge.nz,this.mode="reel",this.reeling=0,this.lineOut=.01,this.grounded=!1,this.events.fire()):this.grappleWait<=0&&this.events.noLedge()),this.mode==="reel")this.reel(e,t);else if(this.mode==="strike")this.strikeLeft-=e,a.copy(this.push).multiplyScalar(hv),this.turnTo(Math.atan2(this.push.x,this.push.z),Math.min(1,e*30)),this.strikeLeft<=0&&(this.mode=this.grounded?"ground":"air",a.multiplyScalar(this.grounded?.25:.4),this.grounded||(a.y=Math.max(a.y,3))),this.step(e);else if(this.mode==="glide")this.glide(e,t,i),this.step(e);else{const u=ky*r,f=1-Math.exp(-e*(this.grounded?13:3.2));(this.grounded||c>.1)&&(a.x+=(o*u-a.x)*f,a.z+=(l*u-a.z)*f),c>.1&&this.turnTo(Math.atan2(o,l),Math.min(1,e*13)),this.coyote=this.grounded?.13:Math.max(0,this.coyote-e),t.pressed("jump")&&(this.coyote>0?(a.y=ZR,this.coyote=0,this.grounded=!1,this.mode="air",this.events.jump()):this.open(i)),!this.grounded&&!this.gliding()&&(a.y=Math.max(-52,a.y-lv*e)),this.step(e)}this.speed=Math.hypot(a.x,a.z),this.chest.set(this.at.x,this.at.y+1.3,this.at.z)}gliding(){return this.mode==="glide"}open(e){this.mode="glide";const t=Math.max(14,Math.hypot(this.velocity.x,this.velocity.z)+Math.max(0,-this.velocity.y)*.45);this.air=Math.min(30,t),this.facing=e+Math.PI,this.pitch=Math.max(-.5,Math.min(.1,this.velocity.y*.02)),this.events.glide(!0)}glide(e,t,i){const r=this.velocity,s=t.move.y;let a=s>.2?-.17-.42*s:s<-.2?.42*-s:-.17,o=Math.max(4,this.air);o<9.5&&(a=Math.min(a,-.3)),this.pitch+=(a-this.pitch)*(1-Math.exp(-e*3.4)),o+=(-Math.sin(this.pitch)*24-.0142*o*o)*e,this.air=o;let l=i+Math.PI-this.facing;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.facing+=l*(1-Math.exp(-e*4.5));const c=Math.max(-1,Math.min(1,t.move.x*.8-l*1.3));this.bank+=(c-this.bank)*(1-Math.exp(-e*5));const u=Math.cos(this.pitch)*o;r.set(Math.sin(this.facing)*u,Math.sin(this.pitch)*o,Math.cos(this.facing)*u),t.pressed("jump")&&(this.mode="air",this.bank=0,this.events.glide(!1))}reel(e,t){const i=this.velocity,r=this.hook;if(this.lineOut<1){const o=Math.hypot(r.x-this.at.x,r.y-this.at.y,r.z-this.at.z);this.lineOut=Math.min(1,this.lineOut+e*170/Math.max(8,o)),i.multiplyScalar(Math.max(0,1-e*6)),this.at.addScaledVector(i,e),this.turnTo(Math.atan2(r.x-this.at.x,r.z-this.at.z),Math.min(1,e*18)),this.lineOut>=1&&this.events.latch();return}this.reeling+=e,this.push.set(r.x+r.nx*.7-this.at.x,r.y+.15-this.at.y,r.z+r.nz*.7-this.at.z);const s=this.push.length(),a=Math.min(40,14+this.reeling*75);if(this.push.multiplyScalar(1/Math.max(.001,s)),this.turnTo(Math.atan2(r.x-this.at.x,r.z-this.at.z),Math.min(1,e*18)),t.pressed("jump")){i.copy(this.push).multiplyScalar(a*.62),i.y=Math.max(i.y,0)*.5+13,this.letGo(),this.events.boost();return}if(s<a*e+.35||this.reeling>2.6){this.at.set(r.x+r.nx*.5,r.y+.1,r.z+r.nz*.5),i.set(-r.nx*6.5,6,-r.nz*6.5),this.letGo();return}i.copy(this.push).multiplyScalar(a),this.at.addScaledVector(i,e),this.city.resolve(this.at,cv*.6,uv)}letGo(){this.mode="air",this.lineOut=0,this.grounded=!1,this.grappleWait=.8}step(e){const t=this.velocity,i=Math.max(1,Math.ceil(t.length()*e/.4)),r=e/i;for(let a=0;a<i;a+=1){this.at.x+=t.x*r,this.at.z+=t.z*r;const o=Ni+6;this.at.x=Math.max(-o,Math.min(o,this.at.x)),this.at.z=Math.max(-o,Math.min(o,this.at.z));const l=this.at.x,c=this.at.z,u=this.city.resolve(this.at,cv,uv);if(u){const h=this.at.x-l,d=this.at.z-c,m=u.y1-this.at.y;if(!this.grounded&&m<2.4&&t.y>-24){t.y=Math.max(t.y,Math.sqrt(2*lv*(m+.9))),this.mode==="glide"&&(this.mode="air",this.events.glide(!1));const _=Math.hypot(h,d)||1;t.x=-h/_*5,t.z=-d/_*5}else Math.abs(h)>0&&(t.x=0),Math.abs(d)>0&&(t.z=0),this.mode==="glide"&&(this.mode="air",t.x=Math.sign(h)*3,t.z=Math.sign(d)*3,this.events.glide(!1))}const f=this.city.ground(this.at.x,this.at.z,this.at.y);if(this.grounded)f>this.at.y-.6?(this.at.y+=(f-this.at.y)*Math.min(1,r*22),t.y=0):(this.grounded=!1,this.mode==="ground"&&(this.mode="air"));else if(this.at.y+=t.y*r,t.y<=0&&this.at.y<=f+.02&&f>0){const h=-t.y;this.at.y=f,this.grounded=!0;const d=this.mode==="glide";this.mode!=="strike"&&(this.mode="ground"),this.bank=0,t.y=0,d&&this.events.glide(!1),this.crouch=Math.min(1,.25+h/26),this.events.land(h)}}const s=this.city.buildingAt(this.at.x,this.at.z);if(this.perched=!1,this.grounded&&s)for(const a of s.tiers)Math.abs(this.at.y-a.y1-.45)<.12&&(this.perched=!0)}}let gc=null;function jR(n){if(gc&&gc.renderer===n.renderer)return gc.texture;const e=new lm,t=new It(20,24,12),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const c=Math.min(1,Math.max(0,i.getY(l)/20*.5+.5)),u=Math.max(0,1-Math.abs(c-.52)*7);r[l*3]=.03+c*.12+u*.16,r[l*3+1]=.04+c*.17+u*.13,r[l*3+2]=.07+c*.3+u*.16}t.setAttribute("color",new cn(r,3)),e.add(new Mt(t,new qn({side:An,vertexColors:!0})));const s=(l,c,u,f,h,d,m)=>{const _=new qn;_.color.setRGB(h,d,m);const v=new Mt(new It(f,12,8),_);v.position.set(l,c,u),e.add(v)};s(-9,11,-10,2.6,7,9,13),s(8,13,6,5,.7,.9,1.4);const a=new ul(n.renderer),o=a.fromScene(e,.04).texture;return a.dispose(),gc={renderer:n.renderer,texture:o},o}function vc(n,e,t,i,r,s,a){const o=[],l=[],c=[],u=[],f=(d,m,_,v,p,g,y)=>{const S=o.length/3,w=Math.hypot(_-d,v-m),E=Math.max(.125,Math.round(w/Qh*8)/8);o.push(d,t,m,_,t,v,_,i,v,d,i,m);for(let b=0;b<4;b+=1)l.push(p,0,g);const x=t/Qh,M=i/Qh;c.push(y,x,y+E,x,y+E,M,y,M),u.push(S,S+1,S+2,S,S+2,S+3)};f(n,s,e,s,0,1,a),f(e,r,n,r,0,-1,a+.25),f(e,s,e,r,1,0,a+.5),f(n,r,n,s,-1,0,a+.75);const h=new Ft;return h.setAttribute("position",new ot(o,3)),h.setAttribute("normal",new ot(l,3)),h.setAttribute("uv",new ot(c,2)),h.setIndex(u),h}function vt(n,e,t,i,r,s,a=2,o=0){const l=new Zt(i,r,s),c=l.getAttribute("uv"),u=[[s,r],[s,r],[i,s],[i,s],[i,r],[i,r]];for(let f=0;f<c.count;f+=1){const[h,d]=u[Math.floor(f/4)];c.setXY(f,c.getX(f)*h/a,c.getY(f)*d/a)}return o!==0&&l.rotateY(o),l.translate(n,e+r/2,t),l}function Ci(n,e,t,i,r,s,a=12){const o=new Nt(i,r,s,a);return o.translate(n,e+s/2,t),o}class e3{constructor(e){this.materials=e,this.lists=new Map}add(e,t,i){const r=`${t}:${Math.floor(e.i/3)}:${Math.floor(e.j/3)}`,s=this.lists.get(r);s?s.push(i):this.lists.set(r,[i])}build(e){for(const[t,i]of this.lists){const r=t.startsWith("stone")?"stone":t.startsWith("metal")?"metal":t.startsWith("wood")?"wood":"dark",s=En(i),a=new Mt(s,this.materials.get(r));a.castShadow=!0,a.receiveShadow=!0,e.add(a);for(const o of i)o.dispose()}}}function t3(n,e){for(const t of n.tiers){const i=t.x1-t.x0,r=t.z1-t.z0,s=n.style==="glass"?"metal":"stone";for(const[a,o]of[[t.z0+.25,-1],[t.z1-.25,1]])e.add(n,s,vt((t.x0+t.x1)/2,t.y1,a,i,Fo,.5)),e.add(n,s,vt((t.x0+t.x1)/2,t.y1-.9,a+o*.45,i+1.3,.5,.6));for(const[a,o]of[[t.x0+.25,-1],[t.x1-.25,1]])e.add(n,s,vt(a,t.y1,(t.z0+t.z1)/2,.5,Fo,r)),e.add(n,s,vt(a+o*.45,t.y1-.9,(t.z0+t.z1)/2,.6,.5,r+1.3));if(n.style==="deco")for(const[a,o]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const l=a<0?t.x0:t.x1,c=o<0?t.z0:t.z1;e.add(n,"stone",vt(l,Math.max(t.y0,t.y1-9),c,1.3,Math.min(9,t.y1-t.y0)+1,1.3));const u=new Ji(.42,2.4,6);u.rotateX(Math.PI/2+.25),u.translate(0,0,1.4),u.rotateY(Math.atan2(a,o)),u.translate(l,t.y1-.2,c),e.add(n,"stone",u);const f=new Ji(.9,.35,3);f.rotateY(Math.atan2(a,o)),f.translate(l+a*.7,t.y1+.35,c+o*.7),e.add(n,"stone",f)}}if(n.style==="brick"){const t=n.tiers[0],i=t.x1+.7;for(let r=t.y1-3.5;r>Math.max(4,t.y1-32);r-=3.5){e.add(n,"dark",vt(i,r,n.z,1.4,.1,5)),e.add(n,"dark",vt(i+.65,r+.9,n.z,.06,.06,5));const s=new Zt(.7,.08,5);s.rotateX(r/3.5%2<1?.62:-.62),s.translate(i,r+1.75,n.z),e.add(n,"dark",s)}}for(const t of n.props){const{x:i,y:r,z:s}=t;if(t.kind==="stairs")e.add(n,"stone",vt(i,r,s,3.2,2.7,4)),e.add(n,"dark",vt(i,r+2.7,s,3.6,.2,4.4)),e.add(n,"metal",vt(i+(n.door.x>i?1.62:-1.62),r,s,.12,2.1,1.1));else if(t.kind==="ac")e.add(n,"metal",vt(i,r+.2,s,2.9,1.2,1.9)),e.add(n,"dark",Ci(i-.7,r+1.4,s,.55,.55,.12,14)),e.add(n,"dark",Ci(i+.7,r+1.4,s,.55,.55,.12,14)),e.add(n,"dark",vt(i,r,s,2.6,.2,1.6)),e.add(n,"metal",vt(i+2.2,r+.25,s,1.7,.4,.5));else if(t.kind==="tank"){for(const[a,o]of[[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]])e.add(n,"dark",vt(i+a,r,s+o,.22,2.4,.22));e.add(n,"dark",vt(i,r+1.1,s,2.9,.12,.12)),e.add(n,"dark",vt(i,r+1.1,s,.12,.12,2.9)),e.add(n,"wood",Ci(i,r+2.4,s,1.75,1.85,3.1,18)),e.add(n,"dark",Ci(i,r+3.1,s,1.83,1.85,.1,18)),e.add(n,"dark",Ci(i,r+4.5,s,1.8,1.81,.1,18)),e.add(n,"metal",Ci(i,r+5.5,s,.05,2,1.1,18))}else if(t.kind==="chimney")e.add(n,"stone",vt(i,r,s,1.7,3,1.7)),e.add(n,"stone",vt(i,r+3,s,2,.25,2)),e.add(n,"dark",Ci(i-.35,r+3.2,s,.2,.25,.7,8)),e.add(n,"dark",Ci(i+.35,r+3.2,s,.2,.25,.7,8));else if(t.kind==="vent")e.add(n,"metal",Ci(i,r,s,.3,.3,1.1,10)),e.add(n,"metal",new It(.48,10,6).translate(i,r+1.2,s));else if(t.kind==="skylight"){e.add(n,"stone",vt(i,r,s,3.6,.5,3.6));const a=new Nt(.3,2.3,.7,4);a.rotateY(Math.PI/4),a.translate(i,r+.85,s),e.add(n,"metal",a)}else if(t.kind==="mast"){const a=9*t.size;e.add(n,"dark",Ci(i,r,s,.06,.2,a,6));for(let o=1;o<5;o+=1)e.add(n,"dark",vt(i,r+a*o/5.5,s,1.8-o*.3,.07,.07,2,o*.8));e.add(n,"stone",vt(i,r,s,.9,.35,.9))}else{for(const a of[-4,0,4])e.add(n,"dark",vt(i+a,r,s,.2,3,.2));e.add(n,"dark",vt(i,r+2.3,s,10.6,2.9,.2))}}}const n3=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,i3=`
varying vec3 vDir;
uniform float uTime;
uniform float uGlow;
uniform vec3 uMoon;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 col = mix(vec3(0.030, 0.048, 0.082), vec3(0.008, 0.013, 0.030), smoothstep(0.0, 0.7, up));
  col += mix(vec3(0.010, 0.026, 0.024), vec3(0.17, 0.085, 0.035), uGlow) * exp(-up * 6.0);
  float m = max(dot(d, uMoon), 0.0);
  vec2 q = d.xz / (0.16 + up) * 1.15 + vec2(uTime * 0.006, uTime * 0.0025);
  float c = smoothstep(0.38, 0.82, fbm(q + noise(q * 2.4) * 0.5));
  float star = step(0.9972, hash(floor(d.xz / (0.35 + up) * 210.0))) * smoothstep(0.15, 0.5, up);
  col += star * vec3(0.5, 0.55, 0.65) * (1.0 - c);
  if (m > 0.9985) {
    float disc = smoothstep(0.99885, 0.99915, m);
    float pock = 0.72 + 0.28 * fbm(d.xy * 46.0);
    col += disc * vec3(1.9, 2.05, 2.3) * pock * (1.0 - c * 0.7);
  }
  col += vec3(0.16, 0.21, 0.30) * pow(m, 48.0) + vec3(0.05, 0.07, 0.10) * pow(m, 7.0);
  vec3 cloud = mix(vec3(0.030, 0.042, 0.066), vec3(0.115, 0.080, 0.062), uGlow * 0.8) + vec3(0.16, 0.20, 0.28) * pow(m, 9.0);
  col = mix(col, cloud, c * 0.82 * smoothstep(0.0, 0.14, d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function r3(n,e,t){const i=n.quality==="low";e.fog=new xu(726048,.0052);const r=new H(-.74,.56,.3).normalize(),s=new Yd(11848959,2.7);s.castShadow=!i;const a=n.quality==="high"?2048:1024;s.shadow.mapSize.set(a,a);const o=46;s.shadow.camera.left=-o,s.shadow.camera.right=o,s.shadow.camera.top=o,s.shadow.camera.bottom=-o,s.shadow.camera.near=10,s.shadow.camera.far=260,s.shadow.bias=-6e-4,s.shadow.normalBias=.06,e.add(s,s.target);const l=new My(8362704,2765634,1.25);e.add(l);const c={brick:jh(n,"brick",11),deco:jh(n,"deco",23),glass:jh(n,"glass",37)},u=[],f=(he,pe,Ne,V)=>{const Ee=c[he],$=new ht({map:Ee.map,bumpMap:Ee.bump,bumpScale:3,roughnessMap:Ee.rough,roughness:1,metalness:he==="glass"?.25:.02,emissive:16777215,emissiveMap:Ee.glow,emissiveIntensity:0});return $.color.setHSL(.6,.06,.86+V%7*.02),u.push({material:$,district:pe,delay:Ne,full:1.25,seed:V}),$},h=bR(n),d=new ht({map:h.map,bumpMap:h.bump,bumpScale:1.4,roughnessMap:h.rough,roughness:1,metalness:.02}),m=mr(n,"stone",101),_=mr(n,"metal",103),v=mr(n,"wood",107),p=new Map([["stone",new ht({color:9144707,map:m.map,bumpMap:m.bump,bumpScale:2,roughness:.9})],["metal",new ht({color:7766156,map:_.map,bumpMap:_.bump,bumpScale:.6,roughness:.48,metalness:.7})],["wood",new ht({color:8018498,map:v.map,bumpMap:v.bump,bumpScale:3,roughness:.85})],["dark",new ht({color:3422788,map:_.map,bumpMap:_.bump,bumpScale:.6,roughness:.6,metalness:.55})]]),g=new e3(p),y=[],S=["ACE CHEMICAL","MONARCH","GOTHAM GAZETTE","HOTEL","WAYNE","IRIS BAR","ROBBINSVILLE","FINGER SAUCE"],w=[16734780,5560575,16761162,13073919];let E=0;const x=he=>{const pe=t.generators[he.district];return Math.hypot(he.x-pe.x,he.z-pe.z)*.02};for(const he of t.buildings){const pe=he.tiers.map((Ee,$)=>vc(Ee.x0,Ee.x1,Ee.y0,Ee.y1,Ee.z0,Ee.z1,(he.id*5+$*3)%8/8)),Ne=new Mt(pe.length>1?En(pe):pe[0],f(he.style,he.district,x(he),he.id));Ne.castShadow=!0,Ne.receiveShadow=!0,e.add(Ne);for(const Ee of he.tiers){const $=new Fi(Ee.x1-Ee.x0,Ee.z1-Ee.z0).rotateX(-Math.PI/2),et=$.getAttribute("uv");for(let Se=0;Se<et.count;Se+=1)et.setXY(Se,et.getX(Se)*((Ee.x1-Ee.x0)/12)+he.i*.37,et.getY(Se)*((Ee.z1-Ee.z0)/12)+he.j*.21);$.translate((Ee.x0+Ee.x1)/2,Ee.y1,(Ee.z0+Ee.z1)/2),y.push($)}t3(he,g);const V=he.props.find(Ee=>Ee.kind==="sign");if(V){const Ee=LR(n,S[E%S.length]),$=new ht({color:2106412,emissive:w[E%w.length],emissiveMap:Ee,emissiveIntensity:0,roughness:.4,metalness:.4});u.push({material:$,district:he.district,delay:x(he)+.4,full:2.6,seed:he.id});for(const et of[0,Math.PI]){const Se=new Mt(new Fi(10.4,2.6),$);Se.rotation.y=V.turn+et;const dt=.13;Se.position.set(V.x+Math.sin(V.turn+et)*dt,V.y+3.75,V.z+Math.cos(V.turn+et)*dt),e.add(Se)}E+=1}}const M=new Mt(En(y),d);M.receiveShadow=!0,e.add(M),g.build(e);const b=RR(n,an,26),C=8,U=new Fi(an,an).rotateX(-Math.PI/2),L=(he,pe)=>{const Ne=Math.atan2(he,-pe);return Math.abs(Ne)<Math.PI/3?2:Ne>0?1:0},O=[[],[],[]];for(let he=-C;he<=C;he+=1)for(let pe=-C;pe<=C;pe+=1)O[L(pe*an,he*an)].push([pe*an,he*an]);const I=new yt;O.forEach((he,pe)=>{const Ne=new ht({map:b.map,emissive:16777215,emissiveMap:b.glow,emissiveIntensity:0,roughness:.62,metalness:.05});u.push({material:Ne,district:pe,delay:.5,full:1.6,seed:200+pe});const V=new di(U,Ne,he.length);he.forEach(([Ee,$],et)=>V.setMatrixAt(et,I.makeTranslation(Ee,0,$))),V.frustumCulled=!1,e.add(V)});const F=Fs(77),G=[],P=(he,pe,Ne,V)=>{const Ee=V?[vc(-pe/2,pe/2,0,Ne*.6,-pe/2,pe/2,0),vc(-pe*.34,pe*.34,Ne*.6,Ne,-pe*.34,pe*.34,.25)]:[vc(-pe/2,pe/2,0,Ne,-pe/2,pe/2,.5)],$=V?[vt(0,Ne*.6-.5,0,pe,.6,pe),vt(0,Ne-.5,0,pe*.68,.6,pe*.68),Ci(0,Ne,0,.1,pe*.2,Ne*.22,6)]:[vt(0,Ne-.5,0,pe+1,1.2,pe+1),vt(pe*.2,Ne,pe*.1,pe*.3,4,pe*.3)];G.push({style:he,geometry:En(Ee),tops:En($)})};P("brick",27,52,!1),P("deco",28,86,!0),P("glass",26,118,!0),P("glass",28,74,!1);const k=[];for(let he=0;he<G.length*3;he+=1)k.push([]);for(let he=-C;he<=C;he+=1)for(let pe=-C;pe<=C;pe+=1){const Ne=Math.max(Math.abs(pe),Math.abs(he));if(Ne<=4)continue;const V=Ne===5?F()<.5?1:3:Math.floor(F()*G.length),Ee=pe*an,$=he*an;k[L(Ee,$)*G.length+V].push({x:Ee,z:$,turn:Math.floor(F()*4)*(Math.PI/2),lift:-F()*14})}const z=new Mr,D=new H(0,1,0),B=new H(1,1,1);k.forEach((he,pe)=>{if(he.length===0)return;const Ne=G[pe%G.length],V=Math.floor(pe/G.length),Ee=new di(Ne.geometry,f(Ne.style,V,2.6+pe%G.length*.5,300+pe),he.length),$=new di(Ne.tops,p.get("stone"),he.length);he.forEach((et,Se)=>{z.setFromAxisAngle(D,et.turn),I.compose(new H(et.x,et.lift,et.z),z,B),Ee.setMatrixAt(Se,I),$.setMatrixAt(Se,I)}),Ee.computeBoundingSphere(),$.computeBoundingSphere(),e.add(Ee,$)});const Z=i?50:120,ae=[];for(let he=0;he<Z;he+=1){const pe=F()<.5;ae.push({along:F()<.5,lane:(Math.floor(F()*10)-4.5)*an+(pe?2.6:-2.6),at:F()*Ni*2-Ni,speed:(pe?1:-1)*(7+F()*7)})}const K=new di(En([vt(0,.4,0,1.9,.8,4.4),vt(0,1.2,-.2,1.6,.65,2.2)]),new ht({color:2896186,map:_.map,roughness:.35,metalness:.6}),Z),re=new ht({color:1118481,emissive:16773324,emissiveIntensity:5}),ce=new ht({color:1114112,emissive:16720401,emissiveIntensity:3}),fe=new di(En([vt(-.65,.6,2.25,.45,.3,.1),vt(.65,.6,2.25,.45,.3,.1)]),re,Z),de=new di(En([vt(-.65,.7,-2.25,.45,.22,.1),vt(.65,.7,-2.25,.45,.22,.1)]),ce,Z),Le=new qn({map:xm(n),color:16769708,transparent:!0,opacity:.35,blending:_i,depthWrite:!1}),Qe=new di(new Fi(6,13).rotateX(-Math.PI/2).translate(0,.12,8),Le,Z);for(const he of[K,fe,de,Qe])he.frustumCulled=!1,he.instanceMatrix.setUsage(_s),e.add(he);const Fe=new ht({color:2228224,emissive:16722456,emissiveIntensity:3}),qe=[];for(const he of t.buildings)for(const pe of he.props)pe.kind==="mast"&&qe.push({x:pe.x,y:pe.y+9*pe.size,z:pe.z});const We=new di(new It(.22,8,6),Fe,Math.max(1,qe.length));qe.forEach((he,pe)=>We.setMatrixAt(pe,I.makeTranslation(he.x,he.y,he.z))),We.frustumCulled=!1,e.add(We);const ne={uTime:{value:0},uGlow:{value:0},uMoon:{value:r}},Me=new Mt(new It(500,32,20),new Un({uniforms:ne,vertexShader:n3,fragmentShader:i3,side:An,depthWrite:!1}));Me.frustumCulled=!1,Me.renderOrder=10,e.add(Me);const ge=Ls.map(()=>-1),xe=Ls.map(()=>0),Re=new Ke(726048),Ze=new Ke(2104096),Ge=(he,pe)=>{const Ne=ge[he.district]<0?-1:ge[he.district]-he.delay;let V=0;Ne>0&&(V=Math.min(1,Ne/1.1),!n.reducedMotion&&Ne<.9&&Math.sin(Ne*34+he.seed)<-.1?V*=.25:Ne>4&&(V=.97+.03*Math.sin(pe*1.3+he.seed))),he.material.emissiveIntensity=V*he.full};return{moon:s,lit:xe,light(he){ge[he]=0},reset(){ge.fill(-1),xe.fill(0)},update(he,pe,Ne){ne.uTime.value=pe,Me.position.copy(Ne),s.target.position.copy(Ne),s.position.copy(Ne).addScaledVector(r,120);let V=0;for(let Ee=0;Ee<ge.length;Ee+=1)ge[Ee]>=0&&(ge[Ee]+=he),xe[Ee]=ge[Ee]<0?0:Math.min(1,ge[Ee]/4),V+=xe[Ee]/ge.length;ne.uGlow.value=V,e.fog instanceof xu&&e.fog.color.copy(Re).lerp(Ze,V),l.intensity=1.25+V*.35;for(const Ee of u)Ge(Ee,pe);Fe.emissiveIntensity=n.reducedMotion?2:.6+3*Math.max(0,Math.sin(pe*2.2)),ae.forEach((Ee,$)=>{Ee.at+=Ee.speed*he,Ee.at>Ni+40&&(Ee.at=-Ni-40),Ee.at<-Ni-40&&(Ee.at=Ni+40);const et=Ee.along?Ee.speed>0?0:Math.PI:Ee.speed>0?Math.PI/2:-Math.PI/2;I.makeRotationY(et),I.setPosition(Ee.along?Ee.lane:Ee.at,0,Ee.along?Ee.at:Ee.lane),K.setMatrixAt($,I),fe.setMatrixAt($,I),de.setMatrixAt($,I),Qe.setMatrixAt($,I)});for(const Ee of[K,fe,de,Qe])Ee.instanceMatrix.needsUpdate=!0}}}const ho=6,cs=3,dv=3.5,pv=24,s3=16,a3={primary:["Left click","RT","Grapple"],secondary:["Right click","LT","Batarang"],jump:["Space","A","Glide"],dash:["Shift","B","Strike"],use:["E","X","Restart"]};function o3(n){return`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`}function l3(n){const e=new lm,t=new ii(62,16/9,.12,900);t.rotation.order="YXZ",n.renderer.toneMappingExposure=1.25,e.environment=jR(n),e.environmentIntensity=.5;const i=new Su,r=r3(n,e,i),s=new Jd(n.quality==="low"?700:1800);e.add(s.points);const a=HR(n);e.add(a.group);const o=BR(n,e,i),l=GR(n,e,i),c=new FR(n,e,i,s),u=new DR(n,e,i,s),f=new zR(n,e,i,s),h=new kR(e),d=AR(n);let m=0,_=-.12,v=6,p=0;const g=new H,y=new H,S=new H,w=new H,E=new H,x=new _e;let M=0,b=0,C=0,U=0,L=1,O=!1,I=!1,F=!1,G=!1,P=0,k=0,z=0,D=0,B=0,Z=-1,ae=-1;const K=new Set;let re=-1,ce=cs,fe=0,de=0,Le=-1,Qe=0,Fe=!1,qe=0,We=0,ne=0,Me=0,ge=0,xe="thug",Re=20,Ze=0,Ge=0;const he=(R,X)=>a3[X][R.device==="touch"?2:R.device==="gamepad"?1:0],pe=R=>{n.reducedMotion||(p=Math.max(p,R))},Ne=R=>{C+=Math.round(R*(O?1.5:1))},V=(R,X,ee,q)=>Math.max(0,1-Math.hypot(R-t.position.x,X-t.position.y,ee-t.position.z)/q),Ee={jump(){d.play("jump")},glide(R){d.play(R?"cape":"fold"),R&&Ze===1&&(Ze=2,Ge=M+2.2)},land(R){const X=$.at;R>24?(d.play("heavy"),pe(.3)):d.play("land",.3+R/30),R>9&&s.burst(X.x,X.y+.1,X.z,Math.min(26,Math.round(R)),3.4,.7,.45,.13,.14,.17)},fire(){d.play("fire")},latch(){d.play("latch"),s.burst($.hook.x,$.hook.y,$.hook.z,12,5,.35,.12,2.6,2,1,-10),Ze===2&&(Ze=3,Ge=M+5)},boost(){d.play("boost")},noLedge(){d.play("empty")},strike(){d.play("strike")}},$=new QR(i,Ee),et=(R,X,ee,q)=>{if(I||P>0||$.mode==="strike")return;L=Math.max(0,L-R*(O?1.35:1)),xe=q,P=.7,k=1,pe(.4),d.play("hurt");const ve=Math.hypot($.at.x-X,$.at.z-ee)||1,Ie=q==="gunner"?1.5:5;$.knock(($.at.x-X)/ve*Ie,q==="gas"?3:0,($.at.z-ee)/ve*Ie),s.burst($.at.x,$.at.y+1.2,$.at.z,12,4,.4,.2,2,.4,.2),B=Math.max(0,B-.6)},Se={hurt:et,spotted(R){d.play("spotted"),R.kind==="gunner"&&M>5&&n.hud.say("A gunner has you. Move when the red line stops.",2.6)},swing(){d.play("swing")},shot(R){d.play("shot",.25+V(R.at.x,R.at.y,R.at.z,60))}},dt=(R,X,ee)=>{const q=c.hit(R,X,ee);s.burst(R.at.x,R.at.y+1.3,R.at.z,14,6,.35,.22,2.4,1.9,1.1),pe(q==="hurt"?.14:.24),We=n.reducedMotion?0:q==="hurt"?.04:.08,d.play(q==="hurt"?"hit":"down"),q!=="hurt"&&(ne+=1,q==="silent"?(ge+=1,Ne(120),n.hud.say("Silent takedown",1.4)):Ne(ne<=40?60:5))},He=R=>{u.pop(R),d.play("pop",.35+V(R.at.x,R.at.y,R.at.z,50));const X=c.gas(R.at.x,R.at.y,R.at.z,Oy+1.5);X>0&&(Ne(X*40),d.play("laugh",.6),n.hud.say(X>1?"They breathed it in. Take them now.":"He breathed it in. Take him now.",2.4))},je={foe(R){d.play("hit"),s.burst(R.at.x,R.at.y+1.4,R.at.z,8,4,.3,.16,1.4,1.8,2.4),R.state!=="down"&&R.hp<=1&&R.state!=="patrol"&&R.kind==="thug"?dt(R,$.at.x,$.at.z):c.stun(R,3.2)},balloon(R){Me+=1,Ne(25),He(R)},wall(R,X,ee){d.play("clink"),s.burst(R,X,ee,6,4,.25,.1,2.4,1.9,1)}},N=R=>{const X=o[R];X.on=!0,D+=1,B=0,r.light(R),L=Math.min(1,L+.35),ce=cs,Ne(600+Math.max(0,240-M*.5)),c.pace=(O?1.15:1)+D*.1,s.burst(X.x,X.y+2.5,X.z,70,10,1.3,.22,3,2.2,1,-9),pe(.3),d.play("power"),d.play("district"),D===o.length?(l.set(!0),d.play("signal"),c.garrison(i.signal,O?3:2,2),n.hud.say("All three districts are lit, and the Bat-Signal burns over police headquarters. Get to it.",6)):(n.hud.say(`${Ls[R].name} is lit. The Joker is cutting balloons loose.`,5),Re=1.6)},T=R=>{if(I)return;I=!0,d.crank(0),h.hide(),R?(U=1,Ne(1e3+L*500+Math.max(0,420-M)*4),d.play("win")):d.play("lose");const X={thug:"The goons beat you down on the rooftops.",gunner:"You stayed in a gunner's line too long.",gas:"One lungful of laughing gas too many.",fall:"You hit the street. Gotham stays in the dark."};n.end({won:R,title:R?"Gotham has its lights back":D>0?`Lost with ${D} of 3 districts lit`:"The blackout holds",reason:R?"Three districts lit, and you answered the signal.":X[xe],results:[{label:"Time",value:o3(M)},{label:"Districts lit",value:`${D} of 3`},{label:"Goons down",value:ge>0?`${ne} (${ge} silent)`:String(ne)},{label:"Balloons popped",value:String(Me)}]})},J=()=>{const R=Math.cos(_);y.set(-Math.sin(m)*R,Math.sin(_),-Math.cos(m)*R),S.set(Math.cos(m),0,-Math.sin(m))},me=(R,X)=>{J();const ee=$.mode==="glide"||$.mode==="reel";if(w.set($.at.x,$.at.y+1.6,$.at.z),X)g.copy(w);else{const wt=1-Math.exp(-R*(ee?16:13));g.x+=(w.x-g.x)*Math.min(1,wt*1.4),g.z+=(w.z-g.z)*Math.min(1,wt*1.4),g.y+=(w.y-g.y)*wt}const q=$.mode==="glide"?8.2:$.mode==="reel"?7.4:5.6;v+=(q-v)*(X?1:1-Math.exp(-R*4));const ve=Math.max(0,1-t.aspect),Ie=G?$.mode==="glide"?0:.75*(1-ve):ve>0?0:-2.3,ye=v*(1+ve*.5);w.set(-y.x*ye+S.x*Ie,-y.y*ye+.45,-y.z*ye+S.z*Ie);const nt=w.length();w.multiplyScalar(1/nt);const pt=Math.max(.7,i.rayAll(g,w,nt,.28));t.position.copy(g).addScaledVector(w,pt),a.group.visible=pt>1.25;const mt=i.ground(t.position.x,t.position.z,t.position.y+.4)+.35;t.position.y<mt&&(t.position.y=mt);let Pt=$.mode==="glide"&&!n.reducedMotion?-$.bank*.09:0,Tt=m,Oe=_;if(z>0&&!n.reducedMotion){const wt=Math.min(1,z/1.5);Pt+=Math.sin(b*2.3)*.07*wt,Oe+=Math.sin(b*1.7)*.018*wt}p>.002&&(Tt+=(Math.random()-.5)*p*.06,Oe+=(Math.random()-.5)*p*.06,t.position.y+=(Math.random()-.5)*p*.25,p*=Math.max(0,1-R*6.5)),t.rotation.set(Oe,Tt,Pt);const gn=62+(n.reducedMotion?0:Math.min(13,Math.max(0,$.velocity.length()-11)*.62));Math.abs(gn-t.fov)>.05&&(t.fov+=(gn-t.fov)*Math.min(1,R*5+(X?1:0)),t.updateProjectionMatrix()),t.updateMatrixWorld(!0)},ue=(R,X)=>{b+=R,a.group.position.copy($.at),a.group.rotation.y=$.facing,a.update(R,{time:b,mode:$.mode,speed:$.speed,rise:$.velocity.y,bank:$.bank,pitch:$.pitch,working:X,throwing:$.throwing,crouch:$.crouch,perched:$.perched}),r.update(R,b,g);for(const ee of o)ee.update(R,b,ee.district===Z?X*(.3+B/ho):0,n.reducedMotion,Math.hypot(ee.x-t.position.x,ee.z-t.position.z));l.update(R,b);for(const ee of o)ee.on&&Math.random()<R*9&&Math.hypot(ee.x-t.position.x,ee.z-t.position.z)<140&&s.emit({x:ee.x+1.2,y:ee.y+4.6,z:ee.z,vx:.8,vy:1.6,vz:.4,life:2.6,size:1.6,r:.03,g:.028,b:.026,lift:.3,drag:.3});if(Math.random()<R*14){const ee=Math.random()*Math.PI*2,q=3+Math.random()*16;s.emit({x:t.position.x+Math.cos(ee)*q,y:t.position.y-4+Math.random()*9,z:t.position.z+Math.sin(ee)*q,vx:1.6,vy:-.3,vz:.7,life:4,size:.07,r:.26,g:.32,b:.42})}n.renderer.getDrawingBufferSize(x),s.update(R,x.y,t.fov)},Ce=()=>{let R=0;for(const X of o)X.on&&(R=Math.max(R,V(X.x,X.y,X.z,40)));return R};let Te=null;const se=new _e;let le="";const Ae=R=>{if(n.quality==="low"){R.render(e,t);return}if(R.getDrawingBufferSize(se),!Te){const ee=new kn(se.x,se.y,{type:zn,samples:n.quality==="high"?4:0});Te=new yR(R,ee),Te.addPass(new MR(e,t)),Te.addPass(new za(new _e(se.x/2,se.y/2),.42,.6,.95)),Te.addPass(new wR)}const X=`${se.x}x${se.y}`;X!==le&&(le=X,Te.setSize(se.x,se.y)),Te.render()},W=R=>{M<Ge||(Ze===0?(Ze=1,n.hud.say(`${he(R,"jump")} to leap, and again in the air to open the cape. Follow a red flare to a generator.`,7)):Ze===2&&$.aimed?(Ge=M+12,n.hud.say(`${he(R,"primary")} to grapple to the bracketed ledge.`,4)):Ze===3&&(Ze=4,Ge=M+14,n.hud.say(`Forward dives, back climbs. ${he(R,"secondary")} throws a batarang at balloons and goons.`,6)))},oe=[],ie=[],Pe={scene:e,camera:t,render:Ae,start(R){O=R.difficulty==="dark";const X=i.start;$.place(X.x,X.roof,X.z+5,Math.PI),m=0,_=-.12,v=5.6,p=0,M=0,C=0,U=0,L=1,I=!1,F=!1,G=!0,P=0,k=0,z=0,D=0,B=0,Z=-1,ae=-1,K.clear(),re=-1,ce=cs,fe=0,de=0,Le=-1,Qe=0,Fe=!1,qe=0,We=0,ne=0,Me=0,ge=0,xe="thug",Re=24,Ze=0,Ge=.4,r.reset(),l.set(!1);for(const q of o)q.on=!1;c.clear(),c.pace=O?1.15:1,u.reset(),f.clear(),s.clear(),h.hide(),d.crank(0),c.garrison(i.generators[0],O?3:2,0),c.garrison(i.generators[1],O?3:2,1),c.garrison(i.generators[2],O?3:2,1);const ee=i.buildings.filter(q=>q.role==="plain"&&Math.abs(q.i-4)<=3&&q.j>0&&q.j<7);for(let q=0;q<(O?9:7)&&ee.length>0;q+=1){const ve=ee.splice(Math.floor(Math.random()*ee.length),1)[0];c.garrison(ve,q%3===0?0:1,q%3===0?1:0)}me(0,!0)},update(R,X){if(I)return;M+=R,P=Math.max(0,P-R),k=Math.max(0,k-R*2.4),z=Math.max(0,z-R);const ee=We>0?R*.12:R;We=Math.max(0,We-R);const q=M<.25?0:.5;m-=Math.max(-q,Math.min(q,X.look.x)),_=Math.max(-1.25,Math.min(1,_+Math.max(-q,Math.min(q,X.look.y)))),$.mode==="glide"?m-=X.move.x*1.75*R:X.device==="touch"&&(m-=X.move.x*.9*R),J();const ve=X.device!=="keyboard";$.aimed=$.mode!=="reel"&&i.ledge(t.position,y,$.chest,ov,ve?.55:.4,$.ledge);let Ie=-1;if($.grounded)for(const Oe of o)!Oe.on&&Math.abs($.at.y-Oe.y)<1.2&&Math.hypot(Oe.x-$.at.x,Oe.z-$.at.z)<5.2&&(Ie=Oe.district);Z=Ie,Ie>=0&&Ie!==ae&&(ae=Ie,B=0),Ie>=0&&Ie!==re&&n.hud.say(`Hold ${he(X,"use")} to restart the generator`,3),re=Ie;const ye=Ie>=0&&X.held("use")&&$.mode==="ground";if(ye){B+=R;const Oe=o[Ie];$.facing=Math.atan2(Oe.x-$.at.x,Oe.z-$.at.z),Math.random()<R*22&&s.burst(Oe.x-1,Oe.y+1.4,Oe.z+($.at.z>Oe.z?1.5:-1.5),2,4,.4,.12,2.8,2,.9,-12),!K.has(Ie)&&B>.7&&(K.add(Ie),c.call(Oe.building,$,1+(D>0?1:0),D>1||O?1:0)>0&&(d.play("door"),n.hud.say("They heard the engine. More goons at the roof door.",3))),B>=ho&&N(Ie)}else B=Math.max(0,B-R*.35);if(d.crank(ye?B/ho+.02:0),X.pressed("dash")&&$.strikeWait<=0&&$.mode!=="reel"){const Oe=c.near($.at,m,8.5);$.strikeAt(Oe?Oe.at:null,m,X.move)}if(ce<cs&&(fe+=R,fe>=dv&&(fe=0,ce+=1,d.play("ready"))),X.pressed("secondary"))if(ce<=0)d.play("empty");else{ce-=1,$.throwing=1,d.play("throw");let Oe=null,Hn=ve?.42:.3;for(const Ot of c.list){if(!Ot.used||Ot.state==="down")continue;w.set(Ot.at.x,Ot.at.y+1.3,Ot.at.z).sub(t.position);const Qn=w.length(),Cn=w.angleTo(y);Qn>Zd+6||Cn>=Hn||i.clear($.chest.x,$.chest.y,$.chest.z,Ot.at.x,Ot.at.y+1.3,Ot.at.z)&&(Hn=Cn,Oe=Ot)}const gn=u.nearest(t.position,y,Zd+6,Hn),wt=gn?gn.balloon:null;w.copy(t.position).addScaledVector(y,40).sub($.chest),f.throwFrom($.chest,w,wt?null:Oe,wt),$.mode==="ground"&&$.speed<2&&($.facing=m+Math.PI)}const nt=Math.min(1,z/1.5);if($.update(ee,X,m,ye?.12:1,nt*Math.sin(b*2.6)*.5),$.mode==="strike")for(const Oe of c.list)!Oe.used||Oe.state==="down"||$.struck.has(Oe.id)||Math.hypot(Oe.at.x-$.at.x,Oe.at.z-$.at.z)>1.9||Math.abs(Oe.at.y-$.at.y)>2.2||($.struck.add(Oe.id),dt(Oe,$.at.x,$.at.z));c.update(ee,b,$,Se);const pt=u.update(ee,b,$.chest,D===0?0:D+(O?2:1),3+D*(O?.9:.6));pt&&(He(pt),z=4,xe="gas",et(.13,pt.at.x,pt.at.z,"gas"),d.play("laugh",.8)),f.update(ee,je);const mt=$.grounded?i.buildingAt($.at.x,$.at.z):null;if(mt&&(mt.id!==Le&&(Le=mt.id,de=0,Qe=0,Fe=!1),de+=R*(c.hunting>0?.5:1)*(mt.role==="generator"?.6:1),!Fe&&de>pv-8&&(Fe=!0,n.hud.say("Torches on the stairs below. Do not stay on this roof.",4)),de>pv+Qe*9&&(Qe+=1,c.hunting<5&&c.call(mt,$,2,Qe>1?1:0)>0&&d.play("door"))),!$.grounded&&$.at.y<s3&&$.mode!=="reel"&&M>qe&&(qe=M+4,n.hud.say(`Too low! ${he(X,"primary")} to grapple up`,2)),Re-=R,Re<=0&&(Re=26+Math.random()*20,d.play("laugh",.45)),U=Math.max(U,Math.min(.97,D*.3+B/ho*.12)),D===3){const Oe=Math.hypot($.at.x-l.at.x,$.at.z-l.at.z);U=Math.max(U,Math.min(.99,.9+.09*Math.max(0,1-Oe/120)))}if(me(R,!1),ue(ee,ye?1:0),$.mode==="reel"?(a.hand.getWorldPosition(E),h.draw(E,$.hook.x,$.hook.y,$.hook.z,$.lineOut)):h.hide(),$.mode==="glide"&&Math.random()<R*$.speed*1.4){const Oe=Math.random()<.5?-1:1;s.emit({x:$.at.x+Math.cos($.facing)*Oe*2,y:$.at.y+1,z:$.at.z-Math.sin($.facing)*Oe*2,vx:0,vy:0,vz:0,life:.5,size:.12,r:.3,g:.38,b:.52})}const Pt=Math.min(1,c.hunting/3);d.update(R,{wind:$.grounded?0:Math.min(1,$.velocity.length()/30),lit:D,danger:Pt,hum:Ce(),playing:!0}),W(X);const Tt=n.hud;if(Tt.crosshair(!0),D===3?Tt.objective("Reach the Bat-Signal on police headquarters"):Z>=0?Tt.objective(`Restart the ${Ls[Z].name.replace("The ","")} generator`):Tt.objective(D===0?"Restart the three rooftop generators":`Restart the last ${D===1?"two generators":"generator"}`),Tt.meter("health","Health",L),Tt.meter("batarang","Batarangs",(ce+(ce<cs?fe/dv:0))/cs),Tt.counter("lit","Districts",`${D} / 3`),Tt.counter("score","Score",String(Math.floor(C))),oe.length=0,D===3)oe.push({x:l.at.x,y:l.at.y+6,z:l.at.z,color:"rgba(255, 226, 140, 0.98)",urgent:!0});else for(const Oe of o)Oe.on||oe.push({x:Oe.x,y:Oe.y+6,z:Oe.z,color:"rgba(255, 120, 92, 0.98)"});ie.length=0;for(const Oe of c.list)!Oe.used||Oe.state==="down"||Oe.state==="laughing"||Oe.state==="stunned"||Oe.state==="patrol"&&Oe.alert<.08||Oe.at.distanceTo($.at)>60||ie.push({x:Oe.at.x,y:Oe.at.y+2.35,z:Oe.at.z,level:Oe.state==="patrol"?Oe.alert:1});for(const Oe of u.list)Oe.alive&&Oe.loose&&Oe.at.distanceTo($.at)<32&&ie.push({x:Oe.at.x,y:Oe.at.y+Oe.size+1,z:Oe.at.z,level:1});qR(Tt.canvas,Tt.layout(),{camera:t,markers:oe,playerX:$.at.x,playerZ:$.at.z,health:L,hurt:k,gas:nt,ledge:$.aimed?{x:$.ledge.x,y:$.ledge.y,z:$.ledge.z,distance:0}:null,alerts:ie,channel:Z>=0&&B>0?{x:o[Z].x,y:o[Z].y+3.4,z:o[Z].z,progress:B/ho}:null,reducedMotion:n.reducedMotion,time:b}),$.at.y<IR?(xe="fall",L=0,F=!0,d.play("heavy"),T(!1)):L<=0?T(!1):D===3&&$.grounded&&Math.abs($.at.y-l.at.y)<1.5&&Math.hypot($.at.x-l.at.x,$.at.z-l.at.z)<5&&T(!0)},idle(R){k=0,z=0,$.velocity.set(0,0,0),$.speed=0,G?F||(m+=R*.1):(m=(t.aspect<1?-.12:.16)+Math.sin(b*.07)*.1,_=t.aspect<1?-.06:.16),F?t.updateMatrixWorld(!0):($.mode="ground",me(R,!1)),ue(R,0),h.hide(),u.update(R,b,w.set($.at.x,-400,$.at.z),0,0),d.update(R,{wind:.12,lit:D,danger:0,hum:Ce(),playing:!1}),d.crank(0),XR(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(C)),progress:U,health:L,stats:{moveSpeed:ky,glideSpeed:KR,grappleRange:ov,batarangs:cs,batarangsReady:ce,strikeDamage:1,hitsToFall:Math.ceil(1/(c.damage*(O?1.35:1))),districtsLit:D}}}},we=i.start;return $.place(we.x,we.roof+.45,we.tiers[we.tiers.length-1].z0+.3,Math.PI),$.perched=!0,_=.16,m=-.12,l.set(!0),me(0,!0),Pe}const c3={title:"Gotham Blackout",tagline:"Three generators. One signal. Do not touch the street.",briefing:"The Joker has cut the power and strung laughing gas across the skyline. Glide and grapple over the roofs, restart a generator in each district, then reach the Bat-Signal.",theme:{accent:"#ffd35c",ink:"#eef2fb",surface:"#0a0f1a"},actions:{primary:"Grapple",secondary:"Batarang",jump:"Glide",dash:"Strike",use:"Restart"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"patrol",label:"Patrol"},{id:"dark",label:"Dark Knight"}]}],setup:l3},u3=["primary","secondary","jump","dash","use"],mv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],gv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},xc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},h3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},sf=56,f3=.16;class d3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,sf);this.stickVector={x:s/o*(l/sf),y:-a/o*(l/sf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const m of t)xc[m]&&o.add(xc[m]);for(const m of this.tapped)xc[m]&&o.add(xc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const _=w=>Math.abs(m.axes[w]??0)>f3?m.axes[w]:0,v=_(0),p=_(1),g=_(2),y=_(3);let S=v!==0||p!==0||g!==0||y!==0;i+=v,r-=p,s+=g*2.6*e,a-=y*1.8*e;for(const[w,E]of Object.entries(h3))(h=m.buttons[Number(w)])!=null&&h.pressed&&(o.add(E),S=!0);(d=m.buttons[9])!=null&&d.pressed&&(c=!0),S&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:a*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const p3=[],af={items:p3},vv=af==null?void 0:af.items,_m=(Array.isArray(vv)?vv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),m3=new Set(_m.map(n=>n.id)),xv=_m.some(n=>n.kind==="coin"),_c={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},g3={low:1,medium:1.5,high:2},v3={low:1e6,medium:16e5,high:16e5},Qd=new Set,In=n=>(n&&Qd.size<4e3&&Qd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Qd],writable:!1,configurable:!1});function ze(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function x3(n,e){var we;await dM();let t={..._c},i={},r=0;try{const R=JSON.parse(_n.loadSaved()||"{}");if(R&&typeof R=="object"){const X=R.settings||{};t={volume:typeof X.volume=="number"?Math.min(1,Math.max(0,X.volume)):_c.volume,sensitivity:typeof X.sensitivity=="number"?Math.min(3,Math.max(.2,X.sensitivity)):_c.sensitivity,invertY:X.invertY===!0,quality:["low","medium","high"].includes(X.quality)?X.quality:_c.quality,reducedMotion:typeof X.reducedMotion=="boolean"?X.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},R.store&&typeof R.store=="object"&&(i=R.store),typeof R.best=="number"&&Number.isFinite(R.best)&&(r=Math.max(0,Math.floor(R.best)))}}catch{}const s=()=>_n.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=ze("canvas",{id:"toki-view",tabindex:0}),u=ze("canvas",{id:"toki-hud-canvas"}),f=ze("div",{class:"toki-objective"}),h=ze("div",{class:"toki-meters"}),d=ze("div",{class:"toki-counters"}),m=ze("div",{class:"toki-say",role:"status"}),_=ze("div",{class:"toki-crosshair",hidden:!0}),v=ze("div",{class:"toki-say-room"},[m]),p=ze("div",{id:"toki-hud"},[f,h,d,v,_]),g=ze("div",{class:"toki-safe"}),y=ze("div",{class:"toki-stick",hidden:!0},[ze("div",{class:"toki-knob"})]),S=ze("div",{class:"toki-touch-buttons",hidden:!0}),w=ze("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>pe()}),E=ze("div",{id:"toki-screen",hidden:!0}),x=ze("div",{id:"toki-shell"},[c,u,p,y,S,w,E,g]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const M=new pR({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=U_,M.toneMapping=Gu,M.info.autoReset=!1;let b=1,C=0,U=!1;const L=()=>{const R=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),X=Math.sqrt(v3[t.quality]/R),ee=Math.min(window.devicePixelRatio||1,g3[t.quality],X)*b;Math.abs(ee-M.getPixelRatio())>.01&&M.setPixelRatio(ee)};L();const O=new AudioContext,I=O.createGain(),F=O.createAnalyser();F.fftSize=512,I.gain.value=t.volume,I.connect(F),F.connect(O.destination);const G=new Float32Array(F.fftSize);let P=0;const k=new Map,z=new Map;let D=0,B=null,Z=!1;const ae=[],K=()=>{const R=x.getBoundingClientRect(),X=e.clientWidth||1,ee=e.clientHeight||1,q=Cn=>{const wi=Cn.getBoundingClientRect();return wi.width<1||wi.height<1?null:Object.freeze({left:Math.floor(wi.left-R.left),top:Math.floor(wi.top-R.top),right:Math.ceil(wi.right-R.left),bottom:Math.ceil(wi.bottom-R.top)})},ve=window.getComputedStyle(g),Ie=Cn=>Math.max(0,Math.round(parseFloat(Cn)||0)),ye=Object.freeze({top:Ie(ve.paddingTop),right:Ie(ve.paddingRight),bottom:Ie(ve.paddingBottom),left:Ie(ve.paddingLeft)}),nt=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),pt=q(f),mt=q(h),Pt=q(d),Tt=q(v),Oe=q(S),Hn=q(w);let gn=ye.left,wt=ye.top,Ot=X-ye.right,Qn=ee-ye.bottom;for(const Cn of[pt,Hn,Pt,mt,Tt])Cn&&(Cn.top+Cn.bottom<ee?wt=Math.max(wt,Cn.bottom):Qn=Math.min(Qn,Cn.top));return Oe&&Oe.top<Qn&&Oe.bottom>wt&&((Oe.left-gn)*(Qn-wt)>=(Ot-gn)*(Oe.top-wt)?Ot=Math.min(Ot,Oe.left):Qn=Oe.top),Ot=Math.max(gn,Ot),Qn=Math.max(wt,Qn),Object.freeze({width:X,height:ee,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!w.hidden,inset:ye,objective:pt,meters:mt,counters:Pt,say:Tt,actions:Oe,pause:Hn,free:Object.freeze({left:gn,top:wt,right:Ot,bottom:Qn})})},re={layout(){return B??(B=K())},onLayout(R){typeof R=="function"&&ae.length<8&&ae.push(R)},objective(R){f.textContent!==R&&(B=null),f.textContent=In(R),f.hidden=!R},meter(R,X,ee){let q=k.get(R);if(ee===null){q==null||q.row.remove(),k.delete(R),B=null;return}if(!q){B=null;const ve=ze("div",{class:"toki-meter-fill"}),Ie=ze("div",{class:"toki-meter"},[ze("span",{text:In(X)}),ze("div",{class:"toki-meter-track"},[ve])]);h.append(Ie),q={row:Ie,fill:ve},k.set(R,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ee))*100)}%`},counter(R,X,ee){let q=z.get(R);if(ee===null){q==null||q.row.remove(),z.delete(R),B=null;return}if(!q){B=null;const ve=ze("strong"),Ie=ze("div",{class:"toki-counter"},[ze("span",{text:In(X)}),ve]);d.append(Ie),q={row:Ie,value:ve},z.set(R,q)}q.value.textContent!==ee&&((q.value.textContent||"").length!==ee.length&&(B=null),q.value.textContent=In(ee))},say(R,X=4){m.textContent=In(R),m.hidden=!R,B=null,window.clearTimeout(D),R&&(D=window.setTimeout(()=>{m.hidden=!0,B=null},X*1e3))},crosshair(R){_.hidden=!R},canvas:u},ce=()=>{var R;re.objective("");for(const X of[...k.keys()])re.meter(X,"",null);for(const X of[...z.keys()])re.counter(X,"",null);re.say(""),re.crosshair(!1),(R=u.getContext("2d"))==null||R.clearRect(0,0,u.width,u.height)};let fe=o?"preview":"title",de=!1,Le={title:"",reason:"",results:[],newBest:!1};const Qe=(R,X)=>typeof R=="string"||typeof R=="number"?String(R).replace(/\s+/g," ").trim().slice(0,X):"",Fe={renderer:M,audio:{ctx:O,out:I},hud:re,owns:R=>m3.has(R)&&_n.owns(R),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(R,X){const ee=document.createElement("canvas");return ee.width=Math.max(1,Math.min(4096,Math.floor(R))),ee.height=Math.max(1,Math.min(4096,Math.floor(X))),ee},end(R){if(fe!=="playing")return;fe="ended",de=!!(R!=null&&R.won),We.releaseAll(),ge();const X=Math.max(0,Math.floor(xe.snapshot().score||0)),ee=(Array.isArray(R==null?void 0:R.results)?R.results:[]).slice(0,6).map(ve=>({label:Qe(ve==null?void 0:ve.label,24),value:Qe(ve==null?void 0:ve.value,24)})).filter(ve=>ve.label&&ve.value),q=X>r;q&&(r=X,s()),Le={title:Qe(R==null?void 0:R.title,40),reason:Qe(R==null?void 0:R.reason,160),results:ee,newBest:q},_n.gameOver(X,de),me("ended")},store:{get:R=>i[R],set(R,X){R.length>32||Object.keys(i).length>=16&&!(R in i)||(i[R]=typeof X=="string"?X.slice(0,120):X,s())}}};if(o){const R=(a.get("preview")||"").split(",").filter(Boolean);_n.setOwnedForPreview(R),p.hidden=!0;const X=new lm;X.background=new Ke(1645345),X.add(new My(14673663,2105898,1.1));const ee=new Yd(16777215,2.4);ee.position.set(3,5,4),ee.castShadow=!0,X.add(ee);const q=new Yd(10467327,1.2);q.position.set(-4,2,-3),X.add(q);const ve=new Mt(new Ha(1.6,48),new ht({color:2369070,roughness:.9}));ve.rotation.x=-Math.PI/2,ve.receiveShadow=!0,X.add(ve);const Ie=n.preview?n.preview(Fe,R):new fn,ye=new ts().setFromObject(Ie),nt=ye.getSize(new H),pt=ye.getCenter(new H),mt=1.5/Math.max(nt.x,nt.y,nt.z,.001),Pt=new fn;Ie.position.sub(pt),Pt.add(Ie),Pt.scale.setScalar(mt),Pt.position.y=nt.y*mt/2+.02,X.add(Pt);const Tt=new ii(38,1,.1,50);Tt.position.set(2.1,1.5,2.6),Tt.lookAt(0,.7,0);const Oe=()=>{const wt=e.clientWidth||1,Ot=e.clientHeight||1;M.setSize(wt,Ot,!1),Tt.aspect=wt/Ot,Tt.updateProjectionMatrix()};new ResizeObserver(Oe).observe(e),Oe();let Hn=0;const gn=wt=>{l||(Pt.rotation.y=wt*6e-4),M.info.reset(),M.render(X,Tt),Hn+=1,_n.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Hn,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:Sc,audioPeak:0,camera:[Tt.position.x,Tt.position.y,Tt.position.z],yaw:0,pitch:0,device:"keyboard"}),Hn===3&&_n.ready(),window.requestAnimationFrame(gn)};window.requestAnimationFrame(gn);return}const qe=u3.filter(R=>typeof n.actions[R]=="string"),We=new d3({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{fe==="playing"?pe():fe==="paused"&&$==="pause"&&Ne()},onTouch:()=>{et=!0,Se()},onStick:R=>{y.hidden=!R,R&&(y.style.left=`${R.x}px`,y.style.top=`${R.y}px`,y.firstElementChild.style.transform=`translate(${R.dx}px, ${R.dy}px)`)}});for(const R of qe){const X=ze("button",{type:"button",class:`toki-touch toki-touch-${R}`,text:In(n.actions[R])}),ee=q=>ve=>{ve.preventDefault(),We.setTouchAction(R,q)};X.addEventListener("pointerdown",ee(!0));for(const q of["pointerup","pointercancel","pointerleave"])X.addEventListener(q,ee(!1));S.append(X)}let ne=!1;const Me=()=>{var R;if(We.device==="keyboard")try{const X=c.requestPointerLock();(R=X==null?void 0:X.catch)==null||R.call(X,()=>{})}catch{}},ge=()=>{document.pointerLockElement&&document.exitPointerLock(),ne=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ne=!0:ne&&fe==="playing"&&(ne=!1,pe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&fe==="playing"&&pe()}),c.addEventListener("pointerdown",R=>{window.focus(),fe==="playing"&&R.pointerType==="mouse"&&Me()});const xe=n.setup(Fe),Re={};for(const R of n.options||[])Re[R.id]=((we=R.choices[0])==null?void 0:we.id)??"";let Ze=0,Ge=0;const he=()=>{ce(),We.releaseAll(),xe.start({...Re}),Ze=0,Ge=0,P=0,fe="playing",me(null),O.resume(),_n.gameplayStart(),Me(),U=!1,C=0},pe=()=>{fe==="playing"&&(fe="paused",We.releaseAll(),ge(),O.suspend(),me("pause"))},Ne=()=>{fe==="paused"&&(fe="playing",me(null),O.resume(),Me())},V=()=>{ce(),fe="title",O.resume(),me("title")};_n.onPause(()=>pe()),_n.onContinue(()=>{fe!=="ended"||de||!xv||!xe.resume||(We.releaseAll(),xe.resume(),fe="playing",me(null),O.resume())}),window.addEventListener("keydown",R=>{R.code!=="Enter"||R.repeat||$!=="title"&&$!=="ended"&&$!=="pause"||(R.preventDefault(),$==="pause"?Ne():he())});const Ee=R=>{var X;R&&(window.parent===window||(X=navigator.userActivation)!=null&&X.hasBeenActive)&&R.focus({preventScroll:!0})};let $=null,et=!1;function Se(){const R=et&&$===null;S.hidden===R&&(B=null,Z=!0),S.hidden=!R,w.hidden=!R}let dt="title";const He=(R,X,ee,q=!1)=>ze("button",{id:R,type:"button",class:q?"toki-button toki-primary":"toki-button",text:X,onclick:ee}),je=(R,X,ee,q)=>ze("div",{class:"toki-field"},[ze("span",{class:"toki-label",text:R}),ze("div",{class:"toki-segmented",role:"group","aria-label":R},X.map(ve=>ze("button",{type:"button",class:"toki-segment","aria-pressed":String(ee()===ve.id),text:ve.label,onclick:()=>{q(ve.id),me($)}})))]),N=(R,X,ee,q,ve,Ie)=>{const ye=ze("input",{type:"range",min:X,max:ee,step:q,value:ve,"aria-label":R,oninput:()=>{Ie(Number(ye.value)),s()}});return ze("label",{class:"toki-field"},[ze("span",{class:"toki-label",text:R}),ye])},T=(R,X,ee)=>{const q=ze("input",{type:"checkbox","aria-label":R,oninput:()=>{ee(q.checked),s()}});return q.checked=X,ze("label",{class:"toki-field toki-toggle"},[ze("span",{class:"toki-label",text:R}),q])},J=()=>_m.length>0&&_n.hasStore()?He("toki-store","Store",()=>_n.openStore()):null;function me(R){if($=R,Se(),E.hidden=R===null,E.dataset.screen=R??"",p.hidden=fe!=="playing"&&fe!=="paused",B=null,R===null){E.replaceChildren(),Ee(c);return}let X;if(R==="title")X=ze("div",{class:"toki-panel toki-title"},[ze("h1",{text:In(n.title)}),ze("p",{class:"toki-tagline",text:In(n.tagline)}),ze("p",{class:"toki-briefing",text:In(n.briefing)}),...(n.options||[]).map(ee=>je(In(ee.label),ee.choices.map(q=>({id:q.id,label:In(q.label)})),()=>Re[ee.id],q=>{Re[ee.id]=q})),ze("div",{class:"toki-row"},[He("toki-play","Play",he,!0),J(),He("toki-settings","Settings",()=>{dt="title",me("settings")}),He("toki-controls","Controls",()=>{dt="title",me("controls")})])]);else if(R==="pause")X=ze("div",{class:"toki-panel"},[ze("h2",{text:"Paused"}),ze("div",{class:"toki-column"},[He("toki-resume","Resume",Ne,!0),J(),He("toki-settings","Settings",()=>{dt="pause",me("settings")}),He("toki-controls","Controls",()=>{dt="pause",me("controls")}),He("toki-restart","Restart",he),He("toki-title","Quit to title",V)])]);else if(R==="ended"){const ee=Math.max(0,Math.floor(xe.snapshot().score||0)),q=ve=>ve.toLocaleString("en-US");X=ze("div",{class:`toki-panel toki-ended ${de?"toki-won":"toki-lost"}`},[ze("p",{class:"toki-tagline",text:de?"Run complete":"Run over"}),ze("h2",{text:In(Le.title)||(de?"You made it":"Not this time")}),Le.reason?ze("p",{class:"toki-briefing",text:In(Le.reason)}):null,ze("div",{class:"toki-scoreline"},[ze("div",{class:"toki-score"},[ze("span",{class:"toki-label",text:"Score"}),ze("strong",{text:q(ee)})]),ze("div",{class:"toki-score toki-best"},[ze("span",{class:"toki-label",text:Le.newBest?"New best":"Best"}),ze("strong",{text:q(Math.max(r,ee))})])]),Le.results.length?ze("dl",{class:"toki-results"},Le.results.flatMap(ve=>[ze("dt",{text:In(ve.label)}),ze("dd",{text:In(ve.value)})])):null,ze("div",{class:"toki-row"},[He("toki-again","Play again",he,!0),!de&&xv&&xe.resume&&_n.hasContinue()?He("toki-continue","Continue",()=>_n.offerContinue()):null,J(),He("toki-title","Title",V)])])}else if(R==="settings")X=ze("div",{class:"toki-panel"},[ze("h2",{text:"Settings"}),N("Volume",0,1,.05,t.volume,ee=>{t.volume=ee,I.gain.value=ee}),N("Look sensitivity",.2,3,.1,t.sensitivity,ee=>{t.sensitivity=ee}),T("Invert look up and down",t.invertY,ee=>{t.invertY=ee}),je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ee=>{t.quality=ee,M.shadowMap.enabled=ee!=="low",b=1,U=!1,C=0,L(),s()}),T("Reduce motion",t.reducedMotion,ee=>{t.reducedMotion=ee}),ze("div",{class:"toki-row"},[He("toki-back","Back",()=>me(dt),!0)])]);else{const ee=[["Move",mv[0][1],"Left stick"],["Look",mv[1][1],"Right stick"],...qe.map(q=>[n.actions[q],gv[q].keyboard,gv[q].controller]),["Pause","Esc or P","Start"]];X=ze("div",{class:"toki-panel"},[ze("h2",{text:"Controls"}),ze("table",{class:"toki-table"},[ze("thead",{},[ze("tr",{},[ze("th",{text:""}),ze("th",{text:"Keyboard and mouse"}),ze("th",{text:"Controller"})])]),ze("tbody",{},ee.map(([q,ve,Ie])=>ze("tr",{},[ze("th",{text:q}),ze("td",{text:ve}),ze("td",{text:Ie})])))]),ze("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ze("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ze("div",{class:"toki-row"},[He("toki-back","Back",()=>me(dt),!0)])])}E.replaceChildren(X),E.scrollTop=0,Ee(X.querySelector(".toki-primary"))}const ue=()=>{var ee;const R=e.clientWidth||1,X=e.clientHeight||1;L(),M.setSize(R,X,!1),xe.camera.aspect=R/X,xe.camera.updateProjectionMatrix(),u.width=R,u.height=X,B=null,Z=!0,(ee=xe.resize)==null||ee.call(xe,R,X)};new ResizeObserver(ue).observe(e),ue();const Ce=new H,Te=new H;let se=Sc;const le=()=>{const R=xe.scene,X={...Sc,environment:R.environment!==null,fog:R.fog!==null,post:typeof xe.render=="function"};return R.traverseVisible(ee=>{if(ee instanceof Vu){X.lights+=1,ee.castShadow&&(X.shadowLights+=1);return}if(!(ee instanceof Mt))return;X.meshes+=1,ee.castShadow&&(X.casters+=1);const q=Array.isArray(ee.material)?ee.material[0]:ee.material;q&&(q instanceof ht?(X.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(X.textured+=1),(q.bumpMap||q.normalMap)&&(X.relief+=1),(X.environment||q.envMap)&&(X.reflecting+=1)):q instanceof dE||q instanceof fE||q instanceof bg?(X.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(X.textured+=1),(q.bumpMap||q.normalMap)&&(X.relief+=1),!(q instanceof bg)&&q.envMap&&(X.reflecting+=1)):q instanceof qn?X.unlit+=1:X.custom+=1)}),X},Ae=[];let W=performance.now(),oe=0,ie=0;const Pe=R=>{var pt;const X=(R-W)/1e3;W=R;const ee=Math.min(Math.max(X,0),1/20);if(ie+=1,Z){Z=!1;const mt=re.layout();for(const Pt of ae)Pt(mt)}fe==="playing"?(We.beginFrame(ee),xe.update(ee,We),Ze+=1,Ge+=ee):(fe==="title"||fe==="ended")&&((pt=xe.idle)==null||pt.call(xe,ee)),M.info.reset(),xe.render?xe.render(M):M.render(xe.scene,xe.camera);const q=X>.25;fe!=="paused"&&!q&&(Ae.push(X),Ae.length>90&&Ae.shift());const ve=Ae.reduce((mt,Pt)=>mt+Pt,0)/Math.max(1,Ae.length),Ie=ve>0?1/ve:0;if(ie%6===0&&O.state==="running"){F.getFloatTimeDomainData(G);let mt=0;for(let Pt=0;Pt<G.length;Pt+=1)mt+=G[Pt]*G[Pt];P=Math.max(P,Math.sqrt(mt/G.length))}if(q)oe=0;else if(fe!=="paused"&&Ae.length>=45&&!U){if(C>0)Ie<C*1.1&&(U=!0,b=1,L(),Ae.length=0),C=0,oe=0;else if(oe=Ie<50?oe+X:0,oe>1.5&&b>.5){const mt=b===1;mt&&(C=Ie),b=Math.max(.5,b*(mt?.7:.85)),L(),oe=0,Ae.length=0}}(ie===2||ie%60===0)&&(se=le());const ye=xe.snapshot();xe.camera.getWorldPosition(Te),xe.camera.getWorldDirection(Ce);const nt={phase:fe,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:Ze,runSeconds:Ge,fps:Ie,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:se,audioPeak:P,camera:[Te.x,Te.y,Te.z],yaw:Math.atan2(Ce.x,Ce.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ce.y))),device:We.device};_n.report(nt),ie===2&&_n.ready(),window.requestAnimationFrame(Pe)};me("title"),window.requestAnimationFrame(Pe)}function _3(){const n=So.useRef(null),e=So.useRef(!1);return So.useEffect(()=>{e.current||!n.current||(e.current=!0,x3(c3,n.current))},[]),Pv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}D_(document.getElementById("root")).render(Pv.jsx(_3,{}));
