(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();var Bv={exports:{}},Gu={},Gv={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ml=Symbol.for("react.element"),r1=Symbol.for("react.portal"),a1=Symbol.for("react.fragment"),o1=Symbol.for("react.strict_mode"),l1=Symbol.for("react.profiler"),c1=Symbol.for("react.provider"),u1=Symbol.for("react.context"),h1=Symbol.for("react.forward_ref"),f1=Symbol.for("react.suspense"),d1=Symbol.for("react.memo"),p1=Symbol.for("react.lazy"),Ym=Symbol.iterator;function m1(n){return n===null||typeof n!="object"?null:(n=Ym&&n[Ym]||n["@@iterator"],typeof n=="function"?n:null)}var Hv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Vv=Object.assign,Wv={};function Ja(n,e,t){this.props=n,this.context=e,this.refs=Wv,this.updater=t||Hv}Ja.prototype.isReactComponent={};Ja.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ja.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Xv(){}Xv.prototype=Ja.prototype;function _p(n,e,t){this.props=n,this.context=e,this.refs=Wv,this.updater=t||Hv}var yp=_p.prototype=new Xv;yp.constructor=_p;Vv(yp,Ja.prototype);yp.isPureReactComponent=!0;var $m=Array.isArray,qv=Object.prototype.hasOwnProperty,Mp={current:null},Yv={key:!0,ref:!0,__self:!0,__source:!0};function $v(n,e,t){var i,s={},r=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(r=""+e.key),e)qv.call(e,i)&&!Yv.hasOwnProperty(i)&&(s[i]=e[i]);var o=arguments.length-2;if(o===1)s.children=t;else if(1<o){for(var c=Array(o),l=0;l<o;l++)c[l]=arguments[l+2];s.children=c}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)s[i]===void 0&&(s[i]=o[i]);return{$$typeof:Ml,type:n,key:r,ref:a,props:s,_owner:Mp.current}}function g1(n,e){return{$$typeof:Ml,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Sp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Ml}function v1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Km=/\/+/g;function hh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?v1(""+n.key):e.toString(36)}function Uc(n,e,t,i,s){var r=typeof n;(r==="undefined"||r==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(r){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Ml:case r1:a=!0}}if(a)return a=n,s=s(a),n=i===""?"."+hh(a,0):i,$m(s)?(t="",n!=null&&(t=n.replace(Km,"$&/")+"/"),Uc(s,e,t,"",function(l){return l})):s!=null&&(Sp(s)&&(s=g1(s,t+(!s.key||a&&a.key===s.key?"":(""+s.key).replace(Km,"$&/")+"/")+n)),e.push(s)),1;if(a=0,i=i===""?".":i+":",$m(n))for(var o=0;o<n.length;o++){r=n[o];var c=i+hh(r,o);a+=Uc(r,e,t,c,s)}else if(c=m1(n),typeof c=="function")for(n=c.call(n),o=0;!(r=n.next()).done;)r=r.value,c=i+hh(r,o++),a+=Uc(r,e,t,c,s);else if(r==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Nl(n,e,t){if(n==null)return n;var i=[],s=0;return Uc(n,i,"","",function(r){return e.call(t,r,s++)}),i}function x1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Yn={current:null},Fc={transition:null},_1={ReactCurrentDispatcher:Yn,ReactCurrentBatchConfig:Fc,ReactCurrentOwner:Mp};function Kv(){throw Error("act(...) is not supported in production builds of React.")}gt.Children={map:Nl,forEach:function(n,e,t){Nl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Nl(n,function(){e++}),e},toArray:function(n){return Nl(n,function(e){return e})||[]},only:function(n){if(!Sp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};gt.Component=Ja;gt.Fragment=a1;gt.Profiler=l1;gt.PureComponent=_p;gt.StrictMode=o1;gt.Suspense=f1;gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_1;gt.act=Kv;gt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Vv({},n.props),s=n.key,r=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,a=Mp.current),e.key!==void 0&&(s=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(c in e)qv.call(e,c)&&!Yv.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&o!==void 0?o[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=t;else if(1<c){o=Array(c);for(var l=0;l<c;l++)o[l]=arguments[l+2];i.children=o}return{$$typeof:Ml,type:n.type,key:s,ref:r,props:i,_owner:a}};gt.createContext=function(n){return n={$$typeof:u1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:c1,_context:n},n.Consumer=n};gt.createElement=$v;gt.createFactory=function(n){var e=$v.bind(null,n);return e.type=n,e};gt.createRef=function(){return{current:null}};gt.forwardRef=function(n){return{$$typeof:h1,render:n}};gt.isValidElement=Sp;gt.lazy=function(n){return{$$typeof:p1,_payload:{_status:-1,_result:n},_init:x1}};gt.memo=function(n,e){return{$$typeof:d1,type:n,compare:e===void 0?null:e}};gt.startTransition=function(n){var e=Fc.transition;Fc.transition={};try{n()}finally{Fc.transition=e}};gt.unstable_act=Kv;gt.useCallback=function(n,e){return Yn.current.useCallback(n,e)};gt.useContext=function(n){return Yn.current.useContext(n)};gt.useDebugValue=function(){};gt.useDeferredValue=function(n){return Yn.current.useDeferredValue(n)};gt.useEffect=function(n,e){return Yn.current.useEffect(n,e)};gt.useId=function(){return Yn.current.useId()};gt.useImperativeHandle=function(n,e,t){return Yn.current.useImperativeHandle(n,e,t)};gt.useInsertionEffect=function(n,e){return Yn.current.useInsertionEffect(n,e)};gt.useLayoutEffect=function(n,e){return Yn.current.useLayoutEffect(n,e)};gt.useMemo=function(n,e){return Yn.current.useMemo(n,e)};gt.useReducer=function(n,e,t){return Yn.current.useReducer(n,e,t)};gt.useRef=function(n){return Yn.current.useRef(n)};gt.useState=function(n){return Yn.current.useState(n)};gt.useSyncExternalStore=function(n,e,t){return Yn.current.useSyncExternalStore(n,e,t)};gt.useTransition=function(){return Yn.current.useTransition()};gt.version="18.3.1";Gv.exports=gt;var No=Gv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y1=No,M1=Symbol.for("react.element"),S1=Symbol.for("react.fragment"),w1=Object.prototype.hasOwnProperty,E1=y1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,T1={key:!0,ref:!0,__self:!0,__source:!0};function Zv(n,e,t){var i,s={},r=null,a=null;t!==void 0&&(r=""+t),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)w1.call(e,i)&&!T1.hasOwnProperty(i)&&(s[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)s[i]===void 0&&(s[i]=e[i]);return{$$typeof:M1,type:n,key:r,ref:a,props:s,_owner:E1.current}}Gu.Fragment=S1;Gu.jsx=Zv;Gu.jsxs=Zv;Bv.exports=Gu;var Jv=Bv.exports;const zc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},A1="arcade-sdk",b1="arcade-host",Qv=2,Cf=/^[a-z][a-z0-9-]{1,23}$/,jv=4096;let Oc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:zc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Zm=!1,Pf=new Set,Lf="",If=null,Do=!1,Nf=null,Eo=!1,kc="",To=null;function yr(n){window.parent!==window&&window.parent.postMessage({ns:A1,v:Qv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==b1||e.v!==Qv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Pf=new Set(e.owned.filter(t=>typeof t=="string"&&Cf.test(t))),typeof e.saved=="string"&&e.saved.length<=jv&&(Lf=e.saved),Eo=e.store===!0,kc=typeof e.coin=="string"&&Cf.test(e.coin)?e.coin:"",To==null||To(),To=null):e.type==="continue"&&Do&&If?(Do=!1,If()):e.type==="pause"&&Nf&&Nf())});function R1(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);To=()=>{window.clearTimeout(t),e()},yr({type:"hello"})})}const Tn={ready(){Zm||(Zm=!0,yr({type:"ready"}))},gameplayStart(){Do=!1,yr({type:"gameplayStart"})},gameOver(n,e){Do=!e,yr({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Oc=n},owns(n){return Pf.has(n)},setOwnedForPreview(n){Pf=new Set(n.filter(e=>Cf.test(e)))},onContinue(n){If=n},onPause(n){Nf=n},hasStore(){return Eo},hasContinue(){return Eo&&kc!==""},openStore(){Eo&&yr({type:"store"})},offerContinue(){Eo&&kc&&Do&&yr({type:"store",item:kc})},loadSaved(){return Lf},save(n){n.length>jv||(Lf=n,yr({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Oc,stats:{...Oc.stats},camera:[...Oc.camera]}),writable:!1,configurable:!1});var ex={exports:{}},pi={},tx={exports:{}},nx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,L){var F=B.length;B.push(L);e:for(;0<F;){var z=F-1>>>1,K=B[z];if(0<s(K,L))B[z]=L,B[F]=K,F=z;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var L=B[0],F=B.pop();if(F!==L){B[0]=F;e:for(var z=0,K=B.length,te=K>>>1;z<te;){var X=2*(z+1)-1,j=B[X],oe=X+1,ue=B[oe];if(0>s(j,F))oe<K&&0>s(ue,j)?(B[z]=ue,B[oe]=F,z=oe):(B[z]=j,B[X]=F,z=X);else if(oe<K&&0>s(ue,F))B[z]=ue,B[oe]=F,z=oe;else break e}}return L}function s(B,L){var F=B.sortIndex-L.sortIndex;return F!==0?F:B.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;n.unstable_now=function(){return r.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var c=[],l=[],u=1,h=null,f=3,p=!1,g=!1,_=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(B){for(var L=t(l);L!==null;){if(L.callback===null)i(l);else if(L.startTime<=B)i(l),L.sortIndex=L.expirationTime,e(c,L);else break;L=t(l)}}function M(B){if(_=!1,y(B),!g)if(t(c)!==null)g=!0,Y(E);else{var L=t(l);L!==null&&I(M,L.startTime-B)}}function E(B,L){g=!1,_&&(_=!1,d(w),w=-1),p=!0;var F=f;try{for(y(L),h=t(c);h!==null&&(!(h.expirationTime>L)||B&&!N());){var z=h.callback;if(typeof z=="function"){h.callback=null,f=h.priorityLevel;var K=z(h.expirationTime<=L);L=n.unstable_now(),typeof K=="function"?h.callback=K:h===t(c)&&i(c),y(L)}else i(c);h=t(c)}if(h!==null)var te=!0;else{var X=t(l);X!==null&&I(M,X.startTime-L),te=!1}return te}finally{h=null,f=F,p=!1}}var T=!1,x=null,w=-1,C=5,A=-1;function N(){return!(n.unstable_now()-A<C)}function k(){if(x!==null){var B=n.unstable_now();A=B;var L=!0;try{L=x(!0,B)}finally{L?q():(T=!1,x=null)}}else T=!1}var q;if(typeof m=="function")q=function(){m(k)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,O=P.port2;P.port1.onmessage=k,q=function(){O.postMessage(null)}}else q=function(){v(k,0)};function Y(B){x=B,T||(T=!0,q())}function I(B,L){w=v(function(){B(n.unstable_now())},L)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,Y(E))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(c)},n.unstable_next=function(B){switch(f){case 1:case 2:case 3:var L=3;break;default:L=f}var F=f;f=L;try{return B()}finally{f=F}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,L){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var F=f;f=B;try{return L()}finally{f=F}},n.unstable_scheduleCallback=function(B,L,F){var z=n.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?z+F:z):F=z,B){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=F+K,B={id:u++,callback:L,priorityLevel:B,startTime:F,expirationTime:K,sortIndex:-1},F>z?(B.sortIndex=F,e(l,B),t(c)===null&&B===t(l)&&(_?(d(w),w=-1):_=!0,I(M,F-z))):(B.sortIndex=K,e(c,B),g||p||(g=!0,Y(E))),B},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(B){var L=f;return function(){var F=f;f=L;try{return B.apply(this,arguments)}finally{f=F}}}})(nx);tx.exports=nx;var C1=tx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P1=No,di=C1;function Le(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ix=new Set,$o={};function Br(n,e){Fa(n,e),Fa(n+"Capture",e)}function Fa(n,e){for($o[n]=e,n=0;n<e.length;n++)ix.add(e[n])}var ws=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Df=Object.prototype.hasOwnProperty,L1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Jm={},Qm={};function I1(n){return Df.call(Qm,n)?!0:Df.call(Jm,n)?!1:L1.test(n)?Qm[n]=!0:(Jm[n]=!0,!1)}function N1(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function D1(n,e,t,i){if(e===null||typeof e>"u"||N1(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function $n(n,e,t,i,s,r,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=r,this.removeEmptyString=a}var wn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){wn[n]=new $n(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];wn[e]=new $n(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){wn[n]=new $n(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){wn[n]=new $n(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){wn[n]=new $n(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){wn[n]=new $n(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){wn[n]=new $n(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){wn[n]=new $n(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){wn[n]=new $n(n,5,!1,n.toLowerCase(),null,!1,!1)});var wp=/[\-:]([a-z])/g;function Ep(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(wp,Ep);wn[e]=new $n(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(wp,Ep);wn[e]=new $n(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(wp,Ep);wn[e]=new $n(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){wn[n]=new $n(n,1,!1,n.toLowerCase(),null,!1,!1)});wn.xlinkHref=new $n("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){wn[n]=new $n(n,1,!1,n.toLowerCase(),null,!0,!0)});function Tp(n,e,t,i){var s=wn.hasOwnProperty(e)?wn[e]:null;(s!==null?s.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(D1(e,t,s,i)&&(t=null),i||s===null?I1(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):s.mustUseProperty?n[s.propertyName]=t===null?s.type===3?!1:"":t:(e=s.attributeName,i=s.attributeNamespace,t===null?n.removeAttribute(e):(s=s.type,t=s===3||s===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var bs=P1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Dl=Symbol.for("react.element"),pa=Symbol.for("react.portal"),ma=Symbol.for("react.fragment"),Ap=Symbol.for("react.strict_mode"),Uf=Symbol.for("react.profiler"),sx=Symbol.for("react.provider"),rx=Symbol.for("react.context"),bp=Symbol.for("react.forward_ref"),Ff=Symbol.for("react.suspense"),zf=Symbol.for("react.suspense_list"),Rp=Symbol.for("react.memo"),zs=Symbol.for("react.lazy"),ax=Symbol.for("react.offscreen"),jm=Symbol.iterator;function io(n){return n===null||typeof n!="object"?null:(n=jm&&n[jm]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,fh;function Ao(n){if(fh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);fh=e&&e[1]||""}return`
`+fh+n}var dh=!1;function ph(n,e){if(!n||dh)return"";dh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(n,[],e)}else{try{e.call()}catch(l){i=l}n.call(e.prototype)}else{try{throw Error()}catch(l){i=l}n()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var s=l.stack.split(`
`),r=i.stack.split(`
`),a=s.length-1,o=r.length-1;1<=a&&0<=o&&s[a]!==r[o];)o--;for(;1<=a&&0<=o;a--,o--)if(s[a]!==r[o]){if(a!==1||o!==1)do if(a--,o--,0>o||s[a]!==r[o]){var c=`
`+s[a].replace(" at new "," at ");return n.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",n.displayName)),c}while(1<=a&&0<=o);break}}}finally{dh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ao(n):""}function U1(n){switch(n.tag){case 5:return Ao(n.type);case 16:return Ao("Lazy");case 13:return Ao("Suspense");case 19:return Ao("SuspenseList");case 0:case 2:case 15:return n=ph(n.type,!1),n;case 11:return n=ph(n.type.render,!1),n;case 1:return n=ph(n.type,!0),n;default:return""}}function Of(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ma:return"Fragment";case pa:return"Portal";case Uf:return"Profiler";case Ap:return"StrictMode";case Ff:return"Suspense";case zf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case rx:return(n.displayName||"Context")+".Consumer";case sx:return(n._context.displayName||"Context")+".Provider";case bp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Rp:return e=n.displayName||null,e!==null?e:Of(n.type)||"Memo";case zs:e=n._payload,n=n._init;try{return Of(n(e))}catch{}}return null}function F1(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Of(e);case 8:return e===Ap?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function tr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ox(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function z1(n){var e=ox(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var s=t.get,r=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return s.call(this)},set:function(a){i=""+a,r.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ul(n){n._valueTracker||(n._valueTracker=z1(n))}function lx(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ox(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function su(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function kf(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function e0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=tr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function cx(n,e){e=e.checked,e!=null&&Tp(n,"checked",e,!1)}function Bf(n,e){cx(n,e);var t=tr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Gf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Gf(n,e.type,tr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function t0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Gf(n,e,t){(e!=="number"||su(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var bo=Array.isArray;function Ra(n,e,t,i){if(n=n.options,e){e={};for(var s=0;s<t.length;s++)e["$"+t[s]]=!0;for(t=0;t<n.length;t++)s=e.hasOwnProperty("$"+n[t].value),n[t].selected!==s&&(n[t].selected=s),s&&i&&(n[t].defaultSelected=!0)}else{for(t=""+tr(t),e=null,s=0;s<n.length;s++){if(n[s].value===t){n[s].selected=!0,i&&(n[s].defaultSelected=!0);return}e!==null||n[s].disabled||(e=n[s])}e!==null&&(e.selected=!0)}}function Hf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Le(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function n0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Le(92));if(bo(t)){if(1<t.length)throw Error(Le(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:tr(t)}}function ux(n,e){var t=tr(e.value),i=tr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function i0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function hx(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?hx(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Fl,fx=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,s){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,s)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Fl=Fl||document.createElement("div"),Fl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Fl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ko(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Uo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},O1=["Webkit","ms","Moz","O"];Object.keys(Uo).forEach(function(n){O1.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Uo[e]=Uo[n]})});function dx(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Uo.hasOwnProperty(n)&&Uo[n]?(""+e).trim():e+"px"}function px(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,s=dx(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,s):n[t]=s}}var k1=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Wf(n,e){if(e){if(k1[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Le(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Le(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Le(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Le(62))}}function Xf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qf=null;function Cp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Yf=null,Ca=null,Pa=null;function s0(n){if(n=El(n)){if(typeof Yf!="function")throw Error(Le(280));var e=n.stateNode;e&&(e=qu(e),Yf(n.stateNode,n.type,e))}}function mx(n){Ca?Pa?Pa.push(n):Pa=[n]:Ca=n}function gx(){if(Ca){var n=Ca,e=Pa;if(Pa=Ca=null,s0(n),e)for(n=0;n<e.length;n++)s0(e[n])}}function vx(n,e){return n(e)}function xx(){}var mh=!1;function _x(n,e,t){if(mh)return n(e,t);mh=!0;try{return vx(n,e,t)}finally{mh=!1,(Ca!==null||Pa!==null)&&(xx(),gx())}}function Zo(n,e){var t=n.stateNode;if(t===null)return null;var i=qu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Le(231,e,typeof t));return t}var $f=!1;if(ws)try{var so={};Object.defineProperty(so,"passive",{get:function(){$f=!0}}),window.addEventListener("test",so,so),window.removeEventListener("test",so,so)}catch{$f=!1}function B1(n,e,t,i,s,r,a,o,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(t,l)}catch(u){this.onError(u)}}var Fo=!1,ru=null,au=!1,Kf=null,G1={onError:function(n){Fo=!0,ru=n}};function H1(n,e,t,i,s,r,a,o,c){Fo=!1,ru=null,B1.apply(G1,arguments)}function V1(n,e,t,i,s,r,a,o,c){if(H1.apply(this,arguments),Fo){if(Fo){var l=ru;Fo=!1,ru=null}else throw Error(Le(198));au||(au=!0,Kf=l)}}function Gr(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function yx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function r0(n){if(Gr(n)!==n)throw Error(Le(188))}function W1(n){var e=n.alternate;if(!e){if(e=Gr(n),e===null)throw Error(Le(188));return e!==n?null:n}for(var t=n,i=e;;){var s=t.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){t=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===t)return r0(s),n;if(r===i)return r0(s),e;r=r.sibling}throw Error(Le(188))}if(t.return!==i.return)t=s,i=r;else{for(var a=!1,o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a){for(o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a)throw Error(Le(189))}}if(t.alternate!==i)throw Error(Le(190))}if(t.tag!==3)throw Error(Le(188));return t.stateNode.current===t?n:e}function Mx(n){return n=W1(n),n!==null?Sx(n):null}function Sx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Sx(n);if(e!==null)return e;n=n.sibling}return null}var wx=di.unstable_scheduleCallback,a0=di.unstable_cancelCallback,X1=di.unstable_shouldYield,q1=di.unstable_requestPaint,Jt=di.unstable_now,Y1=di.unstable_getCurrentPriorityLevel,Pp=di.unstable_ImmediatePriority,Ex=di.unstable_UserBlockingPriority,ou=di.unstable_NormalPriority,$1=di.unstable_LowPriority,Tx=di.unstable_IdlePriority,Hu=null,ts=null;function K1(n){if(ts&&typeof ts.onCommitFiberRoot=="function")try{ts.onCommitFiberRoot(Hu,n,void 0,(n.current.flags&128)===128)}catch{}}var Vi=Math.clz32?Math.clz32:Q1,Z1=Math.log,J1=Math.LN2;function Q1(n){return n>>>=0,n===0?32:31-(Z1(n)/J1|0)|0}var zl=64,Ol=4194304;function Ro(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function lu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,s=n.suspendedLanes,r=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~s;o!==0?i=Ro(o):(r&=a,r!==0&&(i=Ro(r)))}else a=t&~s,a!==0?i=Ro(a):r!==0&&(i=Ro(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&s)&&(s=i&-i,r=e&-e,s>=r||s===16&&(r&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Vi(e),s=1<<t,i|=n[t],e&=~s;return i}function j1(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,s=n.expirationTimes,r=n.pendingLanes;0<r;){var a=31-Vi(r),o=1<<a,c=s[a];c===-1?(!(o&t)||o&i)&&(s[a]=j1(o,e)):c<=e&&(n.expiredLanes|=o),r&=~o}}function Zf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ax(){var n=zl;return zl<<=1,!(zl&4194240)&&(zl=64),n}function gh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Sl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Vi(e),n[e]=t}function tM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var s=31-Vi(t),r=1<<s;e[s]=0,i[s]=-1,n[s]=-1,t&=~r}}function Lp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Vi(t),s=1<<i;s&e|n[i]&e&&(n[i]|=e),t&=~s}}var Rt=0;function bx(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Rx,Ip,Cx,Px,Lx,Jf=!1,kl=[],Ys=null,$s=null,Ks=null,Jo=new Map,Qo=new Map,Bs=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function o0(n,e){switch(n){case"focusin":case"focusout":Ys=null;break;case"dragenter":case"dragleave":$s=null;break;case"mouseover":case"mouseout":Ks=null;break;case"pointerover":case"pointerout":Jo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qo.delete(e.pointerId)}}function ro(n,e,t,i,s,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},e!==null&&(e=El(e),e!==null&&Ip(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),n)}function iM(n,e,t,i,s){switch(e){case"focusin":return Ys=ro(Ys,n,e,t,i,s),!0;case"dragenter":return $s=ro($s,n,e,t,i,s),!0;case"mouseover":return Ks=ro(Ks,n,e,t,i,s),!0;case"pointerover":var r=s.pointerId;return Jo.set(r,ro(Jo.get(r)||null,n,e,t,i,s)),!0;case"gotpointercapture":return r=s.pointerId,Qo.set(r,ro(Qo.get(r)||null,n,e,t,i,s)),!0}return!1}function Ix(n){var e=wr(n.target);if(e!==null){var t=Gr(e);if(t!==null){if(e=t.tag,e===13){if(e=yx(t),e!==null){n.blockedOn=e,Lx(n.priority,function(){Cx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Bc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Qf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);qf=i,t.target.dispatchEvent(i),qf=null}else return e=El(t),e!==null&&Ip(e),n.blockedOn=t,!1;e.shift()}return!0}function l0(n,e,t){Bc(n)&&t.delete(e)}function sM(){Jf=!1,Ys!==null&&Bc(Ys)&&(Ys=null),$s!==null&&Bc($s)&&($s=null),Ks!==null&&Bc(Ks)&&(Ks=null),Jo.forEach(l0),Qo.forEach(l0)}function ao(n,e){n.blockedOn===e&&(n.blockedOn=null,Jf||(Jf=!0,di.unstable_scheduleCallback(di.unstable_NormalPriority,sM)))}function jo(n){function e(s){return ao(s,n)}if(0<kl.length){ao(kl[0],n);for(var t=1;t<kl.length;t++){var i=kl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Ys!==null&&ao(Ys,n),$s!==null&&ao($s,n),Ks!==null&&ao(Ks,n),Jo.forEach(e),Qo.forEach(e),t=0;t<Bs.length;t++)i=Bs[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Bs.length&&(t=Bs[0],t.blockedOn===null);)Ix(t),t.blockedOn===null&&Bs.shift()}var La=bs.ReactCurrentBatchConfig,cu=!0;function rM(n,e,t,i){var s=Rt,r=La.transition;La.transition=null;try{Rt=1,Np(n,e,t,i)}finally{Rt=s,La.transition=r}}function aM(n,e,t,i){var s=Rt,r=La.transition;La.transition=null;try{Rt=4,Np(n,e,t,i)}finally{Rt=s,La.transition=r}}function Np(n,e,t,i){if(cu){var s=Qf(n,e,t,i);if(s===null)Ah(n,e,i,uu,t),o0(n,i);else if(iM(s,n,e,t,i))i.stopPropagation();else if(o0(n,i),e&4&&-1<nM.indexOf(n)){for(;s!==null;){var r=El(s);if(r!==null&&Rx(r),r=Qf(n,e,t,i),r===null&&Ah(n,e,i,uu,t),r===s)break;s=r}s!==null&&i.stopPropagation()}else Ah(n,e,i,null,t)}}var uu=null;function Qf(n,e,t,i){if(uu=null,n=Cp(i),n=wr(n),n!==null)if(e=Gr(n),e===null)n=null;else if(t=e.tag,t===13){if(n=yx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return uu=n,null}function Nx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Y1()){case Pp:return 1;case Ex:return 4;case ou:case $1:return 16;case Tx:return 536870912;default:return 16}default:return 16}}var Vs=null,Dp=null,Gc=null;function Dx(){if(Gc)return Gc;var n,e=Dp,t=e.length,i,s="value"in Vs?Vs.value:Vs.textContent,r=s.length;for(n=0;n<t&&e[n]===s[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===s[r-i];i++);return Gc=s.slice(n,1<i?1-i:void 0)}function Hc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Bl(){return!0}function c0(){return!1}function mi(n){function e(t,i,s,r,a){this._reactName=t,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Bl:c0,this.isPropagationStopped=c0,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),e}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Up=mi(Qa),wl=Xt({},Qa,{view:0,detail:0}),oM=mi(wl),vh,xh,oo,Vu=Xt({},wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==oo&&(oo&&n.type==="mousemove"?(vh=n.screenX-oo.screenX,xh=n.screenY-oo.screenY):xh=vh=0,oo=n),vh)},movementY:function(n){return"movementY"in n?n.movementY:xh}}),u0=mi(Vu),lM=Xt({},Vu,{dataTransfer:0}),cM=mi(lM),uM=Xt({},wl,{relatedTarget:0}),_h=mi(uM),hM=Xt({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),fM=mi(hM),dM=Xt({},Qa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),pM=mi(dM),mM=Xt({},Qa,{data:0}),h0=mi(mM),gM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _M(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=xM[n])?!!e[n]:!1}function Fp(){return _M}var yM=Xt({},wl,{key:function(n){if(n.key){var e=gM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Hc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?vM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fp,charCode:function(n){return n.type==="keypress"?Hc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Hc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),MM=mi(yM),SM=Xt({},Vu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),f0=mi(SM),wM=Xt({},wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fp}),EM=mi(wM),TM=Xt({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),AM=mi(TM),bM=Xt({},Vu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),RM=mi(bM),CM=[9,13,27,32],zp=ws&&"CompositionEvent"in window,zo=null;ws&&"documentMode"in document&&(zo=document.documentMode);var PM=ws&&"TextEvent"in window&&!zo,Ux=ws&&(!zp||zo&&8<zo&&11>=zo),d0=" ",p0=!1;function Fx(n,e){switch(n){case"keyup":return CM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ga=!1;function LM(n,e){switch(n){case"compositionend":return zx(e);case"keypress":return e.which!==32?null:(p0=!0,d0);case"textInput":return n=e.data,n===d0&&p0?null:n;default:return null}}function IM(n,e){if(ga)return n==="compositionend"||!zp&&Fx(n,e)?(n=Dx(),Gc=Dp=Vs=null,ga=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ux&&e.locale!=="ko"?null:e.data;default:return null}}var NM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function m0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!NM[n.type]:e==="textarea"}function Ox(n,e,t,i){mx(i),e=hu(e,"onChange"),0<e.length&&(t=new Up("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Oo=null,el=null;function DM(n){Kx(n,0)}function Wu(n){var e=_a(n);if(lx(e))return n}function UM(n,e){if(n==="change")return e}var kx=!1;if(ws){var yh;if(ws){var Mh="oninput"in document;if(!Mh){var g0=document.createElement("div");g0.setAttribute("oninput","return;"),Mh=typeof g0.oninput=="function"}yh=Mh}else yh=!1;kx=yh&&(!document.documentMode||9<document.documentMode)}function v0(){Oo&&(Oo.detachEvent("onpropertychange",Bx),el=Oo=null)}function Bx(n){if(n.propertyName==="value"&&Wu(el)){var e=[];Ox(e,el,n,Cp(n)),_x(DM,e)}}function FM(n,e,t){n==="focusin"?(v0(),Oo=e,el=t,Oo.attachEvent("onpropertychange",Bx)):n==="focusout"&&v0()}function zM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Wu(el)}function OM(n,e){if(n==="click")return Wu(e)}function kM(n,e){if(n==="input"||n==="change")return Wu(e)}function BM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Xi=typeof Object.is=="function"?Object.is:BM;function tl(n,e){if(Xi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var s=t[i];if(!Df.call(e,s)||!Xi(n[s],e[s]))return!1}return!0}function x0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function _0(n,e){var t=x0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=x0(t)}}function Gx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Gx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Hx(){for(var n=window,e=su();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=su(n.document)}return e}function Op(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function GM(n){var e=Hx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Gx(t.ownerDocument.documentElement,t)){if(i!==null&&Op(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var s=t.textContent.length,r=Math.min(i.start,s);i=i.end===void 0?r:Math.min(i.end,s),!n.extend&&r>i&&(s=i,i=r,r=s),s=_0(t,r);var a=_0(t,i);s&&a&&(n.rangeCount!==1||n.anchorNode!==s.node||n.anchorOffset!==s.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),n.removeAllRanges(),r>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var HM=ws&&"documentMode"in document&&11>=document.documentMode,va=null,jf=null,ko=null,ed=!1;function y0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ed||va==null||va!==su(i)||(i=va,"selectionStart"in i&&Op(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ko&&tl(ko,i)||(ko=i,i=hu(jf,"onSelect"),0<i.length&&(e=new Up("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=va)))}function Gl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var xa={animationend:Gl("Animation","AnimationEnd"),animationiteration:Gl("Animation","AnimationIteration"),animationstart:Gl("Animation","AnimationStart"),transitionend:Gl("Transition","TransitionEnd")},Sh={},Vx={};ws&&(Vx=document.createElement("div").style,"AnimationEvent"in window||(delete xa.animationend.animation,delete xa.animationiteration.animation,delete xa.animationstart.animation),"TransitionEvent"in window||delete xa.transitionend.transition);function Xu(n){if(Sh[n])return Sh[n];if(!xa[n])return n;var e=xa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Vx)return Sh[n]=e[t];return n}var Wx=Xu("animationend"),Xx=Xu("animationiteration"),qx=Xu("animationstart"),Yx=Xu("transitionend"),$x=new Map,M0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function sr(n,e){$x.set(n,e),Br(e,[n])}for(var wh=0;wh<M0.length;wh++){var Eh=M0[wh],VM=Eh.toLowerCase(),WM=Eh[0].toUpperCase()+Eh.slice(1);sr(VM,"on"+WM)}sr(Wx,"onAnimationEnd");sr(Xx,"onAnimationIteration");sr(qx,"onAnimationStart");sr("dblclick","onDoubleClick");sr("focusin","onFocus");sr("focusout","onBlur");sr(Yx,"onTransitionEnd");Fa("onMouseEnter",["mouseout","mouseover"]);Fa("onMouseLeave",["mouseout","mouseover"]);Fa("onPointerEnter",["pointerout","pointerover"]);Fa("onPointerLeave",["pointerout","pointerover"]);Br("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Br("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Br("onBeforeInput",["compositionend","keypress","textInput","paste"]);Br("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Br("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Br("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),XM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Co));function S0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,V1(i,e,void 0,n),n.currentTarget=null}function Kx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],s=i.event;i=i.listeners;e:{var r=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],c=o.instance,l=o.currentTarget;if(o=o.listener,c!==r&&s.isPropagationStopped())break e;S0(s,o,l),r=c}else for(a=0;a<i.length;a++){if(o=i[a],c=o.instance,l=o.currentTarget,o=o.listener,c!==r&&s.isPropagationStopped())break e;S0(s,o,l),r=c}}}if(au)throw n=Kf,au=!1,Kf=null,n}function It(n,e){var t=e[rd];t===void 0&&(t=e[rd]=new Set);var i=n+"__bubble";t.has(i)||(Zx(e,n,2,!1),t.add(i))}function Th(n,e,t){var i=0;e&&(i|=4),Zx(t,n,i,e)}var Hl="_reactListening"+Math.random().toString(36).slice(2);function nl(n){if(!n[Hl]){n[Hl]=!0,ix.forEach(function(t){t!=="selectionchange"&&(XM.has(t)||Th(t,!1,n),Th(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Hl]||(e[Hl]=!0,Th("selectionchange",!1,e))}}function Zx(n,e,t,i){switch(Nx(e)){case 1:var s=rM;break;case 4:s=aM;break;default:s=Np}t=s.bind(null,e,t,n),s=void 0,!$f||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?n.addEventListener(e,t,{capture:!0,passive:s}):n.addEventListener(e,t,!0):s!==void 0?n.addEventListener(e,t,{passive:s}):n.addEventListener(e,t,!1)}function Ah(n,e,t,i,s){var r=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===s||o.nodeType===8&&o.parentNode===s)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;a=a.return}for(;o!==null;){if(a=wr(o),a===null)return;if(c=a.tag,c===5||c===6){i=r=a;continue e}o=o.parentNode}}i=i.return}_x(function(){var l=r,u=Cp(t),h=[];e:{var f=$x.get(n);if(f!==void 0){var p=Up,g=n;switch(n){case"keypress":if(Hc(t)===0)break e;case"keydown":case"keyup":p=MM;break;case"focusin":g="focus",p=_h;break;case"focusout":g="blur",p=_h;break;case"beforeblur":case"afterblur":p=_h;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=u0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=cM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=EM;break;case Wx:case Xx:case qx:p=fM;break;case Yx:p=AM;break;case"scroll":p=oM;break;case"wheel":p=RM;break;case"copy":case"cut":case"paste":p=pM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=f0}var _=(e&4)!==0,v=!_&&n==="scroll",d=_?f!==null?f+"Capture":null:f;_=[];for(var m=l,y;m!==null;){y=m;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,d!==null&&(M=Zo(m,d),M!=null&&_.push(il(m,M,y)))),v)break;m=m.return}0<_.length&&(f=new p(f,g,null,t,u),h.push({event:f,listeners:_}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==qf&&(g=t.relatedTarget||t.fromElement)&&(wr(g)||g[Es]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=l,g=g?wr(g):null,g!==null&&(v=Gr(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=l),p!==g)){if(_=u0,M="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(_=f0,M="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?f:_a(p),y=g==null?f:_a(g),f=new _(M,m+"leave",p,t,u),f.target=v,f.relatedTarget=y,M=null,wr(u)===l&&(_=new _(d,m+"enter",g,t,u),_.target=y,_.relatedTarget=v,M=_),v=M,p&&g)t:{for(_=p,d=g,m=0,y=_;y;y=qr(y))m++;for(y=0,M=d;M;M=qr(M))y++;for(;0<m-y;)_=qr(_),m--;for(;0<y-m;)d=qr(d),y--;for(;m--;){if(_===d||d!==null&&_===d.alternate)break t;_=qr(_),d=qr(d)}_=null}else _=null;p!==null&&w0(h,f,p,_,!1),g!==null&&v!==null&&w0(h,v,g,_,!0)}}e:{if(f=l?_a(l):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var E=UM;else if(m0(f))if(kx)E=kM;else{E=zM;var T=FM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=OM);if(E&&(E=E(n,l))){Ox(h,E,t,u);break e}T&&T(n,f,l),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&Gf(f,"number",f.value)}switch(T=l?_a(l):window,n){case"focusin":(m0(T)||T.contentEditable==="true")&&(va=T,jf=l,ko=null);break;case"focusout":ko=jf=va=null;break;case"mousedown":ed=!0;break;case"contextmenu":case"mouseup":case"dragend":ed=!1,y0(h,t,u);break;case"selectionchange":if(HM)break;case"keydown":case"keyup":y0(h,t,u)}var x;if(zp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else ga?Fx(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(Ux&&t.locale!=="ko"&&(ga||w!=="onCompositionStart"?w==="onCompositionEnd"&&ga&&(x=Dx()):(Vs=u,Dp="value"in Vs?Vs.value:Vs.textContent,ga=!0)),T=hu(l,w),0<T.length&&(w=new h0(w,n,null,t,u),h.push({event:w,listeners:T}),x?w.data=x:(x=zx(t),x!==null&&(w.data=x)))),(x=PM?LM(n,t):IM(n,t))&&(l=hu(l,"onBeforeInput"),0<l.length&&(u=new h0("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:l}),u.data=x))}Kx(h,e)})}function il(n,e,t){return{instance:n,listener:e,currentTarget:t}}function hu(n,e){for(var t=e+"Capture",i=[];n!==null;){var s=n,r=s.stateNode;s.tag===5&&r!==null&&(s=r,r=Zo(n,t),r!=null&&i.unshift(il(n,r,s)),r=Zo(n,e),r!=null&&i.push(il(n,r,s))),n=n.return}return i}function qr(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function w0(n,e,t,i,s){for(var r=e._reactName,a=[];t!==null&&t!==i;){var o=t,c=o.alternate,l=o.stateNode;if(c!==null&&c===i)break;o.tag===5&&l!==null&&(o=l,s?(c=Zo(t,r),c!=null&&a.unshift(il(t,c,o))):s||(c=Zo(t,r),c!=null&&a.push(il(t,c,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var qM=/\r\n?/g,YM=/\u0000|\uFFFD/g;function E0(n){return(typeof n=="string"?n:""+n).replace(qM,`
`).replace(YM,"")}function Vl(n,e,t){if(e=E0(e),E0(n)!==e&&t)throw Error(Le(425))}function fu(){}var td=null,nd=null;function id(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var sd=typeof setTimeout=="function"?setTimeout:void 0,$M=typeof clearTimeout=="function"?clearTimeout:void 0,T0=typeof Promise=="function"?Promise:void 0,KM=typeof queueMicrotask=="function"?queueMicrotask:typeof T0<"u"?function(n){return T0.resolve(null).then(n).catch(ZM)}:sd;function ZM(n){setTimeout(function(){throw n})}function bh(n,e){var t=e,i=0;do{var s=t.nextSibling;if(n.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"){if(i===0){n.removeChild(s),jo(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=s}while(t);jo(e)}function Zs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function A0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ja=Math.random().toString(36).slice(2),ji="__reactFiber$"+ja,sl="__reactProps$"+ja,Es="__reactContainer$"+ja,rd="__reactEvents$"+ja,JM="__reactListeners$"+ja,QM="__reactHandles$"+ja;function wr(n){var e=n[ji];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Es]||t[ji]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=A0(n);n!==null;){if(t=n[ji])return t;n=A0(n)}return e}n=t,t=n.parentNode}return null}function El(n){return n=n[ji]||n[Es],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function _a(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Le(33))}function qu(n){return n[sl]||null}var ad=[],ya=-1;function rr(n){return{current:n}}function Nt(n){0>ya||(n.current=ad[ya],ad[ya]=null,ya--)}function Lt(n,e){ya++,ad[ya]=n.current,n.current=e}var nr={},Nn=rr(nr),ni=rr(!1),Lr=nr;function za(n,e){var t=n.type.contextTypes;if(!t)return nr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var s={},r;for(r in t)s[r]=e[r];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=s),s}function ii(n){return n=n.childContextTypes,n!=null}function du(){Nt(ni),Nt(Nn)}function b0(n,e,t){if(Nn.current!==nr)throw Error(Le(168));Lt(Nn,e),Lt(ni,t)}function Jx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var s in i)if(!(s in e))throw Error(Le(108,F1(n)||"Unknown",s));return Xt({},t,i)}function pu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||nr,Lr=Nn.current,Lt(Nn,n),Lt(ni,ni.current),!0}function R0(n,e,t){var i=n.stateNode;if(!i)throw Error(Le(169));t?(n=Jx(n,e,Lr),i.__reactInternalMemoizedMergedChildContext=n,Nt(ni),Nt(Nn),Lt(Nn,n)):Nt(ni),Lt(ni,t)}var ps=null,Yu=!1,Rh=!1;function Qx(n){ps===null?ps=[n]:ps.push(n)}function jM(n){Yu=!0,Qx(n)}function ar(){if(!Rh&&ps!==null){Rh=!0;var n=0,e=Rt;try{var t=ps;for(Rt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ps=null,Yu=!1}catch(s){throw ps!==null&&(ps=ps.slice(n+1)),wx(Pp,ar),s}finally{Rt=e,Rh=!1}}return null}var Ma=[],Sa=0,mu=null,gu=0,xi=[],_i=0,Ir=null,ms=1,gs="";function Mr(n,e){Ma[Sa++]=gu,Ma[Sa++]=mu,mu=n,gu=e}function jx(n,e,t){xi[_i++]=ms,xi[_i++]=gs,xi[_i++]=Ir,Ir=n;var i=ms;n=gs;var s=32-Vi(i)-1;i&=~(1<<s),t+=1;var r=32-Vi(e)+s;if(30<r){var a=s-s%5;r=(i&(1<<a)-1).toString(32),i>>=a,s-=a,ms=1<<32-Vi(e)+s|t<<s|i,gs=r+n}else ms=1<<r|t<<s|i,gs=n}function kp(n){n.return!==null&&(Mr(n,1),jx(n,1,0))}function Bp(n){for(;n===mu;)mu=Ma[--Sa],Ma[Sa]=null,gu=Ma[--Sa],Ma[Sa]=null;for(;n===Ir;)Ir=xi[--_i],xi[_i]=null,gs=xi[--_i],xi[_i]=null,ms=xi[--_i],xi[_i]=null}var fi=null,hi=null,Ft=!1,Bi=null;function e_(n,e){var t=Si(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function C0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,fi=n,hi=Zs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,fi=n,hi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ir!==null?{id:ms,overflow:gs}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Si(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,fi=n,hi=null,!0):!1;default:return!1}}function od(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ld(n){if(Ft){var e=hi;if(e){var t=e;if(!C0(n,e)){if(od(n))throw Error(Le(418));e=Zs(t.nextSibling);var i=fi;e&&C0(n,e)?e_(i,t):(n.flags=n.flags&-4097|2,Ft=!1,fi=n)}}else{if(od(n))throw Error(Le(418));n.flags=n.flags&-4097|2,Ft=!1,fi=n}}}function P0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;fi=n}function Wl(n){if(n!==fi)return!1;if(!Ft)return P0(n),Ft=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!id(n.type,n.memoizedProps)),e&&(e=hi)){if(od(n))throw t_(),Error(Le(418));for(;e;)e_(n,e),e=Zs(e.nextSibling)}if(P0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Le(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){hi=Zs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}hi=null}}else hi=fi?Zs(n.stateNode.nextSibling):null;return!0}function t_(){for(var n=hi;n;)n=Zs(n.nextSibling)}function Oa(){hi=fi=null,Ft=!1}function Gp(n){Bi===null?Bi=[n]:Bi.push(n)}var eS=bs.ReactCurrentBatchConfig;function lo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Le(309));var i=t.stateNode}if(!i)throw Error(Le(147,n));var s=i,r=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(a){var o=s.refs;a===null?delete o[r]:o[r]=a},e._stringRef=r,e)}if(typeof n!="string")throw Error(Le(284));if(!t._owner)throw Error(Le(290,n))}return n}function Xl(n,e){throw n=Object.prototype.toString.call(e),Error(Le(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function L0(n){var e=n._init;return e(n._payload)}function n_(n){function e(d,m){if(n){var y=d.deletions;y===null?(d.deletions=[m],d.flags|=16):y.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function s(d,m){return d=er(d,m),d.index=0,d.sibling=null,d}function r(d,m,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<m?(d.flags|=2,m):y):(d.flags|=2,m)):(d.flags|=1048576,m)}function a(d){return n&&d.alternate===null&&(d.flags|=2),d}function o(d,m,y,M){return m===null||m.tag!==6?(m=Uh(y,d.mode,M),m.return=d,m):(m=s(m,y),m.return=d,m)}function c(d,m,y,M){var E=y.type;return E===ma?u(d,m,y.props.children,M,y.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===zs&&L0(E)===m.type)?(M=s(m,y.props),M.ref=lo(d,m,y),M.return=d,M):(M=Kc(y.type,y.key,y.props,null,d.mode,M),M.ref=lo(d,m,y),M.return=d,M)}function l(d,m,y,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Fh(y,d.mode,M),m.return=d,m):(m=s(m,y.children||[]),m.return=d,m)}function u(d,m,y,M,E){return m===null||m.tag!==7?(m=br(y,d.mode,M,E),m.return=d,m):(m=s(m,y),m.return=d,m)}function h(d,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Uh(""+m,d.mode,y),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Dl:return y=Kc(m.type,m.key,m.props,null,d.mode,y),y.ref=lo(d,null,m),y.return=d,y;case pa:return m=Fh(m,d.mode,y),m.return=d,m;case zs:var M=m._init;return h(d,M(m._payload),y)}if(bo(m)||io(m))return m=br(m,d.mode,y,null),m.return=d,m;Xl(d,m)}return null}function f(d,m,y,M){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:o(d,m,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Dl:return y.key===E?c(d,m,y,M):null;case pa:return y.key===E?l(d,m,y,M):null;case zs:return E=y._init,f(d,m,E(y._payload),M)}if(bo(y)||io(y))return E!==null?null:u(d,m,y,M,null);Xl(d,y)}return null}function p(d,m,y,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(y)||null,o(m,d,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Dl:return d=d.get(M.key===null?y:M.key)||null,c(m,d,M,E);case pa:return d=d.get(M.key===null?y:M.key)||null,l(m,d,M,E);case zs:var T=M._init;return p(d,m,y,T(M._payload),E)}if(bo(M)||io(M))return d=d.get(y)||null,u(m,d,M,E,null);Xl(m,M)}return null}function g(d,m,y,M){for(var E=null,T=null,x=m,w=m=0,C=null;x!==null&&w<y.length;w++){x.index>w?(C=x,x=null):C=x.sibling;var A=f(d,x,y[w],M);if(A===null){x===null&&(x=C);break}n&&x&&A.alternate===null&&e(d,x),m=r(A,m,w),T===null?E=A:T.sibling=A,T=A,x=C}if(w===y.length)return t(d,x),Ft&&Mr(d,w),E;if(x===null){for(;w<y.length;w++)x=h(d,y[w],M),x!==null&&(m=r(x,m,w),T===null?E=x:T.sibling=x,T=x);return Ft&&Mr(d,w),E}for(x=i(d,x);w<y.length;w++)C=p(x,d,w,y[w],M),C!==null&&(n&&C.alternate!==null&&x.delete(C.key===null?w:C.key),m=r(C,m,w),T===null?E=C:T.sibling=C,T=C);return n&&x.forEach(function(N){return e(d,N)}),Ft&&Mr(d,w),E}function _(d,m,y,M){var E=io(y);if(typeof E!="function")throw Error(Le(150));if(y=E.call(y),y==null)throw Error(Le(151));for(var T=E=null,x=m,w=m=0,C=null,A=y.next();x!==null&&!A.done;w++,A=y.next()){x.index>w?(C=x,x=null):C=x.sibling;var N=f(d,x,A.value,M);if(N===null){x===null&&(x=C);break}n&&x&&N.alternate===null&&e(d,x),m=r(N,m,w),T===null?E=N:T.sibling=N,T=N,x=C}if(A.done)return t(d,x),Ft&&Mr(d,w),E;if(x===null){for(;!A.done;w++,A=y.next())A=h(d,A.value,M),A!==null&&(m=r(A,m,w),T===null?E=A:T.sibling=A,T=A);return Ft&&Mr(d,w),E}for(x=i(d,x);!A.done;w++,A=y.next())A=p(x,d,w,A.value,M),A!==null&&(n&&A.alternate!==null&&x.delete(A.key===null?w:A.key),m=r(A,m,w),T===null?E=A:T.sibling=A,T=A);return n&&x.forEach(function(k){return e(d,k)}),Ft&&Mr(d,w),E}function v(d,m,y,M){if(typeof y=="object"&&y!==null&&y.type===ma&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Dl:e:{for(var E=y.key,T=m;T!==null;){if(T.key===E){if(E=y.type,E===ma){if(T.tag===7){t(d,T.sibling),m=s(T,y.props.children),m.return=d,d=m;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===zs&&L0(E)===T.type){t(d,T.sibling),m=s(T,y.props),m.ref=lo(d,T,y),m.return=d,d=m;break e}t(d,T);break}else e(d,T);T=T.sibling}y.type===ma?(m=br(y.props.children,d.mode,M,y.key),m.return=d,d=m):(M=Kc(y.type,y.key,y.props,null,d.mode,M),M.ref=lo(d,m,y),M.return=d,d=M)}return a(d);case pa:e:{for(T=y.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(d,m.sibling),m=s(m,y.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=Fh(y,d.mode,M),m.return=d,d=m}return a(d);case zs:return T=y._init,v(d,m,T(y._payload),M)}if(bo(y))return g(d,m,y,M);if(io(y))return _(d,m,y,M);Xl(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(d,m.sibling),m=s(m,y),m.return=d,d=m):(t(d,m),m=Uh(y,d.mode,M),m.return=d,d=m),a(d)):t(d,m)}return v}var ka=n_(!0),i_=n_(!1),vu=rr(null),xu=null,wa=null,Hp=null;function Vp(){Hp=wa=xu=null}function Wp(n){var e=vu.current;Nt(vu),n._currentValue=e}function cd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ia(n,e){xu=n,Hp=wa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ei=!0),n.firstContext=null)}function Ri(n){var e=n._currentValue;if(Hp!==n)if(n={context:n,memoizedValue:e,next:null},wa===null){if(xu===null)throw Error(Le(308));wa=n,xu.dependencies={lanes:0,firstContext:n}}else wa=wa.next=n;return e}var Er=null;function Xp(n){Er===null?Er=[n]:Er.push(n)}function s_(n,e,t,i){var s=e.interleaved;return s===null?(t.next=t,Xp(e)):(t.next=s.next,s.next=t),e.interleaved=t,Ts(n,i)}function Ts(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Os=!1;function qp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function r_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function _s(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Js(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,wt&2){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,Ts(n,t)}return s=i.interleaved,s===null?(e.next=e,Xp(i)):(e.next=s.next,s.next=e),i.interleaved=e,Ts(n,t)}function Vc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Lp(n,t)}}function I0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var s=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};r===null?s=r=a:r=r.next=a,t=t.next}while(t!==null);r===null?s=r=e:r=r.next=e}else s=r=e;t={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function _u(n,e,t,i){var s=n.updateQueue;Os=!1;var r=s.firstBaseUpdate,a=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var c=o,l=c.next;c.next=null,a===null?r=l:a.next=l,a=c;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=l:o.next=l,u.lastBaseUpdate=c))}if(r!==null){var h=s.baseState;a=0,u=l=c=null,o=r;do{var f=o.lane,p=o.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,_=o;switch(f=e,p=t,_.tag){case 1:if(g=_.payload,typeof g=="function"){h=g.call(p,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=_.payload,f=typeof g=="function"?g.call(p,h,f):g,f==null)break e;h=Xt({},h,f);break e;case 2:Os=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=s.effects,f===null?s.effects=[o]:f.push(o))}else p={eventTime:p,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(l=u=p,c=h):u=u.next=p,a|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;f=o,o=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);if(u===null&&(c=h),s.baseState=c,s.firstBaseUpdate=l,s.lastBaseUpdate=u,e=s.shared.interleaved,e!==null){s=e;do a|=s.lane,s=s.next;while(s!==e)}else r===null&&(s.shared.lanes=0);Dr|=a,n.lanes=a,n.memoizedState=h}}function N0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],s=i.callback;if(s!==null){if(i.callback=null,i=t,typeof s!="function")throw Error(Le(191,s));s.call(i)}}}var Tl={},ns=rr(Tl),rl=rr(Tl),al=rr(Tl);function Tr(n){if(n===Tl)throw Error(Le(174));return n}function Yp(n,e){switch(Lt(al,e),Lt(rl,n),Lt(ns,Tl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Vf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Vf(e,n)}Nt(ns),Lt(ns,e)}function Ba(){Nt(ns),Nt(rl),Nt(al)}function a_(n){Tr(al.current);var e=Tr(ns.current),t=Vf(e,n.type);e!==t&&(Lt(rl,n),Lt(ns,t))}function $p(n){rl.current===n&&(Nt(ns),Nt(rl))}var Gt=rr(0);function yu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ch=[];function Kp(){for(var n=0;n<Ch.length;n++)Ch[n]._workInProgressVersionPrimary=null;Ch.length=0}var Wc=bs.ReactCurrentDispatcher,Ph=bs.ReactCurrentBatchConfig,Nr=0,Wt=null,nn=null,dn=null,Mu=!1,Bo=!1,ol=0,tS=0;function An(){throw Error(Le(321))}function Zp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Xi(n[t],e[t]))return!1;return!0}function Jp(n,e,t,i,s,r){if(Nr=r,Wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Wc.current=n===null||n.memoizedState===null?rS:aS,n=t(i,s),Bo){r=0;do{if(Bo=!1,ol=0,25<=r)throw Error(Le(301));r+=1,dn=nn=null,e.updateQueue=null,Wc.current=oS,n=t(i,s)}while(Bo)}if(Wc.current=Su,e=nn!==null&&nn.next!==null,Nr=0,dn=nn=Wt=null,Mu=!1,e)throw Error(Le(300));return n}function Qp(){var n=ol!==0;return ol=0,n}function Ji(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Wt.memoizedState=dn=n:dn=dn.next=n,dn}function Ci(){if(nn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var e=dn===null?Wt.memoizedState:dn.next;if(e!==null)dn=e,nn=n;else{if(n===null)throw Error(Le(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},dn===null?Wt.memoizedState=dn=n:dn=dn.next=n}return dn}function ll(n,e){return typeof e=="function"?e(n):e}function Lh(n){var e=Ci(),t=e.queue;if(t===null)throw Error(Le(311));t.lastRenderedReducer=n;var i=nn,s=i.baseQueue,r=t.pending;if(r!==null){if(s!==null){var a=s.next;s.next=r.next,r.next=a}i.baseQueue=s=r,t.pending=null}if(s!==null){r=s.next,i=i.baseState;var o=a=null,c=null,l=r;do{var u=l.lane;if((Nr&u)===u)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:n(i,l.action);else{var h={lane:u,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(o=c=h,a=i):c=c.next=h,Wt.lanes|=u,Dr|=u}l=l.next}while(l!==null&&l!==r);c===null?a=i:c.next=o,Xi(i,e.memoizedState)||(ei=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,t.lastRenderedState=i}if(n=t.interleaved,n!==null){s=n;do r=s.lane,Wt.lanes|=r,Dr|=r,s=s.next;while(s!==n)}else s===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Ih(n){var e=Ci(),t=e.queue;if(t===null)throw Error(Le(311));t.lastRenderedReducer=n;var i=t.dispatch,s=t.pending,r=e.memoizedState;if(s!==null){t.pending=null;var a=s=s.next;do r=n(r,a.action),a=a.next;while(a!==s);Xi(r,e.memoizedState)||(ei=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,i]}function o_(){}function l_(n,e){var t=Wt,i=Ci(),s=e(),r=!Xi(i.memoizedState,s);if(r&&(i.memoizedState=s,ei=!0),i=i.queue,jp(h_.bind(null,t,i,n),[n]),i.getSnapshot!==e||r||dn!==null&&dn.memoizedState.tag&1){if(t.flags|=2048,cl(9,u_.bind(null,t,i,s,e),void 0,null),pn===null)throw Error(Le(349));Nr&30||c_(t,e,s)}return s}function c_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function u_(n,e,t,i){e.value=t,e.getSnapshot=i,f_(e)&&d_(n)}function h_(n,e,t){return t(function(){f_(e)&&d_(n)})}function f_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Xi(n,t)}catch{return!0}}function d_(n){var e=Ts(n,1);e!==null&&Wi(e,n,1,-1)}function D0(n){var e=Ji();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ll,lastRenderedState:n},e.queue=n,n=n.dispatch=sS.bind(null,Wt,n),[e.memoizedState,n]}function cl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function p_(){return Ci().memoizedState}function Xc(n,e,t,i){var s=Ji();Wt.flags|=n,s.memoizedState=cl(1|e,t,void 0,i===void 0?null:i)}function $u(n,e,t,i){var s=Ci();i=i===void 0?null:i;var r=void 0;if(nn!==null){var a=nn.memoizedState;if(r=a.destroy,i!==null&&Zp(i,a.deps)){s.memoizedState=cl(e,t,r,i);return}}Wt.flags|=n,s.memoizedState=cl(1|e,t,r,i)}function U0(n,e){return Xc(8390656,8,n,e)}function jp(n,e){return $u(2048,8,n,e)}function m_(n,e){return $u(4,2,n,e)}function g_(n,e){return $u(4,4,n,e)}function v_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function x_(n,e,t){return t=t!=null?t.concat([n]):null,$u(4,4,v_.bind(null,e,n),t)}function em(){}function __(n,e){var t=Ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Zp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function y_(n,e){var t=Ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Zp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function M_(n,e,t){return Nr&21?(Xi(t,e)||(t=Ax(),Wt.lanes|=t,Dr|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ei=!0),n.memoizedState=t)}function nS(n,e){var t=Rt;Rt=t!==0&&4>t?t:4,n(!0);var i=Ph.transition;Ph.transition={};try{n(!1),e()}finally{Rt=t,Ph.transition=i}}function S_(){return Ci().memoizedState}function iS(n,e,t){var i=js(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},w_(n))E_(e,t);else if(t=s_(n,e,t,i),t!==null){var s=Wn();Wi(t,n,i,s),T_(t,e,i)}}function sS(n,e,t){var i=js(n),s={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(w_(n))E_(e,s);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var a=e.lastRenderedState,o=r(a,t);if(s.hasEagerState=!0,s.eagerState=o,Xi(o,a)){var c=e.interleaved;c===null?(s.next=s,Xp(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}t=s_(n,e,s,i),t!==null&&(s=Wn(),Wi(t,n,i,s),T_(t,e,i))}}function w_(n){var e=n.alternate;return n===Wt||e!==null&&e===Wt}function E_(n,e){Bo=Mu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function T_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Lp(n,t)}}var Su={readContext:Ri,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},rS={readContext:Ri,useCallback:function(n,e){return Ji().memoizedState=[n,e===void 0?null:e],n},useContext:Ri,useEffect:U0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Xc(4194308,4,v_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Xc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Xc(4,2,n,e)},useMemo:function(n,e){var t=Ji();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ji();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=iS.bind(null,Wt,n),[i.memoizedState,n]},useRef:function(n){var e=Ji();return n={current:n},e.memoizedState=n},useState:D0,useDebugValue:em,useDeferredValue:function(n){return Ji().memoizedState=n},useTransition:function(){var n=D0(!1),e=n[0];return n=nS.bind(null,n[1]),Ji().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Wt,s=Ji();if(Ft){if(t===void 0)throw Error(Le(407));t=t()}else{if(t=e(),pn===null)throw Error(Le(349));Nr&30||c_(i,e,t)}s.memoizedState=t;var r={value:t,getSnapshot:e};return s.queue=r,U0(h_.bind(null,i,r,n),[n]),i.flags|=2048,cl(9,u_.bind(null,i,r,t,e),void 0,null),t},useId:function(){var n=Ji(),e=pn.identifierPrefix;if(Ft){var t=gs,i=ms;t=(i&~(1<<32-Vi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=ol++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=tS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},aS={readContext:Ri,useCallback:__,useContext:Ri,useEffect:jp,useImperativeHandle:x_,useInsertionEffect:m_,useLayoutEffect:g_,useMemo:y_,useReducer:Lh,useRef:p_,useState:function(){return Lh(ll)},useDebugValue:em,useDeferredValue:function(n){var e=Ci();return M_(e,nn.memoizedState,n)},useTransition:function(){var n=Lh(ll)[0],e=Ci().memoizedState;return[n,e]},useMutableSource:o_,useSyncExternalStore:l_,useId:S_,unstable_isNewReconciler:!1},oS={readContext:Ri,useCallback:__,useContext:Ri,useEffect:jp,useImperativeHandle:x_,useInsertionEffect:m_,useLayoutEffect:g_,useMemo:y_,useReducer:Ih,useRef:p_,useState:function(){return Ih(ll)},useDebugValue:em,useDeferredValue:function(n){var e=Ci();return nn===null?e.memoizedState=n:M_(e,nn.memoizedState,n)},useTransition:function(){var n=Ih(ll)[0],e=Ci().memoizedState;return[n,e]},useMutableSource:o_,useSyncExternalStore:l_,useId:S_,unstable_isNewReconciler:!1};function Oi(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function ud(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ku={isMounted:function(n){return(n=n._reactInternals)?Gr(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Wn(),s=js(n),r=_s(i,s);r.payload=e,t!=null&&(r.callback=t),e=Js(n,r,s),e!==null&&(Wi(e,n,s,i),Vc(e,n,s))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Wn(),s=js(n),r=_s(i,s);r.tag=1,r.payload=e,t!=null&&(r.callback=t),e=Js(n,r,s),e!==null&&(Wi(e,n,s,i),Vc(e,n,s))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Wn(),i=js(n),s=_s(t,i);s.tag=2,e!=null&&(s.callback=e),e=Js(n,s,i),e!==null&&(Wi(e,n,i,t),Vc(e,n,i))}};function F0(n,e,t,i,s,r,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,r,a):e.prototype&&e.prototype.isPureReactComponent?!tl(t,i)||!tl(s,r):!0}function A_(n,e,t){var i=!1,s=nr,r=e.contextType;return typeof r=="object"&&r!==null?r=Ri(r):(s=ii(e)?Lr:Nn.current,i=e.contextTypes,r=(i=i!=null)?za(n,s):nr),e=new e(t,r),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ku,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=s,n.__reactInternalMemoizedMaskedChildContext=r),e}function z0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ku.enqueueReplaceState(e,e.state,null)}function hd(n,e,t,i){var s=n.stateNode;s.props=t,s.state=n.memoizedState,s.refs={},qp(n);var r=e.contextType;typeof r=="object"&&r!==null?s.context=Ri(r):(r=ii(e)?Lr:Nn.current,s.context=za(n,r)),s.state=n.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(ud(n,e,r,t),s.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Ku.enqueueReplaceState(s,s.state,null),_u(n,t,s,i),s.state=n.memoizedState),typeof s.componentDidMount=="function"&&(n.flags|=4194308)}function Ga(n,e){try{var t="",i=e;do t+=U1(i),i=i.return;while(i);var s=t}catch(r){s=`
Error generating stack: `+r.message+`
`+r.stack}return{value:n,source:e,stack:s,digest:null}}function Nh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function fd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var lS=typeof WeakMap=="function"?WeakMap:Map;function b_(n,e,t){t=_s(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Eu||(Eu=!0,Sd=i),fd(n,e)},t}function R_(n,e,t){t=_s(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var s=e.value;t.payload=function(){return i(s)},t.callback=function(){fd(n,e)}}var r=n.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){fd(n,e),typeof i!="function"&&(Qs===null?Qs=new Set([this]):Qs.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function O0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new lS;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(t)||(s.add(t),n=SS.bind(null,n,e,t),e.then(n,n))}function k0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function B0(n,e,t,i,s){return n.mode&1?(n.flags|=65536,n.lanes=s,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=_s(-1,1),e.tag=2,Js(t,e,1))),t.lanes|=1),n)}var cS=bs.ReactCurrentOwner,ei=!1;function Hn(n,e,t,i){e.child=n===null?i_(e,null,t,i):ka(e,n.child,t,i)}function G0(n,e,t,i,s){t=t.render;var r=e.ref;return Ia(e,s),i=Jp(n,e,t,i,r,s),t=Qp(),n!==null&&!ei?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~s,As(n,e,s)):(Ft&&t&&kp(e),e.flags|=1,Hn(n,e,i,s),e.child)}function H0(n,e,t,i,s){if(n===null){var r=t.type;return typeof r=="function"&&!lm(r)&&r.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=r,C_(n,e,r,i,s)):(n=Kc(t.type,null,i,e,e.mode,s),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,!(n.lanes&s)){var a=r.memoizedProps;if(t=t.compare,t=t!==null?t:tl,t(a,i)&&n.ref===e.ref)return As(n,e,s)}return e.flags|=1,n=er(r,i),n.ref=e.ref,n.return=e,e.child=n}function C_(n,e,t,i,s){if(n!==null){var r=n.memoizedProps;if(tl(r,i)&&n.ref===e.ref)if(ei=!1,e.pendingProps=i=r,(n.lanes&s)!==0)n.flags&131072&&(ei=!0);else return e.lanes=n.lanes,As(n,e,s)}return dd(n,e,t,i,s)}function P_(n,e,t){var i=e.pendingProps,s=i.children,r=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(Ta,li),li|=t;else{if(!(t&1073741824))return n=r!==null?r.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Lt(Ta,li),li|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:t,Lt(Ta,li),li|=i}else r!==null?(i=r.baseLanes|t,e.memoizedState=null):i=t,Lt(Ta,li),li|=i;return Hn(n,e,s,t),e.child}function L_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function dd(n,e,t,i,s){var r=ii(t)?Lr:Nn.current;return r=za(e,r),Ia(e,s),t=Jp(n,e,t,i,r,s),i=Qp(),n!==null&&!ei?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~s,As(n,e,s)):(Ft&&i&&kp(e),e.flags|=1,Hn(n,e,t,s),e.child)}function V0(n,e,t,i,s){if(ii(t)){var r=!0;pu(e)}else r=!1;if(Ia(e,s),e.stateNode===null)qc(n,e),A_(e,t,i),hd(e,t,i,s),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var c=a.context,l=t.contextType;typeof l=="object"&&l!==null?l=Ri(l):(l=ii(t)?Lr:Nn.current,l=za(e,l));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||c!==l)&&z0(e,a,i,l),Os=!1;var f=e.memoizedState;a.state=f,_u(e,i,a,s),c=e.memoizedState,o!==i||f!==c||ni.current||Os?(typeof u=="function"&&(ud(e,t,u,i),c=e.memoizedState),(o=Os||F0(e,t,o,i,f,c,l))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=l,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,r_(n,e),o=e.memoizedProps,l=e.type===e.elementType?o:Oi(e.type,o),a.props=l,h=e.pendingProps,f=a.context,c=t.contextType,typeof c=="object"&&c!==null?c=Ri(c):(c=ii(t)?Lr:Nn.current,c=za(e,c));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||f!==c)&&z0(e,a,i,c),Os=!1,f=e.memoizedState,a.state=f,_u(e,i,a,s);var g=e.memoizedState;o!==h||f!==g||ni.current||Os?(typeof p=="function"&&(ud(e,t,p,i),g=e.memoizedState),(l=Os||F0(e,t,l,i,f,g,c)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=c,i=l):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return pd(n,e,t,i,r,s)}function pd(n,e,t,i,s,r){L_(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return s&&R0(e,t,!1),As(n,e,r);i=e.stateNode,cS.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=ka(e,n.child,null,r),e.child=ka(e,null,o,r)):Hn(n,e,o,r),e.memoizedState=i.state,s&&R0(e,t,!0),e.child}function I_(n){var e=n.stateNode;e.pendingContext?b0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&b0(n,e.context,!1),Yp(n,e.containerInfo)}function W0(n,e,t,i,s){return Oa(),Gp(s),e.flags|=256,Hn(n,e,t,i),e.child}var md={dehydrated:null,treeContext:null,retryLane:0};function gd(n){return{baseLanes:n,cachePool:null,transitions:null}}function N_(n,e,t){var i=e.pendingProps,s=Gt.current,r=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(s&2)!==0),o?(r=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(s|=1),Lt(Gt,s&1),n===null)return ld(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,r?(i=e.mode,r=e.child,a={mode:"hidden",children:a},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=a):r=Qu(a,i,0,null),n=br(n,i,t,null),r.return=e,n.return=e,r.sibling=n,e.child=r,e.child.memoizedState=gd(t),e.memoizedState=md,n):tm(e,a));if(s=n.memoizedState,s!==null&&(o=s.dehydrated,o!==null))return uS(n,e,a,i,o,s,t);if(r){r=i.fallback,a=e.mode,s=n.child,o=s.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==s?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=er(s,c),i.subtreeFlags=s.subtreeFlags&14680064),o!==null?r=er(o,r):(r=br(r,a,t,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,a=n.child.memoizedState,a=a===null?gd(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},r.memoizedState=a,r.childLanes=n.childLanes&~t,e.memoizedState=md,i}return r=n.child,n=r.sibling,i=er(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function tm(n,e){return e=Qu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ql(n,e,t,i){return i!==null&&Gp(i),ka(e,n.child,null,t),n=tm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function uS(n,e,t,i,s,r,a){if(t)return e.flags&256?(e.flags&=-257,i=Nh(Error(Le(422))),ql(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(r=i.fallback,s=e.mode,i=Qu({mode:"visible",children:i.children},s,0,null),r=br(r,s,a,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&ka(e,n.child,null,a),e.child.memoizedState=gd(a),e.memoizedState=md,r);if(!(e.mode&1))return ql(n,e,a,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var o=i.dgst;return i=o,r=Error(Le(419)),i=Nh(r,i,void 0),ql(n,e,a,i)}if(o=(a&n.childLanes)!==0,ei||o){if(i=pn,i!==null){switch(a&-a){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(i.suspendedLanes|a)?0:s,s!==0&&s!==r.retryLane&&(r.retryLane=s,Ts(n,s),Wi(i,n,s,-1))}return om(),i=Nh(Error(Le(421))),ql(n,e,a,i)}return s.data==="$?"?(e.flags|=128,e.child=n.child,e=wS.bind(null,n),s._reactRetry=e,null):(n=r.treeContext,hi=Zs(s.nextSibling),fi=e,Ft=!0,Bi=null,n!==null&&(xi[_i++]=ms,xi[_i++]=gs,xi[_i++]=Ir,ms=n.id,gs=n.overflow,Ir=e),e=tm(e,i.children),e.flags|=4096,e)}function X0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),cd(n.return,e,t)}function Dh(n,e,t,i,s){var r=n.memoizedState;r===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=t,r.tailMode=s)}function D_(n,e,t){var i=e.pendingProps,s=i.revealOrder,r=i.tail;if(Hn(n,e,i.children,t),i=Gt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&X0(n,t,e);else if(n.tag===19)X0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Lt(Gt,i),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(t=e.child,s=null;t!==null;)n=t.alternate,n!==null&&yu(n)===null&&(s=t),t=t.sibling;t=s,t===null?(s=e.child,e.child=null):(s=t.sibling,t.sibling=null),Dh(e,!1,s,t,r);break;case"backwards":for(t=null,s=e.child,e.child=null;s!==null;){if(n=s.alternate,n!==null&&yu(n)===null){e.child=s;break}n=s.sibling,s.sibling=t,t=s,s=n}Dh(e,!0,t,null,r);break;case"together":Dh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function qc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function As(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Dr|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Le(153));if(e.child!==null){for(n=e.child,t=er(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=er(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function hS(n,e,t){switch(e.tag){case 3:I_(e),Oa();break;case 5:a_(e);break;case 1:ii(e.type)&&pu(e);break;case 4:Yp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,s=e.memoizedProps.value;Lt(vu,i._currentValue),i._currentValue=s;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(Gt,Gt.current&1),e.flags|=128,null):t&e.child.childLanes?N_(n,e,t):(Lt(Gt,Gt.current&1),n=As(n,e,t),n!==null?n.sibling:null);Lt(Gt,Gt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return D_(n,e,t);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Lt(Gt,Gt.current),i)break;return null;case 22:case 23:return e.lanes=0,P_(n,e,t)}return As(n,e,t)}var U_,vd,F_,z_;U_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};vd=function(){};F_=function(n,e,t,i){var s=n.memoizedProps;if(s!==i){n=e.stateNode,Tr(ns.current);var r=null;switch(t){case"input":s=kf(n,s),i=kf(n,i),r=[];break;case"select":s=Xt({},s,{value:void 0}),i=Xt({},i,{value:void 0}),r=[];break;case"textarea":s=Hf(n,s),i=Hf(n,i),r=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=fu)}Wf(t,i);var a;t=null;for(l in s)if(!i.hasOwnProperty(l)&&s.hasOwnProperty(l)&&s[l]!=null)if(l==="style"){var o=s[l];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&($o.hasOwnProperty(l)?r||(r=[]):(r=r||[]).push(l,null));for(l in i){var c=i[l];if(o=s!=null?s[l]:void 0,i.hasOwnProperty(l)&&c!==o&&(c!=null||o!=null))if(l==="style")if(o){for(a in o)!o.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in c)c.hasOwnProperty(a)&&o[a]!==c[a]&&(t||(t={}),t[a]=c[a])}else t||(r||(r=[]),r.push(l,t)),t=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(r=r||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(r=r||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&($o.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&It("scroll",n),r||o===c||(r=[])):(r=r||[]).push(l,c))}t&&(r=r||[]).push("style",t);var l=r;(e.updateQueue=l)&&(e.flags|=4)}};z_=function(n,e,t,i){t!==i&&(e.flags|=4)};function co(n,e){if(!Ft)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function bn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var s=n.child;s!==null;)t|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=n,s=s.sibling;else for(s=n.child;s!==null;)t|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=n,s=s.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function fS(n,e,t){var i=e.pendingProps;switch(Bp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(e),null;case 1:return ii(e.type)&&du(),bn(e),null;case 3:return i=e.stateNode,Ba(),Nt(ni),Nt(Nn),Kp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Wl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Bi!==null&&(Td(Bi),Bi=null))),vd(n,e),bn(e),null;case 5:$p(e);var s=Tr(al.current);if(t=e.type,n!==null&&e.stateNode!=null)F_(n,e,t,i,s),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Le(166));return bn(e),null}if(n=Tr(ns.current),Wl(e)){i=e.stateNode,t=e.type;var r=e.memoizedProps;switch(i[ji]=e,i[sl]=r,n=(e.mode&1)!==0,t){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(s=0;s<Co.length;s++)It(Co[s],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":e0(i,r),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},It("invalid",i);break;case"textarea":n0(i,r),It("invalid",i)}Wf(t,r),s=null;for(var a in r)if(r.hasOwnProperty(a)){var o=r[a];a==="children"?typeof o=="string"?i.textContent!==o&&(r.suppressHydrationWarning!==!0&&Vl(i.textContent,o,n),s=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(r.suppressHydrationWarning!==!0&&Vl(i.textContent,o,n),s=["children",""+o]):$o.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&It("scroll",i)}switch(t){case"input":Ul(i),t0(i,r,!0);break;case"textarea":Ul(i),i0(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=fu)}i=s,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=s.nodeType===9?s:s.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=hx(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[ji]=e,n[sl]=i,U_(n,e,!1,!1),e.stateNode=n;e:{switch(a=Xf(t,i),t){case"dialog":It("cancel",n),It("close",n),s=i;break;case"iframe":case"object":case"embed":It("load",n),s=i;break;case"video":case"audio":for(s=0;s<Co.length;s++)It(Co[s],n);s=i;break;case"source":It("error",n),s=i;break;case"img":case"image":case"link":It("error",n),It("load",n),s=i;break;case"details":It("toggle",n),s=i;break;case"input":e0(n,i),s=kf(n,i),It("invalid",n);break;case"option":s=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},s=Xt({},i,{value:void 0}),It("invalid",n);break;case"textarea":n0(n,i),s=Hf(n,i),It("invalid",n);break;default:s=i}Wf(t,s),o=s;for(r in o)if(o.hasOwnProperty(r)){var c=o[r];r==="style"?px(n,c):r==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&fx(n,c)):r==="children"?typeof c=="string"?(t!=="textarea"||c!=="")&&Ko(n,c):typeof c=="number"&&Ko(n,""+c):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&($o.hasOwnProperty(r)?c!=null&&r==="onScroll"&&It("scroll",n):c!=null&&Tp(n,r,c,a))}switch(t){case"input":Ul(n),t0(n,i,!1);break;case"textarea":Ul(n),i0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+tr(i.value));break;case"select":n.multiple=!!i.multiple,r=i.value,r!=null?Ra(n,!!i.multiple,r,!1):i.defaultValue!=null&&Ra(n,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(n.onclick=fu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return bn(e),null;case 6:if(n&&e.stateNode!=null)z_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Le(166));if(t=Tr(al.current),Tr(ns.current),Wl(e)){if(i=e.stateNode,t=e.memoizedProps,i[ji]=e,(r=i.nodeValue!==t)&&(n=fi,n!==null))switch(n.tag){case 3:Vl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Vl(i.nodeValue,t,(n.mode&1)!==0)}r&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ji]=e,e.stateNode=i}return bn(e),null;case 13:if(Nt(Gt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ft&&hi!==null&&e.mode&1&&!(e.flags&128))t_(),Oa(),e.flags|=98560,r=!1;else if(r=Wl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!r)throw Error(Le(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(Le(317));r[ji]=e}else Oa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;bn(e),r=!1}else Bi!==null&&(Td(Bi),Bi=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Gt.current&1?rn===0&&(rn=3):om())),e.updateQueue!==null&&(e.flags|=4),bn(e),null);case 4:return Ba(),vd(n,e),n===null&&nl(e.stateNode.containerInfo),bn(e),null;case 10:return Wp(e.type._context),bn(e),null;case 17:return ii(e.type)&&du(),bn(e),null;case 19:if(Nt(Gt),r=e.memoizedState,r===null)return bn(e),null;if(i=(e.flags&128)!==0,a=r.rendering,a===null)if(i)co(r,!1);else{if(rn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=yu(n),a!==null){for(e.flags|=128,co(r,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)r=t,n=i,r.flags&=14680066,a=r.alternate,a===null?(r.childLanes=0,r.lanes=n,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=a.childLanes,r.lanes=a.lanes,r.child=a.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=a.memoizedProps,r.memoizedState=a.memoizedState,r.updateQueue=a.updateQueue,r.type=a.type,n=a.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Lt(Gt,Gt.current&1|2),e.child}n=n.sibling}r.tail!==null&&Jt()>Ha&&(e.flags|=128,i=!0,co(r,!1),e.lanes=4194304)}else{if(!i)if(n=yu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),co(r,!0),r.tail===null&&r.tailMode==="hidden"&&!a.alternate&&!Ft)return bn(e),null}else 2*Jt()-r.renderingStartTime>Ha&&t!==1073741824&&(e.flags|=128,i=!0,co(r,!1),e.lanes=4194304);r.isBackwards?(a.sibling=e.child,e.child=a):(t=r.last,t!==null?t.sibling=a:e.child=a,r.last=a)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Jt(),e.sibling=null,t=Gt.current,Lt(Gt,i?t&1|2:t&1),e):(bn(e),null);case 22:case 23:return am(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?li&1073741824&&(bn(e),e.subtreeFlags&6&&(e.flags|=8192)):bn(e),null;case 24:return null;case 25:return null}throw Error(Le(156,e.tag))}function dS(n,e){switch(Bp(e),e.tag){case 1:return ii(e.type)&&du(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ba(),Nt(ni),Nt(Nn),Kp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return $p(e),null;case 13:if(Nt(Gt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Le(340));Oa()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Nt(Gt),null;case 4:return Ba(),null;case 10:return Wp(e.type._context),null;case 22:case 23:return am(),null;case 24:return null;default:return null}}var Yl=!1,Pn=!1,pS=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function Ea(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Kt(n,e,i)}else t.current=null}function xd(n,e,t){try{t()}catch(i){Kt(n,e,i)}}var q0=!1;function mS(n,e){if(td=cu,n=Hx(),Op(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{t.nodeType,r.nodeType}catch{t=null;break e}var a=0,o=-1,c=-1,l=0,u=0,h=n,f=null;t:for(;;){for(var p;h!==t||s!==0&&h.nodeType!==3||(o=a+s),h!==r||i!==0&&h.nodeType!==3||(c=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++l===s&&(o=a),f===r&&++u===i&&(c=a),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=o===-1||c===-1?null:{start:o,end:c}}else t=null}t=t||{start:0,end:0}}else t=null;for(nd={focusedElem:n,selectionRange:t},cu=!1,Ye=e;Ye!==null;)if(e=Ye,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ye=n;else for(;Ye!==null;){e=Ye;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var _=g.memoizedProps,v=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?_:Oi(e.type,_),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Le(163))}}catch(M){Kt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ye=n;break}Ye=e.return}return g=q0,q0=!1,g}function Go(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&n)===n){var r=s.destroy;s.destroy=void 0,r!==void 0&&xd(e,t,r)}s=s.next}while(s!==i)}}function Zu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function _d(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function O_(n){var e=n.alternate;e!==null&&(n.alternate=null,O_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ji],delete e[sl],delete e[rd],delete e[JM],delete e[QM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function k_(n){return n.tag===5||n.tag===3||n.tag===4}function Y0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||k_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function yd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=fu));else if(i!==4&&(n=n.child,n!==null))for(yd(n,e,t),n=n.sibling;n!==null;)yd(n,e,t),n=n.sibling}function Md(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Md(n,e,t),n=n.sibling;n!==null;)Md(n,e,t),n=n.sibling}var xn=null,ki=!1;function Ps(n,e,t){for(t=t.child;t!==null;)B_(n,e,t),t=t.sibling}function B_(n,e,t){if(ts&&typeof ts.onCommitFiberUnmount=="function")try{ts.onCommitFiberUnmount(Hu,t)}catch{}switch(t.tag){case 5:Pn||Ea(t,e);case 6:var i=xn,s=ki;xn=null,Ps(n,e,t),xn=i,ki=s,xn!==null&&(ki?(n=xn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):xn.removeChild(t.stateNode));break;case 18:xn!==null&&(ki?(n=xn,t=t.stateNode,n.nodeType===8?bh(n.parentNode,t):n.nodeType===1&&bh(n,t),jo(n)):bh(xn,t.stateNode));break;case 4:i=xn,s=ki,xn=t.stateNode.containerInfo,ki=!0,Ps(n,e,t),xn=i,ki=s;break;case 0:case 11:case 14:case 15:if(!Pn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var r=s,a=r.destroy;r=r.tag,a!==void 0&&(r&2||r&4)&&xd(t,e,a),s=s.next}while(s!==i)}Ps(n,e,t);break;case 1:if(!Pn&&(Ea(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Kt(t,e,o)}Ps(n,e,t);break;case 21:Ps(n,e,t);break;case 22:t.mode&1?(Pn=(i=Pn)||t.memoizedState!==null,Ps(n,e,t),Pn=i):Ps(n,e,t);break;default:Ps(n,e,t)}}function $0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new pS),e.forEach(function(i){var s=ES.bind(null,n,i);t.has(i)||(t.add(i),i.then(s,s))})}}function Ni(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var s=t[i];try{var r=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:xn=o.stateNode,ki=!1;break e;case 3:xn=o.stateNode.containerInfo,ki=!0;break e;case 4:xn=o.stateNode.containerInfo,ki=!0;break e}o=o.return}if(xn===null)throw Error(Le(160));B_(r,a,s),xn=null,ki=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(l){Kt(s,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)G_(e,n),e=e.sibling}function G_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ni(e,n),$i(n),i&4){try{Go(3,n,n.return),Zu(3,n)}catch(_){Kt(n,n.return,_)}try{Go(5,n,n.return)}catch(_){Kt(n,n.return,_)}}break;case 1:Ni(e,n),$i(n),i&512&&t!==null&&Ea(t,t.return);break;case 5:if(Ni(e,n),$i(n),i&512&&t!==null&&Ea(t,t.return),n.flags&32){var s=n.stateNode;try{Ko(s,"")}catch(_){Kt(n,n.return,_)}}if(i&4&&(s=n.stateNode,s!=null)){var r=n.memoizedProps,a=t!==null?t.memoizedProps:r,o=n.type,c=n.updateQueue;if(n.updateQueue=null,c!==null)try{o==="input"&&r.type==="radio"&&r.name!=null&&cx(s,r),Xf(o,a);var l=Xf(o,r);for(a=0;a<c.length;a+=2){var u=c[a],h=c[a+1];u==="style"?px(s,h):u==="dangerouslySetInnerHTML"?fx(s,h):u==="children"?Ko(s,h):Tp(s,u,h,l)}switch(o){case"input":Bf(s,r);break;case"textarea":ux(s,r);break;case"select":var f=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!r.multiple;var p=r.value;p!=null?Ra(s,!!r.multiple,p,!1):f!==!!r.multiple&&(r.defaultValue!=null?Ra(s,!!r.multiple,r.defaultValue,!0):Ra(s,!!r.multiple,r.multiple?[]:"",!1))}s[sl]=r}catch(_){Kt(n,n.return,_)}}break;case 6:if(Ni(e,n),$i(n),i&4){if(n.stateNode===null)throw Error(Le(162));s=n.stateNode,r=n.memoizedProps;try{s.nodeValue=r}catch(_){Kt(n,n.return,_)}}break;case 3:if(Ni(e,n),$i(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{jo(e.containerInfo)}catch(_){Kt(n,n.return,_)}break;case 4:Ni(e,n),$i(n);break;case 13:Ni(e,n),$i(n),s=n.child,s.flags&8192&&(r=s.memoizedState!==null,s.stateNode.isHidden=r,!r||s.alternate!==null&&s.alternate.memoizedState!==null||(sm=Jt())),i&4&&$0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Pn=(l=Pn)||u,Ni(e,n),Pn=l):Ni(e,n),$i(n),i&8192){if(l=n.memoizedState!==null,(n.stateNode.isHidden=l)&&!u&&n.mode&1)for(Ye=n,u=n.child;u!==null;){for(h=Ye=u;Ye!==null;){switch(f=Ye,p=f.child,f.tag){case 0:case 11:case 14:case 15:Go(4,f,f.return);break;case 1:Ea(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(_){Kt(i,t,_)}}break;case 5:Ea(f,f.return);break;case 22:if(f.memoizedState!==null){Z0(h);continue}}p!==null?(p.return=f,Ye=p):Z0(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{s=h.stateNode,l?(r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(o=h.stateNode,c=h.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=dx("display",a))}catch(_){Kt(n,n.return,_)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=l?"":h.memoizedProps}catch(_){Kt(n,n.return,_)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ni(e,n),$i(n),i&4&&$0(n);break;case 21:break;default:Ni(e,n),$i(n)}}function $i(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(k_(t)){var i=t;break e}t=t.return}throw Error(Le(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(Ko(s,""),i.flags&=-33);var r=Y0(n);Md(n,r,s);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Y0(n);yd(n,o,a);break;default:throw Error(Le(161))}}catch(c){Kt(n,n.return,c)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function gS(n,e,t){Ye=n,H_(n)}function H_(n,e,t){for(var i=(n.mode&1)!==0;Ye!==null;){var s=Ye,r=s.child;if(s.tag===22&&i){var a=s.memoizedState!==null||Yl;if(!a){var o=s.alternate,c=o!==null&&o.memoizedState!==null||Pn;o=Yl;var l=Pn;if(Yl=a,(Pn=c)&&!l)for(Ye=s;Ye!==null;)a=Ye,c=a.child,a.tag===22&&a.memoizedState!==null?J0(s):c!==null?(c.return=a,Ye=c):J0(s);for(;r!==null;)Ye=r,H_(r),r=r.sibling;Ye=s,Yl=o,Pn=l}K0(n)}else s.subtreeFlags&8772&&r!==null?(r.return=s,Ye=r):K0(n)}}function K0(n){for(;Ye!==null;){var e=Ye;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Pn||Zu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Pn)if(t===null)i.componentDidMount();else{var s=e.elementType===e.type?t.memoizedProps:Oi(e.type,t.memoizedProps);i.componentDidUpdate(s,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&N0(e,r,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}N0(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&t.focus();break;case"img":c.src&&(t.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var u=l.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&jo(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Le(163))}Pn||e.flags&512&&_d(e)}catch(f){Kt(e,e.return,f)}}if(e===n){Ye=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ye=t;break}Ye=e.return}}function Z0(n){for(;Ye!==null;){var e=Ye;if(e===n){Ye=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ye=t;break}Ye=e.return}}function J0(n){for(;Ye!==null;){var e=Ye;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Zu(4,e)}catch(c){Kt(e,t,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var s=e.return;try{i.componentDidMount()}catch(c){Kt(e,s,c)}}var r=e.return;try{_d(e)}catch(c){Kt(e,r,c)}break;case 5:var a=e.return;try{_d(e)}catch(c){Kt(e,a,c)}}}catch(c){Kt(e,e.return,c)}if(e===n){Ye=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ye=o;break}Ye=e.return}}var vS=Math.ceil,wu=bs.ReactCurrentDispatcher,nm=bs.ReactCurrentOwner,Ei=bs.ReactCurrentBatchConfig,wt=0,pn=null,tn=null,Mn=0,li=0,Ta=rr(0),rn=0,ul=null,Dr=0,Ju=0,im=0,Ho=null,Qn=null,sm=0,Ha=1/0,ds=null,Eu=!1,Sd=null,Qs=null,$l=!1,Ws=null,Tu=0,Vo=0,wd=null,Yc=-1,$c=0;function Wn(){return wt&6?Jt():Yc!==-1?Yc:Yc=Jt()}function js(n){return n.mode&1?wt&2&&Mn!==0?Mn&-Mn:eS.transition!==null?($c===0&&($c=Ax()),$c):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:Nx(n.type)),n):1}function Wi(n,e,t,i){if(50<Vo)throw Vo=0,wd=null,Error(Le(185));Sl(n,t,i),(!(wt&2)||n!==pn)&&(n===pn&&(!(wt&2)&&(Ju|=t),rn===4&&Gs(n,Mn)),si(n,i),t===1&&wt===0&&!(e.mode&1)&&(Ha=Jt()+500,Yu&&ar()))}function si(n,e){var t=n.callbackNode;eM(n,e);var i=lu(n,n===pn?Mn:0);if(i===0)t!==null&&a0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&a0(t),e===1)n.tag===0?jM(Q0.bind(null,n)):Qx(Q0.bind(null,n)),KM(function(){!(wt&6)&&ar()}),t=null;else{switch(bx(i)){case 1:t=Pp;break;case 4:t=Ex;break;case 16:t=ou;break;case 536870912:t=Tx;break;default:t=ou}t=Z_(t,V_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function V_(n,e){if(Yc=-1,$c=0,wt&6)throw Error(Le(327));var t=n.callbackNode;if(Na()&&n.callbackNode!==t)return null;var i=lu(n,n===pn?Mn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Au(n,i);else{e=i;var s=wt;wt|=2;var r=X_();(pn!==n||Mn!==e)&&(ds=null,Ha=Jt()+500,Ar(n,e));do try{yS();break}catch(o){W_(n,o)}while(!0);Vp(),wu.current=r,wt=s,tn!==null?e=0:(pn=null,Mn=0,e=rn)}if(e!==0){if(e===2&&(s=Zf(n),s!==0&&(i=s,e=Ed(n,s))),e===1)throw t=ul,Ar(n,0),Gs(n,i),si(n,Jt()),t;if(e===6)Gs(n,i);else{if(s=n.current.alternate,!(i&30)&&!xS(s)&&(e=Au(n,i),e===2&&(r=Zf(n),r!==0&&(i=r,e=Ed(n,r))),e===1))throw t=ul,Ar(n,0),Gs(n,i),si(n,Jt()),t;switch(n.finishedWork=s,n.finishedLanes=i,e){case 0:case 1:throw Error(Le(345));case 2:Sr(n,Qn,ds);break;case 3:if(Gs(n,i),(i&130023424)===i&&(e=sm+500-Jt(),10<e)){if(lu(n,0)!==0)break;if(s=n.suspendedLanes,(s&i)!==i){Wn(),n.pingedLanes|=n.suspendedLanes&s;break}n.timeoutHandle=sd(Sr.bind(null,n,Qn,ds),e);break}Sr(n,Qn,ds);break;case 4:if(Gs(n,i),(i&4194240)===i)break;for(e=n.eventTimes,s=-1;0<i;){var a=31-Vi(i);r=1<<a,a=e[a],a>s&&(s=a),i&=~r}if(i=s,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*vS(i/1960))-i,10<i){n.timeoutHandle=sd(Sr.bind(null,n,Qn,ds),i);break}Sr(n,Qn,ds);break;case 5:Sr(n,Qn,ds);break;default:throw Error(Le(329))}}}return si(n,Jt()),n.callbackNode===t?V_.bind(null,n):null}function Ed(n,e){var t=Ho;return n.current.memoizedState.isDehydrated&&(Ar(n,e).flags|=256),n=Au(n,e),n!==2&&(e=Qn,Qn=t,e!==null&&Td(e)),n}function Td(n){Qn===null?Qn=n:Qn.push.apply(Qn,n)}function xS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var s=t[i],r=s.getSnapshot;s=s.value;try{if(!Xi(r(),s))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Gs(n,e){for(e&=~im,e&=~Ju,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Vi(e),i=1<<t;n[t]=-1,e&=~i}}function Q0(n){if(wt&6)throw Error(Le(327));Na();var e=lu(n,0);if(!(e&1))return si(n,Jt()),null;var t=Au(n,e);if(n.tag!==0&&t===2){var i=Zf(n);i!==0&&(e=i,t=Ed(n,i))}if(t===1)throw t=ul,Ar(n,0),Gs(n,e),si(n,Jt()),t;if(t===6)throw Error(Le(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Sr(n,Qn,ds),si(n,Jt()),null}function rm(n,e){var t=wt;wt|=1;try{return n(e)}finally{wt=t,wt===0&&(Ha=Jt()+500,Yu&&ar())}}function Ur(n){Ws!==null&&Ws.tag===0&&!(wt&6)&&Na();var e=wt;wt|=1;var t=Ei.transition,i=Rt;try{if(Ei.transition=null,Rt=1,n)return n()}finally{Rt=i,Ei.transition=t,wt=e,!(wt&6)&&ar()}}function am(){li=Ta.current,Nt(Ta)}function Ar(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,$M(t)),tn!==null)for(t=tn.return;t!==null;){var i=t;switch(Bp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&du();break;case 3:Ba(),Nt(ni),Nt(Nn),Kp();break;case 5:$p(i);break;case 4:Ba();break;case 13:Nt(Gt);break;case 19:Nt(Gt);break;case 10:Wp(i.type._context);break;case 22:case 23:am()}t=t.return}if(pn=n,tn=n=er(n.current,null),Mn=li=e,rn=0,ul=null,im=Ju=Dr=0,Qn=Ho=null,Er!==null){for(e=0;e<Er.length;e++)if(t=Er[e],i=t.interleaved,i!==null){t.interleaved=null;var s=i.next,r=t.pending;if(r!==null){var a=r.next;r.next=s,i.next=a}t.pending=i}Er=null}return n}function W_(n,e){do{var t=tn;try{if(Vp(),Wc.current=Su,Mu){for(var i=Wt.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}Mu=!1}if(Nr=0,dn=nn=Wt=null,Bo=!1,ol=0,nm.current=null,t===null||t.return===null){rn=1,ul=e,tn=null;break}e:{var r=n,a=t.return,o=t,c=e;if(e=Mn,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,u=o,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=k0(a);if(p!==null){p.flags&=-257,B0(p,a,o,r,e),p.mode&1&&O0(r,l,e),e=p,c=l;var g=e.updateQueue;if(g===null){var _=new Set;_.add(c),e.updateQueue=_}else g.add(c);break e}else{if(!(e&1)){O0(r,l,e),om();break e}c=Error(Le(426))}}else if(Ft&&o.mode&1){var v=k0(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),B0(v,a,o,r,e),Gp(Ga(c,o));break e}}r=c=Ga(c,o),rn!==4&&(rn=2),Ho===null?Ho=[r]:Ho.push(r),r=a;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var d=b_(r,c,e);I0(r,d);break e;case 1:o=c;var m=r.type,y=r.stateNode;if(!(r.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Qs===null||!Qs.has(y)))){r.flags|=65536,e&=-e,r.lanes|=e;var M=R_(r,o,e);I0(r,M);break e}}r=r.return}while(r!==null)}Y_(t)}catch(E){e=E,tn===t&&t!==null&&(tn=t=t.return);continue}break}while(!0)}function X_(){var n=wu.current;return wu.current=Su,n===null?Su:n}function om(){(rn===0||rn===3||rn===2)&&(rn=4),pn===null||!(Dr&268435455)&&!(Ju&268435455)||Gs(pn,Mn)}function Au(n,e){var t=wt;wt|=2;var i=X_();(pn!==n||Mn!==e)&&(ds=null,Ar(n,e));do try{_S();break}catch(s){W_(n,s)}while(!0);if(Vp(),wt=t,wu.current=i,tn!==null)throw Error(Le(261));return pn=null,Mn=0,rn}function _S(){for(;tn!==null;)q_(tn)}function yS(){for(;tn!==null&&!X1();)q_(tn)}function q_(n){var e=K_(n.alternate,n,li);n.memoizedProps=n.pendingProps,e===null?Y_(n):tn=e,nm.current=null}function Y_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=dS(t,e),t!==null){t.flags&=32767,tn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,tn=null;return}}else if(t=fS(t,e,li),t!==null){tn=t;return}if(e=e.sibling,e!==null){tn=e;return}tn=e=n}while(e!==null);rn===0&&(rn=5)}function Sr(n,e,t){var i=Rt,s=Ei.transition;try{Ei.transition=null,Rt=1,MS(n,e,t,i)}finally{Ei.transition=s,Rt=i}return null}function MS(n,e,t,i){do Na();while(Ws!==null);if(wt&6)throw Error(Le(327));t=n.finishedWork;var s=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Le(177));n.callbackNode=null,n.callbackPriority=0;var r=t.lanes|t.childLanes;if(tM(n,r),n===pn&&(tn=pn=null,Mn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||$l||($l=!0,Z_(ou,function(){return Na(),null})),r=(t.flags&15990)!==0,t.subtreeFlags&15990||r){r=Ei.transition,Ei.transition=null;var a=Rt;Rt=1;var o=wt;wt|=4,nm.current=null,mS(n,t),G_(t,n),GM(nd),cu=!!td,nd=td=null,n.current=t,gS(t),q1(),wt=o,Rt=a,Ei.transition=r}else n.current=t;if($l&&($l=!1,Ws=n,Tu=s),r=n.pendingLanes,r===0&&(Qs=null),K1(t.stateNode),si(n,Jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)s=e[t],i(s.value,{componentStack:s.stack,digest:s.digest});if(Eu)throw Eu=!1,n=Sd,Sd=null,n;return Tu&1&&n.tag!==0&&Na(),r=n.pendingLanes,r&1?n===wd?Vo++:(Vo=0,wd=n):Vo=0,ar(),null}function Na(){if(Ws!==null){var n=bx(Tu),e=Ei.transition,t=Rt;try{if(Ei.transition=null,Rt=16>n?16:n,Ws===null)var i=!1;else{if(n=Ws,Ws=null,Tu=0,wt&6)throw Error(Le(331));var s=wt;for(wt|=4,Ye=n.current;Ye!==null;){var r=Ye,a=r.child;if(Ye.flags&16){var o=r.deletions;if(o!==null){for(var c=0;c<o.length;c++){var l=o[c];for(Ye=l;Ye!==null;){var u=Ye;switch(u.tag){case 0:case 11:case 15:Go(8,u,r)}var h=u.child;if(h!==null)h.return=u,Ye=h;else for(;Ye!==null;){u=Ye;var f=u.sibling,p=u.return;if(O_(u),u===l){Ye=null;break}if(f!==null){f.return=p,Ye=f;break}Ye=p}}}var g=r.alternate;if(g!==null){var _=g.child;if(_!==null){g.child=null;do{var v=_.sibling;_.sibling=null,_=v}while(_!==null)}}Ye=r}}if(r.subtreeFlags&2064&&a!==null)a.return=r,Ye=a;else e:for(;Ye!==null;){if(r=Ye,r.flags&2048)switch(r.tag){case 0:case 11:case 15:Go(9,r,r.return)}var d=r.sibling;if(d!==null){d.return=r.return,Ye=d;break e}Ye=r.return}}var m=n.current;for(Ye=m;Ye!==null;){a=Ye;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,Ye=y;else e:for(a=m;Ye!==null;){if(o=Ye,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Zu(9,o)}}catch(E){Kt(o,o.return,E)}if(o===a){Ye=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,Ye=M;break e}Ye=o.return}}if(wt=s,ar(),ts&&typeof ts.onPostCommitFiberRoot=="function")try{ts.onPostCommitFiberRoot(Hu,n)}catch{}i=!0}return i}finally{Rt=t,Ei.transition=e}}return!1}function j0(n,e,t){e=Ga(t,e),e=b_(n,e,1),n=Js(n,e,1),e=Wn(),n!==null&&(Sl(n,1,e),si(n,e))}function Kt(n,e,t){if(n.tag===3)j0(n,n,t);else for(;e!==null;){if(e.tag===3){j0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Qs===null||!Qs.has(i))){n=Ga(t,n),n=R_(e,n,1),e=Js(e,n,1),n=Wn(),e!==null&&(Sl(e,1,n),si(e,n));break}}e=e.return}}function SS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Wn(),n.pingedLanes|=n.suspendedLanes&t,pn===n&&(Mn&t)===t&&(rn===4||rn===3&&(Mn&130023424)===Mn&&500>Jt()-sm?Ar(n,0):im|=t),si(n,e)}function $_(n,e){e===0&&(n.mode&1?(e=Ol,Ol<<=1,!(Ol&130023424)&&(Ol=4194304)):e=1);var t=Wn();n=Ts(n,e),n!==null&&(Sl(n,e,t),si(n,t))}function wS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),$_(n,t)}function ES(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,s=n.memoizedState;s!==null&&(t=s.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Le(314))}i!==null&&i.delete(e),$_(n,t)}var K_;K_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ni.current)ei=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ei=!1,hS(n,e,t);ei=!!(n.flags&131072)}else ei=!1,Ft&&e.flags&1048576&&jx(e,gu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;qc(n,e),n=e.pendingProps;var s=za(e,Nn.current);Ia(e,t),s=Jp(null,e,i,n,s,t);var r=Qp();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ii(i)?(r=!0,pu(e)):r=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,qp(e),s.updater=Ku,e.stateNode=s,s._reactInternals=e,hd(e,i,n,t),e=pd(null,e,i,!0,r,t)):(e.tag=0,Ft&&r&&kp(e),Hn(null,e,s,t),e=e.child),e;case 16:i=e.elementType;e:{switch(qc(n,e),n=e.pendingProps,s=i._init,i=s(i._payload),e.type=i,s=e.tag=AS(i),n=Oi(i,n),s){case 0:e=dd(null,e,i,n,t);break e;case 1:e=V0(null,e,i,n,t);break e;case 11:e=G0(null,e,i,n,t);break e;case 14:e=H0(null,e,i,Oi(i.type,n),t);break e}throw Error(Le(306,i,""))}return e;case 0:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:Oi(i,s),dd(n,e,i,s,t);case 1:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:Oi(i,s),V0(n,e,i,s,t);case 3:e:{if(I_(e),n===null)throw Error(Le(387));i=e.pendingProps,r=e.memoizedState,s=r.element,r_(n,e),_u(e,i,null,t);var a=e.memoizedState;if(i=a.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){s=Ga(Error(Le(423)),e),e=W0(n,e,i,t,s);break e}else if(i!==s){s=Ga(Error(Le(424)),e),e=W0(n,e,i,t,s);break e}else for(hi=Zs(e.stateNode.containerInfo.firstChild),fi=e,Ft=!0,Bi=null,t=i_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Oa(),i===s){e=As(n,e,t);break e}Hn(n,e,i,t)}e=e.child}return e;case 5:return a_(e),n===null&&ld(e),i=e.type,s=e.pendingProps,r=n!==null?n.memoizedProps:null,a=s.children,id(i,s)?a=null:r!==null&&id(i,r)&&(e.flags|=32),L_(n,e),Hn(n,e,a,t),e.child;case 6:return n===null&&ld(e),null;case 13:return N_(n,e,t);case 4:return Yp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ka(e,null,i,t):Hn(n,e,i,t),e.child;case 11:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:Oi(i,s),G0(n,e,i,s,t);case 7:return Hn(n,e,e.pendingProps,t),e.child;case 8:return Hn(n,e,e.pendingProps.children,t),e.child;case 12:return Hn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,s=e.pendingProps,r=e.memoizedProps,a=s.value,Lt(vu,i._currentValue),i._currentValue=a,r!==null)if(Xi(r.value,a)){if(r.children===s.children&&!ni.current){e=As(n,e,t);break e}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){a=r.child;for(var c=o.firstContext;c!==null;){if(c.context===i){if(r.tag===1){c=_s(-1,t&-t),c.tag=2;var l=r.updateQueue;if(l!==null){l=l.shared;var u=l.pending;u===null?c.next=c:(c.next=u.next,u.next=c),l.pending=c}}r.lanes|=t,c=r.alternate,c!==null&&(c.lanes|=t),cd(r.return,t,e),o.lanes|=t;break}c=c.next}}else if(r.tag===10)a=r.type===e.type?null:r.child;else if(r.tag===18){if(a=r.return,a===null)throw Error(Le(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),cd(a,t,e),a=r.sibling}else a=r.child;if(a!==null)a.return=r;else for(a=r;a!==null;){if(a===e){a=null;break}if(r=a.sibling,r!==null){r.return=a.return,a=r;break}a=a.return}r=a}Hn(n,e,s.children,t),e=e.child}return e;case 9:return s=e.type,i=e.pendingProps.children,Ia(e,t),s=Ri(s),i=i(s),e.flags|=1,Hn(n,e,i,t),e.child;case 14:return i=e.type,s=Oi(i,e.pendingProps),s=Oi(i.type,s),H0(n,e,i,s,t);case 15:return C_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:Oi(i,s),qc(n,e),e.tag=1,ii(i)?(n=!0,pu(e)):n=!1,Ia(e,t),A_(e,i,s),hd(e,i,s,t),pd(null,e,i,!0,n,t);case 19:return D_(n,e,t);case 22:return P_(n,e,t)}throw Error(Le(156,e.tag))};function Z_(n,e){return wx(n,e)}function TS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Si(n,e,t,i){return new TS(n,e,t,i)}function lm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function AS(n){if(typeof n=="function")return lm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===bp)return 11;if(n===Rp)return 14}return 2}function er(n,e){var t=n.alternate;return t===null?(t=Si(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Kc(n,e,t,i,s,r){var a=2;if(i=n,typeof n=="function")lm(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ma:return br(t.children,s,r,e);case Ap:a=8,s|=8;break;case Uf:return n=Si(12,t,e,s|2),n.elementType=Uf,n.lanes=r,n;case Ff:return n=Si(13,t,e,s),n.elementType=Ff,n.lanes=r,n;case zf:return n=Si(19,t,e,s),n.elementType=zf,n.lanes=r,n;case ax:return Qu(t,s,r,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case sx:a=10;break e;case rx:a=9;break e;case bp:a=11;break e;case Rp:a=14;break e;case zs:a=16,i=null;break e}throw Error(Le(130,n==null?n:typeof n,""))}return e=Si(a,t,e,s),e.elementType=n,e.type=i,e.lanes=r,e}function br(n,e,t,i){return n=Si(7,n,i,e),n.lanes=t,n}function Qu(n,e,t,i){return n=Si(22,n,i,e),n.elementType=ax,n.lanes=t,n.stateNode={isHidden:!1},n}function Uh(n,e,t){return n=Si(6,n,null,e),n.lanes=t,n}function Fh(n,e,t){return e=Si(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function bS(n,e,t,i,s){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gh(0),this.expirationTimes=gh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gh(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function cm(n,e,t,i,s,r,a,o,c){return n=new bS(n,e,t,o,c),e===1?(e=1,r===!0&&(e|=8)):e=0,r=Si(3,null,null,e),n.current=r,r.stateNode=n,r.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},qp(r),n}function RS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pa,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function J_(n){if(!n)return nr;n=n._reactInternals;e:{if(Gr(n)!==n||n.tag!==1)throw Error(Le(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ii(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Le(171))}if(n.tag===1){var t=n.type;if(ii(t))return Jx(n,t,e)}return e}function Q_(n,e,t,i,s,r,a,o,c){return n=cm(t,i,!0,n,s,r,a,o,c),n.context=J_(null),t=n.current,i=Wn(),s=js(t),r=_s(i,s),r.callback=e??null,Js(t,r,s),n.current.lanes=s,Sl(n,s,i),si(n,i),n}function ju(n,e,t,i){var s=e.current,r=Wn(),a=js(s);return t=J_(t),e.context===null?e.context=t:e.pendingContext=t,e=_s(r,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Js(s,e,a),n!==null&&(Wi(n,s,a,r),Vc(n,s,a)),a}function bu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function eg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function um(n,e){eg(n,e),(n=n.alternate)&&eg(n,e)}function CS(){return null}var j_=typeof reportError=="function"?reportError:function(n){console.error(n)};function hm(n){this._internalRoot=n}eh.prototype.render=hm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Le(409));ju(n,e,null,null)};eh.prototype.unmount=hm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ur(function(){ju(null,n,null,null)}),e[Es]=null}};function eh(n){this._internalRoot=n}eh.prototype.unstable_scheduleHydration=function(n){if(n){var e=Px();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Bs.length&&e!==0&&e<Bs[t].priority;t++);Bs.splice(t,0,n),t===0&&Ix(n)}};function fm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function th(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function tg(){}function PS(n,e,t,i,s){if(s){if(typeof i=="function"){var r=i;i=function(){var l=bu(a);r.call(l)}}var a=Q_(e,i,n,0,null,!1,!1,"",tg);return n._reactRootContainer=a,n[Es]=a.current,nl(n.nodeType===8?n.parentNode:n),Ur(),a}for(;s=n.lastChild;)n.removeChild(s);if(typeof i=="function"){var o=i;i=function(){var l=bu(c);o.call(l)}}var c=cm(n,0,!1,null,null,!1,!1,"",tg);return n._reactRootContainer=c,n[Es]=c.current,nl(n.nodeType===8?n.parentNode:n),Ur(function(){ju(e,c,t,i)}),c}function nh(n,e,t,i,s){var r=t._reactRootContainer;if(r){var a=r;if(typeof s=="function"){var o=s;s=function(){var c=bu(a);o.call(c)}}ju(e,a,n,s)}else a=PS(t,e,n,s,i);return bu(a)}Rx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ro(e.pendingLanes);t!==0&&(Lp(e,t|1),si(e,Jt()),!(wt&6)&&(Ha=Jt()+500,ar()))}break;case 13:Ur(function(){var i=Ts(n,1);if(i!==null){var s=Wn();Wi(i,n,1,s)}}),um(n,1)}};Ip=function(n){if(n.tag===13){var e=Ts(n,134217728);if(e!==null){var t=Wn();Wi(e,n,134217728,t)}um(n,134217728)}};Cx=function(n){if(n.tag===13){var e=js(n),t=Ts(n,e);if(t!==null){var i=Wn();Wi(t,n,e,i)}um(n,e)}};Px=function(){return Rt};Lx=function(n,e){var t=Rt;try{return Rt=n,e()}finally{Rt=t}};Yf=function(n,e,t){switch(e){case"input":if(Bf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var s=qu(i);if(!s)throw Error(Le(90));lx(i),Bf(i,s)}}}break;case"textarea":ux(n,t);break;case"select":e=t.value,e!=null&&Ra(n,!!t.multiple,e,!1)}};vx=rm;xx=Ur;var LS={usingClientEntryPoint:!1,Events:[El,_a,qu,mx,gx,rm]},uo={findFiberByHostInstance:wr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},IS={bundleType:uo.bundleType,version:uo.version,rendererPackageName:uo.rendererPackageName,rendererConfig:uo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:bs.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Mx(n),n===null?null:n.stateNode},findFiberByHostInstance:uo.findFiberByHostInstance||CS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kl.isDisabled&&Kl.supportsFiber)try{Hu=Kl.inject(IS),ts=Kl}catch{}}pi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LS;pi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!fm(e))throw Error(Le(200));return RS(n,e,null,t)};pi.createRoot=function(n,e){if(!fm(n))throw Error(Le(299));var t=!1,i="",s=j_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=cm(n,1,!1,null,null,t,!1,i,s),n[Es]=e.current,nl(n.nodeType===8?n.parentNode:n),new hm(e)};pi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Le(188)):(n=Object.keys(n).join(","),Error(Le(268,n)));return n=Mx(e),n=n===null?null:n.stateNode,n};pi.flushSync=function(n){return Ur(n)};pi.hydrate=function(n,e,t){if(!th(e))throw Error(Le(200));return nh(null,n,e,!0,t)};pi.hydrateRoot=function(n,e,t){if(!fm(n))throw Error(Le(405));var i=t!=null&&t.hydratedSources||null,s=!1,r="",a=j_;if(t!=null&&(t.unstable_strictMode===!0&&(s=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=Q_(e,null,n,1,t??null,s,!1,r,a),n[Es]=e.current,nl(n),i)for(n=0;n<i.length;n++)t=i[n],s=t._getVersion,s=s(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,s]:e.mutableSourceEagerHydrationData.push(t,s);return new eh(e)};pi.render=function(n,e,t){if(!th(e))throw Error(Le(200));return nh(null,n,e,!1,t)};pi.unmountComponentAtNode=function(n){if(!th(n))throw Error(Le(40));return n._reactRootContainer?(Ur(function(){nh(null,null,n,!1,function(){n._reactRootContainer=null,n[Es]=null})}),!0):!1};pi.unstable_batchedUpdates=rm;pi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!th(t))throw Error(Le(200));if(n==null||n._reactInternals===void 0)throw Error(Le(38));return nh(n,e,t,!1,i)};pi.version="18.3.1-next-f1338f8080-20240426";function ey(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ey)}catch(n){console.error(n)}}ey(),ex.exports=pi;var NS=ex.exports,ty,ng=NS;ty=ng.createRoot,ng.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dm="187",DS=0,ig=1,US=2,Zc=1,ny=2,Po=3,Fr=0,Sn=1,_n=2,Rr=0,Wo=1,jt=2,sg=3,rg=4,FS=5,fa=100,zS=101,OS=102,kS=103,BS=104,GS=200,HS=201,VS=202,WS=203,iy=204,sy=205,XS=206,qS=207,YS=208,$S=209,KS=210,ZS=211,JS=212,QS=213,jS=214,Ad=0,bd=1,Rd=2,hl=3,Cd=4,Pd=5,Ld=6,Id=7,ih=0,ew=1,tw=2,ys=0,pm=1,mm=2,gm=3,sh=4,vm=5,xm=6,_m=7,ry=300,Va=301,fl=302,zh=303,Oh=304,Wa=1e3,vs=1001,Nd=1002,yn=1003,nw=1004,Zl=1005,ti=1006,kh=1007,Xs=1008,ui=1009,ay=1010,oy=1011,dl=1012,ym=1013,ss=1014,Gi=1015,Xn=1016,Mm=1017,Sm=1018,Xa=1020,ly=35902,cy=35899,uy=1021,hy=1022,es=1023,ir=1026,qs=1027,wm=1028,Em=1029,zr=1030,Tm=1031,Am=1033,Jc=33776,Qc=33777,jc=33778,eu=33779,Dd=35840,Ud=35841,Fd=35842,zd=35843,Od=36196,kd=37492,Bd=37496,Gd=37488,Hd=37489,Ru=37490,Vd=37491,Wd=37808,Xd=37809,qd=37810,Yd=37811,$d=37812,Kd=37813,Zd=37814,Jd=37815,Qd=37816,jd=37817,ep=37818,tp=37819,np=37820,ip=37821,sp=36492,rp=36494,ap=36495,op=36283,lp=36284,Cu=36285,cp=36286,iw=3200,qa=0,sw=1,Hs="",Jn="srgb",Pu="srgb-linear",Lu="linear",Et="srgb",Bh=7680,rw=519,aw=512,ow=513,lw=514,fy=515,cw=516,uw=517,dy=518,py=519,my=35044,Cr=35048,ag="300 es",Hi=2e3,pl=2001;function hw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Iu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fw(){const n=Iu("canvas");return n.style.display="block",n}const og={};function Nu(...n){const e="THREE."+n.shift();console.log(e,...n)}function gy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=gy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function St(...n){n=gy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Da(...n){const e=n.join(" ");e in og||(og[e]=!0,rt(...n))}function dw(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const pw={[Ad]:Ad,[Rd]:Ld,[Cd]:Cd,[hl]:Pd,[bd]:bd,[Ld]:Rd,[Id]:Id,[Pd]:hl};class Hr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=Math.PI/180,Du=180/Math.PI;function or(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function mw(n,e){return(n%e+e)%e}function Hh(n,e,t){return(1-t)*n+t*e}function gw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vy(n,e){if(e.constructor===Float32Array)return n;const t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xy(n,e){if(e.constructor===Float32Array)return n;const t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Hm=class Hm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hm.prototype.isVector2=!0;let ve=Hm;class rs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||c!==f||l!==p||u!==g){let v=c*f+l*p+u*g+h*_;v<0&&(f=-f,p=-p,g=-g,_=-_,v=-v);let d=1-o;if(v<.9995){const m=Math.acos(v),y=Math.sin(m);d=Math.sin(d*m)/y,o=Math.sin(o*m)/y,c=c*d+f*o,l=l*d+p*o,u=u*d+g*o,h=h*d+_*o}else{c=c*d+f*o,l=l*d+p*o,u=u*d+g*o,h=h*d+_*o;const m=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=m,l*=m,u*=m,h*=m}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-o*p,e[t+2]=l*g+u*p+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vm=class Vm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vh.copy(this).projectOnVector(e),this.sub(Vh)}reflect(e){return this.sub(Vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vm.prototype.isVector3=!0;let G=Vm;const Vh=new G,lg=new rs,Wm=class Wm{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],_=s[0],v=s[3],d=s[6],m=s[1],y=s[4],M=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*_+o*m+c*E,r[3]=a*v+o*y+c*T,r[6]=a*d+o*M+c*x,r[1]=l*_+u*m+h*E,r[4]=l*v+u*y+h*T,r[7]=l*d+u*M+h*x,r[2]=f*_+p*m+g*E,r[5]=f*v+p*y+g*T,r[8]=f*d+p*M+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wh.makeScale(e,t)),this}rotate(e){return Da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wh.makeRotation(-e)),this}translate(e,t){return Da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wm.prototype.isMatrix3=!0;let ct=Wm;const Wh=new ct,cg=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vw(){const n={enabled:!0,workingColorSpace:Pu,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Ua(s.r),s.g=Ua(s.g),s.b=Ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?Lu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pu]:{primaries:e,whitePoint:i,transfer:Lu,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),n}const vt=vw();function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yr;class xw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yr===void 0&&(Yr=Iu("canvas")),Yr.width=e.width,Yr.height=e.height;const s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Iu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ms(t[i]/255)*255):t[i]=Ms(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _w=0;class bm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xh(s[a].image)):r.push(Xh(s[a]))}else r=Xh(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let yw=0;const qh=new G;class In extends Hr{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,i=vs,s=vs,r=ti,a=Xs,o=es,c=ui,l=In.DEFAULT_ANISOTROPY,u=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=or(),this.name="",this.source=new bm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ry)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=ry;In.DEFAULT_ANISOTROPY=1;const Xm=class Xm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],_=c[2],v=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+v)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,M=(p+1)/2,E=(d+1)/2,T=(u+f)/4,x=(h+_)/4,w=(g+v)/4;return y>M&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=x/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=w/r),this.set(i,s,r,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-_)/m,this.z=(f-u)/m,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xm.prototype.isVector4=!0;let Ht=Xm;class Mw extends Hr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new bm(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Mw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _y extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sw extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Bu=class Bu{constructor(e,t,i,s,r,a,o,c,l,u,h,f,p,g,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,p,g,_,v)}set(e,t,i,s,r,a,o,c,l,u,h,f,p,g,_,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f+_*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,p=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ww,e,Ew)}lookAt(e,t,i){const s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Ls.crossVectors(i,ai),Ls.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Ls.crossVectors(i,ai)),Ls.normalize(),Jl.crossVectors(ai,Ls),s[0]=Ls.x,s[4]=Jl.x,s[8]=ai.x,s[1]=Ls.y,s[5]=Jl.y,s[9]=ai.y,s[2]=Ls.z,s[6]=Jl.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],_=i[6],v=i[10],d=i[14],m=i[3],y=i[7],M=i[11],E=i[15],T=s[0],x=s[4],w=s[8],C=s[12],A=s[1],N=s[5],k=s[9],q=s[13],P=s[2],O=s[6],Y=s[10],I=s[14],B=s[3],L=s[7],F=s[11],z=s[15];return r[0]=a*T+o*A+c*P+l*B,r[4]=a*x+o*N+c*O+l*L,r[8]=a*w+o*k+c*Y+l*F,r[12]=a*C+o*q+c*I+l*z,r[1]=u*T+h*A+f*P+p*B,r[5]=u*x+h*N+f*O+p*L,r[9]=u*w+h*k+f*Y+p*F,r[13]=u*C+h*q+f*I+p*z,r[2]=g*T+_*A+v*P+d*B,r[6]=g*x+_*N+v*O+d*L,r[10]=g*w+_*k+v*Y+d*F,r[14]=g*C+_*q+v*I+d*z,r[3]=m*T+y*A+M*P+E*B,r[7]=m*x+y*N+M*O+E*L,r[11]=m*w+y*k+M*Y+E*F,r[15]=m*C+y*q+M*I+E*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],_=e[7],v=e[11],d=e[15],m=c*p-l*f,y=o*p-l*h,M=o*f-c*h,E=a*p-l*u,T=a*f-c*u,x=a*h-o*u;return t*(_*m-v*y+d*M)-i*(g*m-v*E+d*T)+s*(g*y-_*E+d*x)-r*(g*M-_*T+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],_=e[13],v=e[14],d=e[15],m=t*o-i*a,y=t*c-s*a,M=t*l-r*a,E=i*c-s*o,T=i*l-r*o,x=s*l-r*c,w=u*_-h*g,C=u*v-f*g,A=u*d-p*g,N=h*v-f*_,k=h*d-p*_,q=f*d-p*v,P=m*q-y*k+M*N+E*A-T*C+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/P;return e[0]=(o*q-c*k+l*N)*O,e[1]=(s*k-i*q-r*N)*O,e[2]=(_*x-v*T+d*E)*O,e[3]=(f*T-h*x-p*E)*O,e[4]=(c*A-a*q-l*C)*O,e[5]=(t*q-s*A+r*C)*O,e[6]=(v*M-g*x-d*y)*O,e[7]=(u*x-f*M+p*y)*O,e[8]=(a*k-o*A+l*w)*O,e[9]=(i*A-t*k-r*w)*O,e[10]=(g*T-_*M+d*m)*O,e[11]=(h*M-u*T-p*m)*O,e[12]=(o*C-a*N-c*w)*O,e[13]=(t*N-i*C+s*w)*O,e[14]=(_*y-g*E-v*m)*O,e[15]=(u*E-h*y+f*m)*O,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,g=r*h,_=a*u,v=a*h,d=o*h,m=c*l,y=c*u,M=c*h,E=i.x,T=i.y,x=i.z;return s[0]=(1-(_+d))*E,s[1]=(p+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+d))*T,s[6]=(v+m)*T,s[7]=0,s[8]=(g+y)*x,s[9]=(v-m)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=$r.set(s[0],s[1],s[2]).length();const o=$r.set(s[4],s[5],s[6]).length(),c=$r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);const l=1/a,u=1/o,h=1/c;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=h,Di.elements[9]*=h,Di.elements[10]*=h,t.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Hi,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Hi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===pl)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Hi,c=!1){const l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Hi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===pl)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Bu.prototype.isMatrix4=!0;let _t=Bu;const $r=new G,Di=new _t,ww=new G(0,0,0),Ew=new G(1,1,1),Ls=new G,Jl=new G,ai=new G,hg=new _t,fg=new rs;class Pi{constructor(e=0,t=0,i=0,s=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fg.setFromEuler(this),this.setFromQuaternion(fg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class yy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tw=0;const dg=new G,Kr=new rs,ls=new _t,Ql=new G,ho=new G,Aw=new G,bw=new rs,pg=new G(1,0,0),mg=new G(0,1,0),gg=new G(0,0,1),vg={type:"added"},Rw={type:"removed"},Zr={type:"childadded",child:null},Yh={type:"childremoved",child:null};class Zt extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new G,t=new Pi,i=new rs,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new ct}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(pg,e)}rotateY(e){return this.rotateOnAxis(mg,e)}rotateZ(e){return this.rotateOnAxis(gg,e)}translateOnAxis(e,t){return dg.copy(e).applyQuaternion(this.quaternion),this.position.add(dg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pg,e)}translateY(e){return this.translateOnAxis(mg,e)}translateZ(e){return this.translateOnAxis(gg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ql.copy(e):Ql.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(ho,Ql,this.up):ls.lookAt(Ql,ho,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(ls),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(St("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vg),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):St("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rw),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vg),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,Aw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,bw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Zt.DEFAULT_UP=new G(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qt extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cw={type:"move"};class $h{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),d=this._getHandJoint(l,_);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cw)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const My={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},jl={h:0,s:0,l:0};function Kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=mw(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kh(a,r,e+1/3),this.g=Kh(a,r,e),this.b=Kh(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jn){function i(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const i=My[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return vt.workingToColorSpace(Cn.copy(this),e),Math.round(mt(Cn.r*255,0,255))*65536+Math.round(mt(Cn.g*255,0,255))*256+Math.round(mt(Cn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Jn){vt.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,s=Cn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(jl);const i=Hh(Is.h,jl.h,t),s=Hh(Is.s,jl.s,t),r=Hh(Is.l,jl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Je;Je.NAMES=My;class Uu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new Uu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rm extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ui=new G,cs=new G,Zh=new G,us=new G,Jr=new G,Qr=new G,xg=new G,Jh=new G,Qh=new G,jh=new G,ef=new Ht,tf=new Ht,nf=new Ht;class Mi{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ui.subVectors(e,t),s.cross(Ui);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ui.subVectors(s,t),cs.subVectors(i,t),Zh.subVectors(e,t);const a=Ui.dot(Ui),o=Ui.dot(cs),c=Ui.dot(Zh),l=cs.dot(cs),u=cs.dot(Zh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,us.x),c.addScaledVector(a,us.y),c.addScaledVector(o,us.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return ef.setScalar(0),tf.setScalar(0),nf.setScalar(0),ef.fromBufferAttribute(e,t),tf.fromBufferAttribute(e,i),nf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ef,r.x),a.addScaledVector(tf,r.y),a.addScaledVector(nf,r.z),a}static isFrontFacing(e,t,i,s){return Ui.subVectors(i,t),cs.subVectors(e,t),Ui.cross(cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ui.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Mi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Jr.subVectors(s,i),Qr.subVectors(r,i),Jh.subVectors(e,i);const c=Jr.dot(Jh),l=Qr.dot(Jh);if(c<=0&&l<=0)return t.copy(i);Qh.subVectors(e,s);const u=Jr.dot(Qh),h=Qr.dot(Qh);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Jr,a);jh.subVectors(e,r);const p=Jr.dot(jh),g=Qr.dot(jh);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Qr,o);const v=u*g-p*h;if(v<=0&&h-u>=0&&p-g>=0)return xg.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(xg,o);const d=1/(v+_+f);return a=_*d,o=f*d,t.copy(i).addScaledVector(Jr,a).addScaledVector(Qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class lr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ec.copy(i.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),tc.subVectors(this.max,fo),jr.subVectors(e.a,fo),ea.subVectors(e.b,fo),ta.subVectors(e.c,fo),Ns.subVectors(ea,jr),Ds.subVectors(ta,ea),dr.subVectors(jr,ta);let t=[0,-Ns.z,Ns.y,0,-Ds.z,Ds.y,0,-dr.z,dr.y,Ns.z,0,-Ns.x,Ds.z,0,-Ds.x,dr.z,0,-dr.x,-Ns.y,Ns.x,0,-Ds.y,Ds.x,0,-dr.y,dr.x,0];return!sf(t,jr,ea,ta,tc)||(t=[1,0,0,0,1,0,0,0,1],!sf(t,jr,ea,ta,tc))?!1:(nc.crossVectors(Ns,Ds),t=[nc.x,nc.y,nc.z],sf(t,jr,ea,ta,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hs=[new G,new G,new G,new G,new G,new G,new G,new G],Fi=new G,ec=new lr,jr=new G,ea=new G,ta=new G,Ns=new G,Ds=new G,dr=new G,fo=new G,tc=new G,nc=new G,pr=new G;function sf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){pr.fromArray(n,r);const o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),c=e.dot(pr),l=t.dot(pr),u=i.dot(pr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const en=new G,ic=new ve;let Pw=0;class mn extends Hr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=my,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xy(e,this.array)}}class Sy extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wy extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Lw=new lr,po=new G,rf=new G;class Vr{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lw.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);const t=po.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(rf)),this.expandByPoint(po.copy(e.center).sub(rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Iw=0;const gi=new _t,af=new Zt,na=new G,oi=new lr,mo=new lr,un=new G;class Dt extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iw++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hw(e)?wy:Sy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];mo.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(oi.min,mo.min),oi.expandByPoint(un),un.addVectors(oi.max,mo.max),oi.expandByPoint(un)):(oi.expandByPoint(mo.min),oi.expandByPoint(mo.max))}oi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)un.fromBufferAttribute(o,l),c&&(na.fromBufferAttribute(e,l),un.add(na)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&St('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new G,c[C]=new G;const u=new G,h=new G,f=new G,p=new ve,g=new ve,_=new ve,v=new G,d=new G;function m(C,A,N){l[C]=l[A]=l[N]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,N),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),h.sub(u),f.sub(u),g.sub(p),_.sub(p);const k=1/(g.x*_.y-_.x*g.y);isFinite(k)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(k),d.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(k),o[C].add(v),o[A].add(v),o[N].add(v),c[C].add(d),c[A].add(d),c[N].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){const N=y[C],k=N.start,q=N.count;for(let P=k,O=k+q;P<O;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new G,E=new G,T=new G,x=new G;function w(C){T.fromBufferAttribute(s,C),x.copy(T);const A=o[C];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),E.crossVectors(x,A);const k=E.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,k)}for(let C=0,A=i.count;C<A;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,h=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,v=c.length;_<v;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new mn(f,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=my,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_g(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_g(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function _g(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=or()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const On=new G;class Fu{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?rh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Nu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vy(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xy(e,this.data.array)}}const of=new G,Dw=new G,Uw=new ct;class ks{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=of.subVectors(i,t).cross(Dw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(of),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Uw.getNormalMatrix(e),s=this.coplanarPoint(of).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Fw=0;class qi extends Hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fw++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Wo,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iy,this.blendDst=sy,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=hl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bh,this.stencilZFail=Bh,this.stencilZPass=Bh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ks().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Al extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ia;const go=new G,sa=new G,ra=new G,aa=new ve,vo=new ve,Ey=new _t,sc=new G,xo=new G,rc=new G,yg=new ve,lf=new ve,Mg=new ve;class ah extends Zt{constructor(e=new Al){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new Dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nw(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Fu(i,3,0,!1)),ia.setAttribute("uv",new Fu(i,2,3,!1))}this.geometry=ia,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&St('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),Ey.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;ac(sc.set(-.5,-.5,0),ra,a,sa,s,r),ac(xo.set(.5,-.5,0),ra,a,sa,s,r),ac(rc.set(.5,.5,0),ra,a,sa,s,r),yg.set(0,0),lf.set(1,0),Mg.set(1,1);let o=e.ray.intersectTriangle(sc,xo,rc,!1,go);if(o===null&&(ac(xo.set(-.5,.5,0),ra,a,sa,s,r),lf.set(0,1),o=e.ray.intersectTriangle(sc,rc,xo,!1,go),o===null))return;const c=e.ray.origin.distanceTo(go);c<e.near||c>e.far||t.push({distance:c,point:go.clone(),uv:Mi.getInterpolation(go,sc,xo,rc,yg,lf,Mg,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ac(n,e,t,i,s,r){aa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(vo.x=r*aa.x-s*aa.y,vo.y=s*aa.x+r*aa.y):vo.copy(aa),n.copy(e),n.x+=vo.x,n.y+=vo.y,n.applyMatrix4(Ey)}const fs=new G,cf=new G,oc=new G,lc=new G;class Cm{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cf.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(cf);const r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=lc.dot(this.direction),c=-lc.dot(oc),l=lc.lengthSq(),u=Math.abs(1-a*a);let h,f,p,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cf).addScaledVector(oc,f),p}intersectSphere(e,t){if(e.radius<0)return null;fs.subVectors(e.center,this.origin);const i=fs.dot(this.direction),s=fs.dot(fs)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,v=t.z-a.z,d=i.x-a.x,m=i.y-a.y,y=i.z-a.z,M=Math.abs(c),E=Math.abs(l),T=Math.abs(u);let x,w,C,A,N,k,q,P,O,Y,I,B;if(M>=E&&M>=T?(C=c,k=h,O=g,B=d,c>=0?(x=l,w=u,A=f,N=p,q=_,P=v,Y=m,I=y):(x=u,w=l,A=p,N=f,q=v,P=_,Y=y,I=m)):E>=T?(C=l,k=f,O=_,B=m,l>=0?(x=u,w=c,A=p,N=h,q=v,P=g,Y=y,I=d):(x=c,w=u,A=h,N=p,q=g,P=v,Y=d,I=y)):(C=u,k=p,O=v,B=y,u>=0?(x=c,w=l,A=h,N=f,q=g,P=_,Y=d,I=m):(x=l,w=c,A=f,N=h,q=_,P=g,Y=m,I=d)),C===0)return null;const L=x/C,F=w/C,z=1/C,K=A-L*k,te=N-F*k,X=q-L*O,j=P-F*O,oe=Y-L*B,ue=I-F*B,de=oe*j-ue*X,Ie=K*ue-te*oe,Xe=X*te-j*K;if(s){if(de<0||Ie<0||Xe<0)return null}else if((de<0||Ie<0||Xe<0)&&(de>0||Ie>0||Xe>0))return null;const Ue=de+Ie+Xe;if(Ue===0)return null;const Ke=z*(de*k+Ie*O+Xe*B);return(Ue>0?Ke<0:Ke>0)?null:this.at(Ke/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sn extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sg=new _t,mr=new Cm,cc=new Vr,wg=new G,uc=new G,hc=new G,fc=new G,uf=new G,dc=new G,Eg=new G,pc=new G;class st extends Zt{constructor(e=new Dt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(uf.fromBufferAttribute(h,e),a?dc.addScaledVector(uf,u):dc.addScaledVector(uf.sub(t),u))}t.add(dc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(cc.containsPoint(mr.origin)===!1&&(mr.intersectSphere(cc,wg)===null||mr.origin.distanceToSquared(wg)>(e.far-e.near)**2))&&(Sg.copy(r).invert(),mr.copy(e.ray).applyMatrix4(Sg),!(i.boundingBox!==null&&mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const v=f[g],d=a[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,E=y;M<E;M+=3){const T=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=mc(this,d,e,i,l,u,h,T,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let v=g,d=_;v<d;v+=3){const m=o.getX(v),y=o.getX(v+1),M=o.getX(v+2);s=mc(this,a,e,i,l,u,h,m,y,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const v=f[g],d=a[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,E=y;M<E;M+=3){const T=M,x=M+1,w=M+2;s=mc(this,d,e,i,l,u,h,T,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let v=g,d=_;v<d;v+=3){const m=v,y=v+1,M=v+2;s=mc(this,a,e,i,l,u,h,m,y,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function zw(n,e,t,i,s,r,a,o){let c;if(e.side===Sn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Fr,o),c===null)return null;pc.copy(o),pc.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(pc);return l<t.near||l>t.far?null:{distance:l,point:pc.clone(),object:n}}function mc(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,uc),n.getVertexPosition(c,hc),n.getVertexPosition(l,fc);const u=zw(n,e,t,i,uc,hc,fc,Eg);if(u){const h=new G;Mi.getBarycoord(Eg,uc,hc,fc,h),s&&(u.uv=Mi.getInterpolatedAttribute(s,o,c,l,h,new ve)),r&&(u.uv1=Mi.getInterpolatedAttribute(r,o,c,l,h,new ve)),a&&(u.normal=Mi.getInterpolatedAttribute(a,o,c,l,h,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new G,materialIndex:0};Mi.getNormal(uc,hc,fc,f.normal),u.face=f,u.barycoord=h}return u}class Ty extends In{constructor(e=null,t=1,i=1,s,r,a,o,c,l=yn,u=yn,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tg extends mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const oa=new _t,Ag=new _t,gc=[],bg=new lr,Ow=new _t,_o=new st,yo=new Vr;class ci extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ow)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),bg.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(bg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),yo.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(i),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),Ag.multiplyMatrices(i,oa),_o.matrixWorld=Ag,_o.raycast(e,gc);for(let a=0,o=gc.length;a<o;a++){const c=gc[a];c.instanceId=r,c.object=this,t.push(c)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ty(new Float32Array(s*this.count),s,this.count,wm,Gi));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gr=new Vr,kw=new ve(.5,.5),vc=new G;class ml{constructor(e=new ks,t=new ks,i=new ks,s=new ks,r=new ks,a=new ks){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],_=r[9],v=r[10],d=r[11],m=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-a,p-u,d-g,E-m).normalize(),s[1].setComponents(l+a,p+u,d+g,E+m).normalize(),s[2].setComponents(l+o,p+h,d+_,E+y).normalize(),s[3].setComponents(l-o,p-h,d-_,E-y).normalize(),i)s[4].setComponents(c,f,v,M).normalize(),s[5].setComponents(l-c,p-f,d-v,E-M).normalize();else if(s[4].setComponents(l-c,p-f,d-v,E-M).normalize(),t===Hi)s[5].setComponents(l+c,p+f,d+v,E+M).normalize();else if(t===pl)s[5].setComponents(c,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);const t=kw.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(vc.x=s.normal.x>0?e.max.x:e.min.x,vc.y=s.normal.y>0?e.max.y:e.min.y,vc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Rg=new _t;class Pm{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Rg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ml),i[s].setFromProjectionMatrix(Rg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ml),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Pm().copy(this)}}class Ay extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zu=new G,Ou=new G,Cg=new _t,Mo=new Cm,xc=new Vr,hf=new G,Pg=new G;let Bw=class extends Zt{constructor(e=new Dt,t=new Ay){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)zu.fromBufferAttribute(t,s-1),Ou.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=zu.distanceTo(Ou);e.setAttribute("lineDistance",new dt(i,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;Cg.copy(s).invert(),Mo.copy(e.ray).applyMatrix4(Cg);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,v=g-1;_<v;_+=l){const d=u.getX(_),m=u.getX(_+1),y=_c(this,e,Mo,c,d,m,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),v=u.getX(p),d=_c(this,e,Mo,c,_,v,g-1);d&&t.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,v=g-1;_<v;_+=l){const d=_c(this,e,Mo,c,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=_c(this,e,Mo,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _c(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(zu.fromBufferAttribute(o,s),Ou.fromBufferAttribute(o,r),t.distanceSqToSegment(zu,Ou,hf,Pg)>i)return;hf.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(hf);if(!(l<e.near||l>e.far))return{distance:l,point:Pg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Lg=new G,Ig=new G;class Ng extends Bw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Lg.fromBufferAttribute(t,s),Ig.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lg.distanceTo(Ig);e.setAttribute("lineDistance",new dt(i,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gw extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dg=new _t,up=new Cm,yc=new Vr,Mc=new G;class Hw extends Zt{constructor(e=new Dt,t=new Gw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,e.ray.intersectsSphere(yc)===!1)return;Dg.copy(s).invert(),up.copy(e.ray).applyMatrix4(Dg);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const v=l.getX(g);Mc.fromBufferAttribute(h,v),Ug(Mc,v,c,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Mc.fromBufferAttribute(h,g),Ug(Mc,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ug(n,e,t,i,s,r,a){const o=up.distanceSqToPoint(n);if(o<t){const c=new G;up.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class by extends In{constructor(e=[],t=Va,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wr extends In{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ya extends In{constructor(e,t,i=ss,s,r,a,o=yn,c=yn,l,u=ir,h=1){if(u!==ir&&u!==qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ry extends Ya{constructor(e,t=ss,i=Va,s,r,a=yn,o=yn,c,l=ir){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Cy extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bt extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function g(_,v,d,m,y,M,E,T,x,w,C){const A=M/x,N=E/w,k=M/2,q=E/2,P=T/2,O=x+1,Y=w+1;let I=0,B=0;const L=new G;for(let F=0;F<Y;F++){const z=F*N-q;for(let K=0;K<O;K++){const te=K*A-k;L[_]=te*m,L[v]=z*y,L[d]=P,l.push(L.x,L.y,L.z),L[_]=0,L[v]=0,L[d]=T>0?1:-1,u.push(L.x,L.y,L.z),h.push(K/x),h.push(1-F/w),I+=1}}for(let F=0;F<w;F++)for(let z=0;z<x;z++){const K=f+z+O*F,te=f+z+O*(F+1),X=f+(z+1)+O*(F+1),j=f+(z+1)+O*F;c.push(K,te,j),c.push(te,X,j),B+=6}o.addGroup(p,B,C),p+=B,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class is extends Dt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+r,_=s+1,v=new G,d=new G;for(let m=0;m<=g;m++){let y=0,M=0,E=0,T=0;if(m<=i){const C=m/i,A=C*Math.PI/2;M=-u-e*Math.cos(A),E=e*Math.sin(A),T=-e*Math.cos(A),y=C*h}else if(m<=i+r){const C=(m-i)/r;M=-u+C*t,E=e,T=0,y=h+C*f}else{const C=(m-i-r)/i,A=C*Math.PI/2;M=u+e*Math.sin(A),E=e*Math.cos(A),T=e*Math.sin(A),y=h+f+C*h}const x=Math.max(0,Math.min(1,y/p));let w=0;m===0?w=.5/s:m===g&&(w=-.5/s);for(let C=0;C<=s;C++){const A=C/s,N=A*Math.PI*2,k=Math.sin(N),q=Math.cos(N);d.x=-E*q,d.y=M,d.z=E*k,o.push(d.x,d.y,d.z),v.set(-E*q,T,E*k),v.normalize(),c.push(v.x,v.y,v.z),l.push(A+w,x)}if(m>0){const C=(m-1)*_;for(let A=0;A<s;A++){const N=C+A,k=C+A+1,q=m*_+A,P=m*_+A+1;a.push(N,k,q),a.push(k,P,q)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class eo extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new G,u=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xt extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],p=[];let g=0;const _=[],v=i/2;let d=0;m(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(p,2));function m(){const M=new G,E=new G;let T=0;const x=(t-e)/i;for(let w=0;w<=r;w++){const C=[],A=w/r,N=A*(t-e)+e;for(let k=0;k<=s;k++){const q=k/s,P=q*c+o,O=Math.sin(P),Y=Math.cos(P);E.x=N*O,E.y=-A*i+v,E.z=N*Y,h.push(E.x,E.y,E.z),M.set(O,x,Y).normalize(),f.push(M.x,M.y,M.z),p.push(q,1-A),C.push(g++)}_.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){const A=_[C][w],N=_[C+1][w],k=_[C+1][w+1],q=_[C][w+1];(e>0||C!==0)&&(u.push(A,N,q),T+=3),(t>0||C!==r-1)&&(u.push(N,k,q),T+=3)}l.addGroup(d,T,0),d+=T}function y(M){const E=g,T=new ve,x=new G;let w=0;const C=M===!0?e:t,A=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,v*A,0),f.push(0,A,0),p.push(.5,.5),g++;const N=g;for(let k=0;k<=s;k++){const P=k/s*c+o,O=Math.cos(P),Y=Math.sin(P);x.x=C*Y,x.y=v*A,x.z=C*O,h.push(x.x,x.y,x.z),f.push(0,A,0),T.x=O*.5+.5,T.y=Y*.5*A+.5,p.push(T.x,T.y),g++}for(let k=0;k<s;k++){const q=E+k,P=N+k;M===!0?u.push(P,P+1,q):u.push(P+1,P,q),w+=3}l.addGroup(d,w,M===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ti extends xt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ti(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lm extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(m){const y=new G,M=new G,E=new G;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],M),p(t[T+2],E),c(y,M,E,m)}function c(m,y,M,E){const T=E+1,x=[];for(let w=0;w<=T;w++){x[w]=[];const C=m.clone().lerp(M,w/T),A=y.clone().lerp(M,w/T),N=T-w;for(let k=0;k<=N;k++)k===0&&w===T?x[w][k]=C:x[w][k]=C.clone().lerp(A,k/N)}for(let w=0;w<T;w++)for(let C=0;C<2*(T-w)-1;C++){const A=Math.floor(C/2);C%2===0?(f(x[w][A+1]),f(x[w+1][A]),f(x[w][A])):(f(x[w][A+1]),f(x[w+1][A+1]),f(x[w+1][A]))}}function l(m){const y=new G;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(m),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const m=new G;for(let y=0;y<r.length;y+=3){m.x=r[y+0],m.y=r[y+1],m.z=r[y+2];const M=v(m)/2/Math.PI+.5,E=d(m)/Math.PI+.5;a.push(M,1-E)}g(),h()}function h(){for(let m=0;m<a.length;m+=6){const y=a[m+0],M=a[m+2],E=a[m+4],T=Math.max(y,M,E),x=Math.min(y,M,E);T>.9&&x<.1&&(y<.2&&(a[m+0]+=1),M<.2&&(a[m+2]+=1),E<.2&&(a[m+4]+=1))}}function f(m){r.push(m.x,m.y,m.z)}function p(m,y){const M=m*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const m=new G,y=new G,M=new G,E=new G,T=new ve,x=new ve,w=new ve;for(let C=0,A=0;C<r.length;C+=9,A+=6){m.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),E.copy(m).add(y).add(M).divideScalar(3);const N=v(E);_(T,A+0,m,N),_(x,A+2,y,N),_(w,A+4,M,N)}}function _(m,y,M,E){E<0&&m.x===1&&(a[y]=m.x-1),M.x===0&&M.z===0&&(a[y]=E/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lm(e.vertices,e.indices,e.radius,e.detail)}}class as{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ve:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new G,s=[],r=[],a=[],o=new G,c=new _t;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(mt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(mt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Im extends as{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*h+this.aX,l=f*h+p*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vw extends Im{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Nm(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Fg=new G,zg=new G,ff=new Nm,df=new Nm,pf=new Nm;class Ww extends as{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(zg.subVectors(s[0],s[1]).add(s[0]),l=zg);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Fg.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),v<1e-4&&(v=_),ff.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,v),df.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,v),pf.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,v)}else this.curveType==="catmullrom"&&(ff.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),df.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),pf.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(ff.calc(c),df.calc(c),pf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Og(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Xw(n,e){const t=1-n;return t*t*e}function qw(n,e){return 2*(1-n)*n*e}function Yw(n,e){return n*n*e}function Xo(n,e,t,i){return Xw(n,e)+qw(n,t)+Yw(n,i)}function $w(n,e){const t=1-n;return t*t*t*e}function Kw(n,e){const t=1-n;return 3*t*t*n*e}function Zw(n,e){return 3*(1-n)*n*n*e}function Jw(n,e){return n*n*n*e}function qo(n,e,t,i,s){return $w(n,e)+Kw(n,t)+Zw(n,i)+Jw(n,s)}class Py extends as{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qo(e,s.x,r.x,a.x,o.x),qo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qw extends as{constructor(e=new G,t=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new G){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qo(e,s.x,r.x,a.x,o.x),qo(e,s.y,r.y,a.y,o.y),qo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ly extends as{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jw extends as{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iy extends as{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Xo(e,s.x,r.x,a.x),Xo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e2 extends as{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Xo(e,s.x,r.x,a.x),Xo(e,s.y,r.y,a.y),Xo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ny extends as{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Og(o,c.x,l.x,u.x,h.x),Og(o,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ve().fromArray(s))}return this}}var hp=Object.freeze({__proto__:null,ArcCurve:Vw,CatmullRomCurve3:Ww,CubicBezierCurve:Py,CubicBezierCurve3:Qw,EllipseCurve:Im,LineCurve:Ly,LineCurve3:jw,QuadraticBezierCurve:Iy,QuadraticBezierCurve3:e2,SplineCurve:Ny});class t2 extends as{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new hp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class kg extends t2{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Ly(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Iy(this.currentPoint.clone(),new ve(e,t),new ve(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Py(this.currentPoint.clone(),new ve(e,t),new ve(i,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Ny(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new Im(e,t,i,s,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Dy extends kg{constructor(e){super(e),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new kg().fromJSON(s))}return this}}function n2(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Uy(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=o2(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,h=c;for(let f=t;f<s;f+=t){const p=n[f],g=n[f+1];p<o&&(o=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return gl(r,a,t,o,c,l,0),a}function Uy(n,e,t,i,s){let r;if(s===x2(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bg(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bg(a/i|0,n[a],n[a+1],r);return r&&$a(r,r.next)&&(xl(r),r=r.next),r}function Or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($a(t,t.next)||Vt(t.prev,t,t.next)===0)){if(xl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function gl(n,e,t,i,s,r,a){if(!n)return;!a&&r&&f2(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?s2(n,i,s,r):i2(n)){e.push(c.i,n.i,l.i),xl(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=r2(Or(n),e),gl(n,e,t,i,s,r,2)):a===2&&a2(n,e,t,i,s,r):gl(Or(n),e,t,i,s,r,1);break}}}function i2(n){const e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Lo(s,o,r,c,a,l,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function s2(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Vt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,f=a.y,p=Math.min(o,c,l),g=Math.min(u,h,f),_=Math.max(o,c,l),v=Math.max(u,h,f),d=fp(p,g,e,t,i),m=fp(_,v,e,t,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=d&&M&&M.z<=m;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=v&&y!==s&&y!==a&&Lo(o,u,c,h,l,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=v&&M!==s&&M!==a&&Lo(o,u,c,h,l,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=v&&y!==s&&y!==a&&Lo(o,u,c,h,l,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=m;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=v&&M!==s&&M!==a&&Lo(o,u,c,h,l,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function r2(n,e){let t=n;do{const i=t.prev,s=t.next.next;!$a(i,s)&&zy(i,t,t.next,s)&&vl(i,s)&&vl(s,i)&&(e.push(i.i,t.i,s.i),xl(t),xl(t.next),t=n=s),t=t.next}while(t!==n);return Or(t)}function a2(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m2(a,o)){let c=Oy(a,o);a=Or(a,a.next),c=Or(c,c.next),gl(a,e,t,i,s,r,0),gl(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function o2(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Uy(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(p2(l))}s.sort(l2);for(let r=0;r<s.length;r++)t=c2(s[r],t);return t}function l2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function c2(n,e){const t=u2(n,e);if(!t)return e;const i=Oy(t,n);return Or(i,i.next),Or(t,t.next)}function u2(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if($a(n,t))return t;do{if($a(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Fy(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);vl(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&h2(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function h2(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function f2(n,e,t,i){let s=n;do s.z===0&&(s.z=fp(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,d2(s)}function d2(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function fp(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function p2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Fy(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Lo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Fy(n,e,t,i,s,r,a,o)}function m2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!g2(n,e)&&(vl(n,e)&&vl(e,n)&&v2(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||$a(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $a(n,e){return n.x===e.x&&n.y===e.y}function zy(n,e,t,i){const s=wc(Vt(n,e,t)),r=wc(Vt(n,e,i)),a=wc(Vt(t,i,n)),o=wc(Vt(t,i,e));return!!(s!==r&&a!==o||s===0&&Sc(n,t,e)||r===0&&Sc(n,i,e)||a===0&&Sc(t,n,i)||o===0&&Sc(t,e,i))}function Sc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wc(n){return n>0?1:n<0?-1:0}function g2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&zy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vl(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function v2(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Oy(n,e){const t=dp(n.i,n.x,n.y),i=dp(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bg(n,e,t,i){const s=dp(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function x2(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class _2{static triangulate(e,t,i=2){return n2(e,t,i)}}class Aa{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Aa.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Gg(e),Hg(i,e);let a=e.length;t.forEach(Gg);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Hg(i,t[c]);const o=_2.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Gg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Hg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Dm extends Dt{constructor(e=new Dy([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:y2;let y,M=!1,E,T,x,w;if(d){y=d.getSpacedPoints(u),M=!0,f=!1;const ie=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(u,ie),T=new G,x=new G,w=new G}f||(v=0,p=0,g=0,_=0);const C=o.extractPoints(l);let A=C.shape;const N=C.holes;if(!Aa.isClockWise(A)){A=A.reverse();for(let ie=0,Se=N.length;ie<Se;ie++){const xe=N[ie];Aa.isClockWise(xe)&&(N[ie]=xe.reverse())}}function q(ie){const xe=10000000000000001e-36;let _e=ie[0];for(let Ee=1;Ee<=ie.length;Ee++){const et=Ee%ie.length,He=ie[et],tt=He.x-_e.x,he=He.y-_e.y,fe=tt*tt+he*he,H=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(_e.x),Math.abs(_e.y)),ze=xe*H*H;if(fe<=ze){ie.splice(et,1),Ee--;continue}_e=He}}q(A),N.forEach(q);const P=N.length,O=A;for(let ie=0;ie<P;ie++){const Se=N[ie];A=A.concat(Se)}function Y(ie,Se,xe){return Se||St("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Se,xe)}const I=A.length;function B(ie,Se,xe){let _e,Ee,et;const He=ie.x-Se.x,tt=ie.y-Se.y,he=xe.x-ie.x,fe=xe.y-ie.y,H=He*He+tt*tt,ze=He*fe-tt*he;if(Math.abs(ze)>Number.EPSILON){const le=Math.sqrt(H),$e=Math.sqrt(he*he+fe*fe),Me=Se.x-tt/le,je=Se.y+He/le,Oe=xe.x-fe/$e,Qe=xe.y+he/$e,U=((Oe-Me)*fe-(Qe-je)*he)/(He*fe-tt*he);_e=Me+He*U-ie.x,Ee=je+tt*U-ie.y;const R=_e*_e+Ee*Ee;if(R<=2)return new ve(_e,Ee);et=Math.sqrt(R/2)}else{let le=!1;He>Number.EPSILON?he>Number.EPSILON&&(le=!0):He<-Number.EPSILON?he<-Number.EPSILON&&(le=!0):Math.sign(tt)===Math.sign(fe)&&(le=!0),le?(_e=-tt,Ee=He,et=Math.sqrt(H)):(_e=He,Ee=tt,et=Math.sqrt(H/2))}return new ve(_e/et,Ee/et)}const L=[];for(let ie=0,Se=O.length,xe=Se-1,_e=ie+1;ie<Se;ie++,xe++,_e++)xe===Se&&(xe=0),_e===Se&&(_e=0),L[ie]=B(O[ie],O[xe],O[_e]);const F=[];let z,K=L.concat();for(let ie=0,Se=P;ie<Se;ie++){const xe=N[ie];z=[];for(let _e=0,Ee=xe.length,et=Ee-1,He=_e+1;_e<Ee;_e++,et++,He++)et===Ee&&(et=0),He===Ee&&(He=0),z[_e]=B(xe[_e],xe[et],xe[He]);F.push(z),K=K.concat(z)}let te;if(v===0)te=Aa.triangulateShape(O,N);else{const ie=[],Se=[];for(let xe=0;xe<v;xe++){const _e=xe/v,Ee=p*Math.cos(_e*Math.PI/2),et=g*Math.sin(_e*Math.PI/2)+_;for(let He=0,tt=O.length;He<tt;He++){const he=Y(O[He],L[He],et);Ie(he.x,he.y,-Ee),_e===0&&ie.push(he)}for(let He=0,tt=P;He<tt;He++){const he=N[He];z=F[He];const fe=[];for(let H=0,ze=he.length;H<ze;H++){const le=Y(he[H],z[H],et);Ie(le.x,le.y,-Ee),_e===0&&fe.push(le)}_e===0&&Se.push(fe)}}te=Aa.triangulateShape(ie,Se)}const X=te.length,j=g+_;for(let ie=0;ie<I;ie++){const Se=f?Y(A[ie],K[ie],j):A[ie];M?(x.copy(E.normals[0]).multiplyScalar(Se.x),T.copy(E.binormals[0]).multiplyScalar(Se.y),w.copy(y[0]).add(x).add(T),Ie(w.x,w.y,w.z)):Ie(Se.x,Se.y,0)}for(let ie=1;ie<=u;ie++)for(let Se=0;Se<I;Se++){const xe=f?Y(A[Se],K[Se],j):A[Se];M?(x.copy(E.normals[ie]).multiplyScalar(xe.x),T.copy(E.binormals[ie]).multiplyScalar(xe.y),w.copy(y[ie]).add(x).add(T),Ie(w.x,w.y,w.z)):Ie(xe.x,xe.y,h/u*ie)}for(let ie=v-1;ie>=0;ie--){const Se=ie/v,xe=p*Math.cos(Se*Math.PI/2),_e=g*Math.sin(Se*Math.PI/2)+_;for(let Ee=0,et=O.length;Ee<et;Ee++){const He=Y(O[Ee],L[Ee],_e);Ie(He.x,He.y,h+xe)}for(let Ee=0,et=N.length;Ee<et;Ee++){const He=N[Ee];z=F[Ee];for(let tt=0,he=He.length;tt<he;tt++){const fe=Y(He[tt],z[tt],_e);M?Ie(fe.x,fe.y+y[u-1].y,y[u-1].x+xe):Ie(fe.x,fe.y,h+xe)}}}oe(),ue();function oe(){const ie=s.length/3;if(f){let Se=0,xe=I*Se;for(let _e=0;_e<X;_e++){const Ee=te[_e];Xe(Ee[2]+xe,Ee[1]+xe,Ee[0]+xe)}Se=u+v*2,xe=I*Se;for(let _e=0;_e<X;_e++){const Ee=te[_e];Xe(Ee[0]+xe,Ee[1]+xe,Ee[2]+xe)}}else{for(let Se=0;Se<X;Se++){const xe=te[Se];Xe(xe[2],xe[1],xe[0])}for(let Se=0;Se<X;Se++){const xe=te[Se];Xe(xe[0]+I*u,xe[1]+I*u,xe[2]+I*u)}}i.addGroup(ie,s.length/3-ie,0)}function ue(){const ie=s.length/3;let Se=0;de(O,Se),Se+=O.length;for(let xe=0,_e=N.length;xe<_e;xe++){const Ee=N[xe];de(Ee,Se),Se+=Ee.length}i.addGroup(ie,s.length/3-ie,1)}function de(ie,Se){let xe=ie.length;for(;--xe>=0;){const _e=xe;let Ee=xe-1;Ee<0&&(Ee=ie.length-1);for(let et=0,He=u+v*2;et<He;et++){const tt=I*et,he=I*(et+1),fe=Se+_e+tt,H=Se+Ee+tt,ze=Se+Ee+he,le=Se+_e+he;Ue(fe,H,ze,le)}}}function Ie(ie,Se,xe){c.push(ie),c.push(Se),c.push(xe)}function Xe(ie,Se,xe){Ke(ie),Ke(Se),Ke(xe);const _e=s.length/3,Ee=m.generateTopUV(i,s,_e-3,_e-2,_e-1);Ze(Ee[0]),Ze(Ee[1]),Ze(Ee[2])}function Ue(ie,Se,xe,_e){Ke(ie),Ke(Se),Ke(_e),Ke(Se),Ke(xe),Ke(_e);const Ee=s.length/3,et=m.generateSideWallUV(i,s,Ee-6,Ee-3,Ee-2,Ee-1);Ze(et[0]),Ze(et[1]),Ze(et[3]),Ze(et[1]),Ze(et[2]),Ze(et[3])}function Ke(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Ze(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return M2(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hp[s.type]().fromJSON(s)),new Dm(i,e.options)}}const y2={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new ve(r,a),new ve(o,c),new ve(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],v=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ve(a,1-c),new ve(l,1-h),new ve(f,1-g),new ve(_,1-d)]:[new ve(o,1-c),new ve(u,1-h),new ve(p,1-g),new ve(v,1-d)]}};function M2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Um extends Lm{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Um(e.radius,e.detail)}}class oh extends Dt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,h=new G,f=new ve,p=new G,g=new G,_=new G;let v=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let m=0;m<=t;m++){const y=i+m*u*s,M=Math.sin(y),E=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*M,h.y=e[T].y,h.z=e[T].x*E,a.push(h.x,h.y,h.z),f.x=m/t,f.y=T/(e.length-1),o.push(f.x,f.y);const x=c[3*T+0]*M,w=c[3*T+1],C=c[3*T+0]*E;l.push(x,w,C)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const M=y+m*e.length,E=M,T=M+e.length,x=M+e.length+1,w=M+1;r.push(E,T,w),r.push(x,w,T)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oh(e.points,e.segments,e.phiStart,e.phiLength)}}class wi extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],g=[],_=[],v=[];for(let d=0;d<u;d++){const m=d*f-a;for(let y=0;y<l;y++){const M=y*h-r;g.push(M,-m,0),_.push(0,0,1),v.push(y/o),v.push(1-d/c)}}for(let d=0;d<c;d++)for(let m=0;m<o;m++){const y=m+l*d,M=m+l*(d+1),E=m+1+l*(d+1),T=m+1+l*d;p.push(y,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tt extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new G,f=new G,p=[],g=[],_=[],v=[];for(let d=0;d<=i;d++){const m=[],y=d/i,M=a+y*o,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E);let x=0;d===0&&a===0?x=.5/t:d===i&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const C=w/t,A=s+C*r;h.x=-T*Math.cos(A),h.y=E,h.z=T*Math.sin(A),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),v.push(C+x,1-y),m.push(l++)}u.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const y=u[d][m+1],M=u[d][m],E=u[d+1][m],T=u[d+1][m+1];(d!==0||a>0)&&p.push(y,M,T),(d!==i-1||c<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ri extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],u=[],h=[],f=new G,p=new G,g=new G;for(let _=0;_<=i;_++){const v=a+_/i*o;for(let d=0;d<=s;d++){const m=d/s*r;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),l.push(p.x,p.y,p.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),h.push(d/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let v=1;v<=s;v++){const d=(s+1)*_+v-1,m=(s+1)*(_-1)+v-1,y=(s+1)*(_-1)+v,M=(s+1)*_+v;c.push(d,m,M),c.push(m,y,M)}this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ka(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Vg(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Vg(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Bn(n){const e={};for(let t=0;t<n.length;t++){const i=Ka(n[t]);for(const s in i)e[s]=i[s]}return e}function Vg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function S2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ky(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const _l={clone:Ka,merge:Bn};var w2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w2,this.fragmentShader=E2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ka(e.uniforms),this.uniformsGroups=S2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class By extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class T2 extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Da('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Da('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class A2 extends qi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wg extends qi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class b2 extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class R2 extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class C2 extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bl extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Gy extends bl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const mf=new _t,Xg=new G,qg=new G;class Fm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Xg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xg),qg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mf,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===pl||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ec=new G,Tc=new rs,Ki=new G;class Hy extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Tc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ec,Tc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Us=new G,Yg=new ve,$g=new ve;class jn extends Hy{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Du*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Du*2*Math.atan(Math.tan(Gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Yg,$g),t.subVectors($g,Yg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class P2 extends Fm{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Du*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class L2 extends bl{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new P2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class I2 extends Fm{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class zm extends bl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new I2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Om extends Hy{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class N2 extends Fm{constructor(){super(new Om(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pp extends bl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new N2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const la=-90,ca=1;class mp extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(la,ca,e,t);s.layers=this.layers,this.add(s);const r=new jn(la,ca,e,t);r.layers=this.layers,this.add(r);const a=new jn(la,ca,e,t);a.layers=this.layers,this.add(a);const o=new jn(la,ca,e,t);o.layers=this.layers,this.add(o);const c=new jn(la,ca,e,t);c.layers=this.layers,this.add(c);const l=new jn(la,ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class D2 extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class U2{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=F2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function F2(){this._document.hidden===!1&&this.reset()}function Kg(n,e,t,i){const s=z2(i);switch(t){case uy:return n*e;case wm:return n*e/s.components*s.byteLength;case Em:return n*e/s.components*s.byteLength;case zr:return n*e*2/s.components*s.byteLength;case Tm:return n*e*2/s.components*s.byteLength;case hy:return n*e*3/s.components*s.byteLength;case es:return n*e*4/s.components*s.byteLength;case Am:return n*e*4/s.components*s.byteLength;case Jc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jc:case eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ud:case zd:return Math.max(n,16)*Math.max(e,8)/4;case Dd:case Fd:return Math.max(n,8)*Math.max(e,8)/2;case Od:case kd:case Gd:case Hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bd:case Ru:case Vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $d:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ep:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case np:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ip:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sp:case rp:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*16;case op:case lp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cu:case cp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z2(n){switch(n){case ui:case ay:return{byteLength:1,components:1};case dl:case oy:case Xn:return{byteLength:2,components:1};case Mm:case Sm:return{byteLength:2,components:4};case ss:case ym:case Gi:return{byteLength:4,components:1};case ly:case cy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dm}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vy(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function O2(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var k2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B2=`#ifdef USE_ALPHAHASH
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
#endif`,G2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X2=`#ifdef USE_AOMAP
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
#endif`,q2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y2=`#ifdef USE_BATCHING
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
#endif`,$2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q2=`#ifdef USE_IRIDESCENCE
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
#endif`,j2=`#ifdef USE_BUMPMAP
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
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lE=`#define PI 3.141592653589793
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
} // validated`,cE=`vec3 transformedNormal = objectNormal;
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
#endif`,uE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pE="gl_FragColor = linearToOutputTexel( gl_FragColor );",mE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gE=`#ifdef USE_ENVMAP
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
#endif`,vE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xE=`#ifdef USE_ENVMAP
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
#endif`,_E=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yE=`#ifdef USE_ENVMAP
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
#endif`,ME=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,EE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TE=`#ifdef USE_GRADIENTMAP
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
}`,AE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,PE=`#ifdef USE_ENVMAP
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
#endif`,LE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,UE=`PhysicalMaterial material;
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
#endif`,FE=`uniform sampler2D dfgLUT;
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
}`,zE=`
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
#endif`,OE=`#if defined( RE_IndirectDiffuse )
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
#endif`,kE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,BE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,GE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$E=`#if defined( USE_POINTS_UV )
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
#endif`,KE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QE=`#if defined( USE_MORPHCOLORS )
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
#endif`,jE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eT=`#ifdef USE_MORPHTARGETS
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
#endif`,tT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oT=`#ifdef USE_NORMALMAP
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
#endif`,lT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_T=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ST=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wT=`float getShadowMask() {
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
}`,ET=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TT=`#ifdef USE_SKINNING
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
#endif`,AT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bT=`#ifdef USE_SKINNING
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
#endif`,RT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,IT=`#ifdef USE_TRANSMISSION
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
#endif`,NT=`#ifdef USE_TRANSMISSION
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const OT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kT=`uniform sampler2D t2D;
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
}`,BT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GT=`uniform float backgroundBlurriness;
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
}`,HT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WT=`#include <common>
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
}`,XT=`#if DEPTH_PACKING == 3200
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
}`,qT=`#define DISTANCE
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
}`,YT=`#define DISTANCE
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
}`,$T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZT=`uniform float scale;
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
}`,JT=`uniform vec3 diffuse;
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
}`,QT=`#include <common>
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
}`,jT=`uniform vec3 diffuse;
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
}`,eA=`#define LAMBERT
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
}`,tA=`#define LAMBERT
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
}`,nA=`#define MATCAP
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
}`,iA=`#define MATCAP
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
}`,sA=`#define NORMAL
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
}`,rA=`#define NORMAL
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
}`,aA=`#define PHONG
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
}`,oA=`#define PHONG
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
}`,lA=`#define STANDARD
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
}`,cA=`#define STANDARD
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
}`,uA=`#define TOON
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
}`,hA=`#define TOON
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
}`,fA=`uniform float size;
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
}`,dA=`uniform vec3 diffuse;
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
}`,pA=`#include <common>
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
}`,mA=`uniform vec3 color;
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
}`,gA=`uniform float rotation;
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
}`,vA=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:k2,alphahash_pars_fragment:B2,alphamap_fragment:G2,alphamap_pars_fragment:H2,alphatest_fragment:V2,alphatest_pars_fragment:W2,aomap_fragment:X2,aomap_pars_fragment:q2,batching_pars_vertex:Y2,batching_vertex:$2,begin_vertex:K2,beginnormal_vertex:Z2,bsdfs:J2,iridescence_fragment:Q2,bumpmap_pars_fragment:j2,clipping_planes_fragment:eE,clipping_planes_pars_fragment:tE,clipping_planes_pars_vertex:nE,clipping_planes_vertex:iE,color_fragment:sE,color_pars_fragment:rE,color_pars_vertex:aE,color_vertex:oE,common:lE,defaultnormal_vertex:cE,displacementmap_pars_vertex:uE,displacementmap_vertex:hE,emissivemap_fragment:fE,emissivemap_pars_fragment:dE,colorspace_fragment:pE,colorspace_pars_fragment:mE,envmap_fragment:gE,envmap_common_pars_fragment:vE,envmap_pars_fragment:xE,envmap_pars_vertex:_E,envmap_physical_pars_fragment:PE,envmap_vertex:yE,fog_vertex:ME,fog_pars_vertex:SE,fog_fragment:wE,fog_pars_fragment:EE,gradientmap_pars_fragment:TE,lightmap_pars_fragment:AE,lights_lambert_fragment:bE,lights_lambert_pars_fragment:RE,lights_pars_begin:CE,lights_toon_fragment:LE,lights_toon_pars_fragment:IE,lights_phong_fragment:NE,lights_phong_pars_fragment:DE,lights_physical_fragment:UE,lights_physical_pars_fragment:FE,lights_fragment_begin:zE,lights_fragment_maps:OE,lights_fragment_end:kE,lightprobes_pars_fragment:BE,logdepthbuf_fragment:GE,logdepthbuf_pars_fragment:HE,logdepthbuf_pars_vertex:VE,logdepthbuf_vertex:WE,map_fragment:XE,map_pars_fragment:qE,map_particle_fragment:YE,map_particle_pars_fragment:$E,metalnessmap_fragment:KE,metalnessmap_pars_fragment:ZE,morphinstance_vertex:JE,morphcolor_vertex:QE,morphnormal_vertex:jE,morphtarget_pars_vertex:eT,morphtarget_vertex:tT,normal_fragment_begin:nT,normal_fragment_maps:iT,normal_pars_fragment:sT,normal_pars_vertex:rT,normal_vertex:aT,normalmap_pars_fragment:oT,clearcoat_normal_fragment_begin:lT,clearcoat_normal_fragment_maps:cT,clearcoat_pars_fragment:uT,iridescence_pars_fragment:hT,opaque_fragment:fT,packing:dT,premultiplied_alpha_fragment:pT,project_vertex:mT,dithering_fragment:gT,dithering_pars_fragment:vT,roughnessmap_fragment:xT,roughnessmap_pars_fragment:_T,shadowmap_pars_fragment:yT,shadowmap_pars_vertex:MT,shadowmap_vertex:ST,shadowmask_pars_fragment:wT,skinbase_vertex:ET,skinning_pars_vertex:TT,skinning_vertex:AT,skinnormal_vertex:bT,specularmap_fragment:RT,specularmap_pars_fragment:CT,tonemapping_fragment:PT,tonemapping_pars_fragment:LT,transmission_fragment:IT,transmission_pars_fragment:NT,uv_pars_fragment:DT,uv_pars_vertex:UT,uv_vertex:FT,worldpos_vertex:zT,background_vert:OT,background_frag:kT,backgroundCube_vert:BT,backgroundCube_frag:GT,cube_vert:HT,cube_frag:VT,depth_vert:WT,depth_frag:XT,distance_vert:qT,distance_frag:YT,equirect_vert:$T,equirect_frag:KT,linedashed_vert:ZT,linedashed_frag:JT,meshbasic_vert:QT,meshbasic_frag:jT,meshlambert_vert:eA,meshlambert_frag:tA,meshmatcap_vert:nA,meshmatcap_frag:iA,meshnormal_vert:sA,meshnormal_frag:rA,meshphong_vert:aA,meshphong_frag:oA,meshphysical_vert:lA,meshphysical_frag:cA,meshtoon_vert:uA,meshtoon_frag:hA,points_vert:fA,points_frag:dA,shadow_vert:pA,shadow_frag:mA,sprite_vert:gA,sprite_frag:vA},Be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Qi={basic:{uniforms:Bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Bn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Bn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Je(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Bn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Bn([Be.points,Be.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Bn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Bn([Be.common,Be.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Bn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Bn([Be.sprite,Be.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Bn([Be.common,Be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Bn([Be.lights,Be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Qi.physical={uniforms:Bn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Ac={r:0,b:0,g:0},xA=new _t,Wy=new ct;Wy.set(-1,0,0,0,1,0,0,0,1);function _A(n,e,t,i,s,r){const a=new Je(0);let o=s===!0?0:1,c,l,u=null,h=0,f=null;function p(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const M=m.backgroundBlurriness>0;y=e.get(y,M)}return y}function g(m){let y=!1;const M=p(m);M===null?v(a,o):M&&M.isColor&&(v(M,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(m,y){const M=p(y);M&&M.isCubeTexture?(l===void 0&&(l=new st(new bt(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ka(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xA.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wy),l.material.toneMapped=vt.getTransfer(M.colorSpace)!==Et,(u!==M||h!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new st(new wi(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ka(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=vt.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function v(m,y){m.getRGB(Ac,ky(n)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,y,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),o=y,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,v(a,o)},render:g,addToRenderList:_,dispose:d}}function yA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(N,k,q,P,O){let Y=!1;const I=h(N,P,q,k);r!==I&&(r=I,l(r.object)),Y=p(N,P,q,O),Y&&g(N,P,q,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(N,k,q,P),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,k,q,P){const O=P.wireframe===!0;let Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);const I=N.isInstancedMesh===!0?N.id:0;let B=Y[I];B===void 0&&(B={},Y[I]=B);let L=B[q.id];L===void 0&&(L={},B[q.id]=L);let F=L[O];return F===void 0&&(F=f(c()),L[O]=F),F}function f(N){const k=[],q=[],P=[];for(let O=0;O<t;O++)k[O]=0,q[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:P,object:N,attributes:{},index:null}}function p(N,k,q,P){const O=r.attributes,Y=k.attributes;let I=0;const B=q.getAttributes();for(const L in B)if(B[L].location>=0){const z=O[L];let K=Y[L];if(K===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;I++}return r.attributesNum!==I||r.index!==P}function g(N,k,q,P){const O={},Y=k.attributes;let I=0;const B=q.getAttributes();for(const L in B)if(B[L].location>=0){let z=Y[L];z===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(z=N.instanceColor));const K={};K.attribute=z,z&&z.data&&(K.data=z.data),O[L]=K,I++}r.attributes=O,r.attributesNum=I,r.index=P}function _(){const N=r.newAttributes;for(let k=0,q=N.length;k<q;k++)N[k]=0}function v(N){d(N,0)}function d(N,k){const q=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;q[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),O[N]!==k&&(n.vertexAttribDivisor(N,k),O[N]=k)}function m(){const N=r.newAttributes,k=r.enabledAttributes;for(let q=0,P=k.length;q<P;q++)k[q]!==N[q]&&(n.disableVertexAttribArray(q),k[q]=0)}function y(N,k,q,P,O,Y,I){I===!0?n.vertexAttribIPointer(N,k,q,O,Y):n.vertexAttribPointer(N,k,q,P,O,Y)}function M(N,k,q,P){_();const O=P.attributes,Y=q.getAttributes(),I=k.defaultAttributeValues;for(const B in Y){const L=Y[B];if(L.location>=0){let F=O[B];if(F===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),F!==void 0){const z=F.normalized,K=F.itemSize,te=e.get(F);if(te===void 0)continue;const X=te.buffer,j=te.type,oe=te.bytesPerElement,ue=j===n.INT||j===n.UNSIGNED_INT||F.gpuType===ym;if(F.isInterleavedBufferAttribute){const de=F.data,Ie=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Xe=F.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ue=0;Ue<L.locationSize;Ue++)d(L.location+Ue,de.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ue=0;Ue<L.locationSize;Ue++)v(L.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Ue=0;Ue<L.locationSize;Ue++)y(L.location+Ue,K/L.locationSize,j,z,Ie*oe,(Xe+K/L.locationSize*Ue)*oe,ue)}else{if(F.isInstancedBufferAttribute){for(let de=0;de<L.locationSize;de++)d(L.location+de,F.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let de=0;de<L.locationSize;de++)v(L.location+de);n.bindBuffer(n.ARRAY_BUFFER,X);for(let de=0;de<L.locationSize;de++)y(L.location+de,K/L.locationSize,j,z,K*oe,K/L.locationSize*de*oe,ue)}}else if(I!==void 0){const z=I[B];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(L.location,z);break;case 3:n.vertexAttrib3fv(L.location,z);break;case 4:n.vertexAttrib4fv(L.location,z);break;default:n.vertexAttrib1fv(L.location,z)}}}}m()}function E(){C();for(const N in i){const k=i[N];for(const q in k){const P=k[q];for(const O in P){const Y=P[O];for(const I in Y)u(Y[I].object),delete Y[I];delete P[O]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;const k=i[N.id];for(const q in k){const P=k[q];for(const O in P){const Y=P[O];for(const I in Y)u(Y[I].object),delete Y[I];delete P[O]}}delete i[N.id]}function x(N){for(const k in i){const q=i[k];for(const P in q){const O=q[P];if(O[N.id]===void 0)continue;const Y=O[N.id];for(const I in Y)u(Y[I].object),delete Y[I];delete O[N.id]}}}function w(N){for(const k in i){const q=i[k],P=N.isInstancedMesh===!0?N.id:0,O=q[P];if(O!==void 0){for(const Y in O){const I=O[Y];for(const B in I)u(I[B].object),delete I[B];delete O[Y]}delete q[P],Object.keys(q).length===0&&delete i[k]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:m}}function MA(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function SA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==es&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const w=x===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ui&&x!==Gi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(rt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:T}}function wA(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ks,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!v)r?u(null):l();else{const m=r?0:i,y=m*4;let M=d.clippingState||null;c.value=M,M=u(g,f,y,p);for(let E=0;E!==y;++E)M[E]=t[E];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){const _=h!==null?h.length:0;let v=null;if(_!==0){if(v=c.value,g!==!0||v===null){const d=p+_*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,M=p;y!==_;++y,M+=4)a.copy(h[y]).applyMatrix4(m,o),a.normal.toArray(v,M),v[M+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}class km extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new by(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ka(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Rr});r.uniforms.tEquirect.value=t;const a=new st(s,r),o=t.minFilter;return t.minFilter===Xs&&(t.minFilter=ti),new mp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Zg=256,EA=3,TA=20,Xy=256,qy=16,AA=3,bA=new G,RA=new Je;class yl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mp(1,10,null),this._boxMesh=new st(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=bA}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(RA));const v=new mp(i,s,u);return v.position.copy(o),v.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zg,gw(e))}_fromTexture(e,t){e.mapping===Va||e.mapping===fl?this._setSize(e.image.length===0?Zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Jg(e,!1,!1),i=Math.log2(e)-EA;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Va||e.mapping===fl?(this._cubemapMaterial===null&&(this._cubemapMaterial=jg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=CA(),this._integrationMaterial=PA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qy);for(let a=0;a<=i;a++){const o=yl.lodToRoughness(a,i);if(a>i-AA)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Xy*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LA());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Jg(n,e,t){return new km(n,{minFilter:Xs,generateMipmaps:e,type:Xn,colorSpace:Pu,depthBuffer:t})}function Rl(n,e,t){return new Ln({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Sn,blending:Rr,depthTest:!1,depthWrite:!1})}function CA(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xy}u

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
	`)}function PA(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qy}},`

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
	`)}function LA(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${TA}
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
	`)}function Qg(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jg(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function IA(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===zh||p===Oh)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const _=new km(g.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===zh||p===Oh,_=p===Va||p===fl;if(g||_){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new yl(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const m=f.image;return g&&m&&m.height>0||_&&m&&c(m)?(i===null&&(i=new yl(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function o(f,p){return p===zh?f.mapping=Va:p===Oh&&(f.mapping=fl),f}function c(f){let p=0;const g=6;for(let _=0;_<g;_++)f[_]!==void 0&&p++;return p===g}function l(f){const p=f.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function NA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Da("WebGLRenderer: "+i+" extension not supported."),s}}}function DA(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){const _=g.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function h(g){const _=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const m=_!==null?_.array.length:v.array.length/3-1,y=v.count>=65535?wy:Sy,M=new y(Math.ceil(m/3)*6,1),E=M.array;if(_!==null){const x=_.array;d=_.version;for(let w=0,C=0;w<m;w+=3){const A=x[w+0],N=x[w+1],k=x[w+2];E[C++]=A,E[C++]=N,E[C++]=N,E[C++]=k,E[C++]=k,E[C++]=A}}else{d=v.version;for(let x=0,w=0;x<m;x+=3){const C=x+0,A=x+1,N=x+2;E[w++]=C,E[w++]=A,E[w++]=A,E[w++]=N,E[w++]=N,E[w++]=C}}M.version=d;const T=r.get(g);T&&e.remove(T),r.set(g,M)}function f(g){const _=r.get(g);if(_){const v=g.index;v!==null&&_.version<v.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function UA(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let _=0;for(let v=0;v<p;v++)_+=f[v];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function FA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:St("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zA(n,e,t){const i=new WeakMap,s=new Ht;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let A=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var p=A;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),v===!0&&(M=3);let E=o.attributes.position.count*M,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*T*4*h),w=new _y(x,E,T,h);w.type=Gi,w.needsUpdate=!0;const C=M*4;for(let N=0;N<h;N++){const k=d[N],q=m[N],P=y[N],O=E*T*4*N;for(let Y=0;Y<k.count;Y++){const I=Y*C;g===!0&&(s.fromBufferAttribute(k,Y),x[O+I+0]=s.x,x[O+I+1]=s.y,x[O+I+2]=s.z,x[O+I+3]=0),_===!0&&(s.fromBufferAttribute(q,Y),x[O+I+4]=s.x,x[O+I+5]=s.y,x[O+I+6]=s.z,x[O+I+7]=0),v===!0&&(s.fromBufferAttribute(P,Y),x[O+I+8]=s.x,x[O+I+9]=s.y,x[O+I+10]=s.z,x[O+I+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new ve(E,T)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function OA(n,e,t,i,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const kA={[pm]:"LINEAR_TONE_MAPPING",[mm]:"REINHARD_TONE_MAPPING",[gm]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[xm]:"AGX_TONE_MAPPING",[_m]:"NEUTRAL_TONE_MAPPING",[vm]:"CUSTOM_TONE_MAPPING"};function BA(n,e,t,i,s,r){const a=new qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new Dt;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));const h=new By({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new st(u,h),p=new Om(-1,1,1,-1,0,1);let g=null,_=null,v=!1,d,m=null,y=[],M=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let x=0;x<y.length;x++){const w=y[x];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const T=a.width,x=a.height;y.length>0&&o===null&&(o=new qn(T,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),c=new qn(T,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&y.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ya(T,x),r===!0&&(l.format=qs,l.type=Xa)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<y.length;C++){const A=y[C];A.setSize&&A.setSize(T,x),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(E,T){if(v||E.toneMapping===ys&&y.length===0)return!1;if(m=T,T!==null){const x=T.width,w=T.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&E.setRenderTarget(a),d=E.toneMapping,E.toneMapping=ys,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=d,v=!0;let x=a,w=o;for(let C=0;C<y.length;C++){const A=y[C];A.enabled!==!1&&(A.render(E,w,x,T),A.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,h.defines={},vt.getTransfer(g)===Et&&(h.defines.SRGB_TRANSFER="");const C=kA[_];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(m),E.render(f,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Yy=new In,$y=new Ya(1,1),Ky=new Ry(1),Zy=new _y,Jy=new Sw,Qy=new by,ev=[],tv=[],nv=new Float32Array(16),iv=new Float32Array(9),sv=new Float32Array(4);function to(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ev[s];if(r===void 0&&(r=new Float32Array(s),ev[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lh(n,e){let t=tv[e];t===void 0&&(t=new Int32Array(e),tv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function HA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function VA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function WA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function XA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;sv.set(i),n.uniformMatrix2fv(this.addr,!1,sv),on(t,i)}}function qA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;iv.set(i),n.uniformMatrix3fv(this.addr,!1,iv),on(t,i)}}function YA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;nv.set(i),n.uniformMatrix4fv(this.addr,!1,nv),on(t,i)}}function $A(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function KA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function ZA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function JA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function QA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function e3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function t3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function ch(n){return n.version===0&&(n.compareFunction=py,n.needsUpdate=!0),n}function n3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ch($y):r=Yy,t.setTexture2D(e||r,s)}function i3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jy,s)}function s3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ch(Ky):r=Qy,t.setTextureCube(e||r,s)}function r3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zy,s)}function a3(n){switch(n){case 5126:return GA;case 35664:return HA;case 35665:return VA;case 35666:return WA;case 35674:return XA;case 35675:return qA;case 35676:return YA;case 5124:case 35670:return $A;case 35667:case 35671:return KA;case 35668:case 35672:return ZA;case 35669:case 35673:return JA;case 5125:return QA;case 36294:return jA;case 36295:return e3;case 36296:return t3;case 35678:case 36198:case 36298:case 36306:case 35682:return n3;case 35679:case 36299:case 36307:return i3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return r3}}function o3(n,e){n.uniform1fv(this.addr,e)}function l3(n,e){const t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function c3(n,e){const t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function u3(n,e){const t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function h3(n,e){const t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function f3(n,e){const t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d3(n,e){const t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function p3(n,e){n.uniform1iv(this.addr,e)}function m3(n,e){n.uniform2iv(this.addr,e)}function g3(n,e){n.uniform3iv(this.addr,e)}function v3(n,e){n.uniform4iv(this.addr,e)}function x3(n,e){n.uniform1uiv(this.addr,e)}function _3(n,e){n.uniform2uiv(this.addr,e)}function y3(n,e){n.uniform3uiv(this.addr,e)}function M3(n,e){n.uniform4uiv(this.addr,e)}function S3(n,e,t){const i=this.cache,s=e.length,r=lh(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ch($y):a=Yy;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function w3(n,e,t){const i=this.cache,s=e.length,r=lh(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jy,r[a])}function E3(n,e,t){const i=this.cache,s=e.length,r=lh(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ch(Ky):a=Qy;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function T3(n,e,t){const i=this.cache,s=e.length,r=lh(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zy,r[a])}function A3(n){switch(n){case 5126:return o3;case 35664:return l3;case 35665:return c3;case 35666:return u3;case 35674:return h3;case 35675:return f3;case 35676:return d3;case 5124:case 35670:return p3;case 35667:case 35671:return m3;case 35668:case 35672:return g3;case 35669:case 35673:return v3;case 5125:return x3;case 36294:return _3;case 36295:return y3;case 36296:return M3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return w3;case 35680:case 36300:case 36308:case 36293:return E3;case 36289:case 36303:case 36311:case 36292:return T3}}class b3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=a3(t.type)}}class R3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A3(t.type)}}class C3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const gf=/(\w+)(\])?(\[|\.)?/g;function rv(n,e){n.seq.push(e),n.map[e.id]=e}function P3(n,e,t){const i=n.name,s=i.length;for(gf.lastIndex=0;;){const r=gf.exec(i),a=gf.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rv(t,l===void 0?new b3(o,n,e):new R3(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new C3(o),rv(t,h)),t=h}}}class tu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);P3(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function av(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const L3=37297;let I3=0;function N3(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ov=new ct;function D3(n){vt._getMatrix(ov,vt.workingColorSpace,n);const e=`mat3( ${ov.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Lu:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N3(n.getShaderSource(e),o)}else return r}function U3(n,e){const t=D3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F3={[pm]:"Linear",[mm]:"Reinhard",[gm]:"Cineon",[sh]:"ACESFilmic",[xm]:"AgX",[_m]:"Neutral",[vm]:"Custom"};function z3(n,e){const t=F3[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bc=new G;function O3(){vt.getLuminanceCoefficients(bc);const n=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function B3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Io(n){return n!==""}function cv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H3=/^[ \t]*#include +<([\w\d./]+)>/gm;function gp(n){return n.replace(H3,V3)}function V3(n,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gp(t)}const W3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(n){return n.replace(W3,X3)}function X3(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const q3={[Zc]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function Y3(n){return q3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $3={[fl]:"ENVMAP_MODE_REFRACTION"};function K3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Z3={[ih]:"ENVMAP_BLENDING_MULTIPLY",[ew]:"ENVMAP_BLENDING_MIX",[tw]:"ENVMAP_BLENDING_ADD"};function J3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z3[n.combine]||"ENVMAP_BLENDING_NONE"}function Q3(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Y3(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=K3(t),h=J3(t),f=k3(t),p=B3(r),g=s.createProgram();let _,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),v.length>0&&(v+=`
`)):(_=[fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),v=[fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?ft.tonemapping_pars_fragment:"",t.toneMapping!==ys?z3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,U3("linearToOutputTexel",t.outputColorSpace),O3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=gp(a),a=cv(a,t),a=uv(a,t),o=gp(o),o=cv(o,t),o=uv(o,t),a=hv(a),o=hv(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===ag?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ag?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+_+a,y=d+v+o,M=av(s,s.VERTEX_SHADER,m),E=av(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(E)||"",P=N.trim(),O=k.trim(),Y=q.trim();let I=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,E);else{const L=lv(s,M,"vertex"),F=lv(s,E,"fragment");St("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+L+`
`+F)}else P!==""?rt("WebGLProgram: Program Info Log:",P):(O===""||Y==="")&&(B=!1);B&&(A.diagnostics={runnable:I,programLog:P,vertexShader:{log:O,prefix:_},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(M),s.deleteShader(E),x=new tu(s,g),w=G3(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,L3)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let j3=0;class eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new tb(e),t.set(e,i)),i}}class tb{constructor(e){this.id=j3++,this.code=e,this.usedTimes=0}}function nb(n){return n===zr||n===Ru||n===Cu}function ib(n,e,t,i,s,r){const a=new yy,o=new eb,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,C,A,N,k){const q=A.fog,P=N.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||O,Y),B=f[x.type];let L=i.precision;x.precision!==null&&(L=i.getMaxPrecision(x.precision),L!==x.precision&&rt("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));const F=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,z=F!==void 0?F.length:0;let K=0;P.morphAttributes.position!==void 0&&(K=1),P.morphAttributes.normal!==void 0&&(K=2),P.morphAttributes.color!==void 0&&(K=3);let te,X,j,oe;if(B){const Re=Qi[B];te=Re.vertexShader,X=Re.fragmentShader}else{te=x.vertexShader,X=x.fragmentShader;const Re=o.getVertexShaderStage(x),ut=o.getFragmentShaderStage(x);o.update(x,Re,ut),j=Re.id,oe=ut.id}const ue=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,Xe=N.isBatchedMesh===!0,Ue=!!x.map,Ke=!!x.matcap,Ze=!!I,ie=Ze&&I.isPMREMTexture===!0,Se=!!x.aoMap,xe=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,et=!!x.displacementMap,He=!!x.emissiveMap,tt=!!x.metalnessMap,he=!!x.roughnessMap,fe=x.anisotropy>0,H=x.clearcoat>0,ze=x.diffuseRoughness>0,le=x.dispersion>0,$e=x.retroreflectivity>0,Me=x.iridescence>0,je=x.sheen>0,Oe=x.transmission>0,Qe=fe&&!!x.anisotropyMap,U=H&&!!x.clearcoatMap,R=H&&!!x.clearcoatNormalMap,Q=H&&!!x.clearcoatRoughnessMap,me=ze&&!!x.diffuseRoughnessMap,ae=Me&&!!x.iridescenceMap,Ae=Me&&!!x.iridescenceThicknessMap,Ce=je&&!!x.sheenColorMap,re=je&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Te=!!x.specularColorMap,V=!!x.specularIntensityMap,se=Oe&&!!x.transmissionMap,ne=Oe&&!!x.thicknessMap,be=!!x.gradientMap,Pe=!!x.alphaMap,b=x.alphaTest>0,ee=!!x.alphaHash,pe=!!x.extensions;let J=ys;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(J=n.toneMapping);const we=ie?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ve={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:X,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:Xe,batchingColor:Xe&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:Ke,envMap:Ze,envMapMode:Ze&&I.mapping,envMapPMREM:ie,envMapMaxLod:ie?we.length-1:null,envMapSize:ie?we[0].width:null,aoMap:Se,lightMap:xe,bumpMap:_e,normalMap:Ee,displacementMap:et,emissiveMap:He,normalMapObjectSpace:Ee&&x.normalMapType===sw,normalMapTangentSpace:Ee&&x.normalMapType===qa,packedNormalMap:Ee&&x.normalMapType===qa&&nb(x.normalMap.format),metalnessMap:tt,roughnessMap:he,anisotropy:fe,anisotropyMap:Qe,clearcoat:H,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:Q,diffuseRoughness:ze,diffuseRoughnessMap:me,dispersion:le,retroreflection:$e,iridescence:Me,iridescenceMap:ae,iridescenceThicknessMap:Ae,sheen:je,sheenColorMap:Ce,sheenRoughnessMap:re,specularMap:ce,specularColorMap:Te,specularIntensityMap:V,transmission:Oe,transmissionMap:se,thicknessMap:ne,gradientMap:be,opaque:x.transparent===!1&&x.blending===Wo&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:b,alphaHash:ee,combine:x.combine,mapUv:Ue&&p(x.map.channel),aoMapUv:Se&&p(x.aoMap.channel),lightMapUv:xe&&p(x.lightMap.channel),bumpMapUv:_e&&p(x.bumpMap.channel),normalMapUv:Ee&&p(x.normalMap.channel),displacementMapUv:et&&p(x.displacementMap.channel),emissiveMapUv:He&&p(x.emissiveMap.channel),metalnessMapUv:tt&&p(x.metalnessMap.channel),roughnessMapUv:he&&p(x.roughnessMap.channel),anisotropyMapUv:Qe&&p(x.anisotropyMap.channel),clearcoatMapUv:U&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(x.sheenRoughnessMap.channel),specularMapUv:ce&&p(x.specularMap.channel),specularColorMapUv:Te&&p(x.specularColorMap.channel),specularIntensityMapUv:V&&p(x.specularIntensityMap.channel),transmissionMapUv:se&&p(x.transmissionMap.channel),thicknessMapUv:ne&&p(x.thicknessMap.channel),alphaMapUv:Pe&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ee||fe),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ue||Pe),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:K,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function _(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(v(w,x),d(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function m(x){const w=f[x.type];let C;if(w){const A=Qi[w];C=_l.clone(A.uniforms)}else C=x.uniforms;return C}function y(x,w){let C=u.get(w);return C!==void 0?++C.usedTimes:(C=new Q3(n,w,x,s),l.push(C),u.set(w,C)),C}function M(x){if(--x.usedTimes===0){const w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:m,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:T}}function sb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function rb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pv(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,_,v,d){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:v,group:d},n[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=g,m.materialVariant=a(f),m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=v,m.group=d),e++,m}function c(f,p,g,_,v,d,m){m.reversedDepth===!0&&(v=-v);const y=o(f,p,g,_,v,d);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function l(f,p,g,_,v,d){const m=o(f,p,g,_,v,d);g.transmission>0?i.unshift(m):g.transparent===!0?s.unshift(m):t.unshift(m)}function u(f,p){t.length>1&&t.sort(f||rb),i.length>1&&i.sort(p||dv),s.length>1&&s.sort(p||dv)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function ab(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new pv,n.set(i,[a])):s>=r.length?(a=new pv,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ob(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Je};break;case"SpotLight":t={position:new G,direction:new G,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function lb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let cb=0;function ub(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hb(n){const e=new ob,t=lb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);const s=new G,r=new _t,a=new _t;function o(l){let u=0,h=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,g=0,_=0,v=0,d=0,m=0,y=0,M=0,E=0,T=0,x=0,w=0,C=0,A=0;l.sort(ub);for(let k=0,q=l.length;k<q;k++){const P=l[k],O=P.color,Y=P.intensity,I=P.distance;let B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zr?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=O.r*Y,h+=O.g*Y,f+=O.b*Y;else if(P.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(P.sh.coefficients[L],Y);A++}else if(P.isSunLight){const L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,z=t.get(P);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=B;const K=F.getViewportCount();for(let te=0;te<K;te++)i.sunShadowMatrix[_+te]=F.getMatrix(te),i.sunShadowCascade[_+te]=F._cascadeData[te];_+=K,g++}i.sun[p]=L,p++}else if(P.isDirectionalLight){const L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,z=t.get(P);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.directionalShadow[v]=z,i.directionalShadowMap[v]=B,i.directionalShadowMatrix[v]=P.shadow.matrix,E++}i.directional[v]=L,v++}else if(P.isSpotLight){const L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(O).multiplyScalar(Y),L.distance=I,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,i.spot[m]=L;const F=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,F.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[m]=F.matrix,P.castShadow){const z=t.get(P);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.spotShadow[m]=z,i.spotShadowMap[m]=B,x++}m++}else if(P.isRectAreaLight){const L=e.get(P);L.color.copy(O).multiplyScalar(Y),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=L,y++}else if(P.isPointLight){const L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){const F=P.shadow,z=t.get(P);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,i.pointShadow[d]=z,i.pointShadowMap[d]=B,i.pointShadowMatrix[d]=P.shadow.matrix,T++}i.point[d]=L,d++}else if(P.isHemisphereLight){const L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(Y),L.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[M]=L,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const N=i.hash;(N.sunLength!==p||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==m||N.rectAreaLength!==y||N.hemiLength!==M||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==w||N.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=d,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,N.sunLength=p,N.directionalLength=v,N.pointLength=d,N.spotLength=m,N.rectAreaLength=y,N.hemiLength=M,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=w,N.numLightProbes=A,i.version=cb++)}function c(l,u){let h=0,f=0,p=0,g=0,_=0,v=0;const d=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const M=l[m];if(M.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),f++}else if(M.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),v++}}}return{setup:o,setupView:c,state:i}}function mv(n){const e=new hb(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function fb(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new mv(n),e.set(s,[o])):r>=a.length?(o=new mv(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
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
}`,mb=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],gb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],gv=new _t,So=new G,vf=new G;function vb(n,e,t){let i=new ml;const s=new ve,r=new ve,a=new Ht,o=new R2,c=new C2,l={},u=t.maxTextureSize,h={[Fr]:Sn,[Sn]:Fr,[_n]:_n},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:db,fragmentShader:pb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Dt;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let d=this.type;this.render=function(T,x,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===ny&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zc);const C=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Rr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=d!==this.type;q&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=T.length;P<O;P++){const Y=T[P],I=Y.shadow;if(I===void 0){rt("WebGLShadowMap:",Y,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const B=I.getFrameExtents();s.multiply(B),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,I.mapSize.y=r.y));const L=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=L,I.map===null||q===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Po){if(Y.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new qn(s.x,s.y,{format:zr,type:Xn,minFilter:ti,magFilter:ti,generateMipmaps:!1}),I.map.texture.name=Y.name+".shadowMap",I.map.depthTexture=new Ya(s.x,s.y,Gi),I.map.depthTexture.name=Y.name+".shadowMapDepth",I.map.depthTexture.format=ir,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=yn,I.map.depthTexture.magFilter=yn}else Y.isPointLight?(I.map=new km(s.x),I.map.depthTexture=new Ry(s.x,ss)):(I.map=new qn(s.x,s.y),I.map.depthTexture=new Ya(s.x,s.y,ss)),I.map.depthTexture.name=Y.name+".shadowMap",I.map.depthTexture.format=ir,this.type===Zc?(I.map.depthTexture.compareFunction=L?dy:fy,I.map.depthTexture.minFilter=ti,I.map.depthTexture.magFilter=ti):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=yn,I.map.depthTexture.magFilter=yn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);const F=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();Y.isPointLight!==!0&&I.updateMatrices(Y,w);const z=I.camera.layers.mask&4294967294?I.camera.layers:w.layers;for(let K=0;K<F;K++){const te=I.getCamera(K);if(Y.isPointLight){const X=I.camera,j=I.matrix,oe=Y.distance||X.far;oe!==X.far&&(X.far=oe,X.updateProjectionMatrix()),So.setFromMatrixPosition(Y.matrixWorld),X.position.copy(So),vf.copy(X.position),vf.add(mb[K]),X.up.copy(gb[K]),X.lookAt(vf),X.updateMatrixWorld(),j.makeTranslation(-So.x,-So.y,-So.z),gv.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I._frustum.setFromProjectionMatrix(gv,X.coordinateSystem,X.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,K),n.clear();else{K===0&&(n.setRenderTarget(I.map),n.clear());const X=I.getViewport(K);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),k.viewport(a)}i=I.getFrustum(K),M(x,w,te,Y,z,this.type)}I.isPointLightShadow!==!0&&this.type===Po&&m(I,w),I.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(C,A,N)};function m(T,x){const w=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new qn(s.x,s.y,{format:zr,type:Xn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,w,p,_,null)}function y(T,x,w,C){let A=null;const N=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)A=N;else if(A=w.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const k=A.uuid,q=x.uuid;let P=l[k];P===void 0&&(P={},l[k]=P);let O=P[q];O===void 0&&(O=A.clone(),P[q]=O,x.addEventListener("dispose",E)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Po?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const k=n.properties.get(A);k.light=w}return A}function M(T,x,w,C,A,N){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Po)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const P=e.update(T),O=T.material;if(Array.isArray(O)){const Y=P.groups;for(let I=0,B=Y.length;I<B;I++){const L=Y[I],F=O[L.materialIndex];if(F&&F.visible){const z=y(T,F,C,N);T.onBeforeShadow(n,T,x,w,P,z,L),n.renderBufferDirect(w,null,P,z,T,L),T.onAfterShadow(n,T,x,w,P,z,L)}}}else if(O.visible){const Y=y(T,O,C,N);T.onBeforeShadow(n,T,x,w,P,Y,null),n.renderBufferDirect(w,null,P,Y,T,null),T.onAfterShadow(n,T,x,w,P,Y,null)}}const q=T.children;for(let P=0,O=q.length;P<O;P++)M(q[P],x,w,C,A,N)}function E(T){T.target.removeEventListener("dispose",E);for(const w in l){const C=l[w],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function xb(n,e){function t(){let V=!1;const se=new Ht;let ne=null;const be=new Ht(0,0,0,0);return{setMask:function(Pe){ne!==Pe&&!V&&(n.colorMask(Pe,Pe,Pe,Pe),ne=Pe)},setLocked:function(Pe){V=Pe},setClear:function(Pe,b,ee,pe,J){J===!0&&(Pe*=pe,b*=pe,ee*=pe),se.set(Pe,b,ee,pe),be.equals(se)===!1&&(n.clearColor(Pe,b,ee,pe),be.copy(se))},reset:function(){V=!1,ne=null,be.set(-1,0,0,0)}}}function i(){let V=!1,se=!1,ne=null,be=null,Pe=null;return{setReversed:function(b){if(se!==b){const ee=e.get("EXT_clip_control");b?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),se=b;const pe=Pe;Pe=null,this.setClear(pe)}},getReversed:function(){return se},setTest:function(b){b?de(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(b){ne!==b&&!V&&(n.depthMask(b),ne=b)},setFunc:function(b){if(se&&(b=pw[b]),be!==b){switch(b){case Ad:n.depthFunc(n.NEVER);break;case bd:n.depthFunc(n.ALWAYS);break;case Rd:n.depthFunc(n.LESS);break;case hl:n.depthFunc(n.LEQUAL);break;case Cd:n.depthFunc(n.EQUAL);break;case Pd:n.depthFunc(n.GEQUAL);break;case Ld:n.depthFunc(n.GREATER);break;case Id:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=b}},setLocked:function(b){V=b},setClear:function(b){Pe!==b&&(Pe=b,se&&(b=1-b),n.clearDepth(b))},reset:function(){V=!1,ne=null,be=null,Pe=null,se=!1}}}function s(){let V=!1,se=null,ne=null,be=null,Pe=null,b=null,ee=null,pe=null,J=null;return{setTest:function(we){V||(we?de(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(we){se!==we&&!V&&(n.stencilMask(we),se=we)},setFunc:function(we,Ve,Re){(ne!==we||be!==Ve||Pe!==Re)&&(n.stencilFunc(we,Ve,Re),ne=we,be=Ve,Pe=Re)},setOp:function(we,Ve,Re){(b!==we||ee!==Ve||pe!==Re)&&(n.stencilOp(we,Ve,Re),b=we,ee=Ve,pe=Re)},setLocked:function(we){V=we},setClear:function(we){J!==we&&(n.clearStencil(we),J=we)},reset:function(){V=!1,se=null,ne=null,be=null,Pe=null,b=null,ee=null,pe=null,J=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let u={},h={},f={},p=new WeakMap,g=[],_=null,v=!1,d=null,m=null,y=null,M=null,E=null,T=null,x=null,w=new Je(0,0,0),C=0,A=!1,N=null,k=null,q=null,P=null,O=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,B=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(L)[1]),I=B>=1):L.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),I=B>=2);let F=null,z={};const K=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),X=new Ht().fromArray(K),j=new Ht().fromArray(te);function oe(V,se,ne,be){const Pe=new Uint8Array(4),b=n.createTexture();n.bindTexture(V,b),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<ne;ee++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(se+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return b}const ue={};ue[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(hl),_e(!1),Ee(ig),de(n.CULL_FACE),Se(Rr);function de(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function Ie(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function Xe(V,se){return f[V]!==se?(n.bindFramebuffer(V,se),f[V]=se,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Ue(V,se){let ne=g,be=!1;if(V){ne=p.get(se),ne===void 0&&(ne=[],p.set(se,ne));const Pe=V.textures;if(ne.length!==Pe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let b=0,ee=Pe.length;b<ee;b++)ne[b]=n.COLOR_ATTACHMENT0+b;ne.length=Pe.length,be=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,be=!0);be&&n.drawBuffers(ne)}function Ke(V){return _!==V?(n.useProgram(V),_=V,!0):!1}const Ze={[fa]:n.FUNC_ADD,[zS]:n.FUNC_SUBTRACT,[OS]:n.FUNC_REVERSE_SUBTRACT};Ze[kS]=n.MIN,Ze[BS]=n.MAX;const ie={[GS]:n.ZERO,[HS]:n.ONE,[VS]:n.SRC_COLOR,[iy]:n.SRC_ALPHA,[KS]:n.SRC_ALPHA_SATURATE,[YS]:n.DST_COLOR,[XS]:n.DST_ALPHA,[WS]:n.ONE_MINUS_SRC_COLOR,[sy]:n.ONE_MINUS_SRC_ALPHA,[$S]:n.ONE_MINUS_DST_COLOR,[qS]:n.ONE_MINUS_DST_ALPHA,[ZS]:n.CONSTANT_COLOR,[JS]:n.ONE_MINUS_CONSTANT_COLOR,[QS]:n.CONSTANT_ALPHA,[jS]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(V,se,ne,be,Pe,b,ee,pe,J,we){if(V===Rr){v===!0&&(Ie(n.BLEND),v=!1);return}if(v===!1&&(de(n.BLEND),v=!0),V!==FS){if(V!==d||we!==A){if((m!==fa||E!==fa)&&(n.blendEquation(n.FUNC_ADD),m=fa,E=fa),we)switch(V){case Wo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jt:n.blendFunc(n.ONE,n.ONE);break;case sg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:St("WebGLState: Invalid blending: ",V);break}else switch(V){case Wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sg:St("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rg:St("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:St("WebGLState: Invalid blending: ",V);break}y=null,M=null,T=null,x=null,w.set(0,0,0),C=0,d=V,A=we}return}Pe=Pe||se,b=b||ne,ee=ee||be,(se!==m||Pe!==E)&&(n.blendEquationSeparate(Ze[se],Ze[Pe]),m=se,E=Pe),(ne!==y||be!==M||b!==T||ee!==x)&&(n.blendFuncSeparate(ie[ne],ie[be],ie[b],ie[ee]),y=ne,M=be,T=b,x=ee),(pe.equals(w)===!1||J!==C)&&(n.blendColor(pe.r,pe.g,pe.b,J),w.copy(pe),C=J),d=V,A=!1}function xe(V,se){V.side===_n?Ie(n.CULL_FACE):de(n.CULL_FACE);let ne=V.side===Sn;se&&(ne=!ne),_e(ne),V.blending===Wo&&V.transparent===!1?Se(Rr):Se(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const be=V.stencilWrite;o.setTest(be),be&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),He(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(V){N!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),N=V)}function Ee(V){V!==DS?(de(n.CULL_FACE),V!==k&&(V===ig?n.cullFace(n.BACK):V===US?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),k=V}function et(V){V!==q&&(I&&n.lineWidth(V),q=V)}function He(V,se,ne){V?(de(n.POLYGON_OFFSET_FILL),(P!==se||O!==ne)&&(P=se,O=ne,a.getReversed()&&(se=-se,ne=-ne),n.polygonOffset(se,ne))):Ie(n.POLYGON_OFFSET_FILL)}function tt(V){V?de(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function he(V){V===void 0&&(V=n.TEXTURE0+Y-1),F!==V&&(n.activeTexture(V),F=V)}function fe(V,se,ne){ne===void 0&&(F===null?ne=n.TEXTURE0+Y-1:ne=F);let be=z[ne];be===void 0&&(be={type:void 0,texture:void 0},z[ne]=be),(be.type!==V||be.texture!==se)&&(F!==ne&&(n.activeTexture(ne),F=ne),n.bindTexture(V,se||ue[V]),be.type=V,be.texture=se)}function H(){const V=z[F];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(V){St("WebGLState:",V)}}function le(){try{n.compressedTexImage3D(...arguments)}catch(V){St("WebGLState:",V)}}function $e(){try{n.texSubImage2D(...arguments)}catch(V){St("WebGLState:",V)}}function Me(){try{n.texSubImage3D(...arguments)}catch(V){St("WebGLState:",V)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(V){St("WebGLState:",V)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(V){St("WebGLState:",V)}}function Qe(){try{n.texStorage2D(...arguments)}catch(V){St("WebGLState:",V)}}function U(){try{n.texStorage3D(...arguments)}catch(V){St("WebGLState:",V)}}function R(){try{n.texImage2D(...arguments)}catch(V){St("WebGLState:",V)}}function Q(){try{n.texImage3D(...arguments)}catch(V){St("WebGLState:",V)}}function me(V){return h[V]!==void 0?h[V]:n.getParameter(V)}function ae(V,se){h[V]!==se&&(n.pixelStorei(V,se),h[V]=se)}function Ae(V){X.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),X.copy(V))}function Ce(V){j.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),j.copy(V))}function re(V,se){let ne=l.get(se);ne===void 0&&(ne=new WeakMap,l.set(se,ne));let be=ne.get(V);be===void 0&&(be=n.getUniformBlockIndex(se,V.name),n.uniformBlockBinding(se,be,be),ne.set(V,be))}function ce(V,se,ne){const Pe=l.get(se).get(V);c[Pe]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,ne),c[Pe]=ne)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},F=null,z={},f={},c={},p=new WeakMap,g=[],_=null,v=!1,d=null,m=null,y=null,M=null,E=null,T=null,x=null,w=new Je(0,0,0),C=0,A=!1,N=null,k=null,q=null,P=null,O=null,X.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ie,bindFramebuffer:Xe,drawBuffers:Ue,useProgram:Ke,setBlending:Se,setMaterial:xe,setFlipSided:_e,setCullFace:Ee,setLineWidth:et,setPolygonOffset:He,setScissorTest:tt,activeTexture:he,bindTexture:fe,unbindTexture:H,compressedTexImage2D:ze,compressedTexImage3D:le,texImage2D:R,texImage3D:Q,pixelStorei:ae,getParameter:me,updateUBOMapping:re,uniformBlockBinding:ce,texStorage2D:Qe,texStorage3D:U,texSubImage2D:$e,texSubImage3D:Me,compressedTexSubImage2D:je,compressedTexSubImage3D:Oe,scissor:Ae,viewport:Ce,reset:Te}}function _b(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,u=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(U=>g.delete(U));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,R){return v?new OffscreenCanvas(U,R):Iu("canvas")}function m(U,R,Q){let me=1;const ae=Qe(U);if((ae.width>Q||ae.height>Q)&&(me=Q/Math.max(ae.width,ae.height)),me<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Ae=Math.floor(me*ae.width),Ce=Math.floor(me*ae.height);f===void 0&&(f=d(Ae,Ce));const re=R?d(Ae,Ce):f;return re.width=Ae,re.height=Ce,re.getContext("2d").drawImage(U,0,0,Ae,Ce),rt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ae+"x"+Ce+")."),re}else return"data"in U&&rt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),U;return U}function y(U){return U.generateMipmaps}function M(U){n.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(U,R,Q,me,ae,Ae=!1){if(U!==null){if(n[U]!==void 0)return n[U];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ce;me&&(Ce=e.get("EXT_texture_norm16"),Ce||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=R;if(R===n.RED&&(Q===n.FLOAT&&(re=n.R32F),Q===n.HALF_FLOAT&&(re=n.R16F),Q===n.UNSIGNED_BYTE&&(re=n.R8),Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.R16_EXT),Q===n.SHORT&&Ce&&(re=Ce.R16_SNORM_EXT)),R===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.R8UI),Q===n.UNSIGNED_SHORT&&(re=n.R16UI),Q===n.UNSIGNED_INT&&(re=n.R32UI),Q===n.BYTE&&(re=n.R8I),Q===n.SHORT&&(re=n.R16I),Q===n.INT&&(re=n.R32I)),R===n.RG&&(Q===n.FLOAT&&(re=n.RG32F),Q===n.HALF_FLOAT&&(re=n.RG16F),Q===n.UNSIGNED_BYTE&&(re=n.RG8),Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RG16_EXT),Q===n.SHORT&&Ce&&(re=Ce.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RG8UI),Q===n.UNSIGNED_SHORT&&(re=n.RG16UI),Q===n.UNSIGNED_INT&&(re=n.RG32UI),Q===n.BYTE&&(re=n.RG8I),Q===n.SHORT&&(re=n.RG16I),Q===n.INT&&(re=n.RG32I)),R===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Q===n.UNSIGNED_INT&&(re=n.RGB32UI),Q===n.BYTE&&(re=n.RGB8I),Q===n.SHORT&&(re=n.RGB16I),Q===n.INT&&(re=n.RGB32I)),R===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Q===n.UNSIGNED_INT&&(re=n.RGBA32UI),Q===n.BYTE&&(re=n.RGBA8I),Q===n.SHORT&&(re=n.RGBA16I),Q===n.INT&&(re=n.RGBA32I)),R===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGB16_EXT),Q===n.SHORT&&Ce&&(re=Ce.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),R===n.RGBA){const ce=Ae?Lu:vt.getTransfer(ae);Q===n.FLOAT&&(re=n.RGBA32F),Q===n.HALF_FLOAT&&(re=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(re=ce===Et?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGBA16_EXT),Q===n.SHORT&&Ce&&(re=Ce.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(U,R){let Q;return U?R===null||R===ss||R===Xa?Q=n.DEPTH24_STENCIL8:R===Gi?Q=n.DEPTH32F_STENCIL8:R===dl&&(Q=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ss||R===Xa?Q=n.DEPTH_COMPONENT24:R===Gi?Q=n.DEPTH_COMPONENT32F:R===dl&&(Q=n.DEPTH_COMPONENT16),Q}function w(U,R){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==yn&&U.minFilter!==ti?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function C(U){const R=new WeakRef(U);i.get(U).__ref=R,g.add(R),_.register(U,R,R)}function A(U){const R=i.get(U).__ref;R!==void 0&&(g.delete(R),_.unregister(R))}function N(U){q(U.target)}function k(U){P(U.target)}function q(U){U.removeEventListener("dispose",N),A(U),Y(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function P(U){U.removeEventListener("dispose",k),A(U),B(U)}function O(){for(const U of g){const R=U.deref();R!==void 0&&(R.isRenderTarget===!0?P(R):q(R))}g.clear(),h.clear()}function Y(U){const R=i.get(U);if(R.__webglInit===void 0)return;const Q=U.source,me=p.get(Q);if(me){const ae=me[R.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&I(U),Object.keys(me).length===0&&p.delete(Q)}i.remove(U)}function I(U){const R=i.get(U);n.deleteTexture(R.__webglTexture);const Q=U.source,me=p.get(Q);delete me[R.__cacheKey],a.memory.textures--}function B(U){const R=i.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();const Q=U.depthTexture;if(Q&&Q.renderTarget===U&&q(Q),U.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let Ae=0;Ae<R.__webglFramebuffer[ae].length;Ae++)n.deleteFramebuffer(R.__webglFramebuffer[ae][Ae]);else n.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)n.deleteFramebuffer(R.__webglFramebuffer[ae]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const me=U.textures;for(let ae=0,Ae=me.length;ae<Ae;ae++){const Ce=i.get(me[ae]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),a.memory.textures--),i.remove(me[ae])}i.remove(U)}let L=0;function F(){L=0}function z(){return L}function K(U){L=U}function te(){const U=L;return U>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,U}function X(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function j(U,R){const Q=i.get(U);if(U.isVideoTexture&&je(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){const me=U.image;if(me===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(Q,U,R);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+R)}function oe(U,R){const Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){xe(Q,U,R);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+R)}function ue(U,R){const Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){xe(Q,U,R);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+R)}function de(U,R){const Q=i.get(U);if(U.version>0&&Q.__version!==U.version){_e(Q,U,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+R)}const Ie={[Wa]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[Nd]:n.MIRRORED_REPEAT},Xe={[yn]:n.NEAREST,[nw]:n.NEAREST_MIPMAP_NEAREST,[Zl]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[kh]:n.LINEAR_MIPMAP_NEAREST,[Xs]:n.LINEAR_MIPMAP_LINEAR},Ue={[aw]:n.NEVER,[py]:n.ALWAYS,[ow]:n.LESS,[fy]:n.LEQUAL,[lw]:n.EQUAL,[dy]:n.GEQUAL,[cw]:n.GREATER,[uw]:n.NOTEQUAL};function Ke(U,R){if(R.type===Gi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ti||R.magFilter===kh||R.magFilter===Zl||R.magFilter===Xs||R.minFilter===ti||R.minFilter===kh||R.minFilter===Zl||R.minFilter===Xs)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,Ie[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Ie[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Ie[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Xe[R.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Xe[R.minFilter]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Ue[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===yn||R.minFilter!==Zl&&R.minFilter!==Xs||R.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ze(U,R){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",N),C(R));const me=R.source;let ae=p.get(me);ae===void 0&&(ae={},p.set(me,ae));const Ae=X(R);if(Ae!==U.__cacheKey){ae[Ae]===void 0&&(ae[Ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ae[Ae].usedTimes++;const Ce=ae[U.__cacheKey];Ce!==void 0&&(ae[U.__cacheKey].usedTimes--,Ce.usedTimes===0&&I(R)),U.__cacheKey=Ae,U.__webglTexture=ae[Ae].texture}return Q}function ie(U,R,Q){return Math.floor(Math.floor(U/Q)/R)}function Se(U,R,Q,me){const Ae=U.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Q,me,R.data);else{Ae.sort((V,se)=>V.start-se.start);let Ce=0;for(let V=1;V<Ae.length;V++){const se=Ae[Ce],ne=Ae[V],be=se.start+se.count,Pe=ie(ne.start,R.width,4),b=ie(se.start,R.width,4);ne.start<=be+1&&Pe===b&&ie(ne.start+ne.count-1,R.width,4)===Pe?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++Ce,Ae[Ce]=ne)}Ae.length=Ce+1;const re=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let V=0,se=Ae.length;V<se;V++){const ne=Ae[V],be=Math.floor(ne.start/4),Pe=Math.ceil(ne.count/4),b=be%R.width,ee=Math.floor(be/R.width),pe=Pe,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,b),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,b,ee,pe,J,Q,me,R.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function xe(U,R,Q){let me=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(me=n.TEXTURE_3D);const ae=Ze(U,R),Ae=R.source;t.bindTexture(me,U.__webglTexture,n.TEXTURE0+Q);const Ce=i.get(Ae);if(Ae.version!==Ce.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const J=vt.getPrimaries(vt.workingColorSpace),we=R.colorSpace===Hs?null:vt.getPrimaries(R.colorSpace),Ve=R.colorSpace===Hs||J===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ce=m(R.image,!1,s.maxTextureSize);ce=Oe(R,ce);const Te=r.convert(R.format,R.colorSpace),V=r.convert(R.type);let se=T(R.internalFormat,Te,V,R.normalized,R.colorSpace,R.isVideoTexture);Ke(me,R);let ne;const be=R.mipmaps,Pe=R.isVideoTexture!==!0,b=Ce.__version===void 0||ae===!0,ee=Ae.dataReady,pe=w(R,ce);if(R.isDepthTexture)se=x(R.format===qs,R.type),b&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,se,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,se,ce.width,ce.height,0,Te,V,null));else if(R.isDataTexture)if(be.length>0){Pe&&b&&t.texStorage2D(n.TEXTURE_2D,pe,se,be[0].width,be[0].height);for(let J=0,we=be.length;J<we;J++)ne=be[J],Pe?ee&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ne.width,ne.height,Te,V,ne.data):t.texImage2D(n.TEXTURE_2D,J,se,ne.width,ne.height,0,Te,V,ne.data);R.generateMipmaps=!1}else Pe?(b&&t.texStorage2D(n.TEXTURE_2D,pe,se,ce.width,ce.height),ee&&Se(R,ce,Te,V)):t.texImage2D(n.TEXTURE_2D,0,se,ce.width,ce.height,0,Te,V,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Pe&&b&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,se,be[0].width,be[0].height,ce.depth);for(let J=0,we=be.length;J<we;J++)if(ne=be[J],R.format!==es)if(Te!==null)if(Pe){if(ee)if(R.layerUpdates.size>0){const Ve=Kg(ne.width,ne.height,R.format,R.type);for(const Re of R.layerUpdates){const ut=ne.data.subarray(Re*Ve/ne.data.BYTES_PER_ELEMENT,(Re+1)*Ve/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Re,ne.width,ne.height,1,Te,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ne.width,ne.height,ce.depth,Te,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,se,ne.width,ne.height,ce.depth,0,ne.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ne.width,ne.height,ce.depth,Te,V,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,se,ne.width,ne.height,ce.depth,0,Te,V,ne.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Pe&&b&&t.texStorage2D(n.TEXTURE_2D,pe,se,be[0].width,be[0].height);for(let J=0,we=be.length;J<we;J++)ne=be[J],R.format!==es?Te!==null?Pe?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ne.width,ne.height,Te,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,J,se,ne.width,ne.height,0,ne.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?ee&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ne.width,ne.height,Te,V,ne.data):t.texImage2D(n.TEXTURE_2D,J,se,ne.width,ne.height,0,Te,V,ne.data)}else if(R.isDataArrayTexture)if(Pe){if(b&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,se,ce.width,ce.height,ce.depth),ee)if(R.layerUpdates.size>0){const J=Kg(ce.width,ce.height,R.format,R.type);for(const we of R.layerUpdates){const Ve=ce.data.subarray(we*J/ce.data.BYTES_PER_ELEMENT,(we+1)*J/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,ce.width,ce.height,1,Te,V,Ve)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Te,V,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,ce.width,ce.height,ce.depth,0,Te,V,ce.data);else if(R.isData3DTexture)Pe?(b&&t.texStorage3D(n.TEXTURE_3D,pe,se,ce.width,ce.height,ce.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Te,V,ce.data)):t.texImage3D(n.TEXTURE_3D,0,se,ce.width,ce.height,ce.depth,0,Te,V,ce.data);else if(R.isFramebufferTexture){if(b)if(Pe)t.texStorage2D(n.TEXTURE_2D,pe,se,ce.width,ce.height);else{let J=ce.width,we=ce.height;for(let Ve=0;Ve<pe;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,se,J,we,0,Te,V,null),J>>=1,we>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){const J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),ce.parentNode!==J){J.appendChild(ce),h.add(R),J.onpaint=we=>{const Ve=we.changedElements;for(const Re of h)Ve.includes(Re.image)&&(Re.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ce);else{const Ve=n.RGBA,Re=n.RGBA,ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,Re,ut,ce)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Pe&&b){const J=Qe(be[0]);t.texStorage2D(n.TEXTURE_2D,pe,se,J.width,J.height)}for(let J=0,we=be.length;J<we;J++)ne=be[J],Pe?ee&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Te,V,ne):t.texImage2D(n.TEXTURE_2D,J,se,Te,V,ne);R.generateMipmaps=!1}else if(Pe){if(b){const J=Qe(ce);t.texStorage2D(n.TEXTURE_2D,pe,se,J.width,J.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,V,ce)}else t.texImage2D(n.TEXTURE_2D,0,se,Te,V,ce);y(R)&&R.mipmapsAutoUpdate===!0&&M(me),Ce.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function _e(U,R,Q){if(R.image.length!==6)return;const me=Ze(U,R),ae=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Q);const Ae=i.get(ae);if(ae.version!==Ae.__version||me===!0){t.activeTexture(n.TEXTURE0+Q);const Ce=vt.getPrimaries(vt.workingColorSpace),re=R.colorSpace===Hs?null:vt.getPrimaries(R.colorSpace),ce=R.colorSpace===Hs||Ce===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Te=R.isCompressedTexture||R.image[0].isCompressedTexture,V=R.image[0]&&R.image[0].isDataTexture,se=[];for(let Re=0;Re<6;Re++)!Te&&!V?se[Re]=m(R.image[Re],!0,s.maxCubemapSize):se[Re]=V?R.image[Re].image:R.image[Re],se[Re]=Oe(R,se[Re]);const ne=se[0],be=r.convert(R.format,R.colorSpace),Pe=r.convert(R.type);let b=T(R.internalFormat,be,Pe,R.normalized,R.colorSpace);const ee=R.isVideoTexture!==!0,pe=Ae.__version===void 0||me===!0,J=ae.dataReady;let we=w(R,ne);Ke(n.TEXTURE_CUBE_MAP,R);let Ve;if(R.isDepthTexture){if(b=x(R.format===qs,R.type),pe)if(ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,b,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,b,ne.width,ne.height,0,be,Pe,null)}else if(Te){ee&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,b,ne.width,ne.height);for(let Re=0;Re<6;Re++){Ve=se[Re].mipmaps;for(let ut=0;ut<Ve.length;ut++){const Ct=Ve[ut];R.format!==es?be!==null?ee?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,0,0,Ct.width,Ct.height,be,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,b,Ct.width,Ct.height,0,Ct.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,0,0,Ct.width,Ct.height,be,Pe,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,b,Ct.width,Ct.height,0,be,Pe,Ct.data)}}}else{if(Ve=R.mipmaps,ee&&pe){Ve.length>0&&we++;const Re=Qe(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,b,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(V){ee?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se[Re].width,se[Re].height,be,Pe,se[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,b,se[Re].width,se[Re].height,0,be,Pe,se[Re].data);for(let ut=0;ut<Ve.length;ut++){const Pt=Ve[ut].image[Re].image;ee?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,0,0,Pt.width,Pt.height,be,Pe,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,b,Pt.width,Pt.height,0,be,Pe,Pt.data)}}else{ee?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,be,Pe,se[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,b,be,Pe,se[Re]);for(let ut=0;ut<Ve.length;ut++){const Ct=Ve[ut];ee?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,0,0,be,Pe,Ct.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,b,be,Pe,Ct.image[Re])}}}y(R)&&R.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ae.__version=ae.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ee(U,R,Q,me,ae,Ae){const Ce=r.convert(Q.format,Q.colorSpace),re=r.convert(Q.type),ce=T(Q.internalFormat,Ce,re,Q.normalized,Q.colorSpace),Te=i.get(R),V=i.get(Q);if(V.__renderTarget=R,!Te.__hasExternalTextures){const se=Math.max(1,R.width>>Ae),ne=Math.max(1,R.height>>Ae);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ae,ce,se,ne,R.depth,0,Ce,re,null):t.texImage2D(ae,Ae,ce,se,ne,0,Ce,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Me(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ae,V.__webglTexture,0,$e(R)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ae,V.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(U,R,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){const me=R.depthTexture,ae=me&&me.isDepthTexture?me.type:null,Ae=x(R.stencilBuffer,ae),Ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(R),Ae,R.width,R.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(R),Ae,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,U)}else{const me=R.textures;for(let ae=0;ae<me.length;ae++){const Ae=me[ae],Ce=r.convert(Ae.format,Ae.colorSpace),re=r.convert(Ae.type),ce=T(Ae.internalFormat,Ce,re,Ae.normalized,Ae.colorSpace);Me(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(R),ce,R.width,R.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(R),ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ce,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(U,R,Q){const me=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(R.depthTexture);ae.__renderTarget=R;const Ae=me?R.depthTexture.image[0]:R.depthTexture.image;(!ae.__webglTexture||Ae.width!==R.width||Ae.height!==R.height)&&(Ae.width=R.width,Ae.height=R.height,R.depthTexture.needsUpdate=!0),me?de(R.depthTexture,0):j(R.depthTexture,0);const Ce=ae.__webglTexture,re=$e(R),ce=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Te=R.depthTexture.format===qs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===ir)Me(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ce,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,ce,Ce,0);else if(R.depthTexture.format===qs)Me(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ce,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,ce,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(U){const R=i.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const me=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),me){const ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,me.removeEventListener("dispose",ae)};me.addEventListener("dispose",ae),R.__depthDisposeCallback=ae}R.__boundDepthTexture=me}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(Q)for(let me=0;me<6;me++)He(R.__webglFramebuffer[me],U,me);else U.texture.mipmaps.length>0?He(R.__webglFramebuffer[0],U,0):He(R.__webglFramebuffer,U,0);else if(Q){R.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[me]),R.__webglDepthbuffer[me]===void 0)R.__webglDepthbuffer[me]=n.createRenderbuffer(),et(R.__webglDepthbuffer[me],U,!1);else{const ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Ae)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),et(R.__webglDepthbuffer,U,!1);else{const ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(U,R,Q){const me=i.get(U);R!==void 0&&Ee(me.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&tt(U)}function fe(U){const R=U.texture,Q=i.get(U),me=i.get(R);U.addEventListener("dispose",k),C(U);const ae=U.textures,Ae=U.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=R.version,a.memory.textures++),Ae){Q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(R.mipmaps.length>0){Q.__webglFramebuffer[re]=[];for(let ce=0;ce<R.mipmaps.length;ce++)Q.__webglFramebuffer[re][ce]=n.createFramebuffer()}else Q.__webglFramebuffer[re]=n.createFramebuffer()}else{if(R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let re=0;re<R.mipmaps.length;re++)Q.__webglFramebuffer[re]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let re=0,ce=ae.length;re<ce;re++){const Te=i.get(ae[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Me(U)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let re=0;re<ae.length;re++){const ce=ae[re];Q.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[re]);const Te=r.convert(ce.format,ce.colorSpace),V=r.convert(ce.type),se=T(ce.internalFormat,Te,V,ce.normalized,ce.colorSpace,U.isXRRenderTarget===!0),ne=$e(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,se,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,Q.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),et(Q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,R);for(let re=0;re<6;re++)if(R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Ee(Q.__webglFramebuffer[re][ce],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ce);else Ee(Q.__webglFramebuffer[re],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);y(R)?M(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let re=0,ce=ae.length;re<ce;re++){const Te=ae[re],V=i.get(Te);let se=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(se=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,V.__webglTexture),Ke(se,Te),Ee(Q.__webglFramebuffer,U,Te,n.COLOR_ATTACHMENT0+re,se,0),y(Te)&&M(se)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(re=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,me.__webglTexture),Ke(re,R),R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Ee(Q.__webglFramebuffer[ce],U,R,n.COLOR_ATTACHMENT0,re,ce);else Ee(Q.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,re,0);y(R)?M(re):R.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&tt(U)}function H(U){const R=U.textures;for(let Q=0,me=R.length;Q<me;Q++){const ae=R[Q];if(y(ae)&&ae.mipmapsAutoUpdate===!0){const Ae=E(U),Ce=i.get(ae).__webglTexture;t.bindTexture(Ae,Ce),M(Ae),t.unbindTexture()}}}const ze=[];function le(U){if(U.samples>0){if(Me(U)===!1){const R=U.textures,Q=U.width,me=U.height;let ae=n.COLOR_BUFFER_BIT;const Ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(U),re=R.length>1;if(re)for(let Te=0;Te<R.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Te=0;Te<R.length;Te++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);const V=i.get(R[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,Q,me,0,0,Q,me,ae,n.NEAREST),c===!0&&(ze.length=0,ze.push(n.COLOR_ATTACHMENT0+Te),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ze.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<R.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);const V=i.get(R[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,V,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){const R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function $e(U){return Math.min(s.maxSamples,U.samples)}function Me(U){const R=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function je(U){const R=a.render.frame;u.get(U)!==R&&(u.set(U,R),U.update())}function Oe(U,R){const Q=U.colorSpace,me=U.format,ae=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==Pu&&Q!==Hs&&(vt.getTransfer(Q)===Et?(me!==es||ae!==ui)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):St("WebGLTextures: Unsupported texture color space:",Q)),R}function Qe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=F,this.getTextureUnits=z,this.setTextureUnits=K,this.setTexture2D=j,this.setTexture2DArray=oe,this.setTexture3D=ue,this.setTextureCube=de,this.rebindTextures=he,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Me,this.dispose=O}function yb(n,e){function t(i,s=Hs){let r;const a=vt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Mm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ly)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ay)return n.BYTE;if(i===oy)return n.SHORT;if(i===dl)return n.UNSIGNED_SHORT;if(i===ym)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Gi)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===uy)return n.ALPHA;if(i===hy)return n.RGB;if(i===es)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===qs)return n.DEPTH_STENCIL;if(i===wm)return n.RED;if(i===Em)return n.RED_INTEGER;if(i===zr)return n.RG;if(i===Tm)return n.RG_INTEGER;if(i===Am)return n.RGBA_INTEGER;if(i===Jc||i===Qc||i===jc||i===eu)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dd||i===Ud||i===Fd||i===zd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ud)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Od||i===kd||i===Bd||i===Gd||i===Hd||i===Ru||i===Vd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Od||i===kd)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gd)return r.COMPRESSED_R11_EAC;if(i===Hd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ru)return r.COMPRESSED_RG11_EAC;if(i===Vd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wd||i===Xd||i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep||i===tp||i===np||i===ip)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$d)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jd)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ep)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tp)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===np)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ip)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sp||i===rp||i===ap)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===sp)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ap)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===op||i===lp||i===Cu||i===cp)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===op)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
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

}`;class wb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Cy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:Mb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eb extends Hr{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",v=new wb,d={},m=t.getContextAttributes();let y=null,M=null;const E=[],T=[],x=new ve;let w=null,C=null;const A=new jn;A.viewport=new Ht;const N=new jn;N.viewport=new Ht;const k=[A,N],q=new D2;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=E[X];return j===void 0&&(j=new $h,E[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=E[X];return j===void 0&&(j=new $h,E[X]=j),j.getGripSpace()},this.getHand=function(X){let j=E[X];return j===void 0&&(j=new $h,E[X]=j),j.getHandSpace()};function Y(X){const j=T.indexOf(X.inputSource);if(j===-1)return;const oe=E[j];oe!==void 0&&(oe.update(X.inputSource,X.frame,l||a),oe.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",B);for(let X=0;X<E.length;X++){const j=T[X];j!==null&&(T[X]=null,E[X].disconnect(j))}P=null,O=null,v.reset();for(const X in d)delete d[X];if(e.setRenderTarget(y),p=null,f=null,h=null,s=null,M=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),C!==null){const X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",I),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ue=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?qs:ir,ue=m.stencil?Xa:ss);const Ie={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new qn(f.textureWidth,f.textureHeight,{format:es,type:ui,depthTexture:new Ya(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new qn(p.framebufferWidth,p.framebufferHeight,{format:es,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(X){for(let j=0;j<X.removed.length;j++){const oe=X.removed[j],ue=T.indexOf(oe);ue>=0&&(T[ue]=null,E[ue].disconnect(oe))}for(let j=0;j<X.added.length;j++){const oe=X.added[j];let ue=T.indexOf(oe);if(ue===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=T.length){T.push(oe),ue=Ie;break}else if(T[Ie]===null){T[Ie]=oe,ue=Ie;break}if(ue===-1)break}const de=E[ue];de&&de.connect(oe)}}function L(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,oe=X.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),q.near=N.near=A.near=j,q.far=N.far=A.far=oe,(P!==q.near||O!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,O=q.far),q.layers.mask=X.layers.mask|6,A.layers.mask=q.layers.mask&-5,N.layers.mask=q.layers.mask&-3;const ue=X.parent,de=q.cameras;L(q,ue);for(let Ie=0;Ie<de.length;Ie++)L(de[Ie],ue);q.projectionMatrix.copy(A.projectionMatrix),q.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),F(X,q,ue)};function F(X,j,oe){oe===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(oe.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Du*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(q)},this.getCameraTexture=function(X){return d[X]};let z=null;function K(X,j){if(u=j.getViewerPose(l||a),g=j,u!==null){const oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ue=!1;oe.length!==q.cameras.length&&(q.cameras.length=0,ue=!0);for(let Ue=0;Ue<oe.length;Ue++){const Ke=oe[Ue];let Ze=null;if(p!==null)Ze=p.getViewport(Ke);else{const Se=h.getViewSubImage(f,Ke);Ze=Se.viewport,Ue===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let ie=k[Ue];ie===void 0&&(ie=new jn,ie.layers.enable(Ue),ie.viewport=new Ht,k[Ue]=ie),ie.matrix.fromArray(Ke.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ke.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ue===0&&(q.matrix.copy(ie.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ue===!0&&q.cameras.push(ie)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Ue=h.getDepthInformation(oe[0]);Ue&&Ue.isValid&&Ue.texture&&v.init(Ue,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<oe.length;Ue++){const Ke=oe[Ue].camera;if(Ke){let Ze=d[Ke];Ze||(Ze=new Cy,d[Ke]=Ze);const ie=h.getCameraImage(Ke);Ze.sourceTexture=ie}}}}for(let oe=0;oe<E.length;oe++){const ue=T[oe],de=E[oe];ue!==null&&de!==void 0&&de.update(ue,j,l||a)}z&&z(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const te=new Vy;te.setAnimationLoop(K),this.setAnimationLoop=function(X){z=X},this.dispose=function(){}}}const Tb=new _t,jy=new ct;jy.set(-1,0,0,0,1,0,0,0,1);function Ab(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,ky(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function s(v,d,m,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(v,d):d.isMeshLambertMaterial?(r(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(v,d),h(v,d)):d.isMeshPhongMaterial?(r(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,M)):d.isMeshMatcapMaterial?(r(v,d),g(v,d)):d.isMeshDepthMaterial?r(v,d):d.isMeshDistanceMaterial?(r(v,d),_(v,d)):d.isMeshNormalMaterial?r(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?c(v,d,m,y):d.isSpriteMaterial?l(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Sn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Sn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),y=m.envMap,M=m.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(Tb.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(jy),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function c(v,d,m,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=y*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function l(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Sn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function _(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bb(n,e,t,i){let s={},r={};function a(m,y){const M=y.program;i.uniformBlockBinding(m,M,s[m.id])}function o(m,y){let M=s[m.id];M===void 0&&(g(m),M=c(m),s[m.id]=M,m.addEventListener("dispose",v));const E=y.program;i.updateUBOMapping(m,E);const T=e.render.frame;r[m.id]!==T&&(l(m),r[m.id]=T)}function c(m){const y=n.createBuffer(),M=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(m){const y=s[m.id],M=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,x=M.length;T<x;T++){const w=M[T];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)u(w[C],T,C,E);else u(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,y,M,E){if(f(m,y,M,E)===!0){const T=m.__offset,x=m.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){const A=x[C],N=_(A,!0);h(A,m.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,m.__data)}}function h(m,y,M){typeof m=="number"||typeof m=="boolean"?y[M]=m:m.isMatrix3?(y[M]=m.elements[0],y[M+1]=m.elements[1],y[M+2]=m.elements[2],y[M+3]=0,y[M+4]=m.elements[3],y[M+5]=m.elements[4],y[M+6]=m.elements[5],y[M+7]=0,y[M+8]=m.elements[6],y[M+9]=m.elements[7],y[M+10]=m.elements[8],y[M+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-M),M):m.toArray(y,M)}function f(m,y,M,E){const T=m.value,x=y+"_"+M;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);const w=E[x];let C=!1;for(let A=0;A<T.length;A++)p(T[A],w,A)===!0&&(C=!0);return C}return p(T,E,x)}function p(m,y,M){if(y[M]===void 0)return typeof m=="number"||typeof m=="boolean"?y[M]=m:ArrayBuffer.isView(m)?y[M]=m.slice():y[M]=m.clone(),!0;{const E=y[M];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let M=0;const E=16;for(let x=0,w=y.length;x<w;x++){const C=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,N=C.length;A<N;A++){const k=C[A],q=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(y[x])||Array.isArray(k.value);let O=M;for(let I=0,B=q.length;I<B;I++){const L=q[I],F=_(L,P),z=M%E,K=z%F.boundary,te=z+K;M+=K,te!==0&&E-te<F.storage&&(M+=E-te),I===0&&(O=M),M+=F.storage}const Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((M-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}const T=M%E;return T>0&&(M+=E-T),m.__size=M,m.__cache={},this}function _(m,y){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(m){const y=m.target;y.removeEventListener("dispose",v),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const m in s)n.deleteBuffer(s[m]);s={},r={}}return{bind:a,update:o,dispose:d}}const Rb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zi=null;function Cb(){return Zi===null&&(Zi=new Ty(Rb,16,16,zr,Xn),Zi.name="DFG_LUT",Zi.minFilter=ti,Zi.magFilter=ti,Zi.wrapS=vs,Zi.wrapT=vs,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}class Pb{constructor(e={}){const{canvas:t=fw(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ui}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=p,v=new Set([Am,Tm,Em]),d=new Set([ui,ss,dl,Xa,Mm,Sm]),m=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const x=[],w=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,k=null,q=null,P=null,O=null;this._outputColorSpace=Jn;let Y=0,I=0,B=null,L=-1,F=null;const z=new Ht,K=new Ht;let te=null;const X=new Je(0);let j=0,oe=t.width,ue=t.height,de=1,Ie=null,Xe=null;const Ue=new Ht(0,0,oe,ue),Ke=new Ht(0,0,oe,ue);let Ze=!1;const ie=new ml,Se=new Pm;let xe=!1,_e=!1;const Ee=new _t,et=new G,He=new Ht,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function fe(){return B===null?de:1}let H=i;function ze(S,D){return t.getContext(S,D)}let le,$e,Me,je,Oe,Qe,U,R,Q,me,ae,Ae,Ce,re,ce,Te,V,se,ne,be,Pe,b,ee;try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dm}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Re,!1),H===null){const D="webgl2";if(H=ze(D,S),H===null)throw ze(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(S){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),St("WebGLRenderer: "+S.message),S}function pe(){le=new NA(H),le.init(),Pe=new yb(H,le),$e=new SA(H,le,e,Pe),Me=new xb(H,le),$e.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),q=H.createFramebuffer(),P=H.createFramebuffer(),O=H.createFramebuffer(),je=new FA(H),Oe=new sb,Qe=new _b(H,le,Me,Oe,$e,Pe,je),U=new IA(A),R=new O2(H),b=new yA(H,R),Q=new DA(H,R,je,b),me=new OA(H,Q,R,b,je),se=new zA(H,$e,Qe),ce=new wA(Oe),ae=new ib(A,U,le,$e,b,ce),Ae=new Ab(A,Oe),Ce=new ab,re=new fb(le),V=new _A(A,U,Me,me,g,c),Te=new vb(A,me,$e),ee=new bb(H,je,$e,Me),ne=new MA(H,le,je),be=new UA(H,le,je),je.programs=ae.programs,A.capabilities=$e,A.extensions=le,A.properties=Oe,A.renderLists=Ce,A.shadowMap=Te,A.state=Me,A.info=je}_!==ui&&(C=new BA(_,t.width,t.height,o,s,r));const J=new Eb(A,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const S=le.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=le.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(S){S!==void 0&&(de=S,this.setSize(oe,ue,!1))},this.getSize=function(S){return S.set(oe,ue)},this.setSize=function(S,D,W=!0){if(J.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=S,ue=D,t.width=Math.floor(S*de),t.height=Math.floor(D*de),W===!0&&(t.style.width=S+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(oe*de,ue*de).floor()},this.setDrawingBufferSize=function(S,D,W){oe=S,ue=D,de=W,t.width=Math.floor(S*W),t.height=Math.floor(D*W),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===ui){St("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(z)},this.getViewport=function(S){return S.copy(Ue)},this.setViewport=function(S,D,W,$){S.isVector4?Ue.set(S.x,S.y,S.z,S.w):Ue.set(S,D,W,$),Me.viewport(z.copy(Ue).multiplyScalar(fe()).round())},this.getScissor=function(S){return S.copy(Ke)},this.setScissor=function(S,D,W,$){S.isVector4?Ke.set(S.x,S.y,S.z,S.w):Ke.set(S,D,W,$),Me.scissor(K.copy(Ke).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){Me.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){Ie=S},this.setTransparentSort=function(S){Xe=S},this.getClearColor=function(S){return S.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,W=!0){let $=0;if(S){let Z=!1;if(B!==null){const ge=B.texture.format;Z=v.has(ge)}if(Z){const ge=B.texture.type,Fe=d.has(ge),Ne=V.getClearColor(),De=V.getClearAlpha(),qe=Ne.r,nt=Ne.g,at=Ne.b;Fe?(m[0]=qe,m[1]=nt,m[2]=at,m[3]=De,H.clearBufferuiv(H.COLOR,0,m)):(y[0]=qe,y[1]=nt,y[2]=at,y[3]=De,H.clearBufferiv(H.COLOR,0,y))}else $|=H.COLOR_BUFFER_BIT}D&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),V.dispose(),Ce.dispose(),re.dispose(),Qe.dispose(),Oe.dispose(),U.dispose(),me.dispose(),Q.dispose(),b.dispose(),ee.dispose(),ae.dispose(),J.dispose(),J.removeEventListener("sessionstart",Li),J.removeEventListener("sessionend",Un),zt.stop()};function we(S){S.preventDefault(),Nu("WebGLRenderer: Context Lost."),N=!0}function Ve(){Nu("WebGLRenderer: Context Restored."),N=!1;const S=je.autoReset,D=Te.enabled,W=Te.autoUpdate,$=Te.needsUpdate,Z=Te.type;pe(),je.autoReset=S,Te.enabled=D,Te.autoUpdate=W,Te.needsUpdate=$,Te.type=Z}function Re(S){St("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ut(S){const D=S.target;D.removeEventListener("dispose",ut),Ct(D)}function Ct(S){Pt(S),Oe.remove(S)}function Pt(S){const D=Oe.get(S).programs;D!==void 0&&(D.forEach(function(W){ae.releaseProgram(W)}),S.isShaderMaterial&&ae.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,W,$,Z,ge){D===null&&(D=tt);const Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ne=Rs(S,D,W,$,Z);Me.setMaterial($,Fe);let De=W.index,qe=1;if($.wireframe===!0){if(De=Q.getWireframeAttribute(W),De===void 0)return;qe=2}const nt=W.drawRange,at=W.attributes.position;let Ge=nt.start*qe,pt=(nt.start+nt.count)*qe;ge!==null&&(Ge=Math.max(Ge,ge.start*qe),pt=Math.min(pt,(ge.start+ge.count)*qe)),De!==null?(Ge=Math.max(Ge,0),pt=Math.min(pt,De.count)):at!=null&&(Ge=Math.max(Ge,0),pt=Math.min(pt,at.count));const ht=pt-Ge;if(ht<0||ht===1/0)return;b.setup(Z,$,Ne,W,De);let ye,it=ne;if(De!==null&&(ye=R.get(De),it=be,it.setIndex(ye)),Z.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*fe()),it.setMode(H.LINES)):it.setMode(H.TRIANGLES);else if(Z.isLine){let Ot=$.linewidth;Ot===void 0&&(Ot=1),Me.setLineWidth(Ot*fe()),Z.isLineSegments?it.setMode(H.LINES):Z.isLineLoop?it.setMode(H.LINE_LOOP):it.setMode(H.LINE_STRIP)}else Z.isPoints?it.setMode(H.POINTS):Z.isSprite&&it.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(le.get("WEBGL_multi_draw"))it.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Ot=Z._multiDrawStarts,We=Z._multiDrawCounts,Ut=Z._multiDrawCount,lt=De?R.get(De).bytesPerElement:1,En=Oe.get($).currentProgram.getUniforms();for(let Yt=0;Yt<Ut;Yt++)En.setValue(H,"_gl_DrawID",Yt),it.render(Ot[Yt]/lt,We[Yt])}else if(Z.isInstancedMesh)it.renderInstances(Ge,ht,Z.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,We=Math.min(W.instanceCount,Ot);it.renderInstances(Ge,ht,We)}else it.render(Ge,ht)};function qt(S,D,W,$){k!==null&&S.isNodeMaterial&&k.setObject($,S),xe===!0&&ce.setState(S,W,!1),S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=Sn,S.needsUpdate=!0,zn(S,D,$),S.side=Fr,S.needsUpdate=!0,zn(S,D,$),S.side=_n):zn(S,D,$)}this.compile=function(S,D,W=null){W===null&&(W=S),k!==null&&k.renderStart(S,D,W),T=re.get(W),T.init(D),w.push(T),W.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),S!==W&&S.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),_e=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,_e),xe===!0&&ce.setGlobalState(this.clippingPlanes,D),k!==null&&Te.render(T.state.shadowsArray,W,D);const $=new Set;return S.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const ge=Z.material;if(ge)if(Array.isArray(ge))for(let Fe=0;Fe<ge.length;Fe++){const Ne=ge[Fe];qt(Ne,W,D,Z),$.add(Ne)}else qt(ge,W,D,Z),$.add(ge)}),T=w.pop(),k!==null&&k.renderEnd(),$},this.compileAsync=function(S,D,W=null){const $=this.compile(S,D,W);return new Promise(Z=>{function ge(){if($.forEach(function(Fe){const De=Oe.get(Fe).currentProgram;(De===void 0||De.isReady())&&$.delete(Fe)}),$.size===0){Z(S);return}setTimeout(ge,10)}le.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let gn=null;function Dn(S){gn&&gn(S)}function Li(){zt.stop()}function Un(){zt.start()}const zt=new Vy;zt.setAnimationLoop(Dn),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(S){gn=S,J.setAnimationLoop(S),S===null?zt.stop():zt.start()},J.addEventListener("sessionstart",Li),J.addEventListener("sessionend",Un),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){St("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(S,D);const W=J.enabled===!0&&J.isPresenting===!0,$=C!==null&&(B===null||W)&&C.begin(A,B);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(D),D=J.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,D,B),T=re.get(S,w.length),T.init(D),T.state.textureUnits=Qe.getTextureUnits(),w.push(T),Ee.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Se.setFromArrayCamera(D):ie.setFromProjectionMatrix(Ee,Hi,D.reversedDepth),_e=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,_e),E=Ce.get(S,x.length),E.init(),x.push(E),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const Fe=A.xr.getDepthSensingMesh();Fe!==null&&ln(Fe,D,-1/0,A.sortObjects)}ln(S,D,0,A.sortObjects),E.finish(),k!==null&&k.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(Ie,Xe),he=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,he&&V.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ce.beginShadows();const Z=T.state.shadowsArray;if(Te.render(Z,S,D),xe===!0&&ce.endShadows(),($&&C.hasRenderPass())===!1){const Fe=E.opaque,Ne=E.transmissive;if(T.setupLights(),D.isArrayCamera){const De=D.cameras;if(Ne.length>0)for(let qe=0,nt=De.length;qe<nt;qe++){const at=De[qe];Fn(Fe,Ne,S,at)}he&&V.render(S);for(let qe=0,nt=De.length;qe<nt;qe++){const at=De[qe];Kn(E,S,at,at.viewport)}}else Ne.length>0&&Fn(Fe,Ne,S,D),he&&V.render(S),Kn(E,S,D)}B!==null&&I===0&&(Qe.updateMultisampleRenderTarget(B),Qe.updateRenderTargetMipmap(B)),$&&C.end(A),S.isScene===!0&&S.onAfterRender(A,S,D),b.resetDefaultState(),L=-1,F=null,w.pop(),w.length>0?(T=w[w.length-1],Qe.setTextureUnits(T.state.textureUnits),xe===!0&&ce.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,k!==null&&k.renderEnd()};function ln(S,D,W,$){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){const Fe=D.isArrayCamera?Se:ie;if(!S.frustumCulled||S.intersectsFrustum(Fe)){$&&He.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);const Ne=me.update(S),De=S.material;De.visible&&E.push(S,Ne,De,W,He.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){const Fe=D.isArrayCamera?Se:ie;if(!S.frustumCulled||S.intersectsFrustum(Fe)){const Ne=me.update(S),De=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),He.copy(S.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),He.copy(Ne.boundingSphere.center)),He.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(De)){const qe=Ne.groups;for(let nt=0,at=qe.length;nt<at;nt++){const Ge=qe[nt],pt=De[Ge.materialIndex];pt&&pt.visible&&E.push(S,Ne,pt,W,He.z,Ge,D)}}else De.visible&&E.push(S,Ne,De,W,He.z,null,D)}}}const ge=S.children;for(let Fe=0,Ne=ge.length;Fe<Ne;Fe++)ln(ge[Fe],D,W,$)}function Kn(S,D,W,$){const{opaque:Z,transmissive:ge,transparent:Fe}=S;T.setupLightsView(W),xe===!0&&ce.setGlobalState(A.clippingPlanes,W),$&&Me.viewport(z.copy($)),Z.length>0&&Zn(Z,D,W),ge.length>0&&Zn(ge,D,W),Fe.length>0&&Zn(Fe,D,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Fn(S,D,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){const Ge=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new qn(1,1,{generateMipmaps:!0,type:Ge?Xn:ui,minFilter:Xs,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const ge=T.state.transmissionRenderTarget[$.id],Fe=$.viewport||z;ge.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);const Ne=A.getRenderTarget(),De=A.getActiveCubeFace(),qe=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(X),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),he&&V.render(W);const nt=A.toneMapping;A.toneMapping=ys;const at=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),xe===!0&&ce.setGlobalState(A.clippingPlanes,$),Zn(S,W,$),Qe.updateMultisampleRenderTarget(ge),Qe.updateRenderTargetMipmap(ge),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let pt=0,ht=D.length;pt<ht;pt++){const ye=D[pt],{object:it,geometry:Ot,material:We,group:Ut}=ye;if(We.side===_n&&it.layers.test($.layers)){const lt=We.side;We.side=Sn,We.needsUpdate=!0,Xr(it,W,$,Ot,We,Ut),We.side=lt,We.needsUpdate=!0,Ge=!0}}Ge===!0&&(Qe.updateMultisampleRenderTarget(ge),Qe.updateRenderTargetMipmap(ge))}A.setRenderTarget(Ne,De,qe),A.setClearColor(X,j),at!==void 0&&($.viewport=at),A.toneMapping=nt}function Zn(S,D,W){const $=D.isScene===!0?D.overrideMaterial:null;for(let Z=0,ge=S.length;Z<ge;Z++){const Fe=S[Z],{object:Ne,geometry:De,group:qe}=Fe;let nt=Fe.material;nt.allowOverride===!0&&$!==null&&(nt=$),Ne.layers.test(W.layers)&&Xr(Ne,D,W,De,nt,qe)}}function Xr(S,D,W,$,Z,ge){k!==null&&Z.isNodeMaterial&&k.setObject(S,Z),S.onBeforeRender(A,D,W,$,Z,ge),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Z.onBeforeRender(A,D,W,$,S,ge),Z.transparent===!0&&Z.side===_n&&Z.forceSinglePass===!1?(Z.side=Sn,Z.needsUpdate=!0,A.renderBufferDirect(W,D,$,Z,S,ge),Z.side=Fr,Z.needsUpdate=!0,A.renderBufferDirect(W,D,$,Z,S,ge),Z.side=_n):A.renderBufferDirect(W,D,$,Z,S,ge),S.onAfterRender(A,D,W,$,Z,ge)}function Yi(S){let D=0;for(const W of S)W.texture!==null&&D++;return D}function zn(S,D,W){D.isScene!==!0&&(D=tt);const $=Oe.get(S),Z=T.state.lights,ge=T.state.shadowsArray,Fe=Z.state.version,Ne=ae.getParameters(S,Z.state,ge,D,W,T.state.lightProbeGridArray),De=ae.getProgramCacheKey(Ne);let qe=$.programs;$.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,$.fog=D.fog;const nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;$.envMap=U.get(S.envMap||$.environment,nt),$.envMapRotation=$.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,qe===void 0&&(S.addEventListener("dispose",ut),qe=new Map,$.programs=qe,$.programVariants=new Map);let at=qe.get(De);if(at!==void 0){if($.currentProgram===at&&$.lightsStateVersion===Fe)return Ll(S,Ne),at}else Ne.uniforms=ae.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,W,Ne),S.onBeforeCompile(Ne,A),at=ae.acquireProgram(Ne,De),qe.set(De,at),$.uniforms=Ne.uniforms;const Ge=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=ce.uniform),Ll(S,Ne),$.needsLights=uh(S),$.lightsStateVersion=Fe,$.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.lightProbe.value=Z.state.probe,Ge.sunLights.value=Z.state.sun,Ge.sunLightShadows.value=Z.state.sunShadow,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ge.sunShadowCascade.value=Z.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Yi(T.state.lightProbeGridArray),$.currentProgram=at,$.uniformsList=null,at}function Cl(S,D,W,$,Z){const ge=Oe.get(S),Fe=ge.currentProgram.id+","+$+","+Z;let Ne=ge.programVariants.get(Fe);return Ne===void 0?(Ne=zn(S,D,W),ge.programVariants.set(Fe,Ne)):(ge.currentProgram=Ne,ge.uniformsList=null,ge.outputColorSpace=$,ge.toneMapping=Z),Ne}function Pl(S){if(S.uniformsList===null){const D=S.currentProgram.getUniforms();S.uniformsList=tu.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Ll(S,D){const W=Oe.get(S);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Rs(S,D,W,$,Z){D.isScene!==!0&&(D=tt),Qe.resetTextureUnits();const ge=D.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?D.environment:null,Ne=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:vt.workingColorSpace,De=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qe=U.get($.envMap||Fe,De),nt=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,at=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!W.morphAttributes.position,pt=!!W.morphAttributes.normal,ht=!!W.morphAttributes.color;let ye=ys;$.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ye=A.toneMapping);const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ot=it!==void 0?it.length:0,We=Oe.get($),Ut=T.state.lights;if(xe===!0&&(_e===!0||S!==F)){const kt=S===F&&$.id===L;ce.setState($,S,kt)}let lt=!1,En=!1;$.version===We.__version?We.needsLights&&We.lightsStateVersion!==Ut.state.version||Z.isBatchedMesh&&We.batching===!1||!Z.isBatchedMesh&&We.batching===!0||Z.isBatchedMesh&&We.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&We.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&We.instancing===!1||!Z.isInstancedMesh&&We.instancing===!0||Z.isSkinnedMesh&&We.skinning===!1||!Z.isSkinnedMesh&&We.skinning===!0||Z.isInstancedMesh&&We.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&We.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&We.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&We.instancingMorph===!1&&Z.morphTexture!==null||We.envMap!==qe||$.fog===!0&&We.fog!==ge||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ce.numPlanes||We.numIntersection!==ce.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==at||We.morphTargets!==Ge||We.morphNormals!==pt||We.morphColors!==ht||We.morphTargetsCount!==Ot||We.numLightProbeGrids!==Yi(T.state.lightProbeGridArray)?lt=!0:(We.outputColorSpace!==Ne||We.toneMapping!==ye)&&(En=!0):(lt=!0,We.__version=$.version);let Yt=We.currentProgram;(lt===!0||En===!0)&&(Yt=En===!0?Cl($,D,Z,Ne,ye):zn($,D,Z),k&&$.isNodeMaterial&&k.onUpdateProgram($,Yt,We));let Il=!1,Cs=!1,fr=!1;const yt=Yt.getUniforms(),vn=We.uniforms;if(Me.useProgram(Yt.program)&&(Il=!0,Cs=!0,fr=!0),$.id!==L&&(L=$.id,Cs=!0),Il||F!==S){Me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),yt.setValue(H,"projectionMatrix",S.projectionMatrix),yt.setValue(H,"viewMatrix",S.matrixWorldInverse);const cn=yt.map.cameraPosition;cn!==void 0&&cn.setValue(H,et.setFromMatrixPosition(S.matrixWorld)),$e.logarithmicDepthBuffer&&yt.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&yt.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),F!==S&&(F=S,Cs=!0,fr=!0)}if(We.needsLights&&(Ut.state.sunShadowMap.length>0&&yt.setValue(H,"sunShadowMap",Ut.state.sunShadowMap,Qe),Ut.state.directionalShadowMap.length>0&&yt.setValue(H,"directionalShadowMap",Ut.state.directionalShadowMap,Qe),Ut.state.spotShadowMap.length>0&&yt.setValue(H,"spotShadowMap",Ut.state.spotShadowMap,Qe),Ut.state.pointShadowMap.length>0&&yt.setValue(H,"pointShadowMap",Ut.state.pointShadowMap,Qe)),Z.isSkinnedMesh){yt.setOptional(H,Z,"bindMatrix"),yt.setOptional(H,Z,"bindMatrixInverse");const kt=Z.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),yt.setValue(H,"boneTexture",kt.boneTexture,Qe))}Z.isBatchedMesh&&(yt.setOptional(H,Z,"batchingTexture"),yt.setValue(H,"batchingTexture",Z._matricesTexture,Qe),yt.setOptional(H,Z,"batchingIdTexture"),yt.setValue(H,"batchingIdTexture",Z._indirectTexture,Qe),yt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&yt.setValue(H,"batchingColorTexture",Z._colorsTexture,Qe));const Ii=W.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&se.update(Z,W,Yt),(Cs||We.receiveShadow!==Z.receiveShadow)&&(We.receiveShadow=Z.receiveShadow,yt.setValue(H,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&D.environment!==null&&(vn.envMapIntensity.value=D.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=Cb()),Cs){if(yt.setValue(H,"toneMappingExposure",A.toneMappingExposure),We.needsLights&&ur(vn,fr),ge&&$.fog===!0&&Ae.refreshFogUniforms(vn,ge),Ae.refreshMaterialUniforms(vn,$,de,ue,T.state.transmissionRenderTarget[S.id]),We.needsLights&&We.numLightProbeGrids>0){const kt=M;let cn=0;for(const os of T.state.lightProbeGridArray)os.texture!==null&&(kt.textures[cn]=os.texture,kt.min[cn]=os.boundingBox.min,kt.max[cn]=os.boundingBox.max,kt.resolution[cn]=os.resolution,cn++);for(const os in kt)kt[os].length=cn;vn.probesSH.value=kt.textures,vn.probesMin.value=kt.min,vn.probesMax.value=kt.max,vn.probesResolution.value=kt.resolution}tu.upload(H,Pl(We),vn,Qe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(tu.upload(H,Pl(We),vn,Qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&yt.setValue(H,"center",Z.center),yt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),yt.setValue(H,"normalMatrix",Z.normalMatrix),yt.setValue(H,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){const kt=$.uniformsGroups;for(let cn=0,os=kt.length;cn<os;cn++){const qm=kt[cn];ee.update(qm,Yt),ee.bind(qm,Yt)}}return Yt}function ur(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function uh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,D,W){const $=Oe.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Oe.get(S.texture).__webglTexture=D,Oe.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){const W=Oe.get(S);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,W=0){B=S,Y=D,I=W;let $=null,Z=!1,ge=!1;if(S){const Ne=Oe.get(S);if(Ne.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),z.copy(S.viewport),K.copy(S.scissor),te=S.scissorTest,Me.viewport(z),Me.scissor(K),Me.setScissorTest(te),L=-1;return}else if(Ne.__webglFramebuffer===void 0)Qe.setupRenderTarget(S);else if(Ne.__hasExternalTextures)Qe.rebindTextures(S,Oe.get(S.texture).__webglTexture,Oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const nt=S.depthTexture;if(Ne.__boundDepthTexture!==nt){if(nt!==null&&Oe.has(nt)&&(S.width!==nt.image.width||S.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(S)}}const De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ge=!0);const qe=Oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[D])?$=qe[D][W]:$=qe[D],Z=!0):S.samples>0&&Qe.useMultisampledRTT(S)===!1?$=Oe.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?$=qe[W]:$=qe,z.copy(S.viewport),K.copy(S.scissor),te=S.scissorTest}else z.copy(Ue).multiplyScalar(de).floor(),K.copy(Ke).multiplyScalar(de).floor(),te=Ze;if(W!==0&&($=q),Me.bindFramebuffer(H.FRAMEBUFFER,$)&&Me.drawBuffers(S,$),Me.viewport(z),Me.scissor(K),Me.setScissorTest(te),Z){const Ne=Oe.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ne.__webglTexture,W)}else if(ge){const Ne=D;for(let De=0;De<S.textures.length;De++){const qe=Oe.get(S.textures[De]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+De,qe.__webglTexture,W,Ne)}}else if(S!==null&&W!==0){const Ne=Oe.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,W)}L=-1};function hr(S){const D=Oe.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=$e.textureFormatReadable(S.format),D.__typeReadable=$e.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,W,$,Z,ge,Fe,Ne=0){if(!(S&&S.isWebGLRenderTarget)){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe],Array.isArray(De)&&(De=De[0])),De){Me.bindFramebuffer(H.FRAMEBUFFER,De);try{const qe=S.textures[Ne],nt=qe.format,at=qe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);const Ge=hr(qe);if(Ge.__formatReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-$&&W>=0&&W<=S.height-Z&&H.readPixels(D,W,$,Z,Pe.convert(nt),Pe.convert(at),ge)}finally{const qe=B!==null?Oe.get(B).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(S,D,W,$,Z,ge,Fe,Ne=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe],Array.isArray(De)&&(De=De[0])),De)if(D>=0&&D<=S.width-$&&W>=0&&W<=S.height-Z){Me.bindFramebuffer(H.FRAMEBUFFER,De);const qe=S.textures[Ne],nt=qe.format,at=qe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);const Ge=hr(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,pt),H.bufferData(H.PIXEL_PACK_BUFFER,ge.byteLength,H.STREAM_READ),H.readPixels(D,W,$,Z,Pe.convert(nt),Pe.convert(at),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const ht=B!==null?Oe.get(B).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,ht);const ye=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await dw(H,ye,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,pt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ge),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(pt),H.deleteSync(ye),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,W=0){const $=Math.pow(2,-W),Z=Math.floor(S.image.width*$),ge=Math.floor(S.image.height*$),Fe=D!==null?D.x:0,Ne=D!==null?D.y:0;Qe.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,W,0,0,Fe,Ne,Z,ge),Me.unbindTexture()},this.copyTextureToTexture=function(S,D,W=null,$=null,Z=0,ge=0){let Fe,Ne,De,qe,nt,at,Ge,pt,ht;const ye=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(W!==null)Fe=W.max.x-W.min.x,Ne=W.max.y-W.min.y,De=W.isBox3?W.max.z-W.min.z:1,qe=W.min.x,nt=W.min.y,at=W.isBox3?W.min.z:0;else{const yt=Math.pow(2,-Z);Fe=Math.floor(ye.width*yt),Ne=Math.floor(ye.height*yt),S.isDataArrayTexture?De=ye.depth:S.isData3DTexture?De=Math.floor(ye.depth*yt):De=1,qe=0,nt=0,at=0}$!==null?(Ge=$.x,pt=$.y,ht=$.z):(Ge=0,pt=0,ht=0);const it=Pe.convert(D.format),Ot=Pe.convert(D.type);let We;D.isData3DTexture?(Qe.setTexture3D(D,0),We=H.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qe.setTexture2DArray(D,0),We=H.TEXTURE_2D_ARRAY):(Qe.setTexture2D(D,0),We=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,D.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,D.unpackAlignment);const Ut=Me.getParameter(H.UNPACK_ROW_LENGTH),lt=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),En=Me.getParameter(H.UNPACK_SKIP_PIXELS),Yt=Me.getParameter(H.UNPACK_SKIP_ROWS),Il=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,ye.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ye.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),Me.pixelStorei(H.UNPACK_SKIP_ROWS,nt),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,at);const Cs=S.isDataArrayTexture||S.isData3DTexture,fr=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){const yt=Oe.get(S),vn=Oe.get(D),Ii=Oe.get(yt.__renderTarget),kt=Oe.get(vn.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,Ii.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let cn=0;cn<De;cn++)Cs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.get(S).__webglTexture,Z,at+cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.get(D).__webglTexture,ge,ht+cn)),H.blitFramebuffer(qe,nt,qe+Fe,nt+Ne,Ge,pt,Ge+Fe,pt+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||S.isRenderTargetTexture||Oe.has(S)){const yt=Oe.get(S),vn=Oe.get(D);Me.bindFramebuffer(H.READ_FRAMEBUFFER,P),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let Ii=0;Ii<De;Ii++)Cs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,yt.__webglTexture,Z,at+Ii):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yt.__webglTexture,Z),fr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vn.__webglTexture,ge,ht+Ii):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vn.__webglTexture,ge),Z!==0?H.blitFramebuffer(qe,nt,qe+Fe,nt+Ne,Ge,pt,Ge+Fe,pt+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):fr?H.copyTexSubImage3D(We,ge,Ge,pt,ht+Ii,qe,nt,Fe,Ne):H.copyTexSubImage2D(We,ge,Ge,pt,qe,nt,Fe,Ne);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fr?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(We,ge,Ge,pt,ht,Fe,Ne,De,it,Ot,ye.data):D.isCompressedArrayTexture?H.compressedTexSubImage3D(We,ge,Ge,pt,ht,Fe,Ne,De,it,ye.data):H.texSubImage3D(We,ge,Ge,pt,ht,Fe,Ne,De,it,Ot,ye):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ge,Ge,pt,Fe,Ne,it,Ot,ye.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ge,Ge,pt,ye.width,ye.height,it,ye.data):H.texSubImage2D(H.TEXTURE_2D,ge,Ge,pt,Fe,Ne,it,Ot,ye);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Ut),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,lt),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,En),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Il),ge===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&H.generateMipmap(We),Me.unbindTexture()},this.initRenderTarget=function(S){Oe.get(S).__webglFramebuffer===void 0&&Qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qe.setTextureCube(S,0):S.isData3DTexture?Qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qe.setTexture2DArray(S,0):Qe.setTexture2D(S,0),Me.unbindTexture()},this.resetState=function(){Y=0,I=0,B=null,Me.reset(),b.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const nu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class no{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Lb=new Om(-1,1,1,-1,0,1);class Ib extends Dt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const Nb=new Ib;class Bm{constructor(e){this._mesh=new st(Nb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Lb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Db extends no{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_l.clone(e.uniforms),this.material=new Ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vv extends no{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Ub extends no{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Fb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Db(nu),this.copyPass.material.blending=Rr,this.timer=new U2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}vv!==void 0&&(a instanceof vv?i=!0:a instanceof Ub&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class zb extends no{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ob={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Za extends no{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qn(r,a,{type:Xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new qn(r,a,{type:Xn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new qn(r,a,{type:Xn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Ob;this.highPassUniforms=_l.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ln({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ve(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_l.clone(nu.uniforms),this.blendMaterial=new Ln({uniforms:this.copyUniforms,vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader,premultipliedAlpha:!0,blending:jt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new Bm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Za.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Za.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Ln({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Za.BlurDirectionX=new ve(1,0);Za.BlurDirectionY=new ve(0,1);const Rc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class kb extends no{constructor(){super(),this.isOutputPass=!0,this.uniforms=_l.clone(Rc.uniforms),this.material=new By({name:Rc.name,uniforms:this.uniforms,vertexShader:Rc.vertexShader,fragmentShader:Rc.fragmentShader}),this._fsQuad=new Bm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_m?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function At(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Dt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=xv(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][f]);const g=xv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function xv(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new mn(a,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const _=u.getComponent(f,g);o.setComponent(f+h,g,_)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function cr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ss(n,e,t,i){const s=new Float32Array(n*n),r=cr(i);let a=.5,o=0,c=e;for(let l=0;l<t;l+=1){const u=new Float32Array(c*c);for(let f=0;f<u.length;f+=1)u[f]=r();const h=n/c;for(let f=0;f<n;f+=1){const p=f/h,g=Math.floor(p)%c,_=(g+1)%c;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let d=0;d<n;d+=1){const m=d/h,y=Math.floor(m)%c,M=(y+1)%c;let E=m-Math.floor(m);E=E*E*(3-2*E);const T=u[g*c+y],x=u[g*c+M],w=u[_*c+y],C=u[_*c+M];s[f*n+d]+=a*(T+(x-T)*E+(w-T)*v+(T-x-w+C)*E*v)}}o+=a,a*=.5,c*=2}for(let l=0;l<s.length;l+=1)s[l]/=o;return s}function Vn(n,e,t){const i=new Wr(n);return e&&(i.wrapS=Wa,i.wrapT=Wa),t&&(i.colorSpace=Jn),i.anisotropy=4,i.needsUpdate=!0,i}function Ai(n){return n.getContext("2d")}function Pr(n,e,t,i,s){const r=n.createImageData(e,e),a=[0,0,0];for(let o=0;o<e*e;o+=1)s(t[o],i[o],a),r.data[o*4]=Math.max(0,Math.min(255,a[0])),r.data[o*4+1]=Math.max(0,Math.min(255,a[1])),r.data[o*4+2]=Math.max(0,Math.min(255,a[2])),r.data[o*4+3]=255;n.putImageData(r,0,0)}const xf=28;function _f(n,e,t){const i=n.quality==="low"?512:1024,s=()=>Ai(n.canvas2d(i,i)),r=s(),a=s(),o=s(),c=s(),l=cr(t),u=i/2,h=Ss(u,5,5,t+3),f=Ss(u,128,2,t+9),p={brick:[104,66,56],deco:[118,114,108],glass:[46,58,74]},[g,_,v]=p[e];Pr(r,u,h,f,(T,x,w)=>{const C=.55+T*.75+(x-.5)*.35;w[0]=g*C,w[1]=_*C,w[2]=v*C});for(const[T,x]of[[u,0],[0,u],[u,u]])r.drawImage(r.canvas,0,0,u,u,T,x,u,u);if(a.fillStyle="#909090",a.fillRect(0,0,i,i),c.fillStyle=e==="glass"?"#8a8a8a":"#e8e8e8",c.fillRect(0,0,i,i),o.fillStyle="#000",o.fillRect(0,0,i,i),e==="brick"){const T=i/96;for(let x=0;x<96;x+=1){r.fillStyle="rgba(20, 16, 16, 0.42)",r.fillRect(0,x*T,i,Math.max(1,T*.16)),a.fillStyle="rgba(60, 60, 60, 0.7)",a.fillRect(0,x*T,i,Math.max(1,T*.18));const w=i/40;for(let C=0;C<40;C+=1){const A=C*w+x%2*w*.5;r.fillStyle=`rgba(${l()<.5?"10, 8, 8":"190, 120, 96"}, ${(l()*.14).toFixed(3)})`,r.fillRect(A,x*T,w,T),a.fillStyle="rgba(60, 60, 60, 0.5)",a.fillRect(A,x*T,1,T)}}}const d=8,m=e==="glass"?14:e==="deco"?12:10,y=i/d,M=i/m,E=i/1024;for(let T=0;T<d;T+=1){e!=="glass"&&(r.fillStyle=e==="deco"?"rgba(170, 164, 150, 0.35)":"rgba(150, 140, 128, 0.3)",r.fillRect(0,T*y,i,8*E),a.fillStyle="#d8d8d8",a.fillRect(0,T*y,i,8*E),r.fillStyle="rgba(0, 0, 0, 0.4)",r.fillRect(0,T*y+8*E,i,5*E));const x=l()<.35;for(let w=0;w<m;w+=1){const C=e==="glass"?.9:e==="deco"?.44:.5,A=e==="glass"?.84:e==="deco"?.68:.56,N=w*M+M*(1-C)/2,k=T*y+y*(e==="glass"?.08:.2),q=M*C,P=y*A;r.fillStyle=e==="brick"?"rgba(150, 142, 130, 0.75)":e==="deco"?"rgba(74, 70, 66, 0.9)":"rgba(20, 26, 34, 0.9)",r.fillRect(N-5*E,k-5*E,q+10*E,P+10*E);const O=r.createLinearGradient(0,k,0,k+P);if(O.addColorStop(0,"#1d2838"),O.addColorStop(1,"#0b1018"),r.fillStyle=O,r.fillRect(N,k,q,P),a.fillStyle="#c8c8c8",a.fillRect(N-5*E,k-5*E,q+10*E,P+10*E),a.fillStyle="#3c3c3c",a.fillRect(N,k,q,P),c.fillStyle="#3a3a3a",c.fillRect(N,k,q,P),r.fillStyle="rgba(120, 128, 138, 0.35)",e!=="glass"&&(r.fillRect(N+q/2-E,k,2*E,P),r.fillRect(N,k+P/2-E,q,2*E),r.fillStyle="rgba(170, 164, 152, 0.7)",r.fillRect(N-8*E,k+P+4*E,q+16*E,6*E),a.fillStyle="#f0f0f0",a.fillRect(N-8*E,k+P+4*E,q+16*E,6*E)),l()<(x?.85:e==="glass"?.42:.5)){const Y=l(),I=.5+l()*.5,B=Math.round(255*I),L=Math.round((Y<.75?186:214)*I),F=Math.round((Y<.75?104:238)*I),z=o.createLinearGradient(0,k,0,k+P);z.addColorStop(0,`rgb(${B}, ${L}, ${F})`),z.addColorStop(1,`rgb(${Math.round(B*.5)}, ${Math.round(L*.45)}, ${Math.round(F*.4)})`),o.fillStyle=z,o.fillRect(N,k,q,P),o.fillStyle="rgba(0, 0, 0, 0.7)",l()<.4&&o.fillRect(N,k,q,P*(.2+l()*.4)),e!=="glass"&&(o.fillRect(N+q/2-E,k,2*E,P),o.fillRect(N,k+P/2-E,q,2*E))}}}if(e==="deco")for(let T=0;T<m;T+=2)a.fillStyle="#ececec",a.fillRect(T*M-7*E,0,14*E,i),r.fillStyle="rgba(176, 170, 156, 0.4)",r.fillRect(T*M-7*E,0,14*E,i);for(let T=0;T<70;T+=1){const x=l()*i,w=l()*i,C=i*(.05+l()*.2),A=r.createLinearGradient(0,w,0,w+C);A.addColorStop(0,`rgba(8, 9, 12, ${(.15+l()*.25).toFixed(3)})`),A.addColorStop(1,"rgba(8, 9, 12, 0)"),r.fillStyle=A,r.fillRect(x,w,(3+l()*12)*E,C)}return{map:Vn(r.canvas,!0,!0),bump:Vn(a.canvas,!0,!1),glow:Vn(o.canvas,!0,!0),rough:Vn(c.canvas,!0,!1)}}function Bb(n){const t=Ss(512,4,6,71),i=Ss(512,3,4,77),s=Ss(512,128,2,79),r=Ai(n.canvas2d(512,512)),a=Ai(n.canvas2d(512,512)),o=Ai(n.canvas2d(512,512)),c=h=>Math.min(1,Math.max(0,(i[h]-.56)*12));let l=0;Pr(r,512,t,s,(h,f,p)=>{const g=(.6+h*.55+(f-.5)*.3)*(1-c(l)*.45);p[0]=88*g,p[1]=92*g,p[2]=102*g,l+=1}),l=0,Pr(a,512,t,s,(h,f,p)=>{const g=(110+h*50+(f-.5)*70)*(1-c(l))+70*c(l);p[0]=g,p[1]=g,p[2]=g,l+=1}),l=0,Pr(o,512,t,s,(h,f,p)=>{const g=235*(1-c(l))+34*c(l)+(f-.5)*20+h*4;p[0]=g,p[1]=g,p[2]=g,l+=1});const u=cr(83);for(let h=0;h<4;h+=1)r.fillStyle="rgba(14, 15, 19, 0.6)",r.fillRect(0,h*128+3,512,4),a.fillStyle="#d0d0d0",a.fillRect(0,h*128+3,512,5);for(let h=0;h<7;h+=1)r.fillStyle=`rgba(${u()<.5?"20, 21, 26":"118, 120, 128"}, 0.3)`,r.fillRect(u()*512,u()*512,40+u()*70,30+u()*60);return{map:Vn(r.canvas,!0,!0),bump:Vn(a.canvas,!0,!1),rough:Vn(o.canvas,!0,!1)}}function bi(n,e,t){const s=Ss(256,4,5,t),r=Ss(256,64,2,t+1),a=Ai(n.canvas2d(256,256)),o=Ai(n.canvas2d(256,256)),c=e==="metal"?.35:.6;if(Pr(a,256,s,r,(l,u,h)=>{const f=255*Math.min(1,1-c*.75+l*c+(u-.5)*.3);h[0]=f,h[1]=f,h[2]=f}),Pr(o,256,s,r,(l,u,h)=>{const f=128+(l-.5)*120+(u-.5)*90;h[0]=f,h[1]=f,h[2]=f}),e==="cloth")for(let l=0;l<256;l+=4)o.fillStyle="rgba(0, 0, 0, 0.28)",o.fillRect(l,0,1,256),o.fillRect(0,l,256,1);if(e==="wood")for(let l=0;l<8;l+=1)a.fillStyle="rgba(0, 0, 0, 0.6)",a.fillRect(l*32,0,3,256),o.fillStyle="#000",o.fillRect(l*32,0,3,256);if(e==="metal"){const l=cr(t+4);for(let u=0;u<50;u+=1){a.strokeStyle=`rgba(${l()<.5?"0, 0, 0":"255, 255, 255"}, 0.12)`,a.beginPath();const h=l()*256,f=l()*256;a.moveTo(h,f),a.lineTo(h+(l()-.5)*60,f+(l()-.5)*60),a.stroke()}}return{map:Vn(a.canvas,!0,!0),bump:Vn(o.canvas,!0,!1)}}function Gb(n,e,t){const s=Ai(n.canvas2d(512,512)),r=Ai(n.canvas2d(512,512)),a=Ss(512,6,5,91),o=Ss(512,128,2,93);Pr(s,512,a,o,(u,h,f)=>{const p=.5+u*.6+(h-.5)*.4;f[0]=50*p,f[1]=54*p,f[2]=62*p});const c=512/e,l=(e-t)/2*c;s.fillStyle="rgba(120, 124, 130, 0.45)",s.fillRect(l,l,512-l*2,512-l*2),s.fillStyle="rgba(200, 190, 140, 0.7)";for(let u=0;u<12;u+=1)u<2||u>9||(s.fillRect(u/12*512,0,512/24,2),s.fillRect(0,u/12*512,2,512/24),s.fillRect(u/12*512,510,512/24,2),s.fillRect(510,u/12*512,2,512/24));r.fillStyle="#000",r.fillRect(0,0,512,512);for(const[u,h]of[[.28,.1],[.72,.1],[.28,.9],[.72,.9],[.1,.28],[.1,.72],[.9,.28],[.9,.72]]){const f=r.createRadialGradient(u*512,h*512,0,u*512,h*512,66.56);f.addColorStop(0,"rgba(255, 190, 110, 0.95)"),f.addColorStop(.3,"rgba(210, 130, 60, 0.45)"),f.addColorStop(1,"rgba(120, 60, 20, 0)"),r.fillStyle=f,r.fillRect(0,0,512,512)}return{map:Vn(s.canvas,!0,!0),glow:Vn(r.canvas,!0,!0)}}function Hb(n){const e=Ai(n.canvas2d(512,256)),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#d9f7a4"),t.addColorStop(.55,"#7ed348"),t.addColorStop(1,"#2f6f2a"),e.fillStyle=t,e.fillRect(0,0,512,256);const i=128;e.fillStyle="#1b1024";for(const s of[-1,1])e.save(),e.translate(i+s*30,100),e.rotate(s*.35),e.beginPath(),e.ellipse(0,0,13,22,0,0,Math.PI*2),e.fill(),e.restore();e.fillStyle="#c2132b",e.beginPath(),e.moveTo(i-70,122),e.quadraticCurveTo(i,238,i+70,122),e.quadraticCurveTo(i,176,i-70,122),e.fill(),e.fillStyle="#fff6da",e.beginPath(),e.moveTo(i-54,142),e.quadraticCurveTo(i,212,i+54,142),e.quadraticCurveTo(i,182,i-54,142),e.fill(),e.strokeStyle="#1b1024",e.lineWidth=2;for(let s=-4;s<=4;s+=1)e.beginPath(),e.moveTo(i+s*11,146),e.lineTo(i+s*10,200),e.stroke();return Vn(e.canvas,!1,!0)}function kr(n){const e=Ai(n.canvas2d(128,128)),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.3,"rgba(255, 255, 255, 0.42)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Vn(e.canvas,!1,!0)}function e1(n,e){const t=[[0,-.2],[.07,-.24],[.1,-.42],[.17,-.24],[.3,-.2],[.36,-.42],[.72,-.4],[1,-.02],[.72,.02],[.56,.18],[.36,.1],[.16,.2],[0,.46]];n.beginPath(),t.forEach(([i,s],r)=>{r===0?n.moveTo(i*e,s*e):n.lineTo(i*e,s*e)});for(let i=t.length-2;i>=0;i-=1)n.lineTo(-t[i][0]*e,t[i][1]*e);n.closePath()}function Vb(n){const e=Ai(n.canvas2d(512,512)),t=e.createRadialGradient(256,256,60,256,256,250);return t.addColorStop(0,"rgba(255, 246, 206, 1)"),t.addColorStop(.72,"rgba(255, 236, 176, 0.92)"),t.addColorStop(.86,"rgba(255, 226, 150, 0.35)"),t.addColorStop(1,"rgba(255, 220, 140, 0)"),e.fillStyle=t,e.fillRect(0,0,512,512),e.save(),e.globalCompositeOperation="destination-out",e.fillStyle="#000",e.translate(256,250),e.scale(1,1.05),e1(e,176),e.fill(),e.restore(),Vn(e.canvas,!1,!0)}function Wb(n,e){const t=Ai(n.canvas2d(512,128));t.fillStyle="#000",t.fillRect(0,0,512,128),t.textAlign="center",t.textBaseline="middle";let i=104;for(t.font=`800 ${i}px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif`;t.measureText(e).width>470&&i>30;)i-=4,t.font=`800 ${i}px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif`;return t.strokeStyle="#ffffff",t.lineWidth=5,t.strokeText(e,256,68),t.fillStyle="rgba(255, 255, 255, 0.35)",t.fillText(e,256,68),Vn(t.canvas,!1,!0)}const Cc=6.5,_v=31,Xb=`
varying vec3 vNormalAt;
varying vec3 vView;
varying float vAlong;
void main() {
  vec4 at = modelViewMatrix * vec4(position, 1.0);
  vNormalAt = normalMatrix * normal;
  vView = at.xyz;
  vAlong = position.z;
  gl_Position = projectionMatrix * at;
}`,qb=`
uniform vec3 uColor;
uniform float uPower;
varying vec3 vNormalAt;
varying vec3 vView;
varying float vAlong;
void main() {
  float facing = abs(dot(normalize(vNormalAt), normalize(vView)));
  float soft = smoothstep(0.0, 0.75, facing);
  float near = smoothstep(3.0, 34.0, length(vView));
  gl_FragColor = vec4(uColor * uPower * soft * soft * near * mix(1.0, 0.3, vAlong), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Yb(n){const e=n.canvas2d(512,512),t=e.getContext("2d");t.fillStyle="#20242c",t.fillRect(0,0,512,512),t.fillStyle="#c9ced4",t.fillRect(0,300,512,86),t.fillRect(0,60,512,26);const i=cr(88);for(let r=0;r<900;r+=1)t.fillStyle=`rgba(${i()<.5?"0, 0, 0":"160, 170, 190"}, ${(i()*.09).toFixed(3)})`,t.fillRect(i()*512,i()*512,2+i()*40,1+i()*6);t.strokeStyle="rgba(0, 0, 0, 0.5)",t.lineWidth=3;for(let r=0;r<=16;r+=1)t.beginPath(),t.moveTo(r*32,0),t.lineTo(r*32,512),t.stroke();for(let r=0;r<=12;r+=1)t.beginPath(),t.moveTo(0,r*43),t.lineTo(512,r*43),t.stroke();const s=new Wr(e);return s.colorSpace=Jn,s.wrapS=Wa,s.anisotropy=4,s}class $b{constructor(e,t,i,s){this.kit=e,this.city=i,this.particles=s,this.state="circle",this.at=new G,this.jammers=[],this.exposure=0,this.locked=0,this.blind=0,this.group=new Qt,this.props=[],this.beamLook={uColor:{value:new Je(1,.92,.78)},uPower:{value:0}},this.models=[],this.spot=new G,this.goal=new G,this.from=new G,this.way=new G,this.forward=new G(0,0,1),this.heading=0,this.roll=0,this.bright=0,this.age=0,this.rest=0,this.burst=0;const r=bi(e,"metal",531),a=new ot({map:Yb(e),bumpMap:r.bump,bumpScale:1.4,roughness:.55,metalness:.2}),o=new ot({color:3752268,map:r.map,bumpMap:r.bump,bumpScale:.8,roughness:.5,metalness:.65}),c=new ot({color:12088364,map:r.map,roughness:.4,metalness:.7}),l=[];for(let M=0;M<=22;M+=1){const E=M/22;l.push(new ve(Math.max(.02,6.4*Math.pow(Math.sin(Math.PI*Math.pow(E,.78)),.62)),-25+E*50))}const u=new st(new oh(l,28).rotateX(Math.PI/2),a);u.name="airship-hull";const h=At([0,1,2,3].map(M=>new bt(.35,6.4,7).translate(0,5.4,-20.5).rotateZ(M*Math.PI/2+Math.PI/4))),f=At([new is(1.5,8,6,14).rotateX(Math.PI/2).translate(0,-7,3),new bt(12.5,.4,.9).translate(0,-5.2,-3),new xt(1.1,.8,1.2,16).translate(0,-8.6,5)]),p=At([-6.6,6.6].map(M=>new is(.85,2.4,6,12).rotateX(Math.PI/2).translate(M,-5.2,-3)));this.group.name="airship",this.group.add(u,new st(h,c),new st(f,o),new st(p,c));const g=At([0,1,2].map(M=>new bt(.28,2.5,.08).translate(0,1.25,0).rotateZ(M*Math.PI*2/3)));for(const M of[-6.6,6.6]){const E=new st(g,o);E.position.set(M,-5.2,-5.4),this.group.add(E),this.props.push(E)}const _=new ot({color:2102794,map:r.map,emissive:16756816,emissiveIntensity:1.8,roughness:.3});this.group.add(new st(At([-1,1].flatMap(M=>[0,1,2,3,4].map(E=>new bt(.1,.7,.9).translate(M*1.5,-6.8,E*1.6-.2)))),_)),this.lamp=new ot({color:1842208,map:r.map,emissive:16773848,emissiveIntensity:0,roughness:.2});const v=new st(new Tt(.95,18,12),this.lamp);v.position.set(0,-9.2,5),this.group.add(v),t.add(this.group),this.beamMaterial=new Ln({uniforms:this.beamLook,vertexShader:Xb,fragmentShader:qb,transparent:!0,blending:jt,depthWrite:!1,side:_n}),this.beam=new st(new xt(Cc,.8,1,30,1,!0).translate(0,.5,0).rotateX(Math.PI/2),this.beamMaterial),this.beam.frustumCulled=!1,this.poolMaterial=new sn({map:kr(e),color:16773324,transparent:!0,opacity:0,blending:jt,depthWrite:!1,fog:!1}),this.pool=new st(new wi(Cc*3,Cc*3).rotateX(-Math.PI/2),this.poolMaterial),this.spotLight=new L2(16773324,0,170,.12,.5,1),t.add(this.beam,this.pool,this.spotLight,this.spotLight.target);const d=At([new ri(1.15,.09,8,30),new ri(1.15,.09,8,30).rotateY(Math.PI/2),new ri(1.15,.09,8,30).rotateX(Math.PI/2)]),m=At([new xt(.3,.55,.6,10).translate(0,1.3,0),new Ti(.4,.9,10).rotateX(Math.PI).translate(0,-1.5,0)]),y=new xt(.06,.06,1,6).translate(0,.5,0);for(let M=0;M<3;M+=1){const E=new Qt;E.name=`jammer-${M}`;const T=new ot({color:2757124,map:r.map,emissive:16742944,emissiveIntensity:2.4,roughness:.3}),x=new st(d,c),w=new ah(new Al({map:kr(e),color:16742944,transparent:!0,opacity:.55,blending:jt,depthWrite:!1}));w.scale.setScalar(5);const C=new st(y,o);C.frustumCulled=!1,E.add(new st(new Um(.74,1),T),x,new st(m,o),w),E.visible=!1,C.visible=!1,t.add(E,C),this.models.push({group:E,core:T,rings:x,cable:C,halo:w}),this.jammers.push({id:200+M,kind:"jammer",at:new G(0,-500,0),alive:!1,hp:0,angle:M/3*Math.PI*2+Math.PI/6,flash:0,drop:0})}this.reset()}reset(){this.state="circle",this.age=0,this.exposure=0,this.locked=0,this.blind=0,this.bright=0,this.roll=0,this.rest=0,this.burst=0,this.group.visible=!0;for(const e of this.jammers)e.alive=!1,e.flash=0,e.drop=0;this.circle(0),this.spot.set(0,0,-60)}get left(){let e=0;for(const t of this.jammers)t.alive&&(e+=1);return e}search(){this.state==="circle"&&(this.state="search")}moor(e){this.state="moor";for(const t of this.jammers)t.hp=e}shock(){this.blind=7,this.exposure=0,this.locked=0}hit(e){return e.hp-=1,e.flash=1,this.roll+=e.angle>Math.PI?.05:-.05,e.hp>0?"hurt":(e.alive=!1,this.particles.burst(e.at.x,e.at.y,e.at.z,60,13,1.1,.34,3.4,1.6,.4,-8),this.particles.burst(e.at.x,e.at.y,e.at.z,14,4,1.4,2,.16,.12,.1,1),this.left===0&&(this.state="flee",this.age=0),"broken")}circle(e){this.age+=e;const t=this.age*.055-.9;this.at.set(Math.sin(t)*74,132,-Math.cos(t)*74),this.heading=Math.atan2(Math.cos(t),Math.sin(t))}update(e,t,i,s,r){const a=this.city.signal;if(this.blind=Math.max(0,this.blind-e),this.locked=Math.max(0,this.locked-e),this.rest=Math.max(0,this.rest-e),this.state==="circle"||this.state==="search")this.circle(e);else if(this.state==="moor"){this.goal.set(a.x,a.roof+_v,a.z),this.way.copy(this.goal).sub(this.at);const o=this.way.length();if(this.at.addScaledVector(this.way,Math.min(1,14*e/Math.max(.01,o))),this.turnTo(Math.atan2(this.way.x,this.way.z),e*.7),o<1.5){this.state="jam";for(const c of this.jammers)c.alive=!0;s&&s.moored()}}else if(this.state==="jam")this.at.set(a.x+Math.sin(t*.4)*1.2,a.roof+_v+Math.sin(t*.7)*.6,a.z+Math.cos(t*.33)*1.2);else if(this.state==="flee"){if(this.age+=e,this.turnTo(-2.3,e*.35),this.way.set(Math.sin(this.heading),0,Math.cos(this.heading)),this.at.addScaledVector(this.way,e*Math.min(24,3+this.age*4)),this.at.y+=e*(this.age<5?5:-4),this.roll+=(.34-this.roll)*e*.4,this.burst-=e,this.burst<=0&&this.age<16){this.burst=.24;const o=(Math.random()-.7)*26;this.particles.burst(this.at.x+this.way.x*o,this.at.y-4,this.at.z+this.way.z*o,16,7,1.3,1.5,1.7,.7,.16,2)}this.age>26&&(this.state="gone",this.group.visible=!1)}this.state!=="flee"&&(this.roll*=Math.max(0,1-e*.8)),this.group.position.copy(this.at),this.group.rotation.set(this.state==="flee"?Math.min(.3,this.age*.03):0,this.heading,this.roll+Math.sin(t*.6)*.015,"YXZ");for(const o of this.props)o.rotation.z+=e*17;this.light(e,t,i,s,r),this.jammers.forEach((o,c)=>{const l=this.models[c];if(l.group.visible=o.alive,l.cable.visible=o.alive,!o.alive)return;o.drop=Math.min(1,o.drop+e*.4),o.flash=Math.max(0,o.flash-e*3.5);const u=1-Math.pow(1-o.drop,3),h=Math.sin(t*1.1+c*2)*.8;o.at.set(a.x+Math.cos(o.angle)*15.5+h,this.at.y-9-u*15.5+c*1.2,a.z+Math.sin(o.angle)*15.5+Math.cos(t*.9+c)*.8),l.group.position.copy(o.at),l.rings.rotation.set(t*1.3,t*1.7+c,0),l.group.scale.setScalar(1+o.flash*.25),l.core.emissiveIntensity=1.8+(this.kit.reducedMotion?.6:Math.sin(t*6+c)*.8)+o.flash*7,l.halo.scale.setScalar(4.6+o.flash*5),this.from.set(this.at.x+Math.cos(o.angle)*4,this.at.y-5,this.at.z+Math.sin(o.angle)*4),this.way.copy(o.at).setY(o.at.y+1.5).sub(this.from);const f=this.way.length();l.cable.position.copy(this.from),l.cable.quaternion.setFromUnitVectors(this.goal.set(0,1,0),this.way.multiplyScalar(1/f)),l.cable.scale.set(1,f,1)})}turnTo(e,t){let i=e-this.heading;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;this.heading+=Math.max(-t,Math.min(t,i))}light(e,t,i,s,r){const a=this.blind<=0&&(this.state==="search"||this.state==="jam");this.bright+=((a?1:0)-this.bright)*Math.min(1,e*3),this.lamp.emissiveIntensity=this.bright*5;const o=this.state==="jam"?11:17,c=this.locked>0?0:1;this.goal.set(i.at.x+Math.sin(t*.61)*o*c,0,i.at.z+Math.cos(t*.43+1)*o*c);const l=this.locked>0?15:9,u=this.goal.x-this.spot.x,h=this.goal.z-this.spot.z,f=Math.hypot(u,h),p=Math.min(1,l*e/Math.max(.01,f));this.spot.x+=u*p,this.spot.z+=h*p,this.spot.y=this.city.ground(this.spot.x,this.spot.z,900),this.from.set(0,-9.2,5).applyEuler(this.group.rotation).add(this.at),this.way.copy(this.spot).sub(this.from);const g=this.way.length();this.way.multiplyScalar(1/g);let _=!1;if(a&&this.bright>.6&&s){this.goal.copy(i.chest).sub(this.from);const m=this.goal.dot(this.way),y=this.goal.addScaledVector(this.way,-m).length();_=m>0&&m<g+6&&y<Cc*Math.min(1,m/g)+.5&&this.city.clear(this.from.x,this.from.y,this.from.z,i.chest.x,i.chest.y,i.chest.z)}this.exposure=Math.max(0,Math.min(1,this.exposure+(_?e/1.7*r:-e*.45))),_&&this.exposure>=1&&this.rest<=0&&s&&(this.locked=5,this.rest=11,s.caught());const v=this.bright>.01;this.beam.visible=v,this.pool.visible=v,this.beam.position.copy(this.from),this.beam.quaternion.setFromUnitVectors(this.forward,this.way),this.beam.scale.set(1,1,g);const d=this.locked>0?1:this.exposure;this.beamLook.uPower.value=this.bright*.34,this.beamLook.uColor.value.setRGB(1,.92-d*.5,.78-d*.6),this.poolMaterial.color.copy(this.beamLook.uColor.value),this.poolMaterial.opacity=this.bright*.55,this.pool.position.set(this.spot.x,this.spot.y+.12,this.spot.z),this.spotLight.position.copy(this.from),this.spotLight.target.position.copy(this.spot),this.spotLight.color.copy(this.beamLook.uColor.value),this.spotLight.intensity=this.bright*260}}const Kb=73.42,$t=n=>Kb*Math.pow(2,n/12),Zb=[0,-4,3,-5],yf=[0,7,3,7,0,8,3,7],yv=[24,22,19,20,27,24,22,19];function Jb(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9;const s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=4,i.connect(s).connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*2.8),e.sampleRate);for(let I=0;I<2;I+=1){const B=r.getChannelData(I);let L=0;for(let F=0;F<B.length;F+=1){const z=F/B.length;L+=(Math.random()*2-1-L)*(.75-z*.5),B[F]=L*Math.pow(1-z,3)}}const a=e.createConvolver();a.buffer=r;const o=e.createGain();o.gain.value=.5,a.connect(o).connect(s);const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=c.getChannelData(0);for(let I=0;I<l.length;I+=1)l[I]=Math.random()*2-1;const u=()=>{const I=e.createBufferSource();return I.buffer=c,I.loop=!0,I.start(),I},h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=380,h.Q.value=.8;const f=e.createGain();f.gain.value=.07,u().connect(h).connect(f).connect(i);const p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=95;const g=e.createGain();g.gain.value=.2,u().connect(p).connect(g).connect(i);const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=380;const v=e.createGain();v.gain.value=0,_.connect(v).connect(i),v.connect(a);const d=[0,7,12,15],m=d.map((I,B)=>[-6,5].map(L=>{const F=e.createOscillator();return F.type="sawtooth",F.frequency.value=$t(I),F.detune.value=L+B,F.connect(_),F.start(),F})),y=e.createOscillator();y.type="sawtooth",y.frequency.value=30;const M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=420;const E=e.createGain();E.gain.value=0,y.connect(M).connect(E).connect(i),y.start();const T=e.createOscillator();T.type="triangle",T.frequency.value=110;const x=e.createGain();x.gain.value=0,T.connect(x).connect(i),T.start();const w=e.createBiquadFilter();w.type="lowpass",w.frequency.value=210;const C=e.createGain();C.gain.value=0;for(const I of[48,51.3]){const B=e.createOscillator();B.type="sawtooth",B.frequency.value=I,B.connect(w),B.start()}w.connect(C).connect(i);const A=(I,B,L,F,z,K,te=.25,X=.006)=>{const j=e.createOscillator(),oe=e.createGain();if(j.type=I,j.frequency.setValueAtTime(B,F),L!==B&&j.frequency.exponentialRampToValueAtTime(Math.max(18,L),F+z),oe.gain.setValueAtTime(1e-4,F),oe.gain.exponentialRampToValueAtTime(K,F+X),oe.gain.exponentialRampToValueAtTime(1e-4,F+z),j.connect(oe).connect(i),te>0){const ue=e.createGain();ue.gain.value=te,oe.connect(ue).connect(a)}j.start(F),j.stop(F+z+.05)},N=(I,B,L,F,z,K,te=.2,X=.006,j=.8)=>{const oe=e.createBufferSource();oe.buffer=c,oe.loop=!0;const ue=e.createBiquadFilter();ue.type=I,ue.Q.value=j,ue.frequency.setValueAtTime(B,F),L!==B&&ue.frequency.exponentialRampToValueAtTime(L,F+z);const de=e.createGain();if(de.gain.setValueAtTime(1e-4,F),de.gain.exponentialRampToValueAtTime(K,F+X),de.gain.exponentialRampToValueAtTime(1e-4,F+z),oe.connect(ue).connect(de).connect(i),te>0){const Ie=e.createGain();Ie.gain.value=te,de.connect(Ie).connect(a)}oe.start(F,Math.random()),oe.stop(F+z+.05)},k=(I,B,L,F,z)=>{const K=e.createOscillator();K.type="sawtooth",K.frequency.value=I;const te=e.createBiquadFilter();te.type="lowpass",te.Q.value=2,te.frequency.setValueAtTime(z,B),te.frequency.exponentialRampToValueAtTime(160,B+L);const X=e.createGain();X.gain.setValueAtTime(1e-4,B),X.gain.exponentialRampToValueAtTime(F,B+.018),X.gain.exponentialRampToValueAtTime(1e-4,B+L),K.connect(te).connect(X).connect(i);const j=e.createGain();j.gain.value=.35,X.connect(j).connect(a),K.start(B),K.stop(B+L+.05)},q=(I,B)=>{for(let L=0;L<7;L+=1){const F=I+L*.135+(L>3?.06:0),z=330-L*21+L%2*34,K=e.createOscillator();K.type="sawtooth",K.frequency.setValueAtTime(z*1.12,F),K.frequency.exponentialRampToValueAtTime(z*.82,F+.1);const te=e.createGain();te.gain.setValueAtTime(1e-4,F),te.gain.exponentialRampToValueAtTime(B*(1-L*.07),F+.014),te.gain.exponentialRampToValueAtTime(1e-4,F+.115);for(const[j,oe]of[[820,7],[1350,9]]){const ue=e.createBiquadFilter();ue.type="bandpass",ue.frequency.value=j,ue.Q.value=oe,K.connect(ue).connect(te)}te.connect(i);const X=e.createGain();X.gain.value=.9,te.connect(X).connect(a),K.start(F),K.stop(F+.14),N("highpass",2200,1800,F,.05,B*.12,.4)}};let P=0,O=0,Y=0;return{update(I,B){Y+=I;const L=e.currentTime;h.frequency.setTargetAtTime(330+B.wind*900+Math.sin(Y*.31)*90,L,.15),f.gain.setTargetAtTime(.05+B.wind*.34+Math.sin(Y*.47)*.015,L,.12),_.frequency.setTargetAtTime(300+B.lit*190+B.danger*260,L,.8),v.gain.setTargetAtTime(B.playing?.026+B.lit*.004:.034,L,1),x.gain.setTargetAtTime(B.hum*.05,L,.2),C.gain.setTargetAtTime(B.ship*.13,L,.4),O<L-.5&&(O=L+.05);const F=B.peak?.185:B.danger>.3?.21:.245;for(;O<L+.14;){const z=Math.floor(P/8)%4,K=P%8,te=Zb[z];if(K===0&&m.forEach((X,j)=>X.forEach(oe=>oe.frequency.setTargetAtTime($t(te+d[j]),O,.25))),B.playing){const X=K%4===0;k($t(te+yf[K]),O,F*.95,X?.12:.07,520+B.danger*900+B.lit*120),B.lit>0&&K%2===0&&k($t(te+12+yf[(K+3)%8]),O,F*1.6,.03+B.lit*.008,900+B.lit*260),B.lit>1&&P%32>=16&&K%4===0&&A("triangle",$t(yv[Math.floor(P/4)%8]),$t(yv[Math.floor(P/4)%8]),O,1.5,.05,1,.06),B.peak&&K%4===0&&k($t(te+24+yf[(K+Math.floor(P/8))%8]),O,F*3.6,.075,2400),(K===0||(B.danger>.3||B.peak)&&(K===3||K===6))&&(A("sine",92,38,O,.34,.3+B.danger*.16,.2,.004),N("lowpass",320,90,O,.16,.16,.2)),B.danger>.3&&K%2===1&&N("bandpass",3800,3e3,O,.05,.05,.1,.002)}P+=1,O+=F}},crank(I){const B=e.currentTime;E.gain.setTargetAtTime(I>0?.1+I*.08:0,B,.05),y.frequency.setTargetAtTime(24+I*62+Math.sin(Y*24)*6*(1-I),B,.05),M.frequency.setTargetAtTime(300+I*900,B,.08)},play(I,B=1){const L=e.currentTime+.004,F=Math.max(.02,Math.min(1,B));if(I==="jump")N("bandpass",380,900,L,.16,.14,.05),A("sine",120,190,L,.1,.09,0);else if(I==="cape")N("lowpass",1500,260,L,.34,.5,.2,.012),N("bandpass",240,520,L+.03,.3,.34,.1),A("sine",82,58,L,.2,.22,0);else if(I==="fold")N("lowpass",900,200,L,.18,.24,.05);else if(I==="land")A("sine",110,42,L,.17,.3*F,.1),N("lowpass",700,160,L,.14,.3*F,.1);else if(I==="heavy")A("sine",92,28,L,.42,.55,.3),N("lowpass",900,110,L,.34,.6,.3);else if(I==="fire")N("highpass",1200,4200,L,.1,.3,.2,.002),A("square",420,120,L,.08,.1,.1),N("bandpass",2600,5400,L+.04,.24,.12,.2,.02,5);else if(I==="latch")A("triangle",1700,1250,L,.14,.17,.6,.002),A("square",640,620,L,.04,.09,.3,.002),A("sawtooth",110,430,L+.03,.5,.045,.1,.06);else if(I==="boost")N("bandpass",420,2400,L,.4,.42,.3,.02,1.2),A("sine",130,330,L,.24,.14,.2);else if(I==="empty")A("square",150,118,L,.07,.055,0);else if(I==="throw")for(let z=0;z<4;z+=1)N("bandpass",1500+z*330,1e3,L+z*.055,.06,.24-z*.045,.2,.01,3);else if(I==="clink")A("triangle",2700,2300,L,.22,.1,.8,.002),A("triangle",4100,3900,L,.12,.05,.6,.002);else if(I==="strike")N("bandpass",320,1500,L,.2,.44,.1,.02,1.3);else if(I==="hit")A("sine",160,52,L,.16,.6,.15,.002),N("lowpass",1900,220,L,.12,.65,.2,.002);else if(I==="down")A("sine",120,34,L,.34,.6,.35,.002),N("lowpass",2300,160,L,.22,.7,.35,.002),N("lowpass",420,90,L+.3,.2,.3,.2);else if(I==="pop")N("highpass",700,3e3,L,.07,.7*F,.6,.001),A("sine",480,90,L,.12,.32*F,.3,.001),N("bandpass",3400,1500,L+.04,.9,.12*F,.3,.03);else if(I==="laugh")q(L,.42*F);else if(I==="spotted")A("sawtooth",294,311,L,.42,.13,.6,.004),A("sawtooth",415,440,L,.42,.1,.6,.004);else if(I==="swing")N("bandpass",280,1e3,L,.17,.32,.1,.03,1.6);else if(I==="shot")N("lowpass",5200,380,L,.11,.65*F,.6,.001),A("square",210,60,L,.07,.22*F,.3,.001);else if(I==="hurt")A("sawtooth",190,62,L,.28,.24,.2,.003),N("lowpass",1100,150,L,.24,.6,.2,.002),A("sine",72,36,L,.36,.5,.1);else if(I==="power")N("lowpass",3e3,130,L,.8,.6,.6,.004),A("sine",58,41,L,1.3,.55,.3),[0,7,12,15,19,24].forEach((z,K)=>k($t(z+12),L+K*.05,2.4,.09,2600));else if(I==="district")for(let z=0;z<7;z+=1){const K=L+z*.3+z%2*.06;A("square",86,44,K,.11,.16-z*.014,.8,.002),N("lowpass",1500,200,K,.12,.34-z*.03,.8,.002)}else if(I==="signal")[0,7,12,19,24].forEach((z,K)=>k($t(z),L+K*.02,3.4,.13,1900)),N("bandpass",260,1500,L,1.8,.24,.6,.9,1);else if(I==="ready")A("sine",$t(36),$t(36),L,.14,.05,.3);else if(I==="door")N("lowpass",900,160,L,.22,.55,.6,.002),A("square",74,52,L,.16,.18,.5,.002);else if(I==="cell")[12,19,24,31].forEach((z,K)=>A("triangle",$t(z+12),$t(z+12),L+K*.055,.5,.13,.7,.004)),N("highpass",2400,6e3,L,.3,.08,.4,.05);else if(I==="shock")A("sawtooth",900,46,L,.42,.3,.5,.002),N("bandpass",5200,300,L,.5,.7,.6,.002,.7),A("sine",88,26,L,.7,.6,.3,.003);else if(I==="skim")N("bandpass",1400,5200,L,.2,.3,.3,.05,4),A("sine",$t(31),$t(38),L+.03,.22,.1,.5);else if(I==="charged")A("triangle",$t(24),$t(24),L,.18,.12,.5),A("triangle",$t(31),$t(31),L+.09,.4,.12,.7);else if(I==="drone")A("square",620,900,L,.13,.08*F,.5),A("square",620,900,L+.17,.13,.08*F,.5);else if(I==="glare")A("sawtooth",240,1250,L,.75,.13*F,.3,.2);else if(I==="lunge")N("bandpass",2600,420,L,.42,.55*F,.3,.01,1.4),A("sawtooth",760,190,L,.4,.12*F,.3);else if(I==="wreck"){N("lowpass",4200,160,L,.5,.75*F,.5,.002),A("square",320,40,L,.32,.24*F,.4,.002);for(let z=0;z<4;z+=1)A("triangle",1900-z*310,900,L+.05+z*.06,.16,.08*F,.6,.002)}else if(I==="clang")A("triangle",720,690,L,.7,.26,.8,.002),A("triangle",1130,1100,L,.5,.14,.8,.002),N("bandpass",2600,900,L,.12,.5,.3,.002);else if(I==="burst"){A("sine",96,22,L,1.1,.8,.5,.003),N("lowpass",3600,90,L,1.2,.9,.7,.003);for(let z=0;z<6;z+=1)N("bandpass",1800+z*240,500,L+.18+z*.1,.1,.22,.6,.004,2)}else if(I==="horn"){for(const z of[0,6,12])k($t(z),L,2.6,.15,1100);A("sawtooth",58,55,L,2.4,.16,.6,.25)}else if(I==="alarm")for(let z=0;z<3;z+=1)A("square",466,440,L+z*.24,.15,.09,.6);else I==="win"?([0,7,12,16,19,24,28].forEach((z,K)=>k($t(z+12),L+K*.11,3.6,.13,3e3)),A("sine",62,36,L,1.4,.5,.4)):([12,8,3,0].forEach((z,K)=>k($t(z),L+K*.28,2.1,.17,800)),A("sine",66,26,L,1.6,.5,.4),q(L+1.2,.32))}}}const Gn=9,fn=38,yi=Gn*fn/2,Qb=2.2,Yo=.45,xs=[{name:"The Narrows",colour:16752717,generator:0,style:"brick"},{name:"Diamond District",colour:8377599,generator:0,style:"glass"},{name:"Old Gotham",colour:16767370,generator:0,style:"deco"}],Mf=[[1,5,44],[7,5,60],[4,1,56]],ua=[4,7];class ku{constructor(){this.buildings=[],this.generators=[],this.cells=[],this.tiers=[],this.from=new G,this.toward=new G,this.spots=[];const e=cr(1939);for(let t=0;t<Gn;t+=1)for(let i=0;i<Gn;i+=1){const s=t*Gn+i,r=(i-(Gn-1)/2)*fn,a=(t-(Gn-1)/2)*fn,o=Math.atan2(r,-a),c=Math.abs(o)<Math.PI/3?2:o>0?1:0,l=Mf.findIndex(([T,x])=>T===i&&x===t);let u="plain";l>=0?u="generator":i===ua[0]&&t===ua[1]?u="start":i===4&&t===4&&(u="signal");const h=Mf.some(([T,x])=>Math.abs(T-i)+Math.abs(x-t)<=1)||Math.abs(i-4)+Math.abs(t-4)<=1||Math.abs(i-ua[0])+Math.abs(t-ua[1])<=1;u==="plain"&&!h&&e()<.17&&(u="spire");const f=[[25,41],[36,62],[34,56]];let p=f[c][0]+e()*(f[c][1]-f[c][0]);u==="generator"?p=Mf[l][2]:u==="start"?p=46:u==="signal"?p=72:i===4&&t===6?p=34:u==="spire"&&(p=84+e()*26);const g=xs[c].style,_=u==="signal"?"deco":e()<.72?g:e()<.5?"brick":"deco",v=u==="plain"?21+e()*6:27,d=u==="plain"?21+e()*6:27,m=[],y=(T,x,w)=>{const C={x0:r-v/2+T,x1:r+v/2-T,y0:x,y1:w,z0:a-d/2+T,z1:a+d/2-T,roof:!0,building:s};m.push(C)};u==="spire"?(y(0,0,p*.42),y(3.6,p*.42,p*.72),y(7,p*.72,p)):u==="signal"?(y(0,0,50),y(3.2,50,p)):u==="plain"&&e()<.4?(y(0,0,p*(.68+e()*.12)),y(3.4,m[0].y1,p)):y(0,0,p);const M={id:s,i,j:t,x:r,z:a,style:_,district:c,tiers:m,roof:p,props:[],role:u,door:{x:r,z:a}};this.buildings.push(M),this.tiers.push(...m);const E=[...m];this.furnish(M,E,e),this.cells.push(E),l>=0&&(this.generators[l]=M,xs[c].generator=s)}this.start=this.buildings[ua[1]*Gn+ua[0]],this.signal=this.buildings[4*Gn+4]}furnish(e,t,i){const s=e.tiers[e.tiers.length-1],r=s.x1-s.x0,a=s.z1-s.z0,o=s.y1,c=(M,E,T,x,w,C,A=1,N=0)=>{e.props.push({kind:M,x:E,y:o,z:T,turn:N,size:A}),C>0&&t.push({x0:E-x,x1:E+x,y0:o,y1:o+C,z0:T-w,z1:T+w,roof:!1,building:e.id})};if(e.role==="spire"){c("mast",e.x,e.z,.5,.5,6,1.5),e.door={x:e.x,z:s.z1-1.5};return}const l=[[-1,-1],[1,-1],[1,1],[-1,1]],u=e.role==="start"?0:Math.floor(i()*4),h=(M,E,T)=>{const[x,w]=l[(u+M)%4];return[e.x+x*(r/2-E),e.z+w*(a/2-T)]},[f,p]=h(0,3.4,3.6);if(c("stairs",f,p,1.6,2,2.9),e.door={x:f+(f<e.x?2.6:-2.6),z:p},e.role==="generator"&&t.push({x0:e.x-3.1,x1:e.x+3.1,y0:o,y1:o+2.6,z0:e.z-1.3,z1:e.z+1.3,roof:!1,building:e.id}),e.role==="signal"&&t.push({x0:e.x-1.6,x1:e.x+1.6,y0:o,y1:o+3,z0:e.z-1.1,z1:e.z+1.1,roof:!1,building:e.id}),e.role==="signal"){const[M,E]=h(2,3,3);c("mast",M,E,.4,.4,5,1.2);return}const[g,_]=h(2,3.8,3.8);e.role!=="generator"&&(e.style==="brick"?i()<.75:i()<.25)?c("tank",g,_,1.9,1.9,6.4):i()<.5?c("mast",g,_,.4,.4,5):c("chimney",g,_,.9,.9,3.2);const[v,d]=h(1,3.2,3);if(c("ac",v,d,1.5,1,1.5),i()<.6&&c("ac",v,d+(d<e.z?3:-3),1.5,1,1.5),e.role==="generator")return;const[m,y]=h(3,3.4,3.4);i()<.5?c("skylight",m,y,1.8,1.8,1.1):(c("vent",m,y,.5,.5,1.4),c("vent",m+(m<e.x?1.8:-1.8),y,.5,.5,1.4)),e.role==="plain"&&i()<.34&&c("sign",e.x,e.z>0?s.z0+.6:s.z1-.6,5,.25,0,1,e.z>0?Math.PI:0)}cell(e,t){const i=Math.floor((e+yi)/fn),s=Math.floor((t+yi)/fn);return i<0||s<0||i>=Gn||s>=Gn?null:this.cells[s*Gn+i]}buildingAt(e,t){const i=Math.floor((e+yi)/fn),s=Math.floor((t+yi)/fn);if(i<0||s<0||i>=Gn||s>=Gn)return null;const r=this.buildings[s*Gn+i],a=r.tiers[0],o=.6;return e>a.x0-o&&e<a.x1+o&&t>a.z0-o&&t<a.z1+o?r:null}ground(e,t,i,s=.35){const r=this.cell(e,t);let a=0;if(!r)return a;for(const o of r){if(e<o.x0-s||e>o.x1+s||t<o.z0-s||t>o.z1+s)continue;let c=o.y1;o.roof&&Math.min(e-o.x0,o.x1-e,t-o.z0,o.z1-t)<.62&&(c+=Yo),c<=i+.55&&c>a&&(a=c)}return a}resolve(e,t,i){const s=this.cell(e.x,e.z);let r=null;if(!s)return r;for(const a of s){const o=a.roof?a.y1+Yo:a.y1;if(e.y+.55>=o||e.y+i<=a.y0)continue;const c=a.x0-t,l=a.x1+t,u=a.z0-t,h=a.z1+t;if(e.x<=c||e.x>=l||e.z<=u||e.z>=h)continue;const f=e.x-c,p=l-e.x,g=e.z-u,_=h-e.z,v=Math.min(f,p,g,_);v===f?e.x=c:v===p?e.x=l:v===g?e.z=u:e.z=h,r=a}return r}static enter(e,t,i,s,r,a,o,c,l){let u=0,h=c;const f=(p,g,_,v)=>{if(Math.abs(g)<1e-7)return p>=_&&p<=v;let d=(_-p)/g,m=(v-p)/g;if(d>m){const y=d;d=m,m=y}return u=Math.max(u,d),h=Math.min(h,m),u<=h};return!f(t,r,e.x0-l,e.x1+l)||!f(i,a,e.y0-l,e.y1+l)||!f(s,o,e.z0-l,e.z1+l)?1/0:u}ray(e,t,i,s=0){let r=i;for(const a of this.tiers){const o=(a.x0+a.x1)/2-e.x,c=(a.z0+a.z1)/2-e.z;if(o*o+c*c>(i+22)*(i+22))continue;const l=ku.enter(a,e.x,e.y,e.z,t.x,t.y,t.z,r,s);l<r&&(r=l)}return r}rayAll(e,t,i,s){let r=this.ray(e,t,i,s);const a=this.cell(e.x,e.z);if(a)for(const o of a){if(o.roof)continue;const c=ku.enter(o,e.x,e.y,e.z,t.x,t.y,t.z,r,s);c<r&&(r=c)}return r}clear(e,t,i,s,r,a){this.from.set(e,t,i),this.toward.set(s-e,r-t,a-i);const o=this.toward.length();return o<.01?!0:(this.toward.multiplyScalar(1/o),this.ray(this.from,this.toward,o)>=o-.05)}ledge(e,t,i,s,r,a){this.spots.length=0;const o=Math.cos(r);for(const c of this.tiers){const l=Math.max(c.x0,Math.min(c.x1,i.x))-i.x,u=Math.max(c.z0,Math.min(c.z1,i.z))-i.z,h=c.y1-i.y;if(!(l*l+u*u+h*h>s*s))for(let f=0;f<4;f+=1){const p=f===0?-1:f===1?1:0,g=f===2?-1:f===3?1:0;for(let _=0;_<=6;_+=1){const v=.04+_/6*.92,d=p<0?c.x0:p>0?c.x1:c.x0+(c.x1-c.x0)*v,m=g<0?c.z0:g>0?c.z1:c.z0+(c.z1-c.z0)*v,y=d-i.x,M=c.y1-i.y,E=m-i.z,T=Math.sqrt(y*y+M*M+E*E);if(T>s||T<6||y*p+E*g>0)continue;const x=d-e.x,w=c.y1-e.y,C=m-e.z,A=(x*t.x+w*t.y+C*t.z)/Math.max(.001,Math.sqrt(x*x+w*w+C*C));A<o||this.spots.push({x:d,y:c.y1+Yo,z:m,nx:p,nz:g,score:Math.acos(Math.min(1,A))+T*.003-(M>0?.05:0)})}}}this.spots.sort((c,l)=>c.score-l.score);for(let c=0;c<Math.min(10,this.spots.length);c+=1){const l=this.spots[c];if(this.clear(i.x,i.y,i.z,l.x+l.nx*.7,l.y+.6,l.z+l.nz*.7))return a.x=l.x,a.y=l.y,a.z=l.z,a.nx=l.nx,a.nz=l.nz,!0}return!1}}const t1=4.2,jb=4;class eR{constructor(e,t,i,s){this.particles=s,this.list=[],this.clouds=[],this.matrix=new _t,this.spin=new rs,this.lean=new Pi,this.size=new G,this.looseIn=6;const r=cr(1940),a=[],o=(_,v,d)=>{this.list.push({home:new G(_,v,d),at:new G(_,v,d),size:1.05+r()*.45,phase:r()*20,alive:!0,loose:!1})};for(const _ of i.buildings){for(const[v,d]of[[1,0],[0,1]]){const m=i.buildings.find(Y=>Y.i===_.i+v&&Y.j===_.j+d);if(!m||_.role==="start"||m.role==="start"||_.role==="signal"||m.role==="signal")continue;const y=_.tiers[0],M=m.tiers[0];if(Math.abs(y.y1-M.y1)>16||r()>.52)continue;const E=(r()-.5)*12,T=v?y.x1:_.x+E,x=v?_.z+E:y.z1,w=v?M.x0:_.x+E,C=v?_.z+E:M.z0,A=y.y1+.5,N=M.y1+.5;let k=T,q=A,P=x;for(let Y=1;Y<=8;Y+=1){const I=Y/8,B=T+(w-T)*I,L=A+(N-A)*I-Math.sin(I*Math.PI)*.7,F=x+(C-x)*I;a.push(k,q,P,B,L,F),k=B,q=L,P=F}const O=2+Math.floor(r()*2);for(let Y=0;Y<O;Y+=1){const I=(Y+.7)/(O+.4);o(T+(w-T)*I+(r()-.5),A+(N-A)*I+3+r()*3.4,x+(C-x)*I+(r()-.5))}}if(_.role!=="start"&&_.role!=="signal"&&_.role!=="spire"&&r()<.3){const v=_.x+(r()-.5)*8,d=_.z+(r()-.5)*8,m=_.roof+11+r()*10;for(let y=0;y<3;y+=1)o(v+Math.cos(y*2.1)*1.9,m+y*.8,d+Math.sin(y*2.1)*1.9);a.push(v,_.roof,d,v,m-3.2,d)}}const c=new Dt;c.setAttribute("position",new dt(a,3));const l=new Ay({color:10129272});t.add(new Ng(c,l));const u=new Dt;this.tethers=new mn(new Float32Array(this.list.length*6),3).setUsage(Cr),u.setAttribute("position",this.tethers);const h=new Ng(u,l);h.frustumCulled=!1,t.add(h);const f=Hb(e),p=new T2({map:f,emissive:16777215,emissiveMap:f,emissiveIntensity:.42,roughness:.22,clearcoat:.8,envMapIntensity:2});this.mesh=new ci(new Tt(1,16,11).scale(1,1.14,1),p,this.list.length),this.knots=new ci(new Ti(.16,.26,6).translate(0,-1.24,0),new ot({color:6040198,roughness:.5}),this.list.length);const g=[16777215,16777215,14263551,16773242];this.list.forEach((_,v)=>this.mesh.setColorAt(v,new Je(g[Math.floor(r()*g.length)])));for(const _ of[this.mesh,this.knots])_.instanceMatrix.setUsage(Cr),_.frustumCulled=!1,t.add(_);this.mesh.castShadow=!0}reset(){for(const e of this.list)e.alive=!0,e.loose=!1,e.at.copy(e.home);this.clouds.length=0,this.looseIn=6}get loose(){let e=0;for(const t of this.list)t.alive&&t.loose&&(e+=1);return e}pop(e){e.alive=!1,this.clouds.push({x:e.at.x,y:e.at.y,z:e.at.z,age:0,hot:!0}),this.particles.burst(e.at.x,e.at.y,e.at.z,26,7,.7,.55,.5,1.4,.25),this.particles.burst(e.at.x,e.at.y,e.at.z,10,9,.5,.2,1.1,.3,1.5,-8)}nearest(e,t,i,s){let r=null;for(const a of this.list){if(!a.alive)continue;const o=a.at.x-e.x,c=a.at.y-e.y,l=a.at.z-e.z,u=Math.hypot(o,c,l);if(u>i)continue;const h=Math.acos(Math.min(1,(o*t.x+c*t.y+l*t.z)/Math.max(.01,u)));h<s&&(!r||h<r.angle)&&(r={balloon:a,angle:h})}return r}update(e,t,i,s,r){let a=null;if(this.looseIn-=e,this.looseIn<=0&&s>0&&(this.looseIn=9,this.loose<s)){let o=null,c=60;for(const l of this.list){const u=l.at.distanceTo(i);l.alive&&!l.loose&&u>20&&u<c&&(c=u,o=l)}o&&(o.loose=!0)}this.list.forEach((o,c)=>{if(o.alive){if(o.loose){const g=i.x-o.at.x,_=i.y-o.at.y,v=i.z-o.at.z,d=Math.hypot(g,_,v)||1;d>fn*3&&(o.loose=!1);const m=r*e/d;o.at.x+=g*m,o.at.y+=_*m*.9+Math.sin(t*1.7+o.phase)*e*.6,o.at.z+=v*m}else o.at.set(o.home.x+Math.sin(t*.6+o.phase)*.7,o.home.y+Math.sin(t*.9+o.phase*2)*.45,o.home.z+Math.cos(t*.5+o.phase)*.7);const u=o.size+.75,h=i.x-o.at.x,f=(i.y-o.at.y)*.8,p=i.z-o.at.z;h*h+f*f+p*p<u*u&&(a=o)}const l=c*2;if(o.alive){this.lean.set(Math.sin(t*.8+o.phase)*.12,Math.atan2(i.x-o.at.x,i.z-o.at.z),Math.sin(t*.7+o.phase)*.14),this.spin.setFromEuler(this.lean),this.size.setScalar(o.size),this.matrix.compose(o.at,this.spin,this.size),this.tethers.setXYZ(l,o.at.x,o.at.y-o.size*1.3,o.at.z);const u=o.loose?1.6:3.4;this.tethers.setXYZ(l+1,o.loose?o.at.x+Math.sin(t*2+o.phase)*.3:o.home.x,o.at.y-o.size-u,o.loose?o.at.z:o.home.z)}else this.matrix.makeScale(0,0,0),this.tethers.setXYZ(l,0,-50,0),this.tethers.setXYZ(l+1,0,-50,0);this.mesh.setMatrixAt(c,this.matrix),this.knots.setMatrixAt(c,this.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.knots.instanceMatrix.needsUpdate=!0,this.tethers.needsUpdate=!0;for(let o=this.clouds.length-1;o>=0;o-=1){const c=this.clouds[o];if(c.age+=e,c.age>jb){this.clouds.splice(o,1);continue}if(Math.random()<e*34){const l=Math.random()*Math.PI*2,u=Math.random()*t1*.8;this.particles.emit({x:c.x+Math.cos(l)*u,y:c.y+(Math.random()-.6)*2.4,z:c.z+Math.sin(l)*u,vx:0,vy:-.4,vz:0,life:1.4,size:2.4,r:.07,g:.24,b:.05,drag:.5})}}return a}}const Sf=9,tR=2.9,wf=4164863;class nR{constructor(e,t,i){this.city=i,this.list=[],this.stands=[],this.cores=[],this.beams=[],this.beamMaterials=[],this.halos=[],this.matrix=new _t,this.turn=new rs,this.lean=new Pi,this.size=new G(1,1,1),this.spot=new G;const s=bi(e,"metal",511),r=new ot({color:5990003,map:s.map,bumpMap:s.bump,bumpScale:.6,roughness:.42,metalness:.75}),a=new ot({color:727603,map:s.map,emissive:wf,emissiveIntensity:2.6,roughness:.2,metalness:.1}),o=At([new xt(.62,.78,.22,6).translate(0,.11,0),new xt(.4,.5,.18,6).translate(0,.32,0),...[0,1,2].map(_=>new bt(.08,1.5,.14).translate(.5,.9,0).rotateY(_*Math.PI*2/3)),new ri(.5,.05,6,24).rotateX(Math.PI/2).translate(0,1.62,0)].map(_=>_.toNonIndexed())),c=At([new xt(.26,.26,.8,16),new xt(.33,.33,.1,16).translate(0,.45,0),new xt(.33,.33,.1,16).translate(0,-.45,0),new ri(.29,.035,6,20).rotateX(Math.PI/2)]),l=e.canvas2d(8,128),u=l.getContext("2d"),h=u.createLinearGradient(0,0,0,128);h.addColorStop(0,"rgba(255, 255, 255, 0)"),h.addColorStop(1,"rgba(255, 255, 255, 1)"),u.fillStyle=h,u.fillRect(0,0,8,128);const f=new Wr(l),p=kr(e),g=new xt(1.1,.5,34,16,1,!0).translate(0,18,0);for(let _=0;_<Sf;_+=1){const v=new Qt;v.name=`cell-${_}`;const d=new st(o,r);d.castShadow=!0,d.receiveShadow=!0;const m=new st(c,a);m.position.y=1.35;const y=new sn({map:f,color:wf,transparent:!0,opacity:.3,blending:jt,depthWrite:!1,side:_n,fog:!1}),M=new st(g,y),E=new ah(new Al({map:p,color:wf,transparent:!0,opacity:.7,blending:jt,depthWrite:!1}));E.position.y=1.4,E.scale.setScalar(4.4),v.add(d,m,M,E),v.visible=!1,t.add(v),this.stands.push(v),this.cores.push(m),this.beams.push(M),this.beamMaterials.push(y),this.halos.push(E),this.list.push({at:new G(0,-500,0),building:null,taken:!0})}this.carried=new ci(c,a,Sf),this.carried.frustumCulled=!1,this.carried.count=0,t.add(this.carried)}reset(){const e=[this.city.buildings[6*Gn+4]],t=(i,s)=>e.every(r=>Math.abs(r.i-i.i)+Math.abs(r.j-i.j)>=s);for(const[i,s]of[[0,2],[1,2],[2,4]]){const r=this.city.buildings.filter(o=>(o.role==="plain"||o.role==="spire")&&o.district===i&&Math.abs(o.i-4)<=3&&o.j>=1&&o.j<=7);for(let o=r.length-1;o>0;o-=1){const c=Math.floor(Math.random()*(o+1)),l=r[o];r[o]=r[c],r[c]=l}let a=0;for(const o of[4,3,2,1])for(const c of r)a<s&&t(c,o)&&(o<2||this.city.generators.every(l=>Math.abs(l.i-c.i)+Math.abs(l.j-c.j)>=2))&&(e.push(c),a+=1)}return this.list.forEach((i,s)=>{const r=s<e.length?e[s]:null;i.building=r,i.taken=r===null,r&&i.at.set(r.x,r.roof+1.4,r.z+(r.role==="spire"?3.4:0));const a=this.stands[s];a.visible=r!==null,r&&a.position.set(i.at.x,r.roof,i.at.z)}),e}nearest(e,t){return this.list.filter(i=>!i.taken).sort((i,s)=>i.at.distanceTo(e)-s.at.distanceTo(e)).slice(0,t)}update(e,t,i,s,r){let a=null;this.list.forEach((o,c)=>{const l=!o.taken;this.cores[c].visible=l,this.beams[c].visible=l,this.halos[c].visible=l,l&&(this.cores[c].rotation.y+=e*1.8,this.cores[c].position.y=1.4+Math.sin(t*2+c)*.08,this.beamMaterials[c].opacity=.34*Math.max(.15,Math.min(1,(o.at.distanceTo(s)-8)/36)),this.spot.copy(o.at).sub(i),this.spot.y*=.7,this.spot.length()<tR&&(a=o))}),this.carried.count=Math.min(Sf,r);for(let o=0;o<this.carried.count;o+=1){const c=t*2.1+o/this.carried.count*Math.PI*2;this.spot.set(i.x+Math.cos(c)*.95,i.y-.1+Math.sin(t*3+o)*.12,i.z+Math.sin(c)*.95),this.turn.setFromEuler(this.lean.set(.4,c,.3)),this.carried.setMatrixAt(o,this.matrix.compose(this.spot,this.turn,this.size.setScalar(.42)))}return this.carried.instanceMatrix.needsUpdate=!0,a}}const iR=7,sR=42,Mv=95;class rR{constructor(e,t,i,s){this.city=i,this.particles=s,this.list=[],this.wanted=0,this.pace=1,this.models=[],this.due=3,this.to=new G,this.step=new G,this.forward=new G(0,0,1);const r=bi(e,"metal",521),a=new ot({color:2845292,map:r.map,bumpMap:r.bump,bumpScale:.6,roughness:.4,metalness:.6}),o=new ot({color:14711340,map:r.map,roughness:.5,metalness:.35}),c=new ot({color:2106924,map:r.map,roughness:.55,metalness:.6}),l=At([new Tt(.52,18,12).scale(.8,.62,1.25),new Ti(.2,.9,10).rotateX(-Math.PI/2).translate(0,.06,-.95),new bt(2.1,.09,.24).translate(0,.1,0)]),u=[-1.15,1.15].map(d=>new ri(.62,.075,8,26).rotateX(Math.PI/2).translate(d,.12,0));u.push(new bt(.06,.5,.36).translate(0,.3,-1.2));const h=At(u),f=At([-.3,.3].map(d=>new is(.035,.42,3,6).rotateZ(d*1.4).translate(d*1.2,-.5,.1))),p=At([0,1,2].map(d=>new bt(.56,.02,.1).translate(.28,0,0).rotateY(d*Math.PI*2/3))),g=kr(e),_=new bt(.07,.07,1).translate(0,0,.5),v=new sn({color:new Je(3,1.1,.2),transparent:!0,opacity:.5,blending:jt,depthWrite:!1});for(let d=0;d<iR;d+=1){const m=new Qt;m.name=`drone-${d}`;const y=(w,C,A=0,N=0,k=0)=>{const q=new st(w,C);return q.position.set(A,N,k),q.castShadow=!0,m.add(q),q};y(l,a),y(h,o),y(f,c);const M=[y(p,c,-1.15,.12,0),y(p,c,1.15,.12,0)],E=new ot({color:1575938,map:r.map,emissive:16752688,emissiveIntensity:3,roughness:.2});y(new Tt(.22,14,10),E,0,-.04,.56);const T=new ah(new Al({map:g,color:16752688,transparent:!0,opacity:.6,blending:jt,depthWrite:!1}));T.position.set(0,-.04,.8),m.add(T),m.visible=!1;const x=new st(_,v);x.frustumCulled=!1,x.visible=!1,t.add(m,x),this.models.push({group:m,rotors:M,eye:E,halo:T,line:x}),this.list.push({id:100+d,kind:"drone",at:new G(0,-500,0),alive:!1,used:!1,state:"roam",timer:0,velocity:new G,way:new G})}}clear(){for(const e of this.list)e.used=!1,e.alive=!1;for(const e of this.models)e.group.visible=!1,e.line.visible=!1;this.due=3,this.wanted=0}get hunting(){let e=0;for(const t of this.list)t.alive&&t.state!=="roam"&&(e+=1);return e}rouse(){for(const e of this.list)e.alive&&e.state==="roam"&&(e.state="chase",e.timer=1.2)}down(e){e.alive&&(e.alive=!1,e.state="falling",e.timer=1.8,e.velocity.multiplyScalar(.4),e.velocity.y=3,this.due=Math.max(this.due,13),this.particles.burst(e.at.x,e.at.y,e.at.z,30,9,.7,.24,3,1.5,.4,-9),this.particles.burst(e.at.x,e.at.y,e.at.z,8,3,.9,1.3,.12,.1,.09,1))}launch(e){const t=this.list.find(r=>!r.used);if(!t)return;const i=Math.random()*Math.PI*2;t.used=!0,t.alive=!0,t.state="roam",t.timer=0;const s=yi-8;t.at.set(Math.max(-s,Math.min(s,e.at.x+Math.cos(i)*75)),Math.max(70,e.at.y+26),Math.max(-s,Math.min(s,e.at.z+Math.sin(i)*75))),t.velocity.set(0,0,0),t.way.copy(t.at)}update(e,t,i,s,r){const a=Math.atan2(i.chest.z-s.z,i.chest.x-s.x);let o=0,c=0;for(const l of this.list)l.alive&&(o+=1),l.alive&&(l.state==="glare"||l.state==="lunge")&&(c+=1);this.due-=e,o<this.wanted&&this.due<=0&&(this.launch(i),this.due=5),this.list.forEach((l,u)=>{const h=this.models[u];if(h.group.visible=l.used,h.line.visible=!1,!l.used)return;l.timer-=e,this.to.copy(i.chest).sub(l.at);const f=this.to.length(),p=f<Mv&&this.city.clear(l.at.x,l.at.y,l.at.z,i.chest.x,i.chest.y,i.chest.z);let g=0;if(l.state==="falling")l.velocity.y-=22*e,l.at.addScaledVector(l.velocity,e),h.group.rotation.x+=e*5,h.group.rotation.z+=e*7,Math.random()<e*40&&this.particles.emit({x:l.at.x,y:l.at.y,z:l.at.z,vx:0,vy:1,vz:0,life:.9,size:.9,r:.5,g:.22,b:.06,lift:1}),(l.timer<=0||l.at.y<this.city.ground(l.at.x,l.at.z,l.at.y+1)+.2)&&(this.particles.burst(l.at.x,l.at.y+.3,l.at.z,16,6,.5,.3,2.4,1.2,.4,-6),l.used=!1,h.group.visible=!1);else{if(l.state==="roam"){if(l.at.distanceTo(l.way)<5||l.timer<=0){const m=Math.random()*Math.PI*2,y=18+Math.random()*26;l.way.set(i.at.x+Math.cos(m)*y,i.at.y+9+Math.random()*10,i.at.z+Math.sin(m)*y),l.timer=6}this.fly(l,l.way,9,1.4,e),p&&f<sR&&(l.state="chase",l.timer=1.6/this.pace,r.found(l))}else if(l.state==="chase"){const m=a+Math.sin(t*.5+u*2.4)*1.15;this.step.set(i.chest.x+Math.cos(m)*9,i.chest.y+4+Math.sin(t*1.3+u)*1.2,i.chest.z+Math.sin(m)*9),this.fly(l,this.step,16+this.pace,2.6,e),f>Mv&&(l.state="roam",l.timer=0),g=.35,p&&f<17&&l.timer<=0&&c<1&&(l.state="glare",l.timer=.85/this.pace,c+=1,r.glare(l))}else if(l.state==="glare")l.velocity.multiplyScalar(Math.max(0,1-e*5)),l.at.addScaledVector(l.velocity,e),g=1,l.timer>.24&&l.way.copy(i.chest).addScaledVector(i.velocity,.22).sub(l.at).normalize(),h.line.visible=!0,h.line.position.copy(l.at),h.line.quaternion.setFromUnitVectors(this.forward,l.way),h.line.scale.set(l.timer<.24?2.4:1,l.timer<.24?2.4:1,24),l.timer<=0&&(l.state="lunge",l.timer=.8,r.lunge(l));else if(l.state==="lunge"){g=1;const m=33*e;if(this.city.ray(l.at,l.way,m+.7)<m+.7){r.crashed(l),this.down(l);return}l.at.addScaledVector(l.way,m),l.velocity.copy(l.way).multiplyScalar(33),this.particles.emit({x:l.at.x,y:l.at.y,z:l.at.z,vx:0,vy:0,vz:0,life:.3,size:.7,r:.9,g:.4,b:.08}),this.to.copy(i.chest).sub(l.at).length()<1.55&&(r.hurt(.12,l.at.x,l.at.z,"drone"),l.timer=0),l.timer<=0&&(l.state="dazed",l.timer=1.7)}else l.velocity.multiplyScalar(Math.max(0,1-e*4)),l.at.addScaledVector(l.velocity,e),l.timer<=0&&(l.state="chase",l.timer=2.1/this.pace);this.city.resolve(l.at,1,.8),l.at.y=Math.max(l.at.y,this.city.ground(l.at.x,l.at.z,l.at.y+1)+1.3);let d=(l.state==="roam"?Math.atan2(l.velocity.x,l.velocity.z):Math.atan2(i.chest.x-l.at.x,i.chest.z-l.at.z))-h.group.rotation.y;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;h.group.rotation.y+=d*Math.min(1,e*7),h.group.rotation.x+=(Math.min(.6,l.velocity.length()*.02)+(l.state==="dazed"?.5:0)-h.group.rotation.x)*Math.min(1,e*6),h.group.rotation.z=l.state==="dazed"?Math.sin(t*14)*.22:Math.sin(t*2+u)*.05}h.group.position.copy(l.at),l.at.distanceTo(s)<3.2&&(h.group.visible=!1);for(const v of h.rotors)v.rotation.y+=e*(l.state==="dazed"?12:44);const _=l.state==="dazed"||l.state==="falling"?.15:.6+g;h.eye.emissive.setRGB(1,.6-g*.42,.16-g*.1),h.eye.emissiveIntensity=_*3,h.halo.material.color.copy(h.eye.emissive),h.halo.scale.setScalar(1+_*1.6)})}fly(e,t,i,s,r){this.to.copy(t).sub(e.at);const a=this.to.length();this.to.multiplyScalar(Math.min(i,a*2.4)/Math.max(.01,a)),e.velocity.lerp(this.to,1-Math.exp(-r*s)),e.at.addScaledVector(e.velocity,r)}}const Ef=30,Sv=40,aR=19,wv=.5;function hn(n,e){const t=new Je(e),i=n.getAttribute("position").count,s=new Float32Array(i*3);for(let r=0;r<i;r+=1)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new mn(s,3)),n.index?n.toNonIndexed():n}class oR{constructor(e,t,i,s){this.city=i,this.particles=s,this.list=[],this.pace=1,this.damage=.14,this.glare=1,this.models=[],this.rounds=[],this.matrix=new _t,this.quaternion=new rs,this.a=new G,this.b=new G,this.stretch=new G,this.forward=new G(0,0,1),this.aims=new Map;const r=bi(e,"cloth",311),a=new ot({vertexColors:!0,map:r.map,bumpMap:r.bump,bumpScale:1,roughness:.82,envMapIntensity:1.4}),o=new ot({color:4870234,map:r.map,roughness:.4,metalness:.7}),c=new ot({color:10119740,map:r.map,roughness:.7}),l=new ot({color:2236962,emissive:16770736,emissiveIntensity:4}),u=e.canvas2d(32,128),h=u.getContext("2d"),f=h.createLinearGradient(0,0,0,128);f.addColorStop(0,"rgba(255, 255, 255, 1)"),f.addColorStop(.35,"rgba(255, 255, 255, 0.35)"),f.addColorStop(1,"rgba(255, 255, 255, 0)"),h.fillStyle=f,h.fillRect(0,0,32,128);const p=new Wr(u),g=kr(e),_=new Ti(Math.tan(wv*.62)*11,11,20,1,!0);_.translate(0,-5.5,0).rotateX(-Math.PI/2);const v=(E,T,x)=>{const w=new Tt(.145,14,10).scale(.92,1.12,.96).translate(0,1.66,.015),C=[hn(new xt(.26,.19,.6,12).scale(1.1,1,.72).translate(0,1.2,0),E),hn(new xt(.2,.29,.36,12).scale(1.05,1,.8).translate(0,.82,0),E),hn(new Tt(.28,12,8).scale(1.1,.42,.72).translate(0,1.48,0),E),hn(new xt(.07,.08,.14,8).translate(0,1.54,0),15328214),hn(w,15920610),hn(new ri(.075,.018,5,12,Math.PI).rotateZ(Math.PI).scale(1,.75,1).translate(0,1.62,.14),12850476),hn(new Tt(.028,8,6).translate(0,1.665,.16),14164026),hn(new Tt(.024,6,5).translate(-.052,1.71,.128),1314844),hn(new Tt(.024,6,5).translate(.052,1.71,.128),1314844),hn(new Tt(.1,8,6).translate(-.12,1.75,-.03),x),hn(new Tt(.1,8,6).translate(.12,1.75,-.03),x),hn(new Tt(.12,8,6).translate(0,1.8,-.05),x),hn(new bt(.05,.34,.02).translate(0,1.28,.175),14729788),hn(new is(.068,.4,4,8).rotateZ(-.16).translate(-.33,1.2,0),E)],A=At([hn(new is(.088,.56,4,8).translate(0,-.36,0),T),hn(new bt(.13,.1,.28).translate(0,-.76,.05),1447452)]),N=At([hn(new is(.068,.42,4,8).rotateX(-Math.PI/2).translate(0,0,.26),E),hn(new Tt(.066,8,6).translate(0,0,.54),15328214)]);return{body:At(C),leg:A,arm:N}},d={thug:v(7158432,2964012,4177738),gunner:v(3115594,3680074,14832684)},m=new xt(.052,.028,.85,8).rotateX(-.5).translate(0,.36,.72),y=At([new bt(.07,.11,.62).translate(0,0,.72),new xt(.1,.1,.06,12).rotateZ(Math.PI/2).translate(0,-.1,.74),new xt(.025,.025,.34,8).rotateX(Math.PI/2).translate(0,.02,1.18)]),M=new xt(.05,.035,.2,10).rotateX(Math.PI/2);for(let E=0;E<Ef;E+=1){const T=E%5<3?"thug":"gunner",x=d[T],w=new Qt;w.name=`foe-${E}`;const C=(L,F,z,K,te,X)=>{const j=new st(L,F);return j.position.set(K,te,X),j.castShadow=!0,j.receiveShadow=!0,z.add(j),j},A=C(x.body,a,w,0,0,0),N=C(x.leg,a,w,-.12,.8,0),k=C(x.leg,a,w,.12,.8,0),q=new Qt;q.position.set(.31,1.4,.02),A.add(q),C(x.arm,a,q,0,0,0);const P=C(y,o,q,0,0,0),O=C(m,c,q,0,0,0);P.visible=T==="gunner",O.visible=T==="thug",C(M,o,A,-.36,1.02,.18);const Y=C(new eo(.045,10),l,A,-.36,1.02,.285);Y.castShadow=!1;const I=new st(_,new sn({map:p,color:16768926,transparent:!0,opacity:.12,blending:jt,depthWrite:!1,side:_n,fog:!1}));I.position.set(-.36,1.02,.3),I.rotation.x=.09,A.add(I);const B=new st(new wi(6,9).rotateX(-Math.PI/2),new sn({map:g,color:16767120,transparent:!0,opacity:.34,blending:jt,depthWrite:!1,fog:!1}));B.position.set(-.3,.07,7.4),w.add(B),w.visible=!1,t.add(w),this.models.push({detour:0,group:w,body:A,legL:N,legR:k,arm:q,gun:P,bat:O,cone:I,pool:B,swing:0,walk:0}),this.list.push({id:E,kind:T,used:!1,at:new G,facing:0,state:"patrol",timer:0,hp:1,alert:0,region:i.start.tiers[0],home:0})}this.tracers=new ci(new bt(.06,.06,1.6),new sn({color:new Je(5,3.4,1.4)}),Sv),this.tracers.frustumCulled=!1,this.tracers.count=0,this.sights=new ci(new bt(.025,.025,1).translate(0,0,.5),new sn({color:new Je(3,.2,.15),transparent:!0,opacity:.55,blending:jt,depthWrite:!1}),Ef),this.sights.frustumCulled=!1,this.sights.count=0,t.add(this.tracers,this.sights)}clear(){for(const e of this.list)e.used=!1;for(const e of this.models)e.group.visible=!1;this.rounds.length=0,this.aims.clear(),this.tracers.count=0,this.sights.count=0}get hunting(){let e=0;for(const t of this.list)t.used&&t.state!=="patrol"&&t.state!=="down"&&(e+=1);return e}get attacking(){let e=0;for(const t of this.list)t.used&&(t.state==="windup"||t.state==="aim")&&(e+=1);return e}spawn(e,t,i,s,r){for(const a of this.list){if(a.used||a.kind!==e)continue;a.used=!0,a.region=t,a.at.set(Math.max(t.x0+1,Math.min(t.x1-1,i)),t.y1,Math.max(t.z0+1,Math.min(t.z1-1,s))),a.facing=Math.random()*Math.PI*2,a.state="patrol",a.timer=Math.random()*2,a.hp=e==="thug"?2:1,a.alert=0,a.home=r;const o=this.models[a.id];return o.group.visible=!0,o.body.rotation.set(0,0,0),o.group.rotation.set(0,0,0),o.swing=0,a}return null}tell(e,t,i){for(const s of this.list)s.used&&s.state==="patrol"&&s.at.distanceTo(e)<t&&(s.alert=Math.min(1,s.alert+i))}relieve(e,t){if(this.list.some(r=>r.kind===e&&!r.used))return;let i=null,s=85;for(const r of this.list){const a=r.at.distanceTo(t.at);r.kind===e&&r.state==="patrol"&&a>s&&(s=a,i=r)}i&&(i.used=!1,this.models[i.id].group.visible=!1)}garrison(e,t,i){const s=e.tiers[e.tiers.length-1];for(let r=0;r<t+i;r+=1){const a=r/(t+i)*Math.PI*2+e.id;this.spawn(r<t?"thug":"gunner",s,e.x+Math.cos(a)*7,e.z+Math.sin(a)*7,r)}}call(e,t,i,s){let r=e.tiers[e.tiers.length-1];for(const l of e.tiers)Math.abs(t.at.y-l.y1)<1.6&&(r=l);const a=r===e.tiers[e.tiers.length-1],o=t.at.y-r.y1>1.6?i:0;let c=0;for(let l=0;l<i+s;l+=1){const u=a?e.door.x+l%2*1.2:t.at.x>e.x?r.x0+1.5:r.x1-1.5,h=a?e.door.z+Math.floor(l/2)*1.2:t.at.z>e.z?r.z0+1.5:r.z1-1.5,f=l<i-o?"thug":"gunner";this.relieve(f,t);const p=this.spawn(f,r,u,h,l);p&&(p.state="hunt",p.alert=1,p.timer=0,p.facing=Math.atan2(t.at.x-p.at.x,t.at.z-p.at.z),this.particles.burst(p.at.x,p.at.y+1,p.at.z,10,2,.7,.5,.25,.4,.2),c+=1)}return c}near(e,t,i){let s=null,r=1/0;for(const a of this.list){if(!a.used||a.state==="down")continue;const o=a.at.x-e.x,c=a.at.y-e.y,l=a.at.z-e.z,u=Math.hypot(o,c,l);if(u>i||c>3)continue;const h=(-Math.sin(t)*o-Math.cos(t)*l)/Math.max(.01,Math.hypot(o,l));if(h<.1&&u>3)continue;const f=u-h*3;f<r&&(r=f,s=a)}return s}hit(e,t,i){const s=e.state==="patrol"&&e.alert<1,r=e.state==="stunned"||e.state==="laughing";e.hp-=s||r?2:1,e.facing=Math.atan2(t-e.at.x,i-e.at.z);const a=Math.hypot(e.at.x-t,e.at.z-i)||1;return e.at.x+=(e.at.x-t)/a*.6,e.at.z+=(e.at.z-i)/a*.6,e.hp<=0?(e.state="down",e.timer=5,s?"silent":"down"):(e.state="stunned",e.timer=.6,e.alert=1,"hurt")}stun(e,t){e.state!=="down"&&(e.state="stunned",e.timer=Math.max(e.timer,t),e.alert=1)}gas(e,t,i,s){let r=0;for(const a of this.list)!a.used||a.state==="down"||a.state==="laughing"||Math.hypot(a.at.x-e,a.at.y+1-t,a.at.z-i)>s||(a.state="laughing",a.timer=5,a.alert=1,r+=1);return r}walk(e,t,i,s,r){const a=t-e.at.x,o=i-e.at.z,c=Math.hypot(a,o);if(this.face(e,Math.atan2(a,o),r*7),c<.05)return c;const l=Math.min(c,s*r),u=this.models[e.id];u.detour=Math.max(0,u.detour-r);const h=u.detour>0?e.id%2?1.25:-1.25:0,f=(a*Math.cos(h)-o*Math.sin(h))/c,p=(a*Math.sin(h)+o*Math.cos(h))/c,g=e.at.x,_=e.at.z;e.at.x+=f*l,e.at.z+=p*l,this.city.resolve(e.at,.4,1.8),c>1.5&&Math.hypot(e.at.x-g,e.at.z-_)<l*.75&&(u.detour=.9);const v=e.region;return e.at.x=Math.max(v.x0+.9,Math.min(v.x1-.9,e.at.x)),e.at.z=Math.max(v.z0+.9,Math.min(v.z1-.9,e.at.z)),e.at.y=v.y1,this.models[e.id].walk+=l*2.6,c}face(e,t,i){let s=t-e.facing;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;e.facing+=s*Math.min(1,i)}update(e,t,i,s){let r=0;for(const a of this.list){if(!a.used)continue;const o=this.models[a.id];a.timer-=e;const c=i.at.x-a.at.x,l=i.at.z-a.at.z,u=i.at.y-a.at.y,h=Math.hypot(c,l),f=Math.hypot(h,u),p=Math.atan2(c,l),g=Math.abs(u)<2&&i.at.x>a.region.x0-1&&i.at.x<a.region.x1+1&&i.at.z>a.region.z0-1&&i.at.z<a.region.z1+1;let _=!1;f<60&&a.state!=="down"&&(_=this.city.clear(a.at.x,a.at.y+1.6,a.at.z,i.chest.x,i.chest.y,i.chest.z));const v=this.attacking;if(a.state==="patrol"){const x=(a.region.x1-a.region.x0)/2-3,w=(a.region.z1-a.region.z0)/2-3,C=Math.floor(t/9+a.home*1.4+a.id)%4,A=(a.region.x0+a.region.x1)/2+(C===0||C===3?-x:x)*.72,N=(a.region.z0+a.region.z1)/2+(C<2?-w:w)*.72;this.walk(a,A,N,1.7,e)<.6&&(a.facing+=Math.sin(t*1.1+a.id)*e*1.2);let k=p-a.facing;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;const q=_&&f<aR*(.6+this.glare*.4)&&Math.abs(k)<wv&&u>-6&&u<7,P=_&&i.grounded&&f<3.6&&Math.hypot(i.velocity.x,i.velocity.z)>5;if(a.alert=Math.max(0,Math.min(1,a.alert+(q?e*(f<8?3.4:1.9)*this.pace*this.glare:P?e*1.6:-e*.4))),a.alert>=1){a.state="hunt",a.timer=.35,s.spotted(a);for(const O of this.list)O.used&&O!==a&&O.state==="patrol"&&O.region===a.region&&(O.alert=Math.max(O.alert,.7))}}else if(a.state==="hunt")!_&&!g?(a.alert-=e*.16,a.alert<=0&&(a.state="patrol",a.alert=0)):a.alert=1,a.kind==="thug"?g?(this.walk(a,i.at.x,i.at.z,5.4*(.85+this.pace*.15),e),h<1.9&&Math.abs(u)<1.7&&a.timer<=0&&v<2&&(a.state="windup",a.timer=.55/this.pace)):_&&this.walk(a,i.at.x,i.at.z,3.4,e):(this.face(a,p,e*6),g&&h<5&&this.walk(a,a.at.x-c,a.at.z-l,2.2,e),this.face(a,p,e*8),_&&f<46&&a.timer<=0&&v<2&&(a.state="aim",a.timer=1.05/this.pace,this.aims.set(a.id,new G().copy(i.chest))));else if(a.state==="windup")this.face(a,p,e*5),o.swing=Math.min(1,o.swing+e*4),a.timer<=0&&(s.swing(),o.swing=-1,h<2.4&&Math.abs(u)<1.7&&s.hurt(this.damage,a.at.x,a.at.z,"thug"),a.state="hunt",a.timer=1/this.pace);else if(a.state==="aim"){this.face(a,p,e*8);const x=this.aims.get(a.id);x&&a.timer>.3&&x.lerp(i.chest,Math.min(1,e*9)),!_&&a.timer>.3?(a.state="hunt",a.timer=.6):a.timer<=0&&(a.state="fire",a.timer=.34,o.swing=3)}else if(a.state==="fire"){const x=Math.ceil(Math.max(0,a.timer)/.12),w=this.aims.get(a.id);if(w&&o.swing>x&&this.rounds.length<Sv){o.swing=x,this.a.set(a.at.x+Math.sin(a.facing)*1.2,a.at.y+1.42,a.at.z+Math.cos(a.facing)*1.2),this.b.subVectors(w,this.a).normalize(),this.b.x+=(Math.random()-.5)*.025,this.b.y+=(Math.random()-.5)*.02;const C=Math.min(70,this.city.ray(this.a,this.b,70));this.rounds.push({x:this.a.x,y:this.a.y,z:this.a.z,dx:this.b.x,dy:this.b.y,dz:this.b.z,left:C,fromX:a.at.x,fromZ:a.at.z}),this.particles.burst(this.a.x,this.a.y,this.a.z,4,3,.12,.5,3,2,.8),s.shot(a)}a.timer<=0&&(a.state="hunt",a.timer=(1.7+Math.random()*.8)/this.pace,o.swing=0)}else if(a.state==="stunned"||a.state==="laughing")a.timer<=0&&(a.state="hunt",a.timer=.3);else if(a.state==="down"&&a.timer<=0){a.used=!1,o.group.visible=!1;continue}if(o.group.visible=f<170,!o.group.visible)continue;const d=a.state==="down",m=a.state==="laughing";o.group.position.copy(a.at),o.group.rotation.y=a.facing;const y=d?Math.min(1,(5-a.timer)*4.5):0;o.body.rotation.x+=((d?0:a.state==="stunned"?.4:m?.45+Math.sin(t*17)*.13:a.state==="hunt"?.12:0)-o.body.rotation.x)*Math.min(1,e*10),o.group.rotation.x=-y*1.5,o.group.position.y=a.at.y+y*.22,o.body.position.y=m?Math.abs(Math.sin(t*17))*.06:0;const M=Math.sin(o.walk)*(d?.1:.62);if(o.legL.rotation.x=M,o.legR.rotation.x=-M,a.kind==="thug")o.swing<0&&(o.swing=Math.min(0,o.swing+e*3)),o.arm.rotation.x=a.state==="windup"?-o.swing*1.7:o.swing<0?.9*-o.swing:.35,o.arm.rotation.y=o.swing<0?o.swing*1.1:0;else{const x=this.aims.get(a.id),w=x&&(a.state==="aim"||a.state==="fire")?Math.atan2(x.y-a.at.y-1.4,Math.hypot(x.x-a.at.x,x.z-a.at.z)):-.45;o.arm.rotation.x+=(-w-o.arm.rotation.x)*Math.min(1,e*12)}const E=!d&&!m;o.cone.visible=E,o.pool.visible=E&&a.state!=="stunned";const T=a.state==="patrol"?a.alert:1;for(const x of[o.cone,o.pool])x.material instanceof sn&&x.material.color.setRGB(1,.85-T*.5,.56-T*.42);if(a.state==="aim"&&r<Ef){const x=this.aims.get(a.id);if(x){this.a.set(a.at.x+Math.sin(a.facing)*1.1,a.at.y+1.42,a.at.z+Math.cos(a.facing)*1.1),this.b.subVectors(x,this.a);const w=this.b.length();this.quaternion.setFromUnitVectors(this.forward,this.b.normalize());const C=a.timer<.3?2.6:1;this.sights.setMatrixAt(r,this.matrix.compose(this.a,this.quaternion,this.stretch.set(C,C,w))),r+=1}}}this.sights.count=r,this.sights.instanceMatrix.needsUpdate=!0;for(let a=this.rounds.length-1;a>=0;a-=1){const o=this.rounds[a],c=58*e,l=i.chest.x-o.x,u=i.chest.y-.25-o.y,h=i.chest.z-o.z,f=Math.max(0,Math.min(c,l*o.dx+u*o.dy+h*o.dz)),p=Math.hypot(l-o.dx*f,(u-o.dy*f)*.6,h-o.dz*f);o.x+=o.dx*c,o.y+=o.dy*c,o.z+=o.dz*c,o.left-=c,p<.55?(s.hurt(this.damage*.6,o.fromX,o.fromZ,"gunner"),this.rounds.splice(a,1)):o.left<=0&&(this.particles.burst(o.x,o.y,o.z,5,4,.25,.14,2,1.4,.7,-9),this.rounds.splice(a,1))}this.rounds.forEach((a,o)=>{this.quaternion.setFromUnitVectors(this.forward,this.a.set(a.dx,a.dy,a.dz).normalize()),this.tracers.setMatrixAt(o,this.matrix.compose(this.b.set(a.x,a.y,a.z),this.quaternion,this.stretch.set(1,1,1)))}),this.tracers.count=this.rounds.length,this.tracers.instanceMatrix.needsUpdate=!0}}const iu=46,lR=52;class cR{constructor(e,t,i,s){this.city=i,this.particles=s,this.flights=[],this.meshes=[],this.to=new G;const r=new Dy,a=[[0,.1],[.05,.16],[.09,.09],[.26,.12],[.42,-.04],[.26,-.01],[.17,-.09],[.08,-.04],[0,-.14]];a.forEach(([u,h],f)=>{f===0?r.moveTo(u,h):r.lineTo(u,h)});for(let u=a.length-2;u>0;u-=1)r.lineTo(-a[u][0],a[u][1]);const o=new Dm(r,{depth:.02,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1});o.rotateX(-Math.PI/2),o.scale(1.5,1.5,1.5);const c=bi(e,"metal",401),l=new ot({color:10135226,map:c.map,roughness:.25,metalness:.85,emissive:2770288,emissiveIntensity:.8});for(let u=0;u<4;u+=1){const h=new st(o,l);h.visible=!1,t.add(h),this.meshes.push(h),this.flights.push({on:!1,at:new G,way:new G,left:0,foe:null,balloon:null,quarry:null,spin:0})}}clear(){for(const e of this.flights)e.on=!1;for(const e of this.meshes)e.visible=!1}throwFrom(e,t,i,s,r){const a=this.flights.find(o=>!o.on);a&&(a.on=!0,a.at.copy(e),a.way.copy(t).normalize(),a.left=iu+6,a.foe=i,a.balloon=s,a.quarry=r)}update(e,t){this.flights.forEach((i,s)=>{const r=this.meshes[s];if(r.visible=i.on,!i.on)return;const a=lR*e;if(i.foe&&(!i.foe.used||i.foe.state==="down")&&(i.foe=null),i.balloon&&!i.balloon.alive&&(i.balloon=null),i.quarry&&!i.quarry.alive&&(i.quarry=null),i.foe||i.balloon||i.quarry){i.foe?this.to.copy(i.foe.at).setY(i.foe.at.y+1.35):i.balloon?this.to.copy(i.balloon.at):i.quarry&&this.to.copy(i.quarry.at),this.to.sub(i.at);const o=this.to.length();if(o<=a+.7){i.on=!1,r.visible=!1,i.foe?t.foe(i.foe):i.balloon?t.balloon(i.balloon):i.quarry&&t.quarry(i.quarry);return}i.way.copy(this.to).multiplyScalar(1/o)}else if(this.city.ray(i.at,i.way,a)<a){i.on=!1,r.visible=!1,t.wall(i.at.x,i.at.y,i.at.z);return}if(i.at.addScaledVector(i.way,a),i.left-=a,i.left<=0){i.on=!1,r.visible=!1;return}i.spin+=e*34,r.position.copy(i.at),r.rotation.set(.25,i.spin,.2),this.particles.emit({x:i.at.x,y:i.at.y,z:i.at.z,vx:0,vy:0,vz:0,life:.22,size:.35,r:.25,g:.4,b:.75})})}}class uR{constructor(e){this.a=new G,this.b=new G,this.axis=new G(0,1,0);const t=new ot({color:11450568,roughness:.4,metalness:.6,emissive:8163504,emissiveIntensity:.7});this.mesh=new st(new xt(.022,.022,1,5).translate(0,.5,0),t),this.claw=new st(new Ti(.11,.3,4),t),this.mesh.frustumCulled=!1,e.add(this.mesh,this.claw),this.hide()}hide(){this.mesh.visible=!1,this.claw.visible=!1}draw(e,t,i,s,r){this.a.set(t-e.x,i-e.y,s-e.z);const a=this.a.length()*r;this.a.normalize(),this.b.copy(e).addScaledVector(this.a,a),this.mesh.position.copy(e),this.mesh.quaternion.setFromUnitVectors(this.axis,this.a),this.mesh.scale.set(1,Math.max(.01,a),1),this.claw.position.copy(this.b),this.claw.quaternion.copy(this.mesh.quaternion),this.mesh.visible=!0,this.claw.visible=!0}}function hR(n,e,t){const i=bi(n,"metal",421),s=new ot({color:12618282,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.5,metalness:.45}),r=new ot({color:3949132,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.5,metalness:.7}),a=new ot({color:11823162,map:i.map,roughness:.35,metalness:.85}),o=new xt(1.05,1.05,3.3,24).rotateZ(Math.PI/2).translate(0,1.5,0),c=At([o,new bt(1.5,1.5,1.7).translate(2.15,1.25,0)].map(M=>M.toNonIndexed())),l=[new bt(6.4,.4,2.8).translate(0,.2,0)];for(const M of[-1.4,-.7,0,.7,1.4])l.push(new ri(1.1,.055,6,28).rotateY(Math.PI/2).translate(M,1.5,0));l.push(new xt(.16,.16,2.2,10).translate(.9,3.2,.3),new xt(.16,.16,2.6,10).translate(1.4,3.4,-.3),new bt(.9,1.5,.35).translate(-1,1.1,1.35),new xt(1.02,1.02,.12,24,1,!0).rotateZ(Math.PI/2).translate(-1.95,1.5,0));const u=At(l.map(M=>M.index?M.toNonIndexed():M)),h=At([-2.5,-2.9].map(M=>new ri(.62,.12,8,20).rotateY(Math.PI/2).translate(M,1.4,0))),f=At([0,1,2,3,4,5].map(M=>new bt(.05,.86,.3).rotateY(.5).translate(0,.45,0).rotateX(M*Math.PI/3))),p=kr(n),g=n.canvas2d(16,256),_=g.getContext("2d"),v=_.createLinearGradient(0,0,0,256);v.addColorStop(0,"rgba(255, 255, 255, 0)"),v.addColorStop(1,"rgba(255, 255, 255, 1)"),_.fillStyle=v,_.fillRect(0,0,16,256);const d=new Wr(g),m=new zm(16728096,40,26,1.8);e.add(m);let y=1/0;return t.generators.map((M,E)=>{const T=new Qt;T.name=`generator-${E}`,T.position.set(M.x,M.roof,M.z);const x=(z,K)=>{const te=new st(z,K);return te.castShadow=!0,te.receiveShadow=!0,T.add(te),te};x(c,s),x(u,r),x(h,a);const w=x(f,r);w.position.set(-1.96,1.5,0);const C=new ot({color:3342336,emissive:16719888,emissiveIntensity:3});x(new Tt(.2,12,8),C).position.set(-1,2,1.4);const N=new ot({color:1052688,emissive:16726560,emissiveIntensity:1.4});for(const z of[-1.25,-.95])x(new eo(.11,14),N).position.set(z,1.45,1.54);const k=new Al({map:p,color:16723992,transparent:!0,opacity:.6,blending:jt,depthWrite:!1}),q=new ah(k);q.position.set(-1,2,1.6),q.scale.setScalar(2.4),T.add(q);const P=new sn({map:d,color:16726560,transparent:!0,opacity:.3,blending:jt,depthWrite:!1,side:_n,fog:!1}),O=new st(new xt(2.2,.35,70,20,1,!0).translate(0,38,0),P);T.add(O),e.add(T);const Y=new Je(xs[E].colour),I=new Je(16723992);let B=0,L=0;const F={building:M,district:E,x:M.x,y:M.roof,z:M.z,on:!1,group:T,update(z,K,te,X,j){B+=((F.on?1:te*.5)-B)*Math.min(1,z*2),L+=z*B*26,w.rotation.x=L;const oe=X?.7:.35+.65*Math.max(0,Math.sin(K*4+E)),ue=F.on?1:oe;C.emissive.copy(F.on?Y:I),C.emissiveIntensity=1+ue*3,N.emissive.copy(F.on?Y:I),k.color.copy(F.on?Y:I),k.opacity=.2+ue*.45,P.color.copy(F.on?Y:I),P.opacity=(F.on?.1:.16+oe*.12)*Math.max(0,Math.min(1,(j-16)/40)),E===0&&(y=1/0),j<y&&(y=j,m.position.set(M.x,M.roof+4.2,M.z+2.6),m.color.copy(F.on?Y:I),m.intensity=F.on?130:24+oe*40+te*60),T.position.x=M.x+(B>.1&&!X?Math.sin(K*61)*.008*B:0)}};return F})}function fR(n,e,t){const i=t.signal,s=new G(i.x,i.roof,i.z),r=bi(n,"metal",431),a=new ot({color:4870752,map:r.map,bumpMap:r.bump,bumpScale:.7,roughness:.45,metalness:.7}),o=new Qt;o.name="signal",o.position.copy(s);const c=(C,A,N)=>{const k=new st(C,A);return k.castShadow=!0,k.receiveShadow=!0,N.add(k),k};c(new xt(1.7,1.9,.35,28).translate(0,.17,0),a,o),c(new bt(.25,2.3,.6).translate(-1.55,1.3,0),a,o),c(new bt(.25,2.3,.6).translate(1.55,1.3,0),a,o);const l=new Qt;l.position.y=2.1;const u=new G(s.x+34,168,s.z-150);l.lookAt(u.x-s.x,u.y-s.y-2.1,u.z-s.z),o.add(l),c(new xt(1.35,1.1,1.1,30,1,!0).rotateX(Math.PI/2),a,l),c(new ri(1.36,.09,8,34).translate(0,0,.55),a,l),c(new Tt(1.1,24,10,0,Math.PI*2,0,Math.PI/2).rotateX(-Math.PI/2).translate(0,0,-.5),a,l);const h=Vb(n),f=new ot({color:2106412,emissive:16772800,emissiveMap:h,emissiveIntensity:0,roughness:.15,metalness:.2}),p=c(new eo(1.28,34).translate(0,0,.5),f,l);p.castShadow=!1;const g=u.distanceTo(s)-6,_=n.canvas2d(16,256),v=_.getContext("2d"),d=v.createLinearGradient(0,0,0,256);d.addColorStop(0,"rgba(255, 255, 255, 0.05)"),d.addColorStop(.8,"rgba(255, 255, 255, 0.4)"),d.addColorStop(.97,"rgba(255, 255, 255, 0.75)"),d.addColorStop(1,"rgba(255, 255, 255, 0.2)"),v.fillStyle=d,v.fillRect(0,0,16,256);const m=new sn({map:new Wr(_),color:16772536,transparent:!0,opacity:0,blending:jt,depthWrite:!1,side:_n,fog:!1}),y=new st(new xt(20,1.2,g,36,1,!0).translate(0,g/2,0).rotateX(Math.PI/2),m);l.add(y);const M=new sn({map:h,color:16773060,transparent:!0,opacity:0,blending:jt,depthWrite:!1,fog:!1,side:_n}),E=new st(new wi(74,74),M);E.position.copy(u),E.lookAt(s.x,s.y,s.z),E.renderOrder=11,e.add(E);const T=new zm(16770732,0,34,1.7);T.position.set(0,4.5,3),o.add(T),e.add(o);let x=!1,w=0;return{at:s,set(C){x=C,C||(w=0)},update(C,A){w+=((x?1:0)-w)*Math.min(1,C*1.4);const N=.94+Math.sin(A*2.1)*.04+Math.sin(A*5.3)*.02;f.emissiveIntensity=w*1.3,m.opacity=w*.26*N,M.opacity=w*.85*N,T.intensity=w*80,y.visible=w>.01,E.visible=w>.01}}}const vi=18,vr=9;function dR(n){const e=bi(n,"cloth",211),t=bi(n,"metal",213),i=new ot({color:5923184,map:e.map,bumpMap:e.bump,bumpScale:1.2,roughness:.62,metalness:.1,envMapIntensity:2}),s=new ot({color:2304051,map:t.map,bumpMap:t.bump,bumpScale:.5,roughness:.38,metalness:.45,envMapIntensity:2.4}),r=new ot({color:14196780,map:t.map,roughness:.35,metalness:.75,envMapIntensity:2,emissive:3810304,emissiveIntensity:.6}),a=new ot({color:12884608,map:e.map,roughness:.7}),o=new ot({color:16777215,emissive:14674687,emissiveIntensity:1.6}),c=new ot({color:2765122,map:e.map,bumpMap:e.bump,bumpScale:.8,roughness:.5,metalness:.12,side:_n,envMapIntensity:2.2}),l=new Qt;l.name="batman";const u=new Qt;u.position.y=.96,l.add(u);const h=(F,z,K,te=0,X=0,j=0)=>{const oe=new st(F,z);return oe.position.set(te,X,j),oe.castShadow=!0,oe.receiveShadow=!0,K.add(oe),oe},f=[[.001,0],[.17,0],[.165,.1],[.155,.18],[.2,.34],[.245,.48],[.225,.56],[.1,.63],[.001,.64]].map(([F,z])=>new ve(F,z));h(new oh(f,20),i,u).scale.set(1.12,1,.74),h(new Tt(.12,14,10),s,u,-.27,.51,0).scale.set(1.05,.85,.95),h(new Tt(.12,14,10),s,u,.27,.51,0).scale.set(1.05,.85,.95),h(new ri(.175,.034,8,24).rotateX(Math.PI/2),r,u,0,.06,0).scale.set(1.12,1,.78),h(new bt(.1,.075,.05),r,u,0,.06,.15);for(const F of[-.14,.14])h(new xt(.03,.03,.09,8),r,u,F,.05,.115);h(new xt(.16,.14,.18,14),s,u,0,-.06,0).scale.set(1.1,1,.8);const g=n.canvas2d(256,128),_=g.getContext("2d");_.translate(128,66),_.fillStyle="#ffffff",e1(_,118),_.fill();const v=new Wr(g),d=h(new wi(.34,.17),new ot({color:460811,alphaMap:v,alphaTest:.5,roughness:.4}),u,0,.43,.182);d.rotation.x=-.14;const m=new Qt;m.position.set(0,.74,.01),u.add(m),h(new xt(.085,.13,.16,12),s,m,0,-.1,-.01),h(new Tt(.135,18,14),s,m,0,.04,0).scale.set(.92,1.15,1.05),h(new Tt(.1,14,10),a,m,0,-.035,.048).scale.set(.86,.72,.92),h(new Ti(.03,.08,4).rotateX(Math.PI/2+.5),s,m,0,.025,.145);for(const F of[-1,1]){const z=h(new Ti(.036,.23,5),s,m,F*.083,.24,-.015);z.rotation.z=-F*.06;const K=h(new Tt(.02,8,6),o,m,F*.048,.055,.126);K.scale.set(1.35,.55,.5),K.rotation.z=F*.35}const y=(F,z,K,te,X,j)=>{const oe=new Qt;oe.position.set(F,z,0),u.add(oe),h(new is(X,K-X,5,12),i,oe,0,-K/2,0);const ue=new Qt;ue.position.y=-K,oe.add(ue),h(new is(X*.92,te-X,5,12),s,ue,0,-te/2,0);const de=new Qt;if(de.position.y=-te,ue.add(de),j){h(new Tt(.062,10,8),s,de,0,-.03,.01);for(let Ie=0;Ie<3;Ie+=1){const Xe=h(new Ti(.024,.13,4),s,ue,(F<0?-1:1)*.075,-.1-Ie*.07,-.02);Xe.rotation.z=(F<0?1:-1)*.9}}else h(new bt(.115,.09,.27),s,de,0,-.02,.06),h(new xt(.094,.076,.16,10),s,ue,0,-.09,0);return{root:oe,joint:ue,end:de}},M=y(-.31,.5,.31,.29,.066,!0),E=y(.31,.5,.31,.29,.066,!0),T=y(-.1,-.06,.44,.44,.09,!1),x=y(.1,-.06,.44,.44,.09,!1),w=new Float32Array((vi+1)*(vr+1)*3),C=new Float32Array((vi+1)*(vr+1)*2),A=[];for(let F=0;F<=vr;F+=1)for(let z=0;z<=vi;z+=1){const K=F*(vi+1)+z;C[K*2]=z/vi*3,C[K*2+1]=F/vr*2,F<vr&&z<vi&&A.push(K,K+vi+1,K+1,K+1,K+vi+1,K+vi+2)}const N=new Dt,k=new mn(w,3).setUsage(Cr);N.setAttribute("position",k),N.setAttribute("uv",new mn(C,2)),N.setIndex(A);const q=new st(N,c);q.castShadow=!0,q.receiveShadow=!0,q.frustumCulled=!1,u.add(q);let P=0,O=0,Y=0,I=0;const B=F=>{const z=P*P*(3-2*P);for(let K=0;K<=vr;K+=1){const te=K/vr;for(let X=0;X<=vi;X+=1){const j=X/vi*2-1,oe=Math.abs(j),ue=(K*(vi+1)+X)*3,de=1-j*j,Ie=Math.sin(j*11+.6)*.055*te,Xe=Math.sin(F*9-te*4+j*2)*.05*te*(.25+O*1.4),Ue=j*(.36+.17*te+O*.12*te),Ke=.63-oe*oe*.07-1.34*te+O*te*te*.6+Y*te*te*.5,Ze=-.05-de*.13-.1*te+Ie+Xe-O*te*(.75+.2*te)-Y*te*.35,ie=Math.abs(Math.sin(j*Math.PI*2.5)),Se=j*(2.15-.35*te*oe),xe=.62-oe*oe*.12-te*(1.42-oe*.72-ie*.3*te),_e=-.12+Math.sin(te*Math.PI)*-.16-oe*oe*.32+Math.sin(F*13+j*5+te*3)*.028*(te+oe);w[ue]=Ue+(Se-Ue)*z,w[ue+1]=Ke+(xe-Ke)*z,w[ue+2]=Ze+(_e-Ze)*z}}k.needsUpdate=!0,N.computeVertexNormals()},L=(F,z,K,te)=>{F.rotation.x+=(z-F.rotation.x)*te,F.rotation.z+=(K-F.rotation.z)*te};return{group:l,hand:E.end,update(F,z){const K=1-Math.exp(-F*14),te=z.mode==="glide";P+=((te?1:z.mode==="air"&&z.rise<-4?.22:0)-P)*(1-Math.exp(-F*9));const X=Math.min(1,z.speed/9);O+=((z.mode==="ground"?X:z.mode==="reel"||z.mode==="strike"?1.3:.5)-O)*(1-Math.exp(-F*6)),Y+=(Math.max(0,Math.min(1.2,-z.rise/16))*(te?0:1)-Y)*(1-Math.exp(-F*6)),I+=F*(4+z.speed*1.25);let j=0,oe=0,ue=0,de=[0,.12,-.25],Ie=[0,-.12,-.25],Xe=[0,.05],Ue=[0,.05];if(z.mode==="ground"){const Ke=Math.sin(I)*X,Ze=Math.sin(z.time*1.8)*.03*(1-X);j=X*.3,ue=Math.abs(Math.cos(I))*.06*X+Ze*.3,de=[Ke*.95-X*.1,.16,-.25-X*1.1],Ie=[-Ke*.95-X*.1,-.16,-.25-X*1.1],Xe=[-Ke*1.05-X*.2,.08+X*(.55+Math.cos(I)*.6)],Ue=[Ke*1.05-X*.2,.08+X*(.55-Math.cos(I)*.6)];const ie=Math.max(z.crouch,z.perched&&X<.2?.75:0,z.working*.35);ie>.02&&(ue+=ie*.36,j+=ie*.55,Xe=[Xe[0]-ie*1.35,Xe[1]+ie*1.75],Ue=[Ue[0]-ie*.95,Ue[1]+ie*1.7]),z.working>.05&&(de=[-1.2+Math.sin(z.time*11)*.12,.05,-.5],Ie=[-1.25-Math.sin(z.time*11)*.12,-.05,-.5])}else te?(j=1.2-z.pitch*.9,oe=z.bank*.55,de=[-.15,-1.5,-.12],Ie=[-.15,1.5,-.12],Xe=[.1,.12],Ue=[.02,.2]):z.mode==="reel"?(j=.35,Ie=[-2.75,-.1,-.08],de=[.5,.35,-.6],Xe=[.25,.5],Ue=[-.5,1.1]):z.mode==="strike"?(j=-.35,Ue=[-1.55,.05],Xe=[-.5,1.7],de=[.6,.7,-.9],Ie=[.7,-.7,-.9]):(j=z.rise>0?.25:.05,de=[-.35,-.75,-.5],Ie=[-.35,.75,-.5],Xe=[-.85,1.25],Ue=[-.1,.6]);z.throwing>.02&&(Ie=[-1.9+z.throwing*-.9,.35-z.throwing*1.1,-.3]),u.rotation.x+=(j-u.rotation.x)*K,u.rotation.z+=(oe-u.rotation.z)*K,u.position.y+=(.96-ue-u.position.y)*K,m.rotation.x+=(-u.rotation.x*(te?.75:.7)-m.rotation.x)*K,L(M.root,de[0],de[1],K),L(E.root,Ie[0],Ie[1],K),L(M.joint,de[2],0,K),L(E.joint,Ie[2],0,K),L(T.root,Xe[0],-.03,K),L(x.root,Ue[0],.03,K),L(T.joint,Xe[1],0,K),L(x.joint,Ue[1],0,K),B(z.time)}}}function Tf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Ev=null,Pc=null;function n1(n){if(Pc&&n===Ev)return Pc;const{width:e,height:t,inset:i,free:s}=n,r=e-i.right,a=Tf(n.objective,i.left,i.top),o=Tf(n.pause,r,i.top),c=Tf(n.actions,r,t-i.bottom);let l=r;for(const h of[n.pause,n.counters])h&&h.top+h.bottom<t&&h.left>a.r&&(l=Math.min(l,h.left));const u=n.shape==="upright";return Ev=n,Pc={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:a,pause:o,buttons:c,clear:{l:s.left+(u?12:20),t:s.top+8,r:s.right-(s.right<r?8:12),b:s.bottom-8},slot:{l:a.r+8,t:i.top+8,r:l-8,b:Math.max(i.top+8,s.top)},tight:!u&&n.shape==="short"&&s.bottom-s.top<150},Pc}function pR(n,e){const t=e.free,i=n1(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const i1=1.3,Bt=new G,Af=new G,mR="600 13px system-ui, -apple-system, Segoe UI, sans-serif",Fs=[];function gR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function Tv(n,e,t,i,s,r){const a=n.measureText(e).width/2+8;n.globalAlpha=Math.max(0,r),n.fillStyle="rgba(8, 12, 20, 0.6)",n.fillRect(t-a,i-10,a*2,20),n.fillStyle=s,n.fillText(e,t,i+.5),n.globalAlpha=1}function vR(n,e,t){const i=n.getContext("2d");if(!i)return;const s=n.width,r=n.height;i.clearRect(0,0,s,r);const a=i.createRadialGradient(s/2,r/2,Math.min(s,r)*.35,s/2,r/2,Math.hypot(s,r)*.56);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=a,i.fillRect(0,0,s,r);const o=Math.max(0,.55-t.health)/.55,c=t.reducedMotion?.8:.7+.3*Math.sin(t.time*5),l=Math.min(.75,o*.4*c+(t.reducedMotion?0:t.hurt*.5));if(l>.01){const P=i.createRadialGradient(s/2,r/2,Math.min(s,r)*.3,s/2,r/2,Math.hypot(s,r)*.55);P.addColorStop(0,"rgba(190, 30, 20, 0)"),P.addColorStop(1,`rgba(190, 30, 20, ${l.toFixed(3)})`),i.fillStyle=P,i.fillRect(0,0,s,r)}if(t.gas>.01){const P=i.createRadialGradient(s/2,r/2,Math.min(s,r)*.2,s/2,r/2,Math.hypot(s,r)*.55);P.addColorStop(0,"rgba(110, 220, 60, 0)"),P.addColorStop(1,`rgba(96, 210, 50, ${(t.gas*.5).toFixed(3)})`),i.fillStyle=P,i.fillRect(0,0,s,r)}const u=t.camera;u.getWorldDirection(Af);const h=Math.atan2(Af.x,-Af.z),f=n1(e);let p=Math.min(360,s*.5),g=s/2,_=f.slot.t+10,v=f.clear.t;const d=f.slot.r-f.slot.l;(f.shape!=="wide"||g-p/2<f.slot.l||g+p/2>f.slot.r)&&(f.shape!=="upright"&&d>=150?(p=Math.min(360,d),g=f.shape==="wide"?Math.min(f.slot.r-p/2,Math.max(f.slot.l+p/2,s/2)):(f.slot.l+f.slot.r)/2):(p=Math.min(360,f.clear.r-f.clear.l),g=(f.clear.l+f.clear.r)/2,_=f.clear.t+10)),v=Math.max(v,_+24);const m=0,y=f.shape==="upright"?s:f.clear.r,M=Math.max(v+60,f.clear.b);i.font=mR,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.6)",i.fillRect(g-p/2,_-10,p,20);const E=Math.PI*.6,T=P=>{let O=P-h;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;return Math.abs(O)>E?null:g+O/E*(p/2-8)},x=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[P,O]of x){const Y=T(O);Y!==null&&(i.fillStyle=P==="N"?"rgba(255, 220, 130, 0.95)":"rgba(224, 232, 246, 0.85)",i.fillText(P,Y,_))}for(let P=0;P<8;P+=1){const O=T(P/8*Math.PI*2+Math.PI/8);O!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(O-.5,_-4,1,8))}i.fillStyle="rgba(255, 220, 130, 0.9)",i.beginPath(),i.moveTo(g,_+15),i.lineTo(g-5,_+21),i.lineTo(g+5,_+21),i.closePath(),i.fill();const w=f.shape==="wide"?46:34;Fs.length=0;const C=Math.tan(u.fov*Math.PI/360);for(const P of t.markers){if(Math.hypot(P.x-t.playerX,P.z-t.playerZ)<6||(Bt.set(P.x,P.y,P.z).applyMatrix4(u.matrixWorldInverse),Bt.z>=-.1))continue;const O=s/2+Bt.x/(-Bt.z*C*u.aspect)*(s/2),Y=r/2-Bt.y/(-Bt.z*C)*(r/2);O>m+w&&O<y-w&&Y>v+12&&Y<M-26&&Fs.push(O,Y+9,24,16)}const A=(P,O,Y,I)=>{for(let B=0;B<Fs.length;B+=4)if(Math.abs(Fs[B]-P)<Fs[B+2]+Y&&Math.abs(Fs[B+1]-O)<Fs[B+3]+I)return!0;return!1};for(const P of t.markers){const O=Math.hypot(P.x-t.playerX,P.z-t.playerZ),Y=Math.atan2(P.x-u.position.x,-(P.z-u.position.z)),I=T(Y);i.fillStyle=P.color,I!==null&&(i.beginPath(),i.arc(I,_+6,3,0,Math.PI*2),i.fill()),Bt.set(P.x,P.y,P.z).applyMatrix4(u.matrixWorldInverse);const B=-Bt.z;let L=0,F=0,z=!1;if(B>.1&&(L=s/2+Bt.x/(B*C*u.aspect)*(s/2),F=r/2-Bt.y/(B*C)*(r/2),z=L>m+w&&L<y-w&&F>v+12&&F<M-26),O<6)continue;const K=P.urgent&&!t.reducedMotion?1+.15*Math.sin(t.time*6):1;if(z){const te=6*K;i.globalAlpha=Math.min(1,.35+O/40),i.beginPath(),P.block?i.rect(L-te*.62,F-te,te*1.24,te*2):(i.moveTo(L,F-te),i.lineTo(L+te,F),i.lineTo(L,F+te),i.lineTo(L-te,F)),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(O)} m`,L,F+te+11),i.globalAlpha=1}else{let te=Bt.x,X=-Bt.y;B<=.1&&(X=Math.abs(X)+Math.abs(Bt.z)*.5+.001,Math.abs(te)<.001&&(te=.001));const j=Math.atan2(X,te),oe=(y-m)/2-w,ue=Math.max(20,(M-v)/2-18),de=1/Math.max(Math.abs(Math.cos(j))/oe,Math.abs(Math.sin(j))/ue),Ie=(m+y)/2+Math.cos(j)*de;let Xe=(v+M)/2+Math.sin(j)*de;const Ue=`${Math.round(O)} m`,Ke=Ie-Math.cos(j)*26,Ze=-Math.sin(j)*20;let ie=!1;{const Se=i.measureText(Ue).width/2+3;for(let xe=0;xe<28&&!ie;xe+=1)for(const _e of xe===0?[1]:[1,-1]){const Ee=Xe+_e*xe*8;if(!(Ee<v+10||Ee>M-10)&&!(A(Ie,Ee,13,10)||A(Ke,Ee+Ze,Se,9))){Xe=Ee,ie=!0;break}}ie&&Fs.push(Ie,Xe,13,10,Ke,Xe+Ze,Se,9)}i.save(),i.translate(Ie,Xe),i.rotate(j),i.beginPath(),i.moveTo(11*K,0),i.lineTo(-6,-7*K),i.lineTo(-2,0),i.lineTo(-6,7*K),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",ie&&i.fillText(Ue,Ke,Xe+Ze)}}const N=(P,O,Y)=>(Bt.set(P,O,Y).applyMatrix4(u.matrixWorldInverse),Bt.z>-.1?null:{x:s/2+Bt.x/(-Bt.z*C*u.aspect)*(s/2),y:r/2-Bt.y/(-Bt.z*C)*(r/2)});if(i.save(),pR(i,e),t.ledge){const P=N(t.ledge.x,t.ledge.y,t.ledge.z);if(P){const O=13+(t.reducedMotion?0:Math.sin(t.time*5)*1.5);i.lineWidth=5,i.lineCap="round";for(const Y of[0,1]){i.strokeStyle=Y===0?"rgba(6, 10, 18, 0.65)":"rgba(150, 226, 255, 0.98)",i.lineWidth=Y===0?5:2.4,i.beginPath();for(const[I,B]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.moveTo(P.x+I*O,P.y+B*O*.4),i.lineTo(P.x+I*O,P.y+B*O),i.lineTo(P.x+I*O*.4,P.y+B*O);i.stroke()}i.fillStyle="rgba(150, 226, 255, 0.98)",i.beginPath(),i.arc(P.x,P.y,2.4,0,Math.PI*2),i.fill()}}for(const P of t.alerts){const O=N(P.x,P.y,P.z);if(!O)continue;const Y=P.level>=1;i.fillStyle="rgba(8, 10, 16, 0.75)",i.beginPath(),i.arc(O.x,O.y,10,0,Math.PI*2),i.fill(),i.lineWidth=2.5,i.strokeStyle=Y?"rgba(255, 84, 64, 1)":"rgba(255, 208, 96, 1)",i.beginPath(),i.arc(O.x,O.y,10,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.05,P.level)),i.stroke(),i.fillStyle=i.strokeStyle,i.fillText(Y?"!":"?",O.x,O.y+.5)}const k=r/2;if(t.blow&&t.blow.level>.02){const P=Math.atan2(t.blow.x-t.playerX,-(t.blow.z-t.playerZ))-h-Math.PI/2;i.lineCap="round",i.lineWidth=7,i.strokeStyle=`rgba(255, 84, 64, ${(t.blow.level*.95).toFixed(3)})`,i.beginPath(),i.arc(s/2,k,64,P-.42,P+.42),i.stroke()}if(t.exposure>.03){const P=t.exposure>=1;i.lineCap="butt",i.lineWidth=6,i.strokeStyle="rgba(8, 10, 16, 0.6)",i.beginPath(),i.arc(s/2,k,38,0,Math.PI*2),i.stroke(),i.lineWidth=3;const O=P?"rgba(255, 84, 64, 1)":"rgba(255, 208, 96, 1)";i.strokeStyle=O,i.beginPath(),i.arc(s/2,k,38,-Math.PI/2,-Math.PI/2+Math.PI*2*t.exposure),i.stroke(),Tv(i,P?"Caught in the light":"Searchlight",s/2,k-54,O,1)}let q=0;for(const P of t.notes){const O=P.age/i1;Tv(i,P.words,s/2,k+58+q*22-(t.reducedMotion?0:O*12),"rgba(150, 226, 255, 1)",Math.min(1,(1-O)*3)),q+=1}if(i.restore(),t.channel){Bt.set(t.channel.x,t.channel.y,t.channel.z).applyMatrix4(u.matrixWorldInverse);const P=-Bt.z;if(P>.1){const O=s/2+Bt.x/(P*C*u.aspect)*(s/2),Y=r/2-Bt.y/(P*C)*(r/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(O,Y,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(O,Y,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.channel.progress)),i.stroke()}}}const xR=`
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
}`,_R=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ba=class ba{constructor(e){this.count=0,this.geometry=new Dt,this.capacity=e,this.data=new Float32Array(e*ba.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new mn(this.positions,3).setUsage(Cr)),this.geometry.setAttribute("aColor",new mn(this.colors,4).setUsage(Cr)),this.geometry.setAttribute("aSize",new mn(this.sizes,1).setUsage(Cr)),this.material=new Ln({vertexShader:xR,fragmentShader:_R,uniforms:{uScale:{value:600}},blending:jt,depthWrite:!1,transparent:!0}),this.points=new Hw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*ba.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,s,r,a,o,c,l,u,h=0){for(let f=0;f<s;f+=1){const p=Math.random()*Math.PI*2,g=Math.random()*2-1,_=Math.sqrt(1-g*g),v=r*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*_*v,vy:g*v*.6+r*.2,vz:Math.sin(p)*_*v,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:c,g:l,b:u,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const s=this.data,r=ba.STRIDE;let a=0;for(;a<this.count;){const o=a*r;if(s[o+6]-=e,s[o+6]<=0){this.count-=1;const h=this.count*r;if(h!==o)for(let f=0;f<r;f+=1)s[o+f]=s[h+f];continue}const c=Math.max(0,1-s[o+13]*e);s[o+3]*=c,s[o+4]=s[o+4]*c+s[o+12]*e,s[o+5]*=c,s[o]+=s[o+3]*e,s[o+1]+=s[o+4]*e,s[o+2]+=s[o+5]*e;const l=s[o+6]/s[o+7],u=Math.min(1,l*2.5)*Math.min(1,(1-l)*8);this.positions[a*3]=s[o],this.positions[a*3+1]=s[o+1],this.positions[a*3+2]=s[o+2],this.colors[a*4]=s[o+9],this.colors[a*4+1]=s[o+10],this.colors[a*4+2]=s[o+11],this.colors[a*4+3]=u,this.sizes[a]=s[o+8]*(.6+.4*l),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};ba.STRIDE=14;let vp=ba;const s1=9.5,yR=17,Av=52,MR=11.5,bv=26,Rv=.45,Cv=1.8,Pv=23,Lv=.26,SR=.75;class wR{constructor(e,t){this.city=e,this.events=t,this.at=new G,this.velocity=new G,this.chest=new G,this.mode="ground",this.facing=0,this.bank=0,this.pitch=0,this.speed=0,this.crouch=0,this.throwing=0,this.perched=!1,this.grounded=!0,this.ledge={x:0,y:0,z:0,nx:0,nz:0},this.aimed=!1,this.hook={x:0,y:0,z:0,nx:0,nz:0},this.lineOut=0,this.strikeWait=0,this.strikeLeft=0,this.struck=new Set,this.air=0,this.coyote=0,this.reeling=0,this.grappleWait=0,this.push=new G}place(e,t,i,s){this.at.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.facing=s,this.bank=0,this.pitch=0,this.speed=0,this.crouch=0,this.throwing=0,this.grounded=!0,this.aimed=!1,this.lineOut=0,this.strikeWait=0,this.strikeLeft=0,this.coyote=0,this.reeling=0,this.grappleWait=0,this.struck.clear(),this.chest.set(e,t+1.3,i)}knock(e,t,i){(this.mode==="reel"||this.mode==="glide"||this.mode==="strike")&&(this.mode="air",this.lineOut=0),this.velocity.x+=e,this.velocity.y=Math.max(this.velocity.y,t),this.velocity.z+=i,t>1&&(this.grounded=!1,this.mode==="ground"&&(this.mode="air"))}strikeAt(e,t,i,s=!1){if(this.strikeWait=SR,this.strikeLeft=Lv,this.struck.clear(),this.lineOut=0,e){this.push.subVectors(e,this.at),s?this.grounded=!1:this.grounded&&(this.push.y=0);const r=this.push.length();this.strikeLeft=Math.min(Lv*1.6,Math.max(.08,(r-.8)/Pv)),this.push.normalize()}else this.grounded&&Math.hypot(i.x,i.y)>.2?this.push.set(-Math.sin(t)*i.y+Math.cos(t)*i.x,0,-Math.cos(t)*i.y-Math.sin(t)*i.x).normalize():this.push.set(Math.sin(this.facing),this.grounded?0:-.25,Math.cos(this.facing)).normalize();this.mode="strike",this.events.strike()}bounce(){this.mode="air",this.grounded=!1,this.strikeLeft=0,this.strikeWait=0,this.grappleWait=0,this.velocity.set(this.push.x*9,13,this.push.z*9)}turnTo(e,t){let i=e-this.facing;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;this.facing+=i*t}update(e,t,i,s,r){const a=this.velocity;this.strikeWait=Math.max(0,this.strikeWait-e),this.grappleWait=Math.max(0,this.grappleWait-e),this.crouch=Math.max(0,this.crouch-e*3.5),this.throwing=Math.max(0,this.throwing-e*4);let o=-Math.sin(i)*t.move.y+Math.cos(i)*t.move.x,c=-Math.cos(i)*t.move.y-Math.sin(i)*t.move.x;if(r!==0&&Math.hypot(o,c)>.1){const u=Math.cos(r),h=Math.sin(r),f=o*u-c*h;c=o*h+c*u,o=f}const l=Math.hypot(o,c);if(t.pressed("primary")&&this.mode!=="reel"&&s>.6&&(this.aimed&&this.grappleWait<=0?(this.hook.x=this.ledge.x,this.hook.y=this.ledge.y,this.hook.z=this.ledge.z,this.hook.nx=this.ledge.nx,this.hook.nz=this.ledge.nz,this.mode="reel",this.reeling=0,this.lineOut=.01,this.grounded=!1,this.events.fire()):this.grappleWait<=0&&this.events.noLedge()),this.mode==="reel")this.reel(e,t);else if(this.mode==="strike")this.strikeLeft-=e,a.copy(this.push).multiplyScalar(Pv),this.turnTo(Math.atan2(this.push.x,this.push.z),Math.min(1,e*30)),this.strikeLeft<=0&&(this.mode=this.grounded?"ground":"air",a.multiplyScalar(this.grounded?.25:.4),this.grounded||(a.y=Math.max(a.y,3))),this.step(e);else if(this.mode==="glide")this.glide(e,t,i),this.step(e);else{const u=s1*s,h=1-Math.exp(-e*(this.grounded?13:3.2));(this.grounded||l>.1)&&(a.x+=(o*u-a.x)*h,a.z+=(c*u-a.z)*h),l>.1&&this.turnTo(Math.atan2(o,c),Math.min(1,e*13)),this.coyote=this.grounded?.13:Math.max(0,this.coyote-e),t.pressed("jump")&&(this.coyote>0?(a.y=MR,this.coyote=0,this.grounded=!1,this.mode="air",this.events.jump()):this.open(i)),!this.grounded&&!this.gliding()&&(a.y=Math.max(-52,a.y-bv*e)),this.step(e)}this.speed=Math.hypot(a.x,a.z),this.chest.set(this.at.x,this.at.y+1.3,this.at.z)}gliding(){return this.mode==="glide"}open(e){this.mode="glide";const t=Math.max(14,Math.hypot(this.velocity.x,this.velocity.z)+Math.max(0,-this.velocity.y)*.45);this.air=Math.min(30,t),this.facing=e+Math.PI,this.pitch=Math.max(-.5,Math.min(.1,this.velocity.y*.02)),this.events.glide(!0)}glide(e,t,i){const s=this.velocity,r=t.move.y;let a=r>.2?-.17-.42*r:r<-.2?.42*-r:-.17,o=Math.max(4,this.air);o<9.5&&(a=Math.min(a,-.3)),this.pitch+=(a-this.pitch)*(1-Math.exp(-e*3.4)),o+=(-Math.sin(this.pitch)*24-.0142*o*o)*e,this.air=o;let c=i+Math.PI-this.facing;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.facing+=c*(1-Math.exp(-e*4.5));const l=Math.max(-1,Math.min(1,t.move.x*.8-c*1.3));this.bank+=(l-this.bank)*(1-Math.exp(-e*5));const u=Math.cos(this.pitch)*o;s.set(Math.sin(this.facing)*u,Math.sin(this.pitch)*o,Math.cos(this.facing)*u),t.pressed("jump")&&(this.mode="air",this.bank=0,this.events.glide(!1))}reel(e,t){const i=this.velocity,s=this.hook;if(this.lineOut<1){const o=Math.hypot(s.x-this.at.x,s.y-this.at.y,s.z-this.at.z);this.lineOut=Math.min(1,this.lineOut+e*170/Math.max(8,o)),i.multiplyScalar(Math.max(0,1-e*6)),this.at.addScaledVector(i,e),this.turnTo(Math.atan2(s.x-this.at.x,s.z-this.at.z),Math.min(1,e*18)),this.lineOut>=1&&this.events.latch();return}this.reeling+=e,this.push.set(s.x+s.nx*.7-this.at.x,s.y+.15-this.at.y,s.z+s.nz*.7-this.at.z);const r=this.push.length(),a=Math.min(40,14+this.reeling*75);if(this.push.multiplyScalar(1/Math.max(.001,r)),this.turnTo(Math.atan2(s.x-this.at.x,s.z-this.at.z),Math.min(1,e*18)),t.pressed("jump")){i.copy(this.push).multiplyScalar(a*.62),i.y=Math.max(i.y,0)*.5+13,this.letGo(),this.events.boost();return}if(r<a*e+.35||this.reeling>2.6){this.at.set(s.x+s.nx*.5,s.y+.1,s.z+s.nz*.5),i.set(-s.nx*6.5,6,-s.nz*6.5),this.letGo();return}i.copy(this.push).multiplyScalar(a),this.at.addScaledVector(i,e),this.city.resolve(this.at,Rv*.6,Cv)}letGo(){this.mode="air",this.lineOut=0,this.grounded=!1,this.grappleWait=.8}step(e){const t=this.velocity,i=Math.max(1,Math.ceil(t.length()*e/.4)),s=e/i;for(let a=0;a<i;a+=1){this.at.x+=t.x*s,this.at.z+=t.z*s;const o=yi+6;this.at.x=Math.max(-o,Math.min(o,this.at.x)),this.at.z=Math.max(-o,Math.min(o,this.at.z));const c=this.at.x,l=this.at.z,u=this.city.resolve(this.at,Rv,Cv);if(u){const f=this.at.x-c,p=this.at.z-l,g=u.y1-this.at.y;if(!this.grounded&&g<2.4&&t.y>-24){t.y=Math.max(t.y,Math.sqrt(2*bv*(g+.9))),this.mode==="glide"&&(this.mode="air",this.events.glide(!1));const _=Math.hypot(f,p)||1;t.x=-f/_*5,t.z=-p/_*5}else Math.abs(f)>0&&(t.x=0),Math.abs(p)>0&&(t.z=0),this.mode==="glide"&&(this.mode="air",t.x=Math.sign(f)*3,t.z=Math.sign(p)*3,this.events.glide(!1))}const h=this.city.ground(this.at.x,this.at.z,this.at.y);if(this.grounded)h>this.at.y-.6?(this.at.y+=(h-this.at.y)*Math.min(1,s*22),t.y=0):(this.grounded=!1,this.mode==="ground"&&(this.mode="air"));else if(this.at.y+=t.y*s,t.y<=0&&this.at.y<=h+.02&&h>0){const f=-t.y;this.at.y=h,this.grounded=!0;const p=this.mode==="glide";this.mode!=="strike"&&(this.mode="ground"),this.bank=0,t.y=0,p&&this.events.glide(!1),this.crouch=Math.min(1,.25+f/26),this.events.land(f)}}const r=this.city.buildingAt(this.at.x,this.at.z);if(this.perched=!1,this.grounded&&r)for(const a of r.tiers)Math.abs(this.at.y-a.y1-.45)<.12&&(this.perched=!0)}}const ER={first:{hurt:.7,pace:.85,score:.8,guards:1,strays:3,drones:[0,1,1,2],adrift:0,lampFrom:2,jammer:4,grid:170},patrol:{hurt:1,pace:1,score:1,guards:2,strays:4,drones:[0,2,2,3],adrift:1,lampFrom:2,jammer:5,grid:140},dark:{hurt:1.05,pace:1.12,score:1.5,guards:3,strays:5,drones:[1,2,3,3],adrift:2,lampFrom:1,jammer:6,grid:120}};function Iv(n){const e=n.difficulty==="dark"?"dark":n.difficulty==="patrol"?"patrol":"first";return ER[e]}const xr=[2,2,3],Nv=["no","one","two","three"],TR=1,AR=2,bR=3,RR=.1,wo=10,CR=2.1,PR=.17,ha=.5,da=15,LR=.3;class IR{constructor(e,t){this.particles=t,this.lamp=new zm(7320831,0,34,1.6),this.age=9,this.flare=0,this.ringMaterial=new sn({color:new Je(.7,1.5,3),transparent:!0,opacity:0,blending:jt,depthWrite:!1,side:_n,fog:!1}),this.domeMaterial=new sn({color:4164863,transparent:!0,opacity:0,blending:jt,depthWrite:!1,side:Sn,fog:!1}),this.ring=new st(new ri(1,.03,8,72).rotateX(Math.PI/2),this.ringMaterial),this.dome=new st(new Tt(1,28,16),this.domeMaterial),e.add(this.ring,this.dome,this.lamp)}clear(){this.age=9,this.flare=0}fire(e,t,i){this.age=0,this.ring.position.set(e,t-.4,i),this.dome.position.set(e,t,i),this.flash(e,t+3.5,i,7320831,.8);for(let s=0;s<60;s+=1){const r=s/60*Math.PI*2;this.particles.emit({x:e,y:t-.4+Math.random(),z:i,vx:Math.cos(r)*26,vy:Math.random()*4-1,vz:Math.sin(r)*26,life:.55,size:.28,r:.8,g:1.6,b:3.2,drag:1.5})}}flash(e,t,i,s,r){this.lamp.position.set(e,t+1.2,i),this.lamp.color.setHex(s),this.flare=Math.max(this.flare,r)}update(e,t,i,s){this.age+=e,this.flare=Math.max(0,this.flare-e*3);const r=Math.min(1,this.age/.5),a=.5+(1-Math.pow(1-r,3))*da;this.ring.visible=r<1,this.dome.visible=r<1,this.ring.scale.set(a,a*2,a),this.dome.scale.setScalar(a),this.ringMaterial.opacity=1-r,this.domeMaterial.opacity=(1-r)*.22,this.flare>.02?this.lamp.intensity=this.flare*this.flare*(s?30:120):(this.lamp.color.setHex(4164863),this.lamp.position.set(t.x,t.y+1.6,t.z),this.lamp.intensity=Math.min(3,i)*9)}}let Lc=null;function NR(n){if(Lc&&Lc.renderer===n.renderer)return Lc.texture;const e=new Rm,t=new Tt(20,24,12),i=t.getAttribute("position"),s=new Float32Array(i.count*3);for(let c=0;c<i.count;c+=1){const l=Math.min(1,Math.max(0,i.getY(c)/20*.5+.5)),u=Math.max(0,1-Math.abs(l-.52)*7);s[c*3]=.03+l*.12+u*.16,s[c*3+1]=.04+l*.17+u*.13,s[c*3+2]=.07+l*.3+u*.16}t.setAttribute("color",new mn(s,3)),e.add(new st(t,new sn({side:Sn,vertexColors:!0})));const r=(c,l,u,h,f,p,g)=>{const _=new sn;_.color.setRGB(f,p,g);const v=new st(new Tt(h,12,8),_);v.position.set(c,l,u),e.add(v)};r(-9,11,-10,2.6,7,9,13),r(8,13,6,5,.7,.9,1.4);const a=new yl(n.renderer),o=a.fromScene(e,.04).texture;return a.dispose(),Lc={renderer:n.renderer,texture:o},o}function Ic(n,e,t,i,s,r,a){const o=[],c=[],l=[],u=[],h=(p,g,_,v,d,m,y)=>{const M=o.length/3,E=Math.hypot(_-p,v-g),T=Math.max(.125,Math.round(E/xf*8)/8);o.push(p,t,g,_,t,v,_,i,v,p,i,g);for(let C=0;C<4;C+=1)c.push(d,0,m);const x=t/xf,w=i/xf;l.push(y,x,y+T,x,y+T,w,y,w),u.push(M,M+1,M+2,M,M+2,M+3)};h(n,r,e,r,0,1,a),h(e,s,n,s,0,-1,a+.25),h(e,r,e,s,1,0,a+.5),h(n,s,n,r,-1,0,a+.75);const f=new Dt;return f.setAttribute("position",new dt(o,3)),f.setAttribute("normal",new dt(c,3)),f.setAttribute("uv",new dt(l,2)),f.setIndex(u),f}function Mt(n,e,t,i,s,r,a=2,o=0){const c=new bt(i,s,r),l=c.getAttribute("uv"),u=[[r,s],[r,s],[i,r],[i,r],[i,s],[i,s]];for(let h=0;h<l.count;h+=1){const[f,p]=u[Math.floor(h/4)];l.setXY(h,l.getX(h)*f/a,l.getY(h)*p/a)}return o!==0&&c.rotateY(o),c.translate(n,e+s/2,t),c}function zi(n,e,t,i,s,r,a=12){const o=new xt(i,s,r,a);return o.translate(n,e+r/2,t),o}class DR{constructor(e){this.materials=e,this.lists=new Map}add(e,t,i){const s=`${t}:${Math.floor(e.i/3)}:${Math.floor(e.j/3)}`,r=this.lists.get(s);r?r.push(i):this.lists.set(s,[i])}build(e){for(const[t,i]of this.lists){const s=t.startsWith("stone")?"stone":t.startsWith("metal")?"metal":t.startsWith("wood")?"wood":"dark",r=At(i),a=new st(r,this.materials.get(s));a.castShadow=!0,a.receiveShadow=!0,e.add(a);for(const o of i)o.dispose()}}}function UR(n,e){for(const t of n.tiers){const i=t.x1-t.x0,s=t.z1-t.z0,r=n.style==="glass"?"metal":"stone";for(const[a,o]of[[t.z0+.25,-1],[t.z1-.25,1]])e.add(n,r,Mt((t.x0+t.x1)/2,t.y1,a,i,Yo,.5)),e.add(n,r,Mt((t.x0+t.x1)/2,t.y1-.9,a+o*.45,i+1.3,.5,.6));for(const[a,o]of[[t.x0+.25,-1],[t.x1-.25,1]])e.add(n,r,Mt(a,t.y1,(t.z0+t.z1)/2,.5,Yo,s)),e.add(n,r,Mt(a+o*.45,t.y1-.9,(t.z0+t.z1)/2,.6,.5,s+1.3));if(n.style==="deco")for(const[a,o]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const c=a<0?t.x0:t.x1,l=o<0?t.z0:t.z1;e.add(n,"stone",Mt(c,Math.max(t.y0,t.y1-9),l,1.3,Math.min(9,t.y1-t.y0)+1,1.3));const u=new Ti(.42,2.4,6);u.rotateX(Math.PI/2+.25),u.translate(0,0,1.4),u.rotateY(Math.atan2(a,o)),u.translate(c,t.y1-.2,l),e.add(n,"stone",u);const h=new Ti(.9,.35,3);h.rotateY(Math.atan2(a,o)),h.translate(c+a*.7,t.y1+.35,l+o*.7),e.add(n,"stone",h)}}if(n.style==="brick"){const t=n.tiers[0],i=t.x1+.7;for(let s=t.y1-3.5;s>Math.max(4,t.y1-32);s-=3.5){e.add(n,"dark",Mt(i,s,n.z,1.4,.1,5)),e.add(n,"dark",Mt(i+.65,s+.9,n.z,.06,.06,5));const r=new bt(.7,.08,5);r.rotateX(s/3.5%2<1?.62:-.62),r.translate(i,s+1.75,n.z),e.add(n,"dark",r)}}for(const t of n.props){const{x:i,y:s,z:r}=t;if(t.kind==="stairs")e.add(n,"stone",Mt(i,s,r,3.2,2.7,4)),e.add(n,"dark",Mt(i,s+2.7,r,3.6,.2,4.4)),e.add(n,"metal",Mt(i+(n.door.x>i?1.62:-1.62),s,r,.12,2.1,1.1));else if(t.kind==="ac")e.add(n,"metal",Mt(i,s+.2,r,2.9,1.2,1.9)),e.add(n,"dark",zi(i-.7,s+1.4,r,.55,.55,.12,14)),e.add(n,"dark",zi(i+.7,s+1.4,r,.55,.55,.12,14)),e.add(n,"dark",Mt(i,s,r,2.6,.2,1.6)),e.add(n,"metal",Mt(i+2.2,s+.25,r,1.7,.4,.5));else if(t.kind==="tank"){for(const[a,o]of[[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]])e.add(n,"dark",Mt(i+a,s,r+o,.22,2.4,.22));e.add(n,"dark",Mt(i,s+1.1,r,2.9,.12,.12)),e.add(n,"dark",Mt(i,s+1.1,r,.12,.12,2.9)),e.add(n,"wood",zi(i,s+2.4,r,1.75,1.85,3.1,18)),e.add(n,"dark",zi(i,s+3.1,r,1.83,1.85,.1,18)),e.add(n,"dark",zi(i,s+4.5,r,1.8,1.81,.1,18)),e.add(n,"metal",zi(i,s+5.5,r,.05,2,1.1,18))}else if(t.kind==="chimney")e.add(n,"stone",Mt(i,s,r,1.7,3,1.7)),e.add(n,"stone",Mt(i,s+3,r,2,.25,2)),e.add(n,"dark",zi(i-.35,s+3.2,r,.2,.25,.7,8)),e.add(n,"dark",zi(i+.35,s+3.2,r,.2,.25,.7,8));else if(t.kind==="vent")e.add(n,"metal",zi(i,s,r,.3,.3,1.1,10)),e.add(n,"metal",new Tt(.48,10,6).translate(i,s+1.2,r));else if(t.kind==="skylight"){e.add(n,"stone",Mt(i,s,r,3.6,.5,3.6));const a=new xt(.3,2.3,.7,4);a.rotateY(Math.PI/4),a.translate(i,s+.85,r),e.add(n,"metal",a)}else if(t.kind==="mast"){const a=9*t.size;e.add(n,"dark",zi(i,s,r,.06,.2,a,6));for(let o=1;o<5;o+=1)e.add(n,"dark",Mt(i,s+a*o/5.5,r,1.8-o*.3,.07,.07,2,o*.8));e.add(n,"stone",Mt(i,s,r,.9,.35,.9))}else{for(const a of[-4,0,4])e.add(n,"dark",Mt(i+a,s,r,.2,3,.2));e.add(n,"dark",Mt(i,s+2.3,r,10.6,2.9,.2))}}}const FR=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,zR=`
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
}`;function OR(n,e,t){const i=n.quality==="low";e.fog=new Uu(726048,.0052);const s=new G(-.74,.56,.3).normalize(),r=new pp(11848959,2.7);r.castShadow=!i;const a=n.quality==="high"?2048:1024;r.shadow.mapSize.set(a,a);const o=46;r.shadow.camera.left=-o,r.shadow.camera.right=o,r.shadow.camera.top=o,r.shadow.camera.bottom=-o,r.shadow.camera.near=10,r.shadow.camera.far=260,r.shadow.bias=-6e-4,r.shadow.normalBias=.06,e.add(r,r.target);const c=new Gy(8362704,2765634,1.25);e.add(c);const l={brick:_f(n,"brick",11),deco:_f(n,"deco",23),glass:_f(n,"glass",37)},u=[],h=(he,fe,H,ze)=>{const le=l[he],$e=new ot({map:le.map,bumpMap:le.bump,bumpScale:3,roughnessMap:le.rough,roughness:1,metalness:he==="glass"?.25:.02,emissive:16777215,emissiveMap:le.glow,emissiveIntensity:0});return $e.color.setHSL(.6,.06,.86+ze%7*.02),u.push({material:$e,district:fe,delay:H,full:1.25,seed:ze}),$e},f=Bb(n),p=new ot({map:f.map,bumpMap:f.bump,bumpScale:1.4,roughnessMap:f.rough,roughness:1,metalness:.02}),g=bi(n,"stone",101),_=bi(n,"metal",103),v=bi(n,"wood",107),d=new Map([["stone",new ot({color:9144707,map:g.map,bumpMap:g.bump,bumpScale:2,roughness:.9})],["metal",new ot({color:7766156,map:_.map,bumpMap:_.bump,bumpScale:.6,roughness:.48,metalness:.7})],["wood",new ot({color:8018498,map:v.map,bumpMap:v.bump,bumpScale:3,roughness:.85})],["dark",new ot({color:3422788,map:_.map,bumpMap:_.bump,bumpScale:.6,roughness:.6,metalness:.55})]]),m=new DR(d),y=[],M=["ACE CHEMICAL","MONARCH","GOTHAM GAZETTE","HOTEL","WAYNE","IRIS BAR","ROBBINSVILLE","FINGER SAUCE"],E=[16734780,5560575,16761162,13073919];let T=0;const x=he=>{const fe=t.generators[he.district];return Math.hypot(he.x-fe.x,he.z-fe.z)*.02};for(const he of t.buildings){const fe=he.tiers.map((le,$e)=>Ic(le.x0,le.x1,le.y0,le.y1,le.z0,le.z1,(he.id*5+$e*3)%8/8)),H=new st(fe.length>1?At(fe):fe[0],h(he.style,he.district,x(he),he.id));H.castShadow=!0,H.receiveShadow=!0,e.add(H);for(const le of he.tiers){const $e=new wi(le.x1-le.x0,le.z1-le.z0).rotateX(-Math.PI/2),Me=$e.getAttribute("uv");for(let je=0;je<Me.count;je+=1)Me.setXY(je,Me.getX(je)*((le.x1-le.x0)/12)+he.i*.37,Me.getY(je)*((le.z1-le.z0)/12)+he.j*.21);$e.translate((le.x0+le.x1)/2,le.y1,(le.z0+le.z1)/2),y.push($e)}UR(he,m);const ze=he.props.find(le=>le.kind==="sign");if(ze){const le=Wb(n,M[T%M.length]),$e=new ot({color:2106412,emissive:E[T%E.length],emissiveMap:le,emissiveIntensity:0,roughness:.4,metalness:.4});u.push({material:$e,district:he.district,delay:x(he)+.4,full:2.6,seed:he.id});for(const Me of[0,Math.PI]){const je=new st(new wi(10.4,2.6),$e);je.rotation.y=ze.turn+Me;const Oe=.13;je.position.set(ze.x+Math.sin(ze.turn+Me)*Oe,ze.y+3.75,ze.z+Math.cos(ze.turn+Me)*Oe),e.add(je)}T+=1}}const w=new st(At(y),p);w.receiveShadow=!0,e.add(w),m.build(e);const C=Gb(n,fn,26),A=8,N=new wi(fn,fn).rotateX(-Math.PI/2),k=(he,fe)=>{const H=Math.atan2(he,-fe);return Math.abs(H)<Math.PI/3?2:H>0?1:0},q=[[],[],[]];for(let he=-A;he<=A;he+=1)for(let fe=-A;fe<=A;fe+=1)q[k(fe*fn,he*fn)].push([fe*fn,he*fn]);const P=new _t;q.forEach((he,fe)=>{const H=new ot({map:C.map,emissive:16777215,emissiveMap:C.glow,emissiveIntensity:0,roughness:.62,metalness:.05});u.push({material:H,district:fe,delay:.5,full:1.6,seed:200+fe});const ze=new ci(N,H,he.length);he.forEach(([le,$e],Me)=>ze.setMatrixAt(Me,P.makeTranslation(le,0,$e))),ze.frustumCulled=!1,e.add(ze)});const O=cr(77),Y=[],I=(he,fe,H,ze)=>{const le=ze?[Ic(-fe/2,fe/2,0,H*.6,-fe/2,fe/2,0),Ic(-fe*.34,fe*.34,H*.6,H,-fe*.34,fe*.34,.25)]:[Ic(-fe/2,fe/2,0,H,-fe/2,fe/2,.5)],$e=ze?[Mt(0,H*.6-.5,0,fe,.6,fe),Mt(0,H-.5,0,fe*.68,.6,fe*.68),zi(0,H,0,.1,fe*.2,H*.22,6)]:[Mt(0,H-.5,0,fe+1,1.2,fe+1),Mt(fe*.2,H,fe*.1,fe*.3,4,fe*.3)];Y.push({style:he,geometry:At(le),tops:At($e)})};I("brick",27,52,!1),I("deco",28,86,!0),I("glass",26,118,!0),I("glass",28,74,!1);const B=[];for(let he=0;he<Y.length*3;he+=1)B.push([]);for(let he=-A;he<=A;he+=1)for(let fe=-A;fe<=A;fe+=1){const H=Math.max(Math.abs(fe),Math.abs(he));if(H<=4)continue;const ze=H===5?O()<.5?1:3:Math.floor(O()*Y.length),le=fe*fn,$e=he*fn;B[k(le,$e)*Y.length+ze].push({x:le,z:$e,turn:Math.floor(O()*4)*(Math.PI/2),lift:-O()*14})}const L=new rs,F=new G(0,1,0),z=new G(1,1,1);B.forEach((he,fe)=>{if(he.length===0)return;const H=Y[fe%Y.length],ze=Math.floor(fe/Y.length),le=new ci(H.geometry,h(H.style,ze,2.6+fe%Y.length*.5,300+fe),he.length),$e=new ci(H.tops,d.get("stone"),he.length);he.forEach((Me,je)=>{L.setFromAxisAngle(F,Me.turn),P.compose(new G(Me.x,Me.lift,Me.z),L,z),le.setMatrixAt(je,P),$e.setMatrixAt(je,P)}),le.computeBoundingSphere(),$e.computeBoundingSphere(),e.add(le,$e)});const K=i?50:120,te=[];for(let he=0;he<K;he+=1){const fe=O()<.5;te.push({along:O()<.5,lane:(Math.floor(O()*10)-4.5)*fn+(fe?2.6:-2.6),at:O()*yi*2-yi,speed:(fe?1:-1)*(7+O()*7)})}const X=new ci(At([Mt(0,.4,0,1.9,.8,4.4),Mt(0,1.2,-.2,1.6,.65,2.2)]),new ot({color:2896186,map:_.map,roughness:.35,metalness:.6}),K),j=new ot({color:1118481,emissive:16773324,emissiveIntensity:5}),oe=new ot({color:1114112,emissive:16720401,emissiveIntensity:3}),ue=new ci(At([Mt(-.65,.6,2.25,.45,.3,.1),Mt(.65,.6,2.25,.45,.3,.1)]),j,K),de=new ci(At([Mt(-.65,.7,-2.25,.45,.22,.1),Mt(.65,.7,-2.25,.45,.22,.1)]),oe,K),Ie=new sn({map:kr(n),color:16769708,transparent:!0,opacity:.35,blending:jt,depthWrite:!1}),Xe=new ci(new wi(6,13).rotateX(-Math.PI/2).translate(0,.12,8),Ie,K);for(const he of[X,ue,de,Xe])he.frustumCulled=!1,he.instanceMatrix.setUsage(Cr),e.add(he);const Ue=new ot({color:2228224,emissive:16722456,emissiveIntensity:3}),Ke=[];for(const he of t.buildings)for(const fe of he.props)fe.kind==="mast"&&Ke.push({x:fe.x,y:fe.y+9*fe.size,z:fe.z});const Ze=new ci(new Tt(.22,8,6),Ue,Math.max(1,Ke.length));Ke.forEach((he,fe)=>Ze.setMatrixAt(fe,P.makeTranslation(he.x,he.y,he.z))),Ze.frustumCulled=!1,e.add(Ze);const ie={uTime:{value:0},uGlow:{value:0},uMoon:{value:s}},Se=new st(new Tt(500,32,20),new Ln({uniforms:ie,vertexShader:FR,fragmentShader:zR,side:Sn,depthWrite:!1}));Se.frustumCulled=!1,Se.renderOrder=10,e.add(Se);const xe=xs.map(()=>-1),_e=xs.map(()=>0),Ee=new Je(726048),et=new Je(2104096),He=(he,fe)=>{const H=xe[he.district]<0?-1:xe[he.district]-he.delay;let ze=0;if(H>0&&(ze=Math.min(1,H/1.1),!n.reducedMotion&&H<.9&&Math.sin(H*34+he.seed)<-.1?ze*=.25:H>4&&(ze=.97+.03*Math.sin(fe*1.3+he.seed))),tt.strain>0&&ze>0){const le=n.reducedMotion?.5:Math.sin(fe*7+he.seed*1.7)+Math.sin(fe*2.3+he.seed)>.9?1:.35;ze*=1-tt.strain*.85*le}he.material.emissiveIntensity=ze*he.full},tt={moon:r,lit:_e,strain:0,light(he){xe[he]=0},reset(){xe.fill(-1),_e.fill(0),tt.strain=0},update(he,fe,H){ie.uTime.value=fe,Se.position.copy(H),r.target.position.copy(H),r.position.copy(H).addScaledVector(s,120);let ze=0;for(let le=0;le<xe.length;le+=1)xe[le]>=0&&(xe[le]+=he),_e[le]=xe[le]<0?0:Math.min(1,xe[le]/4),ze+=_e[le]/xe.length;ie.uGlow.value=ze,e.fog instanceof Uu&&e.fog.color.copy(Ee).lerp(et,ze),c.intensity=1.25+ze*.35;for(const le of u)He(le,fe);Ue.emissiveIntensity=n.reducedMotion?2:.6+3*Math.max(0,Math.sin(fe*2.2)),te.forEach((le,$e)=>{le.at+=le.speed*he,le.at>yi+40&&(le.at=-yi-40),le.at<-yi-40&&(le.at=yi+40);const Me=le.along?le.speed>0?0:Math.PI:le.speed>0?Math.PI/2:-Math.PI/2;P.makeRotationY(Me),P.setPosition(le.along?le.lane:le.at,0,le.along?le.at:le.lane),X.setMatrixAt($e,P),ue.setMatrixAt($e,P),de.setMatrixAt($e,P),Xe.setMatrixAt($e,P)});for(const le of[X,ue,de,Xe])le.instanceMatrix.needsUpdate=!0}};return tt}const _r=3,Dv=3.5,Uv=24,kR=16,BR={primary:["Left click","RT","Grapple"],secondary:["Right click","LT","Throw"],jump:["Space","A","Glide"],dash:["Shift","B","Strike"],use:["E","X","Power"]};function GR(n){return`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`}function HR(n){const e=new Rm,t=new jn(62,16/9,.12,900);t.rotation.order="YXZ",n.renderer.toneMappingExposure=1.25,e.environment=NR(n),e.environmentIntensity=.5;const i=new ku,s=OR(n,e,i),r=new vp(n.quality==="low"?700:1800);e.add(r.points);const a=dR(n);e.add(a.group);const o=hR(n,e,i),c=fR(n,e,i),l=new oR(n,e,i,r),u=new eR(n,e,i,r),h=new cR(n,e,i,r),f=new uR(e),p=new nR(n,e,i),g=new rR(n,e,i,r),_=new $b(n,e,i,r),v=new IR(e,r),d=Jb(n);let m=0,y=-.12,M=6,E=0;const T=new G,x=new G,w=new G,C=new G,A=new G,N=new ve;let k=0,q=0,P=0,O=0,Y=1,I=Iv({}),B=!1,L=!1,F=!1,z=0,K=0,te=0,X=0,j=0,oe=-1,ue=-1;const de=new Set;let Ie=-1,Xe=_r,Ue=0,Ke=0,Ze=-1,ie=0,Se=!1,xe=0,_e=0,Ee=0,et=0,He=0,tt="thug",he=20,fe=0,H=0,ze=0,le=0,$e=0,Me=0,je=1,Oe=0;const Qe={x:0,z:0,level:0},U=[],R=new Map,Q=new Map;let me=0;const ae=(S,D)=>{n.hud.say(S,D),me=k+D},Ae=new Set,Ce=(S,D,W)=>{Ae.has(S)||(Ae.add(S),ae(D,W))},re=S=>{U.unshift({words:S,age:0}),U.length>3&&(U.length=3)},ce=(S,D)=>BR[D][S.device==="touch"?2:S.device==="gamepad"?1:0],Te=(S,D)=>`${S.device==="touch"?"Tap ":""}${ce(S,D)}`,V=S=>{n.reducedMotion||(E=Math.max(E,S))},se=S=>{P+=Math.round(S*I.score)},ne=S=>{const D=le;le=Math.min(1,le+S),D<ha&&le>=ha&&d.play("charged")},be=(S,D,W,$)=>Math.max(0,1-Math.hypot(S-t.position.x,D-t.position.y,W-t.position.z)/$),Pe={jump(){d.play("jump")},glide(S){d.play(S?"cape":"fold"),S&&fe===1&&(fe=2,H=k+2.2)},land(S){const D=b.at;S>24?(d.play("heavy"),V(.3)):d.play("land",.3+S/30),S>9&&r.burst(D.x,D.y+.1,D.z,Math.min(26,Math.round(S)),3.4,.7,.45,.13,.14,.17)},fire(){d.play("fire")},latch(){d.play("latch"),r.burst(b.hook.x,b.hook.y,b.hook.z,12,5,.35,.12,2.6,2,1,-10),fe===2&&(fe=3,H=k+5)},boost(){d.play("boost")},noLedge(){d.play("empty")},strike(){d.play("strike")}},b=new wR(i,Pe),ee=(S,D,W,$)=>{if(B||z>0||b.mode==="strike")return;Y=Math.max(0,Y-S*I.hurt),tt=$,z=1,K=1,Qe.x=D,Qe.z=W,Qe.level=1,V(.4),v.flash(b.at.x,b.at.y+2,b.at.z,16730672,.6),d.play("hurt");const Z=Math.hypot(b.at.x-D,b.at.z-W)||1,ge=$==="gunner"?1.5:5;b.knock((b.at.x-D)/Z*ge,$==="gas"?3:$==="drone"&&!b.grounded?4:0,(b.at.z-W)/Z*ge),r.burst(b.at.x,b.at.y+1.2,b.at.z,12,4,.4,.2,2,.4,.2),j=Math.max(0,j-.6)},pe={hurt:ee,spotted(S){d.play("spotted"),S.kind==="gunner"&&k>5&&ae("A gunner has you. Move when the red line stops.",2.6)},swing(){d.play("swing")},shot(S){d.play("shot",.25+be(S.at.x,S.at.y,S.at.z,60))}},J=(S,D,W)=>{const $=l.hit(S,D,W);r.burst(S.at.x,S.at.y+1.3,S.at.z,14,6,.35,.22,2.4,1.9,1.1),V($==="hurt"?.14:.24),_e=n.reducedMotion?0:$==="hurt"?.04:.08,d.play($==="hurt"?"hit":"down"),v.flash(S.at.x,S.at.y+2,S.at.z,16769200,$==="hurt"?.25:.5),$!=="hurt"&&(Ee+=1,ne($==="silent"?.3:.12),$==="silent"?(He+=1,se(120),re("Silent takedown")):se(Ee<=40?60:5))},we=S=>{u.pop(S),d.play("pop",.35+be(S.at.x,S.at.y,S.at.z,50));const D=l.gas(S.at.x,S.at.y,S.at.z,t1+1.5);D>0&&(se(D*40),d.play("laugh",.6),ae(D>1?"They breathed it in. Take them now.":"He breathed it in. Take him now.",2.4))},Ve=(S,D)=>{const W=g.list.find(Z=>Z===S);W&&(g.down(W),$e+=1,se(90),ne(D?.35:.2),re(D?"Drone struck down":"Drone down"),d.play("wreck"),v.flash(W.at.x,W.at.y,W.at.z,16752704,.8),V(.2));const $=_.jammers.find(Z=>Z===S);$&&Re($,D?bR:TR),D&&(_e=n.reducedMotion?0:.06,b.bounce(),d.play("boost"))},Re=(S,D)=>{let W="hurt";for(let $=0;$<D&&S.alive;$+=1)W=_.hit(S);if(r.burst(S.at.x,S.at.y,S.at.z,18,8,.4,.2,3,1.7,.5,-8),v.flash(S.at.x,S.at.y,S.at.z,16751168,W==="broken"?1:.4),W==="hurt"){d.play("clang"),V(.12),re("Jammer cracked");return}if(d.play("burst"),V(.45),se(400),ne(.25),je=Math.min(1,je+.1),_.left>0){ae(_.left===1?"One jammer left. They are sending everyone.":"A jammer is down. Two left, and more goons on the stairs.",3.5),ut();return}s.strain=0,c.set(!0),d.play("signal"),ae("The airship is burning. The signal is clear: get to the lamp.",5)},ut=()=>{const S=3-_.left;g.wanted=I.drones[3]+S,i.buildingAt(b.at.x,b.at.z)===i.signal&&b.grounded?l.hunting<6&&l.call(i.signal,b,1+S,I.guards>1?1:0)>0&&d.play("door"):l.garrison(i.signal,1,S>1?1:0)},Ct={hurt:ee,found(S){d.play("drone",.3+be(S.at.x,S.at.y,S.at.z,60)),Ce("drone","A drone. It calls goons to you, then lunges. Sidestep it, or lure it into a wall.",5)},glare(S){d.play("glare",.4+be(S.at.x,S.at.y,S.at.z,40))},lunge(S){d.play("lunge",.3+be(S.at.x,S.at.y,S.at.z,40))},crashed(S){$e+=1,se(140),ne(.25),re("Drone wrecked itself"),d.play("wreck",.4+be(S.at.x,S.at.y,S.at.z,50)),v.flash(S.at.x,S.at.y,S.at.z,16752704,.7)}},Pt={caught(){d.play("alarm"),V(.15),Ce("caught","The searchlight has you. Get behind a building, or put it out with a shock.",5),l.tell(b.at,48,1),g.rouse();const S=b.grounded?i.buildingAt(b.at.x,b.at.z):null;S&&l.hunting<5&&l.call(S,b,1,1)>0&&d.play("door")},moored(){c.set(!1),s.strain=.2,d.play("horn"),V(.3),ae("It is jamming the signal and draining the grid. Throw at the three jammers, or leap out and strike them for three times the damage.",6),l.garrison(i.signal,1,0)}},qt=()=>{le-=ha;const S=b.chest;v.fire(S.x,S.y,S.z),d.play("shock"),V(.3);let D=0;for(const W of l.list)!W.used||W.state==="down"||Math.hypot(W.at.x-S.x,(W.at.y+1-S.y)*1.4,W.at.z-S.z)>da||(l.stun(W,4),r.burst(W.at.x,W.at.y+1.2,W.at.z,8,4,.5,.16,.8,1.6,3),D+=1);for(const W of g.list)W.alive&&W.at.distanceTo(S)<da+6&&(g.down(W),$e+=1,D+=1,se(70),d.play("wreck",.6));for(const W of u.list)W.alive&&W.at.distanceTo(S)<da-3&&(et+=1,se(15),we(W));for(const W of _.jammers)W.alive&&W.at.distanceTo(S)<da+2&&(D+=1,Re(W,AR));(_.exposure>.05||_.locked>0)&&(_.shock(),re("Searchlight out")),D>1&&re(`Shocked ${D}`)},gn=S=>{const D=!b.grounded&&b.velocity.length()>11;for(const W of u.list){if(!W.alive)continue;const $=W.at.distanceTo(b.chest),Z=R.get(W)??99;if(R.set(W,$),!(!D||$>W.size+4.6||$<=Z||k-(Q.get(W)??-20)<8)){Q.set(W,k),Me+=1,ne(.17),se(30),re("Close call"),d.play("skim");for(let ge=0;ge<9;ge+=1){const Fe=ge/9;r.emit({x:W.at.x+(b.chest.x-W.at.x)*Fe,y:W.at.y+(b.chest.y-W.at.y)*Fe,z:W.at.z+(b.chest.z-W.at.z)*Fe,vx:b.velocity.x*.7,vy:b.velocity.y*.7,vz:b.velocity.z*.7,life:.45,size:.26,r:.8,g:1.7,b:3})}}}b.mode==="glide"&&b.velocity.length()>22&&ne(S*.05)},Dn={foe(S){d.play("hit"),r.burst(S.at.x,S.at.y+1.4,S.at.z,8,4,.3,.16,1.4,1.8,2.4),S.state!=="down"&&S.hp<=1&&S.state!=="patrol"&&S.kind==="thug"?J(S,b.at.x,b.at.z):l.stun(S,3.2)},quarry(S){Ve(S,!1)},balloon(S){et+=1,se(25),we(S)},wall(S,D,W){d.play("clink"),r.burst(S,D,W,6,4,.25,.1,2.4,1.9,1)}},Li=S=>{const D=o[S];D.on=!0,X+=1,j=0,s.light(S),Y=Math.min(1,Y+.4),Xe=_r,ze-=xr[X-1],v.flash(D.x,D.y+4,D.z,xs[S].colour,1),se(600+Math.max(0,240-k*.5)),l.pace=I.pace+X*.1,g.pace=I.pace+X*.08,g.wanted=I.drones[X],X>=I.lampFrom&&X<3&&_.search(),r.burst(D.x,D.y+2.5,D.z,70,10,1.3,.22,3,2.2,1,-9),V(.3),d.play("power"),d.play("district"),X===o.length?(c.set(!0),d.play("signal"),_.moor(I.jammer),l.garrison(i.signal,Math.max(1,I.guards-1),1),ae("All three districts are lit and the Bat-Signal burns. The airship is making for it. Go.",6)):(ae(X===I.lampFrom?`${xs[S].name} is lit. The airship has its searchlight on: keep out of the beam.${X===2?" The last generator takes three cells.":""}`:`${xs[S].name} is lit. Balloons are being cut loose, and drones are up.${X===2?" The last generator takes three cells.":""}`,5.5),he=1.6)},Un=S=>{if(B)return;B=!0,d.crank(0),f.hide(),S?(O=1,se(1e3+Y*500+je*400+Math.max(0,480-k)*4),d.play("win")):d.play("lose");const D={thug:"The goons beat you down on the rooftops.",gunner:"You stayed in a gunner's line too long.",gas:"One lungful of laughing gas too many.",fall:"You hit the street. Gotham stays in the dark.",drone:"A drone ran you down.",grid:"The airship drained the grid before you could break its jammers."};n.end({won:S,title:S?"Gotham has its lights back":X>0?`Lost with ${X} of 3 districts lit`:"The blackout holds",reason:S?"Three districts lit, the airship driven off, and you answered the signal.":D[tt],results:[{label:"Time",value:GR(k)},{label:"Districts lit",value:`${X} of 3`},{label:"Goons down",value:He>0?`${Ee} (${He} silent)`:String(Ee)},{label:"Drones wrecked",value:String($e)},{label:"Close calls",value:String(Me)},{label:"Balloons popped",value:String(et)}]})},zt=()=>{const S=Math.cos(y);x.set(-Math.sin(m)*S,Math.sin(y),-Math.cos(m)*S),w.set(Math.cos(m),0,-Math.sin(m))},ln=(S,D)=>{zt();const W=b.mode==="glide"||b.mode==="reel";if(C.set(b.at.x,b.at.y+1.6,b.at.z),D)T.copy(C);else{const ye=1-Math.exp(-S*(W?16:13));T.x+=(C.x-T.x)*Math.min(1,ye*1.4),T.z+=(C.z-T.z)*Math.min(1,ye*1.4),T.y+=(C.y-T.y)*ye}const $=b.mode==="glide"?8.2:b.mode==="reel"?7.4:5.6;M+=($-M)*(D?1:1-Math.exp(-S*4));const Z=Math.max(0,1-t.aspect),ge=F?b.mode==="glide"?0:.75*(1-Z):Z>0?0:-2.3,Fe=M*(1+Z*.5);C.set(-x.x*Fe+w.x*ge,-x.y*Fe+.45,-x.z*Fe+w.z*ge);const Ne=C.length();C.multiplyScalar(1/Ne);const De=Math.max(.7,i.rayAll(T,C,Ne,.28));t.position.copy(T).addScaledVector(C,De),a.group.visible=De>1.25;const qe=i.ground(t.position.x,t.position.z,t.position.y+.4)+.35;t.position.y=Math.max(t.position.y,qe,b.grounded?b.at.y+.55:qe);let nt=b.mode==="glide"&&!n.reducedMotion?-b.bank*.09:0,at=m,Ge=y;if(te>0&&!n.reducedMotion){const ye=Math.min(1,te/1.5);nt+=Math.sin(q*2.3)*.07*ye,Ge+=Math.sin(q*1.7)*.018*ye}E>.002&&(at+=(Math.random()-.5)*E*.06,Ge+=(Math.random()-.5)*E*.06,t.position.y+=(Math.random()-.5)*E*.25,E*=Math.max(0,1-S*6.5)),t.rotation.set(Ge,at,nt);const ht=62+(n.reducedMotion?0:Math.min(13,Math.max(0,b.velocity.length()-11)*.62));Math.abs(ht-t.fov)>.05&&(t.fov+=(ht-t.fov)*Math.min(1,S*5+(D?1:0)),t.updateProjectionMatrix()),t.updateMatrixWorld(!0)},Kn=(S,D)=>{q+=S,a.group.position.copy(b.at),a.group.rotation.y=b.facing,a.update(S,{time:q,mode:b.mode,speed:b.speed,rise:b.velocity.y,bank:b.bank,pitch:b.pitch,working:D,throwing:b.throwing,crouch:b.crouch,perched:b.perched}),s.update(S,q,T);for(const W of o)W.update(S,q,W.district===oe?D*(.3+j/wo):0,n.reducedMotion,Math.hypot(W.x-t.position.x,W.z-t.position.z));c.update(S,q),v.update(S,b.at,F?ze:0,n.reducedMotion);for(const W of o)W.on&&Math.random()<S*9&&Math.hypot(W.x-t.position.x,W.z-t.position.z)<140&&r.emit({x:W.x+1.2,y:W.y+4.6,z:W.z,vx:.8,vy:1.6,vz:.4,life:2.6,size:1.6,r:.03,g:.028,b:.026,lift:.3,drag:.3});if(Math.random()<S*14){const W=Math.random()*Math.PI*2,$=3+Math.random()*16;r.emit({x:t.position.x+Math.cos(W)*$,y:t.position.y-4+Math.random()*9,z:t.position.z+Math.sin(W)*$,vx:1.6,vy:-.3,vz:.7,life:4,size:.07,r:.26,g:.32,b:.42})}n.renderer.getDrawingBufferSize(N),r.update(S,N.y,t.fov)},Fn=()=>{let S=0;for(const D of o)D.on&&(S=Math.max(S,be(D.x,D.y,D.z,40)));return S},Zn=()=>_.state==="gone"?0:be(_.at.x,_.at.y,_.at.z,130),Xr=()=>X===3&&(_.state==="flee"||_.state==="gone");let Yi=null;const zn=new ve;let Cl="";const Pl=S=>{if(n.quality==="low"){S.render(e,t);return}if(S.getDrawingBufferSize(zn),!Yi){const W=new qn(zn.x,zn.y,{type:Xn,samples:n.quality==="high"?4:0});Yi=new Fb(S,W),Yi.addPass(new zb(e,t)),Yi.addPass(new Za(new ve(zn.x/2,zn.y/2),.42,.6,.95)),Yi.addPass(new kb)}const D=`${zn.x}x${zn.y}`;D!==Cl&&(Cl=D,Yi.setSize(zn.x,zn.y)),Yi.render()},Ll=S=>{k<H||k<me||(fe===0?(fe=1,ae(`${Te(S,"jump")} to leap, and again in the air to open the cape. Fly through the blue light below.`,7)):fe===2&&b.aimed?(H=k+12,ae(`${Te(S,"primary")} to grapple to the bracketed ledge.`,4)):fe===3&&ze>0?(fe=4,H=k+12,ae(`Forward dives, back climbs. ${Te(S,"secondary")} to send a batarang at a balloon or a goon.`,6)):le>=ha&&!Ae.has("charge")?(H=k+6,Ce("charge",`Charged. ${Te(S,"use")} to let off a shock, or save it to start a generator twice as fast.`,6)):fe===4&&le<ha&&!Ae.has("skim")&&(H=k+8,Ce("skim","Fly close past balloons without touching them to build charge.",5)))},Rs=[],ur=[],uh={scene:e,camera:t,render:Pl,start(S){I=Iv(S);const D=i.start;b.place(D.x,D.roof,D.z+5,Math.PI),m=0,y=-.12,M=5.6,E=0,k=0,P=0,O=0,Y=1,B=!1,L=!1,F=!0,z=0,K=0,te=0,X=0,j=0,oe=-1,ue=-1,de.clear(),Ie=-1,Xe=_r,Ue=0,Ke=0,Ze=-1,ie=0,Se=!1,xe=0,_e=0,Ee=0,et=0,He=0,tt="thug",he=24,fe=0,H=.4,me=0,ze=0,le=0,$e=0,Me=0,je=1,Oe=0,Qe.level=0,U.length=0,R.clear(),Q.clear(),Ae.clear(),g.clear(),g.pace=I.pace,g.wanted=I.drones[0],_.reset(),I.lampFrom===0&&_.search(),v.clear(),l.glare=1,s.reset(),c.set(!1);for(const Z of o)Z.on=!1;l.clear(),l.pace=I.pace,u.reset(),h.clear(),r.clear(),f.hide(),d.crank(0),l.garrison(i.generators[0],I.guards,0),l.garrison(i.generators[1],I.guards,1),l.garrison(i.generators[2],I.guards,1);const W=p.reset();W.forEach((Z,ge)=>l.garrison(Z,ge%3===2?0:1,ge%3===2?1:0));const $=i.buildings.filter(Z=>Z.role==="plain"&&Math.abs(Z.i-4)<=3&&Z.j>0&&Z.j<7&&!W.includes(Z));for(let Z=0;Z<I.strays&&$.length>0;Z+=1){const ge=$.splice(Math.floor(Math.random()*$.length),1)[0];l.garrison(ge,Z%3===0?0:1,Z%3===0?1:0)}ln(0,!0)},update(S,D){if(B)return;k+=S,z=Math.max(0,z-S),K=Math.max(0,K-S*2.4),Qe.level=Math.max(0,Qe.level-S*1.1);for(const ye of U)ye.age+=S;for(;U.length>0&&U[U.length-1].age>i1;)U.pop();te=Math.max(0,te-S);const W=_e>0?S*.12:S;_e=Math.max(0,_e-S);const $=k<.25?0:.5;m-=Math.max(-$,Math.min($,D.look.x)),y=Math.max(-1.25,Math.min(1.32,y+Math.max(-$,Math.min($,D.look.y)))),b.mode==="glide"?m-=D.move.x*1.75*S:D.device==="touch"&&(m-=D.move.x*.9*S),zt();const Z=D.device!=="keyboard";b.aimed=b.mode!=="reel"&&i.ledge(t.position,x,b.chest,Av,Z?.55:.4,b.ledge);let ge=-1;if(b.grounded)for(const ye of o)!ye.on&&Math.abs(b.at.y-ye.y)<1.2&&Math.hypot(ye.x-b.at.x,ye.z-b.at.z)<5.2&&(ge=ye.district);oe=ge,ge>=0&&ge!==ue&&(ue=ge,j=0);const Fe=xr[Math.min(X,2)],Ne=ze>=Fe;ge>=0&&ge!==Ie&&ae(Ne?`Hold ${ce(D,"use")} to restart the generator`:`This generator takes ${Nv[Fe]} power cells. You have ${ze}. Look for blue lights.`,3.5),Ie=ge;const De=ge>=0&&Ne&&D.held("use")&&b.mode==="ground";if(!(ge>=0&&Ne)&&D.pressed("use")&&(le>=ha?qt():(d.play("empty"),re("Not enough charge"))),De){const ye=le>0;le=Math.max(0,le-S*PR),j+=S*(ye?CR:1);const it=o[ge];b.facing=Math.atan2(it.x-b.at.x,it.z-b.at.z),Math.random()<S*22&&r.burst(it.x-1,it.y+1.4,it.z+(b.at.z>it.z?1.5:-1.5),2,4,.4,.12,2.8,2,.9,-12),!de.has(ge)&&j>.7&&(de.add(ge),l.call(it.building,b,1+(X>0?1:0),X>1||I.guards>2?1:0)>0&&(d.play("door"),ae("They heard the engine. More goons at the roof door.",3))),j>=wo&&Li(ge)}else j=Math.max(0,j-S*.35);if(d.crank(De?j/wo+.02:0),D.pressed("dash")&&b.strikeWait<=0&&b.mode!=="reel"){const ye=l.near(b.at,m,8.5);let it=null,Ot=b.grounded?9:13;for(const We of[g.list,_.jammers])for(const Ut of We){if(!Ut.alive)continue;const lt=Ut.at.distanceTo(b.chest);lt<Ot&&C.copy(Ut.at).sub(t.position).angleTo(x)<.75&&(Ot=lt,it=Ut)}it&&(!ye||!b.grounded)?b.strikeAt(C.copy(it.at).setY(it.at.y-1.1),m,D.move,!0):b.strikeAt(ye?ye.at:null,m,D.move)}if(Xe<_r&&(Ue+=S,Ue>=Dv&&(Ue=0,Xe+=1,d.play("ready"))),D.pressed("secondary"))if(Xe<=0)d.play("empty");else{Xe-=1,b.throwing=1,d.play("throw");let ye=null,it=Z?.42:.3;for(const lt of l.list){if(!lt.used||lt.state==="down")continue;C.set(lt.at.x,lt.at.y+1.3,lt.at.z).sub(t.position);const En=C.length(),Yt=C.angleTo(x);En>iu+6||Yt>=it||i.clear(b.chest.x,b.chest.y,b.chest.z,lt.at.x,lt.at.y+1.3,lt.at.z)&&(it=Yt,ye=lt)}let Ot=null;for(const lt of[g.list,_.jammers])for(const En of lt){if(!En.alive)continue;C.copy(En.at).sub(t.position);const Yt=C.angleTo(x);C.length()>iu+6||Yt>=it||!i.clear(b.chest.x,b.chest.y,b.chest.z,En.at.x,En.at.y,En.at.z)||(it=Yt,Ot=En)}const We=u.nearest(t.position,x,iu+6,it),Ut=We?We.balloon:null;C.copy(t.position).addScaledVector(x,40).sub(b.chest),h.throwFrom(b.chest,C,Ut||Ot?null:ye,Ut,Ut?null:Ot),b.mode==="ground"&&b.speed<2&&(b.facing=m+Math.PI)}const qe=Math.min(1,te/1.5);if(b.update(W,D,m,De?.12:1,qe*Math.sin(q*2.6)*.5),b.mode==="strike"){for(const ye of l.list)!ye.used||ye.state==="down"||b.struck.has(ye.id)||Math.hypot(ye.at.x-b.at.x,ye.at.z-b.at.z)>1.9||Math.abs(ye.at.y-b.at.y)>2.2||(b.struck.add(ye.id),J(ye,b.at.x,b.at.z));for(const ye of[g.list,_.jammers])for(const it of ye)it.alive&&!b.struck.has(it.id)&&it.at.distanceTo(b.chest)<2.5&&(b.struck.add(it.id),Ve(it,!0))}l.glare=1+ze*LR,l.update(W,q,b,pe),g.update(W,q,b,t.position,Ct),g.hunting>0&&l.tell(b.at,30,S*.8),_.update(W,q,b,Pt,l.glare);const nt=u.update(W,q,b.chest,X===0?0:X+I.adrift,3+X*.6*I.pace);gn(W),nt&&(we(nt),te=4,tt="gas",ee(.13,nt.at.x,nt.at.z,"gas"),d.play("laugh",.8)),h.update(W,Dn);const at=p.update(W,q,b.chest,t.position,ze);at&&(at.taken=!0,ze+=1,Y=Math.min(1,Y+RR),se(80),ne(.1),d.play("cell"),v.flash(at.at.x,at.at.y+1,at.at.z,4164863,.9),r.burst(at.at.x,at.at.y,at.at.z,34,8,.8,.22,.6,1.4,3.2),re("Power cell"),ze===1?Ce("cell","One power cell. A generator takes two. Torches find you sooner while you carry them.",5):ze===Fe&&Ce("cells","Two cells. Follow a red flare to a generator.",3.5)),_.state==="jam"&&(je=Math.max(0,je-W/I.grid),s.strain=Math.min(1,.2+(1-je)*.8),Oe===0&&je<.4?(Oe=1,d.play("alarm"),ae("The grid is failing. Break the jammers.",3)):Oe===1&&je<.15&&(Oe=2,d.play("alarm"),ae("Seconds of power left.",3)));const Ge=b.grounded?i.buildingAt(b.at.x,b.at.z):null;if(Ge&&(Ge.id!==Ze&&(Ze=Ge.id,Ke=0,ie=0,Se=!1),Ke+=S*(l.hunting>0?.5:1)*(Ge.role==="generator"?.6:1),!Se&&Ke>Uv-8&&(Se=!0,ae("Torches on the stairs below. Do not stay on this roof.",4)),Ke>Uv+ie*9&&(ie+=1,l.hunting<5&&l.call(Ge,b,2,ie>1?1:0)>0&&d.play("door"))),!b.grounded&&b.at.y<kR&&b.mode!=="reel"&&k>xe&&(xe=k+4,ae(`Too low! ${Te(D,"primary")} to grapple up`,2)),he-=S,he<=0&&(he=26+Math.random()*20,d.play("laugh",.45)),O=Math.max(O,Math.min(.9,X*.25+(X<3?Math.min(ze,Fe)/Fe*.12+j/wo*.1:0))),_.state==="jam"&&(O=Math.max(O,.77+(3-_.left)*.05)),Xr()){const ye=Math.hypot(b.at.x-c.at.x,b.at.z-c.at.z);O=Math.max(O,Math.min(.99,.9+.09*Math.max(0,1-ye/120)))}if(ln(S,!1),Kn(W,De?1:0),b.mode==="reel"?(a.hand.getWorldPosition(A),f.draw(A,b.hook.x,b.hook.y,b.hook.z,b.lineOut)):f.hide(),b.mode==="glide"&&Math.random()<S*b.speed*1.4){const ye=Math.random()<.5?-1:1;r.emit({x:b.at.x+Math.cos(b.facing)*ye*2,y:b.at.y+1,z:b.at.z-Math.sin(b.facing)*ye*2,vx:0,vy:0,vz:0,life:.5,size:.12,r:.3,g:.38,b:.52})}const pt=Math.min(1,(l.hunting+g.hunting)/3);d.update(S,{wind:b.grounded?0:Math.min(1,b.velocity.length()/30),lit:X,danger:pt,hum:Fn(),ship:Zn(),peak:_.state==="jam",playing:!0}),Ll(D);const ht=n.hud;if(ht.crosshair(!0),Xr()?ht.objective("Reach the Bat-Signal"):_.state==="jam"?ht.objective("Break the jammers over the signal"):X===3?ht.objective("Get to the Bat-Signal"):ze<xr[X]?ht.objective(`Find ${Nv[xr[X]-ze]}${ze>0?" more":""} power cell${xr[X]-ze>1?"s":""}`):oe>=0?ht.objective(`Restart the ${xs[oe].name.replace("The ","")} generator`):ht.objective(X===2?"Take the cells to the last generator":"Take the cells to a generator"),ht.meter("health","Health",Y),ht.meter("batarang","Batarangs",(Xe+(Xe<_r?Ue/Dv:0))/_r),ht.meter("charge","Charge",le),ht.meter("grid","Grid",_.state==="jam"?je:null),ht.counter("lit","Districts",`${X} / 3`),ht.counter("cells","Cells",X===3?null:`${ze} / ${xr[X]}`),ht.counter("jammers","Jammers",_.state==="jam"?String(_.left):null),ht.counter("score","Score",String(Math.floor(P))),Rs.length=0,_.state==="jam")for(const ye of _.jammers)ye.alive&&Rs.push({x:ye.at.x,y:ye.at.y+2.4,z:ye.at.z,color:"rgba(255, 170, 84, 0.98)",urgent:!0});else if(X===3)Rs.push({x:c.at.x,y:c.at.y+6,z:c.at.z,color:"rgba(255, 226, 140, 0.98)",urgent:!0});else if(ze<xr[X])for(const ye of p.nearest(b.at,k<12?1:3))Rs.push({x:ye.at.x,y:ye.at.y+2.6,z:ye.at.z,color:"rgba(124, 178, 255, 0.98)",block:!0});else for(const ye of o)ye.on||Rs.push({x:ye.x,y:ye.y+6,z:ye.z,color:"rgba(255, 120, 92, 0.98)"});ur.length=0;for(const ye of l.list)!ye.used||ye.state==="down"||ye.state==="laughing"||ye.state==="stunned"||ye.state==="patrol"&&ye.alert<.08||ye.at.distanceTo(b.at)>60||ur.push({x:ye.at.x,y:ye.at.y+2.35,z:ye.at.z,level:ye.state==="patrol"?ye.alert:1});for(const ye of u.list)ye.alive&&ye.loose&&ye.at.distanceTo(b.at)<32&&ur.push({x:ye.at.x,y:ye.at.y+ye.size+1,z:ye.at.z,level:1});for(const ye of g.list)ye.alive&&ye.state!=="roam"&&ye.state!=="dazed"&&ye.at.distanceTo(b.at)<55&&ur.push({x:ye.at.x,y:ye.at.y+1.3,z:ye.at.z,level:1});vR(ht.canvas,ht.layout(),{camera:t,markers:Rs,playerX:b.at.x,playerZ:b.at.z,health:Y,hurt:K,gas:qe,ledge:b.aimed?{x:b.ledge.x,y:b.ledge.y,z:b.ledge.z,distance:0}:null,alerts:ur,channel:oe>=0&&j>0?{x:o[oe].x,y:o[oe].y+3.4,z:o[oe].z,progress:j/wo}:null,blow:Qe.level>0?Qe:null,exposure:_.exposure,notes:U,reducedMotion:n.reducedMotion,time:q}),b.at.y<Qb?(tt="fall",Y=0,L=!0,d.play("heavy"),Un(!1)):Y<=0?Un(!1):je<=0?(tt="grid",Un(!1)):Xr()&&b.grounded&&Math.abs(b.at.y-c.at.y)<1.5&&Math.hypot(b.at.x-c.at.x,b.at.z-c.at.z)<5&&Un(!0)},idle(S){K=0,te=0,b.velocity.set(0,0,0),b.speed=0,F?L||(m+=S*.1):(m=(t.aspect<1?-.12:.16)+Math.sin(q*.07)*.1,y=t.aspect<1?-.06:.16),L?t.updateMatrixWorld(!0):(b.mode="ground",ln(S,!1)),Kn(S,0),f.hide(),u.update(S,q,C.set(b.at.x,-400,b.at.z),0,0),_.update(S,q,b,null,1),d.update(S,{wind:.12,lit:X,danger:0,hum:Fn(),ship:Zn()*.5,peak:!1,playing:!1}),d.crank(0),gR(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(P)),progress:O,health:Y,stats:{moveSpeed:s1,glideSpeed:yR,grappleRange:Av,batarangs:_r,batarangsReady:Xe,strikeDamage:1,hitsToFall:Math.ceil(1/(l.damage*I.hurt)),districtsLit:X,cellsCarried:ze,charge:Math.round(le*100),shockRange:da,dronesUp:g.wanted,jammersLeft:_.left,gridLeft:Math.round(je*100)}}}},hr=i.start;return b.place(hr.x,hr.roof+.45,hr.tiers[hr.tiers.length-1].z0+.3,Math.PI),b.perched=!0,y=.16,m=-.12,c.set(!0),ln(0,!0),uh}const VR={title:"Gotham Blackout",tagline:"Three generators. One signal. Do not touch the street.",briefing:"The Joker has cut the power and strung laughing gas across the skyline. Glide and grapple over the roofs, take power cells to a generator in each district, then break the airship that guards the Bat-Signal.",theme:{accent:"#ffd35c",ink:"#eef2fb",surface:"#0a0f1a"},actions:{primary:"Grapple",secondary:"Throw",jump:"Glide",dash:"Strike",use:"Power"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"first",label:"Easy"},{id:"patrol",label:"Normal"},{id:"dark",label:"Hard"}]}],setup:HR},WR=["primary","secondary","jump","dash","use"],Fv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],zv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Nc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},XR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},bf=56,qR=.16;class YR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",s=>{if(s.code==="Escape"||s.code==="KeyP"){e.onPause();return}this.keys.add(s.code),this.tapped.add(s.code),this.device="keyboard",(s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault()}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("pointerdown",s=>{s.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",s=>{if(s.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const r=t.getBoundingClientRect();this.stickId===null&&s.clientX-r.left<r.width*.45?(this.stickId=s.pointerId,this.stickOrigin={x:s.clientX,y:s.clientY},this.stickVector={x:0,y:0},e.onStick({x:s.clientX-r.left,y:s.clientY-r.top,dx:0,dy:0})):this.lookTouches.set(s.pointerId,{x:s.clientX,y:s.clientY})}else this.device="keyboard",this.mouseButtons.add(s.button);try{t.setPointerCapture(s.pointerId)}catch{}}),t.addEventListener("pointermove",s=>{if(s.pointerType==="touch")if(s.pointerId===this.stickId){const r=s.clientX-this.stickOrigin.x,a=s.clientY-this.stickOrigin.y,o=Math.hypot(r,a)||1,c=Math.min(o,bf);this.stickVector={x:r/o*(c/bf),y:-a/o*(c/bf)};const l=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-l.left,y:this.stickOrigin.y-l.top,dx:r/o*c,dy:a/o*c})}else{const r=this.lookTouches.get(s.pointerId);r&&(this.lookPending.x+=(s.clientX-r.x)*.006,this.lookPending.y-=(s.clientY-r.y)*.006,this.lookTouches.set(s.pointerId,{x:s.clientX,y:s.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=s.movementX*.0024,this.lookPending.y-=s.movementY*.0024)});const i=s=>{s.pointerType==="touch"?(s.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(s.pointerId)):this.mouseButtons.delete(s.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),s=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),r=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const g of t)Nc[g]&&o.add(Nc[g]);for(const g of this.tapped)Nc[g]&&o.add(Nc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,s+=this.stickVector.y;let c=[];try{typeof navigator.getGamepads=="function"&&(c=navigator.getGamepads())}catch{}let l=!1;for(const g of c){if(!g||!g.connected)continue;const _=E=>Math.abs(g.axes[E]??0)>qR?g.axes[E]:0,v=_(0),d=_(1),m=_(2),y=_(3);let M=v!==0||d!==0||m!==0||y!==0;i+=v,s-=d,r+=m*2.6*e,a-=y*1.8*e;for(const[E,T]of Object.entries(XR))(f=g.buttons[Number(E)])!=null&&f.pressed&&(o.add(T),M=!0);(p=g.buttons[9])!=null&&p.pressed&&(l=!0),M&&(this.device="gamepad")}l&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=l;const u=Math.hypot(i,s);u>1&&(i/=u,s/=u);const h=this.options.sensitivity();this.move={x:i,y:s},this.look={x:r*h,y:a*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const $R=[],Rf={items:$R},Ov=Rf==null?void 0:Rf.items,Gm=(Array.isArray(Ov)?Ov:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),KR=new Set(Gm.map(n=>n.id)),kv=Gm.some(n=>n.kind==="coin"),Dc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},ZR={low:1,medium:1.5,high:2},JR={low:1e6,medium:16e5,high:16e5},xp=new Set,kn=n=>(n&&xp.size<4e3&&xp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...xp],writable:!1,configurable:!1});function ke(n,e={},t=[]){const i=document.createElement(n);for(const[s,r]of Object.entries(e))s==="text"?i.textContent=String(r):s==="onclick"?i.addEventListener("click",r):s==="oninput"?i.addEventListener("input",r):r!==!1&&r!==null&&r!==void 0&&i.setAttribute(s,r===!0?"":String(r));for(const s of t)s&&i.append(s);return i}async function QR(n,e){var Pe;await R1();let t={...Dc},i={},s=0;try{const b=JSON.parse(Tn.loadSaved()||"{}");if(b&&typeof b=="object"){const ee=b.settings||{};t={volume:typeof ee.volume=="number"?Math.min(1,Math.max(0,ee.volume)):Dc.volume,sensitivity:typeof ee.sensitivity=="number"?Math.min(3,Math.max(.2,ee.sensitivity)):Dc.sensitivity,invertY:ee.invertY===!0,quality:["low","medium","high"].includes(ee.quality)?ee.quality:Dc.quality,reducedMotion:typeof ee.reducedMotion=="boolean"?ee.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},b.store&&typeof b.store=="object"&&(i=b.store),typeof b.best=="number"&&Number.isFinite(b.best)&&(s=Math.max(0,Math.floor(b.best)))}}catch{}const r=()=>Tn.save(JSON.stringify({settings:t,store:i,best:s})),a=new URLSearchParams(window.location.search),o=a.has("preview"),c=a.has("still"),l=ke("canvas",{id:"toki-view",tabindex:0}),u=ke("canvas",{id:"toki-hud-canvas"}),h=ke("div",{class:"toki-objective"}),f=ke("div",{class:"toki-meters"}),p=ke("div",{class:"toki-counters"}),g=ke("div",{class:"toki-say",role:"status"}),_=ke("div",{class:"toki-crosshair",hidden:!0}),v=ke("div",{class:"toki-say-room"},[g]),d=ke("div",{id:"toki-hud"},[h,f,p,v,_]),m=ke("div",{class:"toki-safe"}),y=ke("div",{class:"toki-stick",hidden:!0},[ke("div",{class:"toki-knob"})]),M=ke("div",{class:"toki-touch-buttons",hidden:!0}),E=ke("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>he()}),T=ke("div",{id:"toki-screen",hidden:!0}),x=ke("div",{id:"toki-shell"},[l,u,d,y,M,E,T,m]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const w=new Pb({canvas:l,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=ny,w.toneMapping=sh,w.info.autoReset=!1;let C=1,A=0,N=!1;const k=()=>{const b=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ee=Math.sqrt(JR[t.quality]/b),pe=Math.min(window.devicePixelRatio||1,ZR[t.quality],ee)*C;Math.abs(pe-w.getPixelRatio())>.01&&w.setPixelRatio(pe)};k();const q=new AudioContext,P=q.createGain(),O=q.createAnalyser();O.fftSize=512,P.gain.value=t.volume,P.connect(O),O.connect(q.destination);const Y=new Float32Array(O.fftSize);let I=0;const B=new Map,L=new Map;let F=0,z=null,K=!1;const te=[],X=()=>{const b=x.getBoundingClientRect(),ee=e.clientWidth||1,pe=e.clientHeight||1,J=Fn=>{const Zn=Fn.getBoundingClientRect();return Zn.width<1||Zn.height<1?null:Object.freeze({left:Math.floor(Zn.left-b.left),top:Math.floor(Zn.top-b.top),right:Math.ceil(Zn.right-b.left),bottom:Math.ceil(Zn.bottom-b.top)})},we=window.getComputedStyle(m),Ve=Fn=>Math.max(0,Math.round(parseFloat(Fn)||0)),Re=Object.freeze({top:Ve(we.paddingTop),right:Ve(we.paddingRight),bottom:Ve(we.paddingBottom),left:Ve(we.paddingLeft)}),ut=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),Ct=J(h),Pt=J(f),qt=J(p),gn=J(v),Dn=J(M),Li=J(E);let Un=Re.left,zt=Re.top,ln=ee-Re.right,Kn=pe-Re.bottom;for(const Fn of[Ct,Li,qt,Pt,gn])Fn&&(Fn.top+Fn.bottom<pe?zt=Math.max(zt,Fn.bottom):Kn=Math.min(Kn,Fn.top));return Dn&&Dn.top<Kn&&Dn.bottom>zt&&((Dn.left-Un)*(Kn-zt)>=(ln-Un)*(Dn.top-zt)?ln=Math.min(ln,Dn.left):Kn=Dn.top),ln=Math.max(Un,ln),Kn=Math.max(zt,Kn),Object.freeze({width:ee,height:pe,shape:ut==="upright"||ut==="short"?ut:"wide",touch:!E.hidden,inset:Re,objective:Ct,meters:Pt,counters:qt,say:gn,actions:Dn,pause:Li,free:Object.freeze({left:Un,top:zt,right:ln,bottom:Kn})})},j={layout(){return z??(z=X())},onLayout(b){typeof b=="function"&&te.length<8&&te.push(b)},objective(b){h.textContent!==b&&(z=null),h.textContent=kn(b),h.hidden=!b},meter(b,ee,pe){let J=B.get(b);if(pe===null){J==null||J.row.remove(),B.delete(b),z=null;return}if(!J){z=null;const we=ke("div",{class:"toki-meter-fill"}),Ve=ke("div",{class:"toki-meter"},[ke("span",{text:kn(ee)}),ke("div",{class:"toki-meter-track"},[we])]);f.append(Ve),J={row:Ve,fill:we},B.set(b,J)}J.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(b,ee,pe){let J=L.get(b);if(pe===null){J==null||J.row.remove(),L.delete(b),z=null;return}if(!J){z=null;const we=ke("strong"),Ve=ke("div",{class:"toki-counter"},[ke("span",{text:kn(ee)}),we]);p.append(Ve),J={row:Ve,value:we},L.set(b,J)}J.value.textContent!==pe&&((J.value.textContent||"").length!==pe.length&&(z=null),J.value.textContent=kn(pe))},say(b,ee=4){g.textContent=kn(b),g.hidden=!b,z=null,window.clearTimeout(F),b&&(F=window.setTimeout(()=>{g.hidden=!0,z=null},ee*1e3))},crosshair(b){_.hidden=!b},canvas:u},oe=()=>{var b;j.objective("");for(const ee of[...B.keys()])j.meter(ee,"",null);for(const ee of[...L.keys()])j.counter(ee,"",null);j.say(""),j.crosshair(!1),(b=u.getContext("2d"))==null||b.clearRect(0,0,u.width,u.height)};let ue=o?"preview":"title",de=!1,Ie={title:"",reason:"",results:[],newBest:!1};const Xe=(b,ee)=>typeof b=="string"||typeof b=="number"?String(b).replace(/\s+/g," ").trim().slice(0,ee):"",Ue={renderer:w,audio:{ctx:q,out:P},hud:j,owns:b=>KR.has(b)&&Tn.owns(b),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(b,ee){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(b))),pe.height=Math.max(1,Math.min(4096,Math.floor(ee))),pe},end(b){if(ue!=="playing")return;ue="ended",de=!!(b!=null&&b.won),Ze.releaseAll(),xe();const ee=Math.max(0,Math.floor(_e.snapshot().score||0)),pe=(Array.isArray(b==null?void 0:b.results)?b.results:[]).slice(0,6).map(we=>({label:Xe(we==null?void 0:we.label,24),value:Xe(we==null?void 0:we.value,24)})).filter(we=>we.label&&we.value),J=ee>s;J&&(s=ee,r()),Ie={title:Xe(b==null?void 0:b.title,40),reason:Xe(b==null?void 0:b.reason,160),results:pe,newBest:J},Tn.gameOver(ee,de),me("ended")},store:{get:b=>i[b],set(b,ee){b.length>32||Object.keys(i).length>=16&&!(b in i)||(i[b]=typeof ee=="string"?ee.slice(0,120):ee,r())}}};if(o){const b=(a.get("preview")||"").split(",").filter(Boolean);Tn.setOwnedForPreview(b),d.hidden=!0;const ee=new Rm;ee.background=new Je(1645345),ee.add(new Gy(14673663,2105898,1.1));const pe=new pp(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,ee.add(pe);const J=new pp(10467327,1.2);J.position.set(-4,2,-3),ee.add(J);const we=new st(new eo(1.6,48),new ot({color:2369070,roughness:.9}));we.rotation.x=-Math.PI/2,we.receiveShadow=!0,ee.add(we);const Ve=n.preview?n.preview(Ue,b):new Qt,Re=new lr().setFromObject(Ve),ut=Re.getSize(new G),Ct=Re.getCenter(new G),Pt=1.5/Math.max(ut.x,ut.y,ut.z,.001),qt=new Qt;Ve.position.sub(Ct),qt.add(Ve),qt.scale.setScalar(Pt),qt.position.y=ut.y*Pt/2+.02,ee.add(qt);const gn=new jn(38,1,.1,50);gn.position.set(2.1,1.5,2.6),gn.lookAt(0,.7,0);const Dn=()=>{const zt=e.clientWidth||1,ln=e.clientHeight||1;w.setSize(zt,ln,!1),gn.aspect=zt/ln,gn.updateProjectionMatrix()};new ResizeObserver(Dn).observe(e),Dn();let Li=0;const Un=zt=>{c||(qt.rotation.y=zt*6e-4),w.info.reset(),w.render(ee,gn),Li+=1,Tn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Li,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:zc,audioPeak:0,camera:[gn.position.x,gn.position.y,gn.position.z],yaw:0,pitch:0,device:"keyboard"}),Li===3&&Tn.ready(),window.requestAnimationFrame(Un)};window.requestAnimationFrame(Un);return}const Ke=WR.filter(b=>typeof n.actions[b]=="string"),Ze=new YR({surface:l,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ue==="playing"?he():ue==="paused"&&le==="pause"&&fe()},onTouch:()=>{$e=!0,Me()},onStick:b=>{y.hidden=!b,b&&(y.style.left=`${b.x}px`,y.style.top=`${b.y}px`,y.firstElementChild.style.transform=`translate(${b.dx}px, ${b.dy}px)`)}});for(const b of Ke){const ee=ke("button",{type:"button",class:`toki-touch toki-touch-${b}`,text:kn(n.actions[b])}),pe=J=>we=>{we.preventDefault(),Ze.setTouchAction(b,J)};ee.addEventListener("pointerdown",pe(!0));for(const J of["pointerup","pointercancel","pointerleave"])ee.addEventListener(J,pe(!1));M.append(ee)}let ie=!1;const Se=()=>{var b;if(Ze.device==="keyboard")try{const ee=l.requestPointerLock();(b=ee==null?void 0:ee.catch)==null||b.call(ee,()=>{})}catch{}},xe=()=>{document.pointerLockElement&&document.exitPointerLock(),ie=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===l?ie=!0:ie&&ue==="playing"&&(ie=!1,he())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue==="playing"&&he()}),l.addEventListener("pointerdown",b=>{window.focus(),ue==="playing"&&b.pointerType==="mouse"&&Se()});const _e=n.setup(Ue),Ee={};for(const b of n.options||[])Ee[b.id]=((Pe=b.choices[0])==null?void 0:Pe.id)??"";let et=0,He=0;const tt=()=>{oe(),Ze.releaseAll(),_e.start({...Ee}),et=0,He=0,I=0,ue="playing",me(null),q.resume(),Tn.gameplayStart(),Se(),N=!1,A=0},he=()=>{ue==="playing"&&(ue="paused",Ze.releaseAll(),xe(),q.suspend(),me("pause"))},fe=()=>{ue==="paused"&&(ue="playing",me(null),q.resume(),Se())},H=()=>{oe(),ue="title",q.resume(),me("title")};Tn.onPause(()=>he()),Tn.onContinue(()=>{ue!=="ended"||de||!kv||!_e.resume||(Ze.releaseAll(),_e.resume(),ue="playing",me(null),q.resume())}),window.addEventListener("keydown",b=>{b.code!=="Enter"||b.repeat||le!=="title"&&le!=="ended"&&le!=="pause"||(b.preventDefault(),le==="pause"?fe():tt())});const ze=b=>{var ee;b&&(window.parent===window||(ee=navigator.userActivation)!=null&&ee.hasBeenActive)&&b.focus({preventScroll:!0})};let le=null,$e=!1;function Me(){const b=$e&&le===null;M.hidden===b&&(z=null,K=!0),M.hidden=!b,E.hidden=!b}let je="title";const Oe=(b,ee,pe,J=!1)=>ke("button",{id:b,type:"button",class:J?"toki-button toki-primary":"toki-button",text:ee,onclick:pe}),Qe=(b,ee,pe,J)=>ke("div",{class:"toki-field"},[ke("span",{class:"toki-label",text:b}),ke("div",{class:"toki-segmented",role:"group","aria-label":b},ee.map(we=>ke("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===we.id),text:we.label,onclick:()=>{J(we.id),me(le)}})))]),U=(b,ee,pe,J,we,Ve)=>{const Re=ke("input",{type:"range",min:ee,max:pe,step:J,value:we,"aria-label":b,oninput:()=>{Ve(Number(Re.value)),r()}});return ke("label",{class:"toki-field"},[ke("span",{class:"toki-label",text:b}),Re])},R=(b,ee,pe)=>{const J=ke("input",{type:"checkbox","aria-label":b,oninput:()=>{pe(J.checked),r()}});return J.checked=ee,ke("label",{class:"toki-field toki-toggle"},[ke("span",{class:"toki-label",text:b}),J])},Q=()=>Gm.length>0&&Tn.hasStore()?Oe("toki-store","Store",()=>Tn.openStore()):null;function me(b){if(le=b,Me(),T.hidden=b===null,T.dataset.screen=b??"",d.hidden=ue!=="playing"&&ue!=="paused",z=null,b===null){T.replaceChildren(),ze(l);return}let ee;if(b==="title")ee=ke("div",{class:"toki-panel toki-title"},[ke("h1",{text:kn(n.title)}),ke("p",{class:"toki-tagline",text:kn(n.tagline)}),ke("p",{class:"toki-briefing",text:kn(n.briefing)}),...(n.options||[]).map(pe=>Qe(kn(pe.label),pe.choices.map(J=>({id:J.id,label:kn(J.label)})),()=>Ee[pe.id],J=>{Ee[pe.id]=J})),ke("div",{class:"toki-row"},[Oe("toki-play","Play",tt,!0),Q(),Oe("toki-settings","Settings",()=>{je="title",me("settings")}),Oe("toki-controls","Controls",()=>{je="title",me("controls")})])]);else if(b==="pause")ee=ke("div",{class:"toki-panel"},[ke("h2",{text:"Paused"}),ke("div",{class:"toki-column"},[Oe("toki-resume","Resume",fe,!0),Q(),Oe("toki-settings","Settings",()=>{je="pause",me("settings")}),Oe("toki-controls","Controls",()=>{je="pause",me("controls")}),Oe("toki-restart","Restart",tt),Oe("toki-title","Quit to title",H)])]);else if(b==="ended"){const pe=Math.max(0,Math.floor(_e.snapshot().score||0)),J=we=>we.toLocaleString("en-US");ee=ke("div",{class:`toki-panel toki-ended ${de?"toki-won":"toki-lost"}`},[ke("p",{class:"toki-tagline",text:de?"Run complete":"Run over"}),ke("h2",{text:kn(Ie.title)||(de?"You made it":"Not this time")}),Ie.reason?ke("p",{class:"toki-briefing",text:kn(Ie.reason)}):null,ke("div",{class:"toki-scoreline"},[ke("div",{class:"toki-score"},[ke("span",{class:"toki-label",text:"Score"}),ke("strong",{text:J(pe)})]),ke("div",{class:"toki-score toki-best"},[ke("span",{class:"toki-label",text:Ie.newBest?"New best":"Best"}),ke("strong",{text:J(Math.max(s,pe))})])]),Ie.results.length?ke("dl",{class:"toki-results"},Ie.results.flatMap(we=>[ke("dt",{text:kn(we.label)}),ke("dd",{text:kn(we.value)})])):null,ke("div",{class:"toki-row"},[Oe("toki-again","Play again",tt,!0),!de&&kv&&_e.resume&&Tn.hasContinue()?Oe("toki-continue","Continue",()=>Tn.offerContinue()):null,Q(),Oe("toki-title","Title",H)])])}else if(b==="settings")ee=ke("div",{class:"toki-panel"},[ke("h2",{text:"Settings"}),U("Volume",0,1,.05,t.volume,pe=>{t.volume=pe,P.gain.value=pe}),U("Look sensitivity",.2,3,.1,t.sensitivity,pe=>{t.sensitivity=pe}),R("Invert look up and down",t.invertY,pe=>{t.invertY=pe}),Qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,pe=>{t.quality=pe,w.shadowMap.enabled=pe!=="low",C=1,N=!1,A=0,k(),r()}),R("Reduce motion",t.reducedMotion,pe=>{t.reducedMotion=pe}),ke("div",{class:"toki-row"},[Oe("toki-back","Back",()=>me(je),!0)])]);else{const pe=[["Move",Fv[0][1],"Left stick"],["Look",Fv[1][1],"Right stick"],...Ke.map(J=>[n.actions[J],zv[J].keyboard,zv[J].controller]),["Pause","Esc or P","Start"]];ee=ke("div",{class:"toki-panel"},[ke("h2",{text:"Controls"}),ke("table",{class:"toki-table"},[ke("thead",{},[ke("tr",{},[ke("th",{text:""}),ke("th",{text:"Keyboard and mouse"}),ke("th",{text:"Controller"})])]),ke("tbody",{},pe.map(([J,we,Ve])=>ke("tr",{},[ke("th",{text:J}),ke("td",{text:we}),ke("td",{text:Ve})])))]),ke("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ke("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ke("div",{class:"toki-row"},[Oe("toki-back","Back",()=>me(je),!0)])])}T.replaceChildren(ee),T.scrollTop=0,ze(ee.querySelector(".toki-primary"))}const ae=()=>{var pe;const b=e.clientWidth||1,ee=e.clientHeight||1;k(),w.setSize(b,ee,!1),_e.camera.aspect=b/ee,_e.camera.updateProjectionMatrix(),u.width=b,u.height=ee,z=null,K=!0,(pe=_e.resize)==null||pe.call(_e,b,ee)};new ResizeObserver(ae).observe(e),ae();const Ae=new G,Ce=new G;let re=zc;const ce=()=>{const b=_e.scene,ee={...zc,environment:b.environment!==null,fog:b.fog!==null,post:typeof _e.render=="function"};return b.traverseVisible(pe=>{if(pe instanceof bl){ee.lights+=1,pe.castShadow&&(ee.shadowLights+=1);return}if(!(pe instanceof st))return;ee.meshes+=1,pe.castShadow&&(ee.casters+=1);const J=Array.isArray(pe.material)?pe.material[0]:pe.material;J&&(J instanceof ot?(ee.lit+=1,(J.map||J.bumpMap||J.normalMap||J.roughnessMap)&&(ee.textured+=1),(J.bumpMap||J.normalMap)&&(ee.relief+=1),(ee.environment||J.envMap)&&(ee.reflecting+=1)):J instanceof b2||J instanceof A2||J instanceof Wg?(ee.lit+=1,(J.map||J.bumpMap||J.normalMap)&&(ee.textured+=1),(J.bumpMap||J.normalMap)&&(ee.relief+=1),!(J instanceof Wg)&&J.envMap&&(ee.reflecting+=1)):J instanceof sn?ee.unlit+=1:ee.custom+=1)}),ee},Te=[];let V=performance.now(),se=0,ne=0;const be=b=>{var Ct;const ee=(b-V)/1e3;V=b;const pe=Math.min(Math.max(ee,0),1/20);if(ne+=1,K){K=!1;const Pt=j.layout();for(const qt of te)qt(Pt)}ue==="playing"?(Ze.beginFrame(pe),_e.update(pe,Ze),et+=1,He+=pe):(ue==="title"||ue==="ended")&&((Ct=_e.idle)==null||Ct.call(_e,pe)),w.info.reset(),_e.render?_e.render(w):w.render(_e.scene,_e.camera);const J=ee>.25;ue!=="paused"&&!J&&(Te.push(ee),Te.length>90&&Te.shift());const we=Te.reduce((Pt,qt)=>Pt+qt,0)/Math.max(1,Te.length),Ve=we>0?1/we:0;if(ne%6===0&&q.state==="running"){O.getFloatTimeDomainData(Y);let Pt=0;for(let qt=0;qt<Y.length;qt+=1)Pt+=Y[qt]*Y[qt];I=Math.max(I,Math.sqrt(Pt/Y.length))}if(J)se=0;else if(ue!=="paused"&&Te.length>=45&&!N){if(A>0)Ve<A*1.1&&(N=!0,C=1,k(),Te.length=0),A=0,se=0;else if(se=Ve<50?se+ee:0,se>1.5&&C>.5){const Pt=C===1;Pt&&(A=Ve),C=Math.max(.5,C*(Pt?.7:.85)),k(),se=0,Te.length=0}}(ne===2||ne%60===0)&&(re=ce());const Re=_e.snapshot();_e.camera.getWorldPosition(Ce),_e.camera.getWorldDirection(Ae);const ut={phase:ue,score:Math.max(0,Math.floor(Re.score||0)),progress:Math.min(1,Math.max(0,Re.progress||0)),health:Math.min(1,Math.max(0,Re.health??1)),stats:Re.stats||{},tick:et,runSeconds:He,fps:Ve,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:re,audioPeak:I,camera:[Ce.x,Ce.y,Ce.z],yaw:Math.atan2(Ae.x,Ae.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ae.y))),device:Ze.device};Tn.report(ut),ne===2&&Tn.ready(),window.requestAnimationFrame(be)};me("title"),window.requestAnimationFrame(be)}function jR(){const n=No.useRef(null),e=No.useRef(!1);return No.useEffect(()=>{e.current||!n.current||(e.current=!0,QR(VR,n.current))},[]),Jv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}ty(document.getElementById("root")).render(Jv.jsx(jR,{}));
