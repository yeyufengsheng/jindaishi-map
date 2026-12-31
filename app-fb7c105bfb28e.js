/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).leaflet={})}(this,function(t){"use strict";function l(t){for(var e,i,n=1,o=arguments.length;n<o;n++)for(e in i=arguments[n])t[e]=i[e];return t}var R=Object.create||function(t){return N.prototype=t,new N};function N(){}function a(t,e){var i,n=Array.prototype.slice;return t.bind?t.bind.apply(t,n.call(arguments,1)):(i=n.call(arguments,2),function(){return t.apply(e,i.length?i.concat(n.call(arguments)):arguments)})}var D=0;function h(t){return"_leaflet_id"in t||(t._leaflet_id=++D),t._leaflet_id}function j(t,e,i){var n,o,s=function(){n=!1,o&&(r.apply(i,o),o=!1)},r=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(s,e),n=!0)};return r}function H(t,e,i){var n=e[1],e=e[0],o=n-e;return t===n&&i?t:((t-e)%o+o)%o+e}function u(){return!1}function i(t,e){return!1===e?t:(e=Math.pow(10,void 0===e?6:e),Math.round(t*e)/e)}function W(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function F(t){return W(t).split(/\s+/)}function c(t,e){for(var i in Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?R(t.options):{}),e)t.options[i]=e[i];return t.options}function U(t,e,i){var n,o=[];for(n in t)o.push(encodeURIComponent(i?n.toUpperCase():n)+"="+encodeURIComponent(t[n]));return(e&&-1!==e.indexOf("?")?"&":"?")+o.join("&")}var V=/\{ *([\w_ -]+) *\}/g;function q(t,i){return t.replace(V,function(t,e){e=i[e];if(void 0===e)throw new Error("No value provided for variable "+t);return e="function"==typeof e?e(i):e})}var d=Array.isArray||function(t){return"[object Array]"===Object.prototype.toString.call(t)};function G(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var K="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Y(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var X=0;function J(t){var e=+new Date,i=Math.max(0,16-(e-X));return X=e+i,window.setTimeout(t,i)}var $=window.requestAnimationFrame||Y("RequestAnimationFrame")||J,Q=window.cancelAnimationFrame||Y("CancelAnimationFrame")||Y("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function x(t,e,i){if(!i||$!==J)return $.call(window,a(t,e));t.call(e)}function r(t){t&&Q.call(window,t)}var tt={__proto__:null,extend:l,create:R,bind:a,get lastId(){return D},stamp:h,throttle:j,wrapNum:H,falseFn:u,formatNum:i,trim:W,splitWords:F,setOptions:c,getParamString:U,template:q,isArray:d,indexOf:G,emptyImageUrl:K,requestFn:$,cancelFn:Q,requestAnimFrame:x,cancelAnimFrame:r};function et(){}et.extend=function(t){function e(){c(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()}var i,n=e.__super__=this.prototype,o=R(n);for(i in(o.constructor=e).prototype=o,this)Object.prototype.hasOwnProperty.call(this,i)&&"prototype"!==i&&"__super__"!==i&&(e[i]=this[i]);if(t.statics&&l(e,t.statics),t.includes){var s=t.includes;if("undefined"!=typeof L&&L&&L.Mixin){s=d(s)?s:[s];for(var r=0;r<s.length;r++)s[r]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",(new Error).stack)}l.apply(null,[o].concat(t.includes))}return l(o,t),delete o.statics,delete o.includes,o.options&&(o.options=n.options?R(n.options):{},l(o.options,t.options)),o._initHooks=[],o.callInitHooks=function(){if(!this._initHooksCalled){n.callInitHooks&&n.callInitHooks.call(this),this._initHooksCalled=!0;for(var t=0,e=o._initHooks.length;t<e;t++)o._initHooks[t].call(this)}},e},et.include=function(t){var e=this.prototype.options;return l(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},et.mergeOptions=function(t){return l(this.prototype.options,t),this},et.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i="function"==typeof t?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};var e={on:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i);return this},off:function(t,e,i){if(arguments.length)if("object"==typeof t)for(var n in t)this._off(n,t[n],e);else{t=F(t);for(var o=1===arguments.length,s=0,r=t.length;s<r;s++)o?this._off(t[s]):this._off(t[s],e,i)}else delete this._events;return this},_on:function(t,e,i,n){"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1===this._listens(t,e,i)&&(e={fn:e,ctx:i=i===this?void 0:i},n&&(e.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(e))},_off:function(t,e,i){var n,o,s;if(this._events&&(n=this._events[t]))if(1===arguments.length){if(this._firingCount)for(o=0,s=n.length;o<s;o++)n[o].fn=u;delete this._events[t]}else"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1!==(e=this._listens(t,e,i))&&(i=n[e],this._firingCount&&(i.fn=u,this._events[t]=n=n.slice()),n.splice(e,1))},fire:function(t,e,i){if(this.listens(t,i)){var n=l({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,r=o.length;s<r;s++){var a=o[s],h=a.fn;a.once&&this.off(t,h,a.ctx),h.call(a.ctx||this,n)}this._firingCount--}}i&&this._propagateEvent(n)}return this},listens:function(t,e,i,n){"string"!=typeof t&&console.warn('"string" type argument expected');var o=e,s=("function"!=typeof e&&(n=!!e,i=o=void 0),this._events&&this._events[t]);if(s&&s.length&&!1!==this._listens(t,o,i))return!0;if(n)for(var r in this._eventParents)if(this._eventParents[r].listens(t,e,i,n))return!0;return!1},_listens:function(t,e,i){if(this._events){var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,s=n.length;o<s;o++)if(n[o].fn===e&&n[o].ctx===i)return o}return!1},once:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e,!0);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i,!0);return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[h(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[h(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,l({layer:t.target,propagatedFrom:t.target},t),!0)}},it=(e.addEventListener=e.on,e.removeEventListener=e.clearAllEventListeners=e.off,e.addOneTimeEventListener=e.once,e.fireEvent=e.fire,e.hasEventListeners=e.listens,et.extend(e));function p(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var nt=Math.trunc||function(t){return 0<t?Math.floor(t):Math.ceil(t)};function m(t,e,i){return t instanceof p?t:d(t)?new p(t[0],t[1]):null==t?t:"object"==typeof t&&"x"in t&&"y"in t?new p(t.x,t.y):new p(t,e,i)}function f(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function _(t,e){return!t||t instanceof f?t:new f(t,e)}function s(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function g(t,e){return t instanceof s?t:new s(t,e)}function v(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,void 0!==i&&(this.alt=+i)}function w(t,e,i){return t instanceof v?t:d(t)&&"object"!=typeof t[0]?3===t.length?new v(t[0],t[1],t[2]):2===t.length?new v(t[0],t[1]):null:null==t?t:"object"==typeof t&&"lat"in t?new v(t.lat,"lng"in t?t.lng:t.lon,t.alt):void 0===e?null:new v(t,e,i)}p.prototype={clone:function(){return new p(this.x,this.y)},add:function(t){return this.clone()._add(m(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(m(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new p(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new p(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=nt(this.x),this.y=nt(this.y),this},distanceTo:function(t){var e=(t=m(t)).x-this.x,t=t.y-this.y;return Math.sqrt(e*e+t*t)},equals:function(t){return(t=m(t)).x===this.x&&t.y===this.y},contains:function(t){return t=m(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+i(this.x)+", "+i(this.y)+")"}},f.prototype={extend:function(t){var e,i;if(t){if(t instanceof p||"number"==typeof t[0]||"x"in t)e=i=m(t);else if(e=(t=_(t)).min,i=t.max,!e||!i)return this;this.min||this.max?(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)):(this.min=e.clone(),this.max=i.clone())}return this},getCenter:function(t){return m((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return m(this.min.x,this.max.y)},getTopRight:function(){return m(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return(t=("number"==typeof t[0]||t instanceof p?m:_)(t))instanceof f?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>=e.x&&n.x<=i.x,t=t.y>=e.y&&n.y<=i.y;return o&&t},overlaps:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>e.x&&n.x<i.x,t=t.y>e.y&&n.y<i.y;return o&&t},isValid:function(){return!(!this.min||!this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,t=Math.abs(e.y-i.y)*t;return _(m(e.x-n,e.y-t),m(i.x+n,i.y+t))},equals:function(t){return!!t&&(t=_(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight()))}},s.prototype={extend:function(t){var e,i,n=this._southWest,o=this._northEast;if(t instanceof v)i=e=t;else{if(!(t instanceof s))return t?this.extend(w(t)||g(t)):this;if(e=t._southWest,i=t._northEast,!e||!i)return this}return n||o?(n.lat=Math.min(e.lat,n.lat),n.lng=Math.min(e.lng,n.lng),o.lat=Math.max(i.lat,o.lat),o.lng=Math.max(i.lng,o.lng)):(this._southWest=new v(e.lat,e.lng),this._northEast=new v(i.lat,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,t=Math.abs(e.lng-i.lng)*t;return new s(new v(e.lat-n,e.lng-t),new v(i.lat+n,i.lng+t))},getCenter:function(){return new v((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new v(this.getNorth(),this.getWest())},getSouthEast:function(){return new v(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){t=("number"==typeof t[0]||t instanceof v||"lat"in t?w:g)(t);var e,i,n=this._southWest,o=this._northEast;return t instanceof s?(e=t.getSouthWest(),i=t.getNorthEast()):e=i=t,e.lat>=n.lat&&i.lat<=o.lat&&e.lng>=n.lng&&i.lng<=o.lng},intersects:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>=e.lat&&n.lat<=i.lat,t=t.lng>=e.lng&&n.lng<=i.lng;return o&&t},overlaps:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>e.lat&&n.lat<i.lat,t=t.lng>e.lng&&n.lng<i.lng;return o&&t},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return!!t&&(t=g(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e))},isValid:function(){return!(!this._southWest||!this._northEast)}};var ot={latLngToPoint:function(t,e){t=this.projection.project(t),e=this.scale(e);return this.transformation._transform(t,e)},pointToLatLng:function(t,e){e=this.scale(e),t=this.transformation.untransform(t,e);return this.projection.unproject(t)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){var e;return this.infinite?null:(e=this.projection.bounds,t=this.scale(t),new f(this.transformation.transform(e.min,t),this.transformation.transform(e.max,t)))},infinite:!(v.prototype={equals:function(t,e){return!!t&&(t=w(t),Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng))<=(void 0===e?1e-9:e))},toString:function(t){return"LatLng("+i(this.lat,t)+", "+i(this.lng,t)+")"},distanceTo:function(t){return st.distance(this,w(t))},wrap:function(){return st.wrapLatLng(this)},toBounds:function(t){var t=180*t/40075017,e=t/Math.cos(Math.PI/180*this.lat);return g([this.lat-t,this.lng-e],[this.lat+t,this.lng+e])},clone:function(){return new v(this.lat,this.lng,this.alt)}}),wrapLatLng:function(t){var e=this.wrapLng?H(t.lng,this.wrapLng,!0):t.lng;return new v(this.wrapLat?H(t.lat,this.wrapLat,!0):t.lat,e,t.alt)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,e=e.lng-i.lng;return 0==n&&0==e?t:(i=t.getSouthWest(),t=t.getNorthEast(),new s(new v(i.lat-n,i.lng-e),new v(t.lat-n,t.lng-e)))}},st=l({},ot,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,s=Math.sin((e.lat-t.lat)*i/2),e=Math.sin((e.lng-t.lng)*i/2),t=s*s+Math.cos(n)*Math.cos(o)*e*e,i=2*Math.atan2(Math.sqrt(t),Math.sqrt(1-t));return this.R*i}}),rt=6378137,rt={R:rt,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,i=Math.max(Math.min(i,t.lat),-i),i=Math.sin(i*e);return new p(this.R*t.lng*e,this.R*Math.log((1+i)/(1-i))/2)},unproject:function(t){var e=180/Math.PI;return new v((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:new f([-(rt=rt*Math.PI),-rt],[rt,rt])};function at(t,e,i,n){d(t)?(this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3]):(this._a=t,this._b=e,this._c=i,this._d=n)}function ht(t,e,i,n){return new at(t,e,i,n)}at.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return t.x=(e=e||1)*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return new p((t.x/(e=e||1)-this._b)/this._a,(t.y/e-this._d)/this._c)}};var lt=l({},st,{code:"EPSG:3857",projection:rt,transformation:ht(lt=.5/(Math.PI*rt.R),.5,-lt,.5)}),ut=l({},lt,{code:"EPSG:900913"});function ct(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function dt(t,e){for(var i,n,o,s,r="",a=0,h=t.length;a<h;a++){for(i=0,n=(o=t[a]).length;i<n;i++)r+=(i?"L":"M")+(s=o[i]).x+" "+s.y;r+=e?b.svg?"z":"x":""}return r||"M0 0"}var _t=document.documentElement.style,pt="ActiveXObject"in window,mt=pt&&!document.addEventListener,n="msLaunchUri"in navigator&&!("documentMode"in document),ft=y("webkit"),gt=y("android"),vt=y("android 2")||y("android 3"),yt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),yt=gt&&y("Google")&&yt<537&&!("AudioNode"in window),xt=!!window.opera,wt=!n&&y("chrome"),bt=y("gecko")&&!ft&&!xt&&!pt,Pt=!wt&&y("safari"),Lt=y("phantom"),o="OTransition"in _t,Tt=0===navigator.platform.indexOf("Win"),Mt=pt&&"transition"in _t,zt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!vt,_t="MozPerspective"in _t,Ct=!window.L_DISABLE_3D&&(Mt||zt||_t)&&!o&&!Lt,Zt="undefined"!=typeof orientation||y("mobile"),St=Zt&&ft,Et=Zt&&zt,kt=!window.PointerEvent&&window.MSPointerEvent,Ot=!(!window.PointerEvent&&!kt),At="ontouchstart"in window||!!window.TouchEvent,Bt=!window.L_NO_TOUCH&&(At||Ot),It=Zt&&xt,Rt=Zt&&bt,Nt=1<(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI),Dt=function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",u,e),window.removeEventListener("testPassiveEventSupport",u,e)}catch(t){}return t}(),jt=!!document.createElement("canvas").getContext,Ht=!(!document.createElementNS||!ct("svg").createSVGRect),Wt=!!Ht&&((Wt=document.createElement("div")).innerHTML="<svg/>","http://www.w3.org/2000/svg"===(Wt.firstChild&&Wt.firstChild.namespaceURI));function y(t){return 0<=navigator.userAgent.toLowerCase().indexOf(t)}var b={ie:pt,ielt9:mt,edge:n,webkit:ft,android:gt,android23:vt,androidStock:yt,opera:xt,chrome:wt,gecko:bt,safari:Pt,phantom:Lt,opera12:o,win:Tt,ie3d:Mt,webkit3d:zt,gecko3d:_t,any3d:Ct,mobile:Zt,mobileWebkit:St,mobileWebkit3d:Et,msPointer:kt,pointer:Ot,touch:Bt,touchNative:At,mobileOpera:It,mobileGecko:Rt,retina:Nt,passiveEvents:Dt,canvas:jt,svg:Ht,vml:!Ht&&function(){try{var t=document.createElement("div"),e=(t.innerHTML='<v:shape adj="1"/>',t.firstChild);return e.style.behavior="url(#default#VML)",e&&"object"==typeof e.adj}catch(t){return!1}}(),inlineSvg:Wt,mac:0===navigator.platform.indexOf("Mac"),linux:0===navigator.platform.indexOf("Linux")},Ft=b.msPointer?"MSPointerDown":"pointerdown",Ut=b.msPointer?"MSPointerMove":"pointermove",Vt=b.msPointer?"MSPointerUp":"pointerup",qt=b.msPointer?"MSPointerCancel":"pointercancel",Gt={touchstart:Ft,touchmove:Ut,touchend:Vt,touchcancel:qt},Kt={touchstart:function(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&O(e);ee(t,e)},touchmove:ee,touchend:ee,touchcancel:ee},Yt={},Xt=!1;function Jt(t,e,i){return"touchstart"!==e||Xt||(document.addEventListener(Ft,$t,!0),document.addEventListener(Ut,Qt,!0),document.addEventListener(Vt,te,!0),document.addEventListener(qt,te,!0),Xt=!0),Kt[e]?(i=Kt[e].bind(this,i),t.addEventListener(Gt[e],i,!1),i):(console.warn("wrong event specified:",e),u)}function $t(t){Yt[t.pointerId]=t}function Qt(t){Yt[t.pointerId]&&(Yt[t.pointerId]=t)}function te(t){delete Yt[t.pointerId]}function ee(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){for(var i in e.touches=[],Yt)e.touches.push(Yt[i]);e.changedTouches=[e],t(e)}}var ie=200;function ne(t,i){t.addEventListener("dblclick",i);var n,o=0;function e(t){var e;1!==t.detail?n=t.detail:"mouse"===t.pointerType||t.sourceCapabilities&&!t.sourceCapabilities.firesTouchEvents||((e=Ne(t)).some(function(t){return t instanceof HTMLLabelElement&&t.attributes.for})&&!e.some(function(t){return t instanceof HTMLInputElement||t instanceof HTMLSelectElement})||((e=Date.now())-o<=ie?2===++n&&i(function(t){var e,i,n={};for(i in t)e=t[i],n[i]=e&&e.bind?e.bind(t):e;return(t=n).type="dblclick",n.detail=2,n.isTrusted=!1,n._simulated=!0,n}(t)):n=1,o=e))}return t.addEventListener("click",e),{dblclick:i,simDblclick:e}}var oe,se,re,ae,he,le,ue=we(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ce=we(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),de="webkitTransition"===ce||"OTransition"===ce?ce+"End":"transitionend";function _e(t){return"string"==typeof t?document.getElementById(t):t}function pe(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];return"auto"===(i=i&&"auto"!==i||!document.defaultView?i:(t=document.defaultView.getComputedStyle(t,null))?t[e]:null)?null:i}function P(t,e,i){t=document.createElement(t);return t.className=e||"",i&&i.appendChild(t),t}function T(t){var e=t.parentNode;e&&e.removeChild(t)}function me(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function fe(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function ge(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function ve(t,e){return void 0!==t.classList?t.classList.contains(e):0<(t=xe(t)).length&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(t)}function M(t,e){var i;if(void 0!==t.classList)for(var n=F(e),o=0,s=n.length;o<s;o++)t.classList.add(n[o]);else ve(t,e)||ye(t,((i=xe(t))?i+" ":"")+e)}function z(t,e){void 0!==t.classList?t.classList.remove(e):ye(t,W((" "+xe(t)+" ").replace(" "+e+" "," ")))}function ye(t,e){void 0===t.className.baseVal?t.className=e:t.className.baseVal=e}function xe(t){return void 0===(t=t.correspondingElement?t.correspondingElement:t).className.baseVal?t.className:t.className.baseVal}function C(t,e){if("opacity"in t.style)t.style.opacity=e;else if("filter"in t.style){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch(t){if(1===e)return}e=Math.round(100*e),i?(i.Enabled=100!==e,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}}function we(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function be(t,e,i){e=e||new p(0,0);t.style[ue]=(b.ie3d?"translate("+e.x+"px,"+e.y+"px)":"translate3d("+e.x+"px,"+e.y+"px,0)")+(i?" scale("+i+")":"")}function Z(t,e){t._leaflet_pos=e,b.any3d?be(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Pe(t){return t._leaflet_pos||new p(0,0)}function Le(){S(window,"dragstart",O)}function Te(){k(window,"dragstart",O)}function Me(t){for(;-1===t.tabIndex;)t=t.parentNode;t.style&&(ze(),le=(he=t).style.outlineStyle,t.style.outlineStyle="none",S(window,"keydown",ze))}function ze(){he&&(he.style.outlineStyle=le,le=he=void 0,k(window,"keydown",ze))}function Ce(t){for(;!((t=t.parentNode).offsetWidth&&t.offsetHeight||t===document.body););return t}function Ze(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}ae="onselectstart"in document?(re=function(){S(window,"selectstart",O)},function(){k(window,"selectstart",O)}):(se=we(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]),re=function(){var t;se&&(t=document.documentElement.style,oe=t[se],t[se]="none")},function(){se&&(document.documentElement.style[se]=oe,oe=void 0)});pt={__proto__:null,TRANSFORM:ue,TRANSITION:ce,TRANSITION_END:de,get:_e,getStyle:pe,create:P,remove:T,empty:me,toFront:fe,toBack:ge,hasClass:ve,addClass:M,removeClass:z,setClass:ye,getClass:xe,setOpacity:C,testProp:we,setTransform:be,setPosition:Z,getPosition:Pe,get disableTextSelection(){return re},get enableTextSelection(){return ae},disableImageDrag:Le,enableImageDrag:Te,preventOutline:Me,restoreOutline:ze,getSizedParentNode:Ce,getScale:Ze};function S(t,e,i,n){if(e&&"object"==typeof e)for(var o in e)ke(t,o,e[o],i);else for(var s=0,r=(e=F(e)).length;s<r;s++)ke(t,e[s],i,n);return this}var E="_leaflet_events";function k(t,e,i,n){if(1===arguments.length)Se(t),delete t[E];else if(e&&"object"==typeof e)for(var o in e)Oe(t,o,e[o],i);else if(e=F(e),2===arguments.length)Se(t,function(t){return-1!==G(e,t)});else for(var s=0,r=e.length;s<r;s++)Oe(t,e[s],i,n);return this}function Se(t,e){for(var i in t[E]){var n=i.split(/\d/)[0];e&&!e(n)||Oe(t,n,null,null,i)}}var Ee={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ke(e,t,i,n){var o,s,r=t+h(i)+(n?"_"+h(n):"");e[E]&&e[E][r]||(s=o=function(t){return i.call(n||e,t||window.event)},!b.touchNative&&b.pointer&&0===t.indexOf("touch")?o=Jt(e,t,o):b.touch&&"dblclick"===t?o=ne(e,o):"addEventListener"in e?"touchstart"===t||"touchmove"===t||"wheel"===t||"mousewheel"===t?e.addEventListener(Ee[t]||t,o,!!b.passiveEvents&&{passive:!1}):"mouseenter"===t||"mouseleave"===t?e.addEventListener(Ee[t],o=function(t){t=t||window.event,We(e,t)&&s(t)},!1):e.addEventListener(t,s,!1):e.attachEvent("on"+t,o),e[E]=e[E]||{},e[E][r]=o)}function Oe(t,e,i,n,o){o=o||e+h(i)+(n?"_"+h(n):"");var s,r,i=t[E]&&t[E][o];i&&(!b.touchNative&&b.pointer&&0===e.indexOf("touch")?(n=t,r=i,Gt[s=e]?n.removeEventListener(Gt[s],r,!1):console.warn("wrong event specified:",s)):b.touch&&"dblclick"===e?(n=i,(r=t).removeEventListener("dblclick",n.dblclick),r.removeEventListener("click",n.simDblclick)):"removeEventListener"in t?t.removeEventListener(Ee[e]||e,i,!1):t.detachEvent("on"+e,i),t[E][o]=null)}function Ae(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Be(t){return ke(t,"wheel",Ae),this}function Ie(t){return S(t,"mousedown touchstart dblclick contextmenu",Ae),t._leaflet_disable_click=!0,this}function O(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Re(t){return O(t),Ae(t),this}function Ne(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function De(t,e){var i,n;return e?(n=(i=Ze(e)).boundingClientRect,new p((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)):new p(t.clientX,t.clientY)}var je=b.linux&&b.chrome?window.devicePixelRatio:b.mac?3*window.devicePixelRatio:0<window.devicePixelRatio?2*window.devicePixelRatio:1;function He(t){return b.edge?t.wheelDeltaY/2:t.deltaY&&0===t.deltaMode?-t.deltaY/je:t.deltaY&&1===t.deltaMode?20*-t.deltaY:t.deltaY&&2===t.deltaMode?60*-t.deltaY:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?20*-t.detail:t.detail?t.detail/-32765*60:0}function We(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch(t){return!1}return i!==t}var mt={__proto__:null,on:S,off:k,stopPropagation:Ae,disableScrollPropagation:Be,disableClickPropagation:Ie,preventDefault:O,stop:Re,getPropagationPath:Ne,getMousePosition:De,getWheelDelta:He,isExternalTarget:We,addListener:S,removeListener:k},Fe=it.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Pe(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=x(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=1e3*this._duration;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){t=this._startPos.add(this._offset.multiplyBy(t));e&&t._round(),Z(this._el,t),this.fire("step")},_complete:function(){r(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),A=it.extend({options:{crs:lt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=c(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=a(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),void 0!==e.zoom&&(this._zoom=this._limitZoom(e.zoom)),e.center&&void 0!==e.zoom&&this.setView(w(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ce&&b.any3d&&!b.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),S(this._proxy,de,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if((e=void 0===e?this._zoom:this._limitZoom(e),t=this._limitCenter(w(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&!0!==i)&&(void 0!==i.animate&&(i.zoom=l({animate:i.animate},i.zoom),i.pan=l({animate:i.animate,duration:i.duration},i.pan)),this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan)))return clearTimeout(this._sizeTimer),this;return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),t=(t instanceof p?t:this.latLngToContainerPoint(t)).subtract(o).multiplyBy(1-1/n),n=this.containerPointToLatLng(o.add(t));return this.setView(n,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():g(t);var i=m(e.paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));return(o="number"==typeof e.maxZoom?Math.min(e.maxZoom,o):o)===1/0?{center:t.getCenter(),zoom:o}:(e=n.subtract(i).divideBy(2),n=this.project(t.getSouthWest(),o),i=this.project(t.getNorthEast(),o),{center:this.unproject(n.add(i).divideBy(2).add(e),o),zoom:o})},fitBounds:function(t,e){if((t=g(t)).isValid())return t=this._getBoundsCenterZoom(t,e),this.setView(t.center,t.zoom,e);throw new Error("Bounds are not valid.")},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){var i;return e=e||{},(t=m(t).round()).x||t.y?(!0===e.animate||this.getSize().contains(t)?(this._panAnim||(this._panAnim=new Fe,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),!1!==e.animate?(M(this._mapPane,"leaflet-pan-anim"),i=this._getMapPanePos().subtract(t).round(),this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)):(this._rawPanBy(t),this.fire("move").fire("moveend"))):this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this):this.fire("moveend")},flyTo:function(n,o,t){if(!1===(t=t||{}).animate||!b.any3d)return this.setView(n,o,t);this._stop();var s=this.project(this.getCenter()),r=this.project(n),e=this.getSize(),a=this._zoom,h=(n=w(n),o=void 0===o?a:o,Math.max(e.x,e.y)),i=h*this.getZoomScale(a,o),l=r.distanceTo(s)||1,u=1.42,c=u*u;function d(t){t=(i*i-h*h+(t?-1:1)*c*c*l*l)/(2*(t?i:h)*c*l),t=Math.sqrt(t*t+1)-t;return t<1e-9?-18:Math.log(t)}function _(t){return(Math.exp(t)-Math.exp(-t))/2}function p(t){return(Math.exp(t)+Math.exp(-t))/2}var m=d(0);function f(t){return h*(p(m)*(_(t=m+u*t)/p(t))-_(m))/c}var g=Date.now(),v=(d(1)-m)/u,y=t.duration?1e3*t.duration:1e3*v*.8;return this._moveStart(!0,t.noMoveStart),function t(){var e=(Date.now()-g)/y,i=(1-Math.pow(1-e,1.5))*v;e<=1?(this._flyToFrame=x(t,this),this._move(this.unproject(s.add(r.subtract(s).multiplyBy(f(i)/l)),a),this.getScaleZoom(h/(e=i,h*(p(m)/p(m+u*e))),a),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}.call(this),this},flyToBounds:function(t,e){t=this._getBoundsCenterZoom(t,e);return this.flyTo(t.center,t.zoom,e)},setMaxBounds:function(t){return t=g(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),t=this._limitCenter(i,this._zoom,g(t));return i.equals(t)||this.panTo(t,e),this._enforcingBounds=!1,this},panInside:function(t,e){var i=m((e=e||{}).paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),t=this.project(t),s=this.getPixelBounds(),i=_([s.min.add(i),s.max.subtract(n)]),s=i.getSize();return i.contains(t)||(this._enforcingBounds=!0,n=t.subtract(i.getCenter()),i=i.extend(t).getSize().subtract(s),o.x+=n.x<0?-i.x:i.x,o.y+=n.y<0?-i.y:i.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1),this},invalidateSize:function(t){if(!this._loaded)return this;t=l({animate:!1,pan:!0},!0===t?{animate:!0}:t);var e=this.getSize(),i=(this._sizeChanged=!0,this._lastCenter=null,this.getSize()),n=e.divideBy(2).round(),o=i.divideBy(2).round(),n=n.subtract(o);return n.x||n.y?(t.animate&&t.pan?this.panBy(n):(t.pan&&this._rawPanBy(n),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(a(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i})):this},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){var e,i;return t=this._locateOptions=l({timeout:1e4,watch:!1},t),"geolocation"in navigator?(e=a(this._handleGeolocationResponse,this),i=a(this._handleGeolocationError,this),t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t)):this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){var e;this._container._leaflet_id&&(e=t.code,t=t.message||(1===e?"permission denied":2===e?"position unavailable":"timeout"),this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+t+"."}))},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e,i,n=new v(t.coords.latitude,t.coords.longitude),o=n.toBounds(2*t.coords.accuracy),s=this._locateOptions,r=(s.setView&&(e=this.getBoundsZoom(o),this.setView(n,s.maxZoom?Math.min(e,s.maxZoom):e)),{latlng:n,bounds:o,timestamp:t.timestamp});for(i in t.coords)"number"==typeof t.coords[i]&&(r[i]=t.coords[i]);this.fire("locationfound",r)}},addHandler:function(t,e){return e&&(e=this[t]=new e(this),this._handlers.push(e),this.options[t]&&e.enable()),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch(t){this._container._leaflet_id=void 0,this._containerId=void 0}for(var t in void 0!==this._locationWatchId&&this.stopLocate(),this._stop(),T(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(r(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload"),this._layers)this._layers[t].remove();for(t in this._panes)T(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){e=P("div","leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),e||this._mapPane);return t&&(this._panes[t]=e),e},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds();return new s(this.unproject(t.getBottomLeft()),this.unproject(t.getTopRight()))},getMinZoom:function(){return void 0===this.options.minZoom?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return void 0===this.options.maxZoom?void 0===this._layersMaxZoom?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=g(t),i=m(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),r=t.getNorthWest(),t=t.getSouthEast(),i=this.getSize().subtract(i),t=_(this.project(t,n),this.project(r,n)).getSize(),r=b.any3d?this.options.zoomSnap:1,a=i.x/t.x,i=i.y/t.y,t=e?Math.max(a,i):Math.min(a,i),n=this.getScaleZoom(t,n);return r&&(n=Math.round(n/(r/100))*(r/100),n=e?Math.ceil(n/r)*r:Math.floor(n/r)*r),Math.max(o,Math.min(s,n))},getSize:function(){return this._size&&!this._sizeChanged||(this._size=new p(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){t=this._getTopLeftPoint(t,e);return new f(t,t.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(void 0===t?this.getZoom():t)},getPane:function(t){return"string"==typeof t?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=void 0===e?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs,t=(e=void 0===e?this._zoom:e,i.zoom(t*i.scale(e)));return isNaN(t)?1/0:t},project:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.latLngToPoint(w(t),e)},unproject:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.pointToLatLng(m(t),e)},layerPointToLatLng:function(t){t=m(t).add(this.getPixelOrigin());return this.unproject(t)},latLngToLayerPoint:function(t){return this.project(w(t))._round()._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(w(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(g(t))},distance:function(t,e){return this.options.crs.distance(w(t),w(e))},containerPointToLayerPoint:function(t){return m(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return m(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){t=this.containerPointToLayerPoint(m(t));return this.layerPointToLatLng(t)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(w(t)))},mouseEventToContainerPoint:function(t){return De(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){t=this._container=_e(t);if(!t)throw new Error("Map container not found.");if(t._leaflet_id)throw new Error("Map container is already initialized.");S(t,"scroll",this._onScroll,this),this._containerId=h(t)},_initLayout:function(){var t=this._container,e=(this._fadeAnimated=this.options.fadeAnimation&&b.any3d,M(t,"leaflet-container"+(b.touch?" leaflet-touch":"")+(b.retina?" leaflet-retina":"")+(b.ielt9?" leaflet-oldie":"")+(b.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":"")),pe(t,"position"));"absolute"!==e&&"relative"!==e&&"fixed"!==e&&"sticky"!==e&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Z(this._mapPane,new p(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(M(t.markerPane,"leaflet-zoom-hide"),M(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){Z(this._mapPane,new p(0,0));var n=!this._loaded,o=(this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset"),this._zoom!==e);this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){void 0===e&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return r(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){Z(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={};var e=t?k:S;e((this._targets[h(this._container)]=this)._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),b.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){r(this._resizeRequest),this._resizeRequest=x(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i,n=[],o="mouseout"===e||"mouseover"===e,s=t.target||t.srcElement,r=!1;s;){if((i=this._targets[h(s)])&&("click"===e||"preclick"===e)&&this._draggableMoved(i)){r=!0;break}if(i&&i.listens(e,!0)){if(o&&!We(s,t))break;if(n.push(i),o)break}if(s===this._container)break;s=s.parentNode}return n=n.length||r||o||!this.listens(e,!0)?n:[this]},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e,i=t.target||t.srcElement;!this._loaded||i._leaflet_disable_events||"click"===t.type&&this._isClickDisabled(i)||("mousedown"===(e=t.type)&&Me(i),this._fireDOMEvent(t,e))},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){"click"===t.type&&((a=l({},t)).type="preclick",this._fireDOMEvent(a,a.type,i));var n=this._findEventTargets(t,e);if(i){for(var o=[],s=0;s<i.length;s++)i[s].listens(e,!0)&&o.push(i[s]);n=o.concat(n)}if(n.length){"contextmenu"===e&&O(t);var r,a=n[0],h={originalEvent:t};for("keypress"!==t.type&&"keydown"!==t.type&&"keyup"!==t.type&&(r=a.getLatLng&&(!a._radius||a._radius<=10),h.containerPoint=r?this.latLngToContainerPoint(a.getLatLng()):this.mouseEventToContainerPoint(t),h.layerPoint=this.containerPointToLayerPoint(h.containerPoint),h.latlng=r?a.getLatLng():this.layerPointToLatLng(h.layerPoint)),s=0;s<n.length;s++)if(n[s].fire(e,h,!0),h.originalEvent._stopped||!1===n[s].options.bubblingMouseEvents&&-1!==G(this._mouseEvents,e))return}},_draggableMoved:function(t){return(t=t.dragging&&t.dragging.enabled()?t:this).dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Pe(this._mapPane)||new p(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){return(t&&void 0!==e?this._getNewPixelOrigin(t,e):this.getPixelOrigin()).subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){i=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(i)},_latLngBoundsToNewLayerBounds:function(t,e,i){i=this._getNewPixelOrigin(i,e);return _([this.project(t.getSouthWest(),e)._subtract(i),this.project(t.getNorthWest(),e)._subtract(i),this.project(t.getSouthEast(),e)._subtract(i),this.project(t.getNorthEast(),e)._subtract(i)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){var n,o;return!i||(n=this.project(t,e),o=this.getSize().divideBy(2),o=new f(n.subtract(o),n.add(o)),o=this._getBoundsOffset(o,i,e),Math.abs(o.x)<=1&&Math.abs(o.y)<=1)?t:this.unproject(n.add(o),e)},_limitOffset:function(t,e){var i;return e?(i=new f((i=this.getPixelBounds()).min.add(t),i.max.add(t)),t.add(this._getBoundsOffset(i,e))):t},_getBoundsOffset:function(t,e,i){e=_(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),i=e.min.subtract(t.min),e=e.max.subtract(t.max);return new p(this._rebound(i.x,-e.x),this._rebound(i.y,-e.y))},_rebound:function(t,e){return 0<t+e?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=b.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){z(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){t=this._getCenterOffset(t)._trunc();return!(!0!==(e&&e.animate)&&!this.getSize().contains(t))&&(this.panBy(t,e),!0)},_createAnimProxy:function(){var t=this._proxy=P("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(t){var e=ue,i=this._proxy.style[e];be(this._proxy,this.project(t.center,t.zoom),this.getZoomScale(t.zoom,1)),i===this._proxy.style[e]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){T(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();be(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&0<=t.propertyName.indexOf("transform")&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(!this._animatingZoom){if(i=i||{},!this._zoomAnimated||!1===i.animate||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),n=this._getCenterOffset(t)._divideBy(1-1/n);if(!0!==i.animate&&!this.getSize().contains(n))return!1;x(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this)}return!0},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,M(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(a(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&z(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Ue(t){return new B(t)}var B=et.extend({options:{position:"topright"},initialize:function(t){c(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),t=t._controlCorners[i];return M(e,"leaflet-control"),-1!==i.indexOf("bottom")?t.insertBefore(e,t.firstChild):t.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map&&(T(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null),this},_refocusOnMap:function(t){this._map&&t&&0<t.screenX&&0<t.screenY&&this._map.getContainer().focus()}}),Ve=(A.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var i=this._controlCorners={},n="leaflet-",o=this._controlContainer=P("div",n+"control-container",this._container);function t(t,e){i[t+e]=P("div",n+t+" "+n+e,o)}t("top","left"),t("top","right"),t("bottom","left"),t("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)T(this._controlCorners[t]);T(this._controlContainer),delete this._controlCorners,delete this._controlContainer}}),B.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){for(var n in c(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1,t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),(this._map=t).on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return B.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);t=this._getLayer(h(t));return t&&this._layers.splice(this._layers.indexOf(t),1),this._map?this._update():this},expand:function(){M(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(M(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):z(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return z(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=P("div",t),i=this.options.collapsed,n=(e.setAttribute("aria-haspopup",!0),Ie(e),Be(e),this._section=P("section",t+"-list")),o=(i&&(this._map.on("click",this.collapse,this),S(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this)),this._layersLink=P("a",t+"-toggle",e));o.href="#",o.title="Layers",o.setAttribute("role","button"),S(o,{keydown:function(t){13===t.keyCode&&this._expandSafely()},click:function(t){O(t),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=P("div",t+"-base",n),this._separator=P("div",t+"-separator",n),this._overlaysList=P("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&h(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(a(function(t,e){return this.options.sortFunction(t.layer,e.layer,t.name,e.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(this._container){me(this._baseLayersList),me(this._overlaysList),this._layerControlInputs=[];for(var t,e,i,n=0,o=0;o<this._layers.length;o++)i=this._layers[o],this._addItem(i),e=e||i.overlay,t=t||!i.overlay,n+=i.overlay?0:1;this.options.hideSingleBase&&(this._baseLayersList.style.display=(t=t&&1<n)?"":"none"),this._separator.style.display=e&&t?"":"none"}return this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(h(t.target)),t=e.overlay?"add"===t.type?"overlayadd":"overlayremove":"add"===t.type?"baselayerchange":null;t&&this._map.fire(t,e)},_createRadioElement:function(t,e){t='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",e=document.createElement("div");return e.innerHTML=t,e.firstChild},_addItem:function(t){var e,i=document.createElement("label"),n=this._map.hasLayer(t.layer),n=(t.overlay?((e=document.createElement("input")).type="checkbox",e.className="leaflet-control-layers-selector",e.defaultChecked=n):e=this._createRadioElement("leaflet-base-layers_"+h(this),n),this._layerControlInputs.push(e),e.layerId=h(t.layer),S(e,"click",this._onInputClick,this),document.createElement("span")),o=(n.innerHTML=" "+t.name,document.createElement("span"));return i.appendChild(o),o.appendChild(e),o.appendChild(n),(t.overlay?this._overlaysList:this._baseLayersList).appendChild(i),this._checkDisabledLayers(),i},_onInputClick:function(){if(!this._preventClick){var t,e,i=this._layerControlInputs,n=[],o=[];this._handlingClick=!0;for(var s=i.length-1;0<=s;s--)t=i[s],e=this._getLayer(t.layerId).layer,t.checked?n.push(e):t.checked||o.push(e);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<n.length;s++)this._map.hasLayer(n[s])||this._map.addLayer(n[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t,e,i=this._layerControlInputs,n=this._map.getZoom(),o=i.length-1;0<=o;o--)t=i[o],e=this._getLayer(t.layerId).layer,t.disabled=void 0!==e.options.minZoom&&n<e.options.minZoom||void 0!==e.options.maxZoom&&n>e.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section,e=(this._preventClick=!0,S(t,"click",O),this.expand(),this);setTimeout(function(){k(t,"click",O),e._preventClick=!1})}})),qe=B.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=P("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){i=P("a",i,n);return i.innerHTML=t,i.href="#",i.title=e,i.setAttribute("role","button"),i.setAttribute("aria-label",e),Ie(i),S(i,"click",Re),S(i,"click",o,this),S(i,"click",this._refocusOnMap,this),i},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";z(this._zoomInButton,e),z(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),!this._disabled&&t._zoom!==t.getMinZoom()||(M(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),!this._disabled&&t._zoom!==t.getMaxZoom()||(M(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}}),Ge=(A.mergeOptions({zoomControl:!0}),A.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new qe,this.addControl(this.zoomControl))}),B.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=P("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=P("div",e,i)),t.imperial&&(this._iScale=P("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,t=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(t)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t);this._updateScale(this._mScale,e<1e3?e+" m":e/1e3+" km",e/t)},_updateImperial:function(t){var e,i,t=3.2808399*t;5280<t?(i=this._getRoundNum(e=t/5280),this._updateScale(this._iScale,i+" mi",i/e)):(i=this._getRoundNum(t),this._updateScale(this._iScale,i+" ft",i/t))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),t=t/e;return e*(t=10<=t?10:5<=t?5:3<=t?3:2<=t?2:1)}})),Ke=B.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(b.inlineSvg?'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg> ':"")+"Leaflet</a>"},initialize:function(t){c(this,t),this._attributions={}},onAdd:function(t){for(var e in(t.attributionControl=this)._container=P("div","leaflet-control-attribution"),Ie(this._container),t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t&&(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update()),this},removeAttribution:function(t){return t&&this._attributions[t]&&(this._attributions[t]--,this._update()),this},_update:function(){if(this._map){var t,e=[];for(t in this._attributions)this._attributions[t]&&e.push(t);var i=[];this.options.prefix&&i.push(this.options.prefix),e.length&&i.push(e.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}}),n=(A.mergeOptions({attributionControl:!0}),A.addInitHook(function(){this.options.attributionControl&&(new Ke).addTo(this)}),B.Layers=Ve,B.Zoom=qe,B.Scale=Ge,B.Attribution=Ke,Ue.layers=function(t,e,i){return new Ve(t,e,i)},Ue.zoom=function(t){return new qe(t)},Ue.scale=function(t){return new Ge(t)},Ue.attribution=function(t){return new Ke(t)},et.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled||(this._enabled=!0,this.addHooks()),this},disable:function(){return this._enabled&&(this._enabled=!1,this.removeHooks()),this},enabled:function(){return!!this._enabled}})),ft=(n.addTo=function(t,e){return t.addHandler(e,this),this},{Events:e}),Ye=b.touch?"touchstart mousedown":"mousedown",Xe=it.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){c(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(S(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Xe._dragging===this&&this.finishDrag(!0),k(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){var e,i;this._enabled&&(this._moved=!1,ve(this._element,"leaflet-zoom-anim")||(t.touches&&1!==t.touches.length?Xe._dragging===this&&this.finishDrag():Xe._dragging||t.shiftKey||1!==t.which&&1!==t.button&&!t.touches||((Xe._dragging=this)._preventOutline&&Me(this._element),Le(),re(),this._moving||(this.fire("down"),i=t.touches?t.touches[0]:t,e=Ce(this._element),this._startPoint=new p(i.clientX,i.clientY),this._startPos=Pe(this._element),this._parentScale=Ze(e),i="mousedown"===t.type,S(document,i?"mousemove":"touchmove",this._onMove,this),S(document,i?"mouseup":"touchend touchcancel",this._onUp,this)))))},_onMove:function(t){var e;this._enabled&&(t.touches&&1<t.touches.length?this._moved=!0:!(e=new p((e=t.touches&&1===t.touches.length?t.touches[0]:t).clientX,e.clientY)._subtract(this._startPoint)).x&&!e.y||Math.abs(e.x)+Math.abs(e.y)<this.options.clickTolerance||(e.x/=this._parentScale.x,e.y/=this._parentScale.y,O(t),this._moved||(this.fire("dragstart"),this._moved=!0,M(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),M(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(e),this._moving=!0,this._lastEvent=t,this._updatePosition()))},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),Z(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){z(document.body,"leaflet-dragging"),this._lastTarget&&(z(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),k(document,"mousemove touchmove",this._onMove,this),k(document,"mouseup touchend touchcancel",this._onUp,this),Te(),ae();var e=this._moved&&this._moving;this._moving=!1,Xe._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function Je(t,e,i){for(var n,o,s,r,a,h,l,u=[1,4,2,8],c=0,d=t.length;c<d;c++)t[c]._code=si(t[c],e);for(s=0;s<4;s++){for(h=u[s],n=[],c=0,o=(d=t.length)-1;c<d;o=c++)r=t[c],a=t[o],r._code&h?a._code&h||((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)):(a._code&h&&((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)),n.push(r));t=n}return t}function $e(t,e){var i,n,o,s,r,a,h;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var l=w([0,0]),u=g(t),c=(u.getNorthWest().distanceTo(u.getSouthWest())*u.getNorthEast().distanceTo(u.getNorthWest())<1700&&(l=Qe(t)),t.length),d=[],_=0;_<c;_++){var p=w(t[_]);d.push(e.project(w([p.lat-l.lat,p.lng-l.lng])))}for(_=r=a=h=0,i=c-1;_<c;i=_++)n=d[_],o=d[i],s=n.y*o.x-o.y*n.x,a+=(n.x+o.x)*s,h+=(n.y+o.y)*s,r+=3*s;u=0===r?d[0]:[a/r,h/r],u=e.unproject(m(u));return w([u.lat+l.lat,u.lng+l.lng])}function Qe(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var s=w(t[o]);e+=s.lat,i+=s.lng,n++}return w([e/n,i/n])}var ti,gt={__proto__:null,clipPolygon:Je,polygonCenter:$e,centroid:Qe};function ei(t,e){if(e&&t.length){var i=t=function(t,e){for(var i=[t[0]],n=1,o=0,s=t.length;n<s;n++)(function(t,e){var i=e.x-t.x,e=e.y-t.y;return i*i+e*e})(t[n],t[o])>e&&(i.push(t[n]),o=n);o<s-1&&i.push(t[s-1]);return i}(t,e=e*e),n=i.length,o=new(typeof Uint8Array!=void 0+""?Uint8Array:Array)(n);o[0]=o[n-1]=1,function t(e,i,n,o,s){var r,a,h,l=0;for(a=o+1;a<=s-1;a++)h=ri(e[a],e[o],e[s],!0),l<h&&(r=a,l=h);n<l&&(i[r]=1,t(e,i,n,o,r),t(e,i,n,r,s))}(i,o,e,0,n-1);var s,r=[];for(s=0;s<n;s++)o[s]&&r.push(i[s]);return r}return t.slice()}function ii(t,e,i){return Math.sqrt(ri(t,e,i,!0))}function ni(t,e,i,n,o){var s,r,a,h=n?ti:si(t,i),l=si(e,i);for(ti=l;;){if(!(h|l))return[t,e];if(h&l)return!1;a=si(r=oi(t,e,s=h||l,i,o),i),s===h?(t=r,h=a):(e=r,l=a)}}function oi(t,e,i,n,o){var s,r,a=e.x-t.x,e=e.y-t.y,h=n.min,n=n.max;return 8&i?(s=t.x+a*(n.y-t.y)/e,r=n.y):4&i?(s=t.x+a*(h.y-t.y)/e,r=h.y):2&i?(s=n.x,r=t.y+e*(n.x-t.x)/a):1&i&&(s=h.x,r=t.y+e*(h.x-t.x)/a),new p(s,r,o)}function si(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function ri(t,e,i,n){var o=e.x,e=e.y,s=i.x-o,r=i.y-e,a=s*s+r*r;return 0<a&&(1<(a=((t.x-o)*s+(t.y-e)*r)/a)?(o=i.x,e=i.y):0<a&&(o+=s*a,e+=r*a)),s=t.x-o,r=t.y-e,n?s*s+r*r:new p(o,e)}function I(t){return!d(t[0])||"object"!=typeof t[0][0]&&void 0!==t[0][0]}function ai(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),I(t)}function hi(t,e){var i,n,o,s,r,a;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var h=w([0,0]),l=g(t),u=(l.getNorthWest().distanceTo(l.getSouthWest())*l.getNorthEast().distanceTo(l.getNorthWest())<1700&&(h=Qe(t)),t.length),c=[],d=0;d<u;d++){var _=w(t[d]);c.push(e.project(w([_.lat-h.lat,_.lng-h.lng])))}for(i=d=0;d<u-1;d++)i+=c[d].distanceTo(c[d+1])/2;if(0===i)a=c[0];else for(n=d=0;d<u-1;d++)if(o=c[d],s=c[d+1],i<(n+=r=o.distanceTo(s))){a=[s.x-(r=(n-i)/r)*(s.x-o.x),s.y-r*(s.y-o.y)];break}l=e.unproject(m(a));return w([l.lat+h.lat,l.lng+h.lng])}var vt={__proto__:null,simplify:ei,pointToSegmentDistance:ii,closestPointOnSegment:function(t,e,i){return ri(t,e,i)},clipSegment:ni,_getEdgeIntersection:oi,_getBitCode:si,_sqClosestPointOnSegment:ri,isFlat:I,_flat:ai,polylineCenter:hi},yt={project:function(t){return new p(t.lng,t.lat)},unproject:function(t){return new v(t.y,t.x)},bounds:new f([-180,-90],[180,90])},xt={R:6378137,R_MINOR:6356752.314245179,bounds:new f([-20037508.34279,-15496570.73972],[20037508.34279,18764656.23138]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,o=Math.sqrt(1-o*o),s=o*Math.sin(n),s=Math.tan(Math.PI/4-n/2)/Math.pow((1-s)/(1+s),o/2),n=-i*Math.log(Math.max(s,1e-10));return new p(t.lng*e*i,n)},unproject:function(t){for(var e,i=180/Math.PI,n=this.R,o=this.R_MINOR/n,s=Math.sqrt(1-o*o),r=Math.exp(-t.y/n),a=Math.PI/2-2*Math.atan(r),h=0,l=.1;h<15&&1e-7<Math.abs(l);h++)e=s*Math.sin(a),e=Math.pow((1-e)/(1+e),s/2),a+=l=Math.PI/2-2*Math.atan(r*e)-a;return new v(a*i,t.x*i/n)}},wt={__proto__:null,LonLat:yt,Mercator:xt,SphericalMercator:rt},Pt=l({},st,{code:"EPSG:3395",projection:xt,transformation:ht(bt=.5/(Math.PI*xt.R),.5,-bt,.5)}),li=l({},st,{code:"EPSG:4326",projection:yt,transformation:ht(1/180,1,-1/180,.5)}),Lt=l({},ot,{projection:yt,transformation:ht(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,e=e.lat-t.lat;return Math.sqrt(i*i+e*e)},infinite:!0}),o=(ot.Earth=st,ot.EPSG3395=Pt,ot.EPSG3857=lt,ot.EPSG900913=ut,ot.EPSG4326=li,ot.Simple=Lt,it.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[h(t)]=this},removeInteractiveTarget:function(t){return delete this._map._targets[h(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e,i=t.target;i.hasLayer(this)&&(this._map=i,this._zoomAnimated=i._zoomAnimated,this.getEvents&&(e=this.getEvents(),i.on(e,this),this.once("remove",function(){i.off(e,this)},this)),this.onAdd(i),this.fire("add"),i.fire("layeradd",{layer:this}))}})),ui=(A.include({addLayer:function(t){var e;if(t._layerAdd)return e=h(t),this._layers[e]||((this._layers[e]=t)._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t)),this;throw new Error("The provided object is not a Layer.")},removeLayer:function(t){var e=h(t);return this._layers[e]&&(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null),this},hasLayer:function(t){return h(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){for(var e=0,i=(t=t?d(t)?t:[t]:[]).length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){isNaN(t.options.maxZoom)&&isNaN(t.options.minZoom)||(this._zoomBoundLayers[h(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){t=h(t);this._zoomBoundLayers[t]&&(delete this._zoomBoundLayers[t],this._updateZoomLevels())},_updateZoomLevels:function(){var t,e=1/0,i=-1/0,n=this._getZoomSpan();for(t in this._zoomBoundLayers)var o=this._zoomBoundLayers[t].options,e=void 0===o.minZoom?e:Math.min(e,o.minZoom),i=void 0===o.maxZoom?i:Math.max(i,o.maxZoom);this._layersMaxZoom=i===-1/0?void 0:i,this._layersMinZoom=e===1/0?void 0:e,n!==this._getZoomSpan()&&this.fire("zoomlevelschange"),void 0===this.options.maxZoom&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),void 0===this.options.minZoom&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}}),o.extend({initialize:function(t,e){var i,n;if(c(this,e),this._layers={},t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){t=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[t]&&this._map.removeLayer(this._layers[t]),delete this._layers[t],this},hasLayer:function(t){return("number"==typeof t?t:this.getLayerId(t))in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e,i,n=Array.prototype.slice.call(arguments,1);for(e in this._layers)(i=this._layers[e])[t]&&i[t].apply(i,n);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:h})),ci=ui.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),ui.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?((t=t in this._layers?this._layers[t]:t).removeEventParent(this),ui.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t,e=new s;for(t in this._layers){var i=this._layers[t];e.extend(i.getBounds?i.getBounds():i.getLatLng())}return e}}),di=et.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){c(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(i)return i=this._createImg(i,e&&"IMG"===e.tagName?e:null),this._setIconStyles(i,t),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),i;if("icon"===t)throw new Error("iconUrl not set in Icon options (see the docs).");return null},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"],n=m(n="number"==typeof n?[n,n]:n),o=m("shadow"===e&&i.shadowAnchor||i.iconAnchor||n&&n.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),o&&(t.style.marginLeft=-o.x+"px",t.style.marginTop=-o.y+"px"),n&&(t.style.width=n.x+"px",t.style.height=n.y+"px")},_createImg:function(t,e){return(e=e||document.createElement("img")).src=t,e},_getIconUrl:function(t){return b.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});var _i=di.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return"string"!=typeof _i.imagePath&&(_i.imagePath=this._detectIconPath()),(this.options.imagePath||_i.imagePath)+di.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){function e(t,e,i){return(e=e.exec(t))&&e[i]}return(t=e(t,/^url\((['"])?(.+)\1\)$/,2))&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=P("div","leaflet-default-icon-path",document.body),e=pe(t,"background-image")||pe(t,"backgroundImage");return document.body.removeChild(t),(e=this._stripUrl(e))?e:(t=document.querySelector('link[href$="leaflet.css"]'))?t.href.substring(0,t.href.length-"leaflet.css".length-1):""}}),pi=n.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new Xe(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),M(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&z(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=Pe(e._icon),r=i.getPixelBounds(),a=i.getPixelOrigin(),a=_(r.min._subtract(a).add(o),r.max._subtract(a).subtract(o));a.contains(s)||(o=m((Math.max(a.max.x,s.x)-a.max.x)/(r.max.x-a.max.x)-(Math.min(a.min.x,s.x)-a.min.x)/(r.min.x-a.min.x),(Math.max(a.max.y,s.y)-a.max.y)/(r.max.y-a.max.y)-(Math.min(a.min.y,s.y)-a.min.y)/(r.min.y-a.min.y)).multiplyBy(n),i.panBy(o,{animate:!1}),this._draggable._newPos._add(o),this._draggable._startPos._add(o),Z(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(r(this._panRequest),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Pe(e._icon),o=e._map.layerPointToLatLng(n);i&&Z(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){r(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),mi=o.extend({options:{icon:new _i,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){c(this,e),this._latlng=w(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){var t;return this._icon&&this._map&&(t=this._map.latLngToLayerPoint(this._latlng).round(),this._setPos(t)),this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1,i=(i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),"IMG"===i.tagName&&(i.alt=t.alt||"")),M(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&S(i,"focus",this._panOnFocus,this),t.icon.createShadow(this._shadow)),o=!1;i!==this._shadow&&(this._removeShadow(),o=!0),i&&(M(i,e),i.alt=""),this._shadow=i,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),i&&o&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&k(this._icon,"focus",this._panOnFocus,this),T(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&T(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&Z(this._icon,t),this._shadow&&Z(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(t)},_initInteraction:function(){var t;this.options.interactive&&(M(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),pi&&(t=this.options.draggable,this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new pi(this),t&&this.dragging.enable()))},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&C(this._icon,t),this._shadow&&C(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t,e,i=this._map;i&&(t=(e=this.options.icon.options).iconSize?m(e.iconSize):m(0,0),e=e.iconAnchor?m(e.iconAnchor):m(0,0),i.panInside(this._latlng,{paddingTopLeft:e,paddingBottomRight:t.subtract(e)}))},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});var fi=o.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return c(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),gi=fi.extend({options:{fill:!0,radius:10},initialize:function(t,e){c(this,e),this._latlng=w(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return fi.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),t=[t+i,e+i];this._pxBounds=new f(this._point.subtract(t),this._point.add(t))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});var vi=gi.extend({initialize:function(t,e,i){if(c(this,e="number"==typeof e?l({},i,{radius:e}):e),this._latlng=w(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new s(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:fi.prototype.setStyle,_project:function(){var t,e,i,n,o,s=this._latlng.lng,r=this._latlng.lat,a=this._map,h=a.options.crs;h.distance===st.distance?(n=Math.PI/180,o=this._mRadius/st.R/n,t=a.project([r+o,s]),e=a.project([r-o,s]),e=t.add(e).divideBy(2),i=a.unproject(e).lat,n=Math.acos((Math.cos(o*n)-Math.sin(r*n)*Math.sin(i*n))/(Math.cos(r*n)*Math.cos(i*n)))/n,!isNaN(n)&&0!==n||(n=o/Math.cos(Math.PI/180*r)),this._point=e.subtract(a.getPixelOrigin()),this._radius=isNaN(n)?0:e.x-a.project([i,s-n]).x,this._radiusY=e.y-t.y):(o=h.unproject(h.project(this._latlng).subtract([this._mRadius,0])),this._point=a.latLngToLayerPoint(this._latlng),this._radius=this._point.x-a.latLngToLayerPoint(o).x),this._updateBounds()}});var yi=fi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){c(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=ri,o=0,s=this._parts.length;o<s;o++)for(var r=this._parts[o],a=1,h=r.length;a<h;a++){var l,u,c=n(t,l=r[a-1],u=r[a],!0);c<e&&(e=c,i=n(t,l,u))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(this._map)return hi(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=w(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new s,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return I(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=I(t),n=0,o=t.length;n<o;n++)i?(e[n]=w(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new f;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),t=new p(t,t);this._rawPxBounds&&(this._pxBounds=new f([this._rawPxBounds.min.subtract(t),this._rawPxBounds.max.add(t)]))},_projectLatlngs:function(t,e,i){var n,o,s=t[0]instanceof v,r=t.length;if(s){for(o=[],n=0;n<r;n++)o[n]=this._map.latLngToLayerPoint(t[n]),i.extend(o[n]);e.push(o)}else for(n=0;n<r;n++)this._projectLatlngs(t[n],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var e,i,n,o,s=this._parts,r=0,a=0,h=this._rings.length;r<h;r++)for(e=0,i=(o=this._rings[r]).length;e<i-1;e++)(n=ni(o[e],o[e+1],t,e,!0))&&(s[a]=s[a]||[],s[a].push(n[0]),n[1]===o[e+1]&&e!==i-2||(s[a].push(n[1]),a++))},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=ei(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,s,r,a,h=this._clickTolerance();if(this._pxBounds&&this._pxBounds.contains(t))for(i=0,s=this._parts.length;i<s;i++)for(n=0,o=(r=(a=this._parts[i]).length)-1;n<r;o=n++)if((e||0!==n)&&ii(t,a[o],a[n])<=h)return!0;return!1}});yi._flat=ai;var xi=yi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(this._map)return $e(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},_convertLatLngs:function(t){var t=yi.prototype._convertLatLngs.call(this,t),e=t.length;return 2<=e&&t[0]instanceof v&&t[0].equals(t[e-1])&&t.pop(),t},_setLatLngs:function(t){yi.prototype._setLatLngs.call(this,t),I(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return(I(this._latlngs[0])?this._latlngs:this._latlngs[0])[0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,e=new p(e,e),t=new f(t.min.subtract(e),t.max.add(e));if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var i,n=0,o=this._rings.length;n<o;n++)(i=Je(this._rings[n],t,!0)).length&&this._parts.push(i)},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e,i,n,o,s,r,a,h,l=!1;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(o=0,a=this._parts.length;o<a;o++)for(s=0,r=(h=(e=this._parts[o]).length)-1;s<h;r=s++)i=e[s],n=e[r],i.y>t.y!=n.y>t.y&&t.x<(n.x-i.x)*(t.y-i.y)/(n.y-i.y)+i.x&&(l=!l);return l||yi.prototype._containsPoint.call(this,t,!0)}});var wi=ci.extend({initialize:function(t,e){c(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e,i,n,o=d(t)?t:t.features;if(o){for(e=0,i=o.length;e<i;e++)((n=o[e]).geometries||n.geometry||n.features||n.coordinates)&&this.addData(n);return this}var s,r=this.options;return(!r.filter||r.filter(t))&&(s=bi(t,r))?(s.feature=Zi(t),s.defaultOptions=s.options,this.resetStyle(s),r.onEachFeature&&r.onEachFeature(t,s),this.addLayer(s)):this},resetStyle:function(t){return void 0===t?this.eachLayer(this.resetStyle,this):(t.options=l({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(e){return this.eachLayer(function(t){this._setLayerStyle(t,e)},this)},_setLayerStyle:function(t,e){t.setStyle&&("function"==typeof e&&(e=e(t.feature)),t.setStyle(e))}});function bi(t,e){var i,n,o,s,r="Feature"===t.type?t.geometry:t,a=r?r.coordinates:null,h=[],l=e&&e.pointToLayer,u=e&&e.coordsToLatLng||Li;if(!a&&!r)return null;switch(r.type){case"Point":return Pi(l,t,i=u(a),e);case"MultiPoint":for(o=0,s=a.length;o<s;o++)i=u(a[o]),h.push(Pi(l,t,i,e));return new ci(h);case"LineString":case"MultiLineString":return n=Ti(a,"LineString"===r.type?0:1,u),new yi(n,e);case"Polygon":case"MultiPolygon":return n=Ti(a,"Polygon"===r.type?1:2,u),new xi(n,e);case"GeometryCollection":for(o=0,s=r.geometries.length;o<s;o++){var c=bi({geometry:r.geometries[o],type:"Feature",properties:t.properties},e);c&&h.push(c)}return new ci(h);case"FeatureCollection":for(o=0,s=r.features.length;o<s;o++){var d=bi(r.features[o],e);d&&h.push(d)}return new ci(h);default:throw new Error("Invalid GeoJSON object.")}}function Pi(t,e,i,n){return t?t(e,i):new mi(i,n&&n.markersInheritOptions&&n)}function Li(t){return new v(t[1],t[0],t[2])}function Ti(t,e,i){for(var n,o=[],s=0,r=t.length;s<r;s++)n=e?Ti(t[s],e-1,i):(i||Li)(t[s]),o.push(n);return o}function Mi(t,e){return void 0!==(t=w(t)).alt?[i(t.lng,e),i(t.lat,e),i(t.alt,e)]:[i(t.lng,e),i(t.lat,e)]}function zi(t,e,i,n){for(var o=[],s=0,r=t.length;s<r;s++)o.push(e?zi(t[s],I(t[s])?0:e-1,i,n):Mi(t[s],n));return!e&&i&&0<o.length&&o.push(o[0].slice()),o}function Ci(t,e){return t.feature?l({},t.feature,{geometry:e}):Zi(e)}function Zi(t){return"Feature"===t.type||"FeatureCollection"===t.type?t:{type:"Feature",properties:{},geometry:t}}Tt={toGeoJSON:function(t){return Ci(this,{type:"Point",coordinates:Mi(this.getLatLng(),t)})}};function Si(t,e){return new wi(t,e)}mi.include(Tt),vi.include(Tt),gi.include(Tt),yi.include({toGeoJSON:function(t){var e=!I(this._latlngs);return Ci(this,{type:(e?"Multi":"")+"LineString",coordinates:zi(this._latlngs,e?1:0,!1,t)})}}),xi.include({toGeoJSON:function(t){var e=!I(this._latlngs),i=e&&!I(this._latlngs[0]),t=zi(this._latlngs,i?2:e?1:0,!0,t);return Ci(this,{type:(i?"Multi":"")+"Polygon",coordinates:t=e?t:[t]})}}),ui.include({toMultiPoint:function(e){var i=[];return this.eachLayer(function(t){i.push(t.toGeoJSON(e).geometry.coordinates)}),Ci(this,{type:"MultiPoint",coordinates:i})},toGeoJSON:function(e){var i,n,t=this.feature&&this.feature.geometry&&this.feature.geometry.type;return"MultiPoint"===t?this.toMultiPoint(e):(i="GeometryCollection"===t,n=[],this.eachLayer(function(t){t.toGeoJSON&&(t=t.toGeoJSON(e),i?n.push(t.geometry):"FeatureCollection"===(t=Zi(t)).type?n.push.apply(n,t.features):n.push(t))}),i?Ci(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n})}});var Mt=Si,Ei=o.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=g(e),c(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(M(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){T(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&fe(this._image),this},bringToBack:function(){return this._map&&ge(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=g(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t="IMG"===this._url.tagName,e=this._image=t?this._url:P("img");M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onload=a(this.fire,this,"load"),e.onerror=a(this._overlayOnError,this,"error"),!this.options.crossOrigin&&""!==this.options.crossOrigin||(e.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t?this._url=e.src:(e.src=this._url,e.alt=this.options.alt)},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),t=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;be(this._image,t,e)},_reset:function(){var t=this._image,e=new f(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();Z(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){C(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ki=Ei.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t="VIDEO"===this._url.tagName,e=this._image=t?this._url:P("video");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onloadeddata=a(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=0<i.length?n:[e.src]}else{d(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var r=P("source");r.src=this._url[s],e.appendChild(r)}}}});var Oi=Ei.extend({_initImage:function(){var t=this._image=this._url;M(t,"leaflet-image-layer"),this._zoomAnimated&&M(t,"leaflet-zoom-animated"),this.options.className&&M(t,this.options.className),t.onselectstart=u,t.onmousemove=u}});var Ai=o.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof v||d(t))?(this._latlng=w(t),c(this,e)):(c(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return(t=arguments.length?t:this._source._map).hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&C(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&C(this._container,1),this.bringToFront(),this.options.interactive&&(M(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(C(this._container,0),this._removeTimeout=setTimeout(a(T,void 0,this._container),200)):T(this._container),this.options.interactive&&(z(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=w(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&fe(this._container),this},bringToBack:function(){return this._map&&ge(this._container),this},_prepareOpen:function(t){if(!(i=this._source)._map)return!1;if(i instanceof ci){var e,i=null,n=this._source._layers;for(e in n)if(n[e]._map){i=n[e];break}if(!i)return!1;this._source=i}if(!t)if(i.getCenter)t=i.getCenter();else if(i.getLatLng)t=i.getLatLng();else{if(!i.getBounds)throw new Error("Unable to get source layer LatLng.");t=i.getBounds().getCenter()}return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e="function"==typeof this._content?this._content(this._source||this):this._content;if("string"==typeof e)t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){var t,e,i;this._map&&(e=this._map.latLngToLayerPoint(this._latlng),t=m(this.options.offset),i=this._getAnchor(),this._zoomAnimated?Z(this._container,e.add(i)):t=t.add(e).add(i),e=this._containerBottom=-t.y,i=this._containerLeft=-Math.round(this._containerWidth/2)+t.x,this._container.style.bottom=e+"px",this._container.style.left=i+"px")},_getAnchor:function(){return[0,0]}}),Bi=(A.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),o.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(c(o,n),o._source=this):(o=e&&!n?e:new t(n,this)).setContent(i),o}}),Ai.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return!(t=arguments.length?t:this._source._map).hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,Ai.prototype.openOn.call(this,t)},onAdd:function(t){Ai.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof fi||this._source.on("preclick",Ae))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof fi||this._source.off("preclick",Ae))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return(void 0!==this.options.closeOnClick?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=P("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=P("div",t+"-content-wrapper",e);this._contentNode=P("div",t+"-content",i),Ie(e),Be(this._contentNode),S(e,"contextmenu",Ae),this._tipContainer=P("div",t+"-tip-container",e),this._tip=P("div",t+"-tip",this._tipContainer),this.options.closeButton&&((i=this._closeButton=P("a",t+"-close-button",e)).setAttribute("role","button"),i.setAttribute("aria-label","Close popup"),i.href="#close",i.innerHTML='<span aria-hidden="true">&#215;</span>',S(i,"click",function(t){O(t),this.close()},this))},_updateLayout:function(){var t=this._contentNode,e=t.style,i=(e.width="",e.whiteSpace="nowrap",t.offsetWidth),i=Math.min(i,this.options.maxWidth),i=(i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="",t.offsetHeight),n=this.options.maxHeight,o="leaflet-popup-scrolled";(n&&n<i?(e.height=n+"px",M):z)(t,o),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),e=this._getAnchor();Z(this._container,t.add(e))},_adjustPan:function(){var t,e,i,n,o,s,r,a;this.options.autoPan&&(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning?this._autopanning=!1:(t=this._map,e=parseInt(pe(this._container,"marginBottom"),10)||0,e=this._container.offsetHeight+e,a=this._containerWidth,(i=new p(this._containerLeft,-e-this._containerBottom))._add(Pe(this._container)),i=t.layerPointToContainerPoint(i),o=m(this.options.autoPanPadding),n=m(this.options.autoPanPaddingTopLeft||o),o=m(this.options.autoPanPaddingBottomRight||o),s=t.getSize(),r=0,i.x+a+o.x>s.x&&(r=i.x+a-s.x+o.x),i.x-r-n.x<(a=0)&&(r=i.x-n.x),i.y+e+o.y>s.y&&(a=i.y+e-s.y+o.y),i.y-a-n.y<0&&(a=i.y-n.y),(r||a)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([r,a]))))},_getAnchor:function(){return m(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}})),Ii=(A.mergeOptions({closePopupOnClick:!0}),A.include({openPopup:function(t,e,i){return this._initOverlay(Bi,t,e,i).openOn(this),this},closePopup:function(t){return(t=arguments.length?t:this._popup)&&t.close(),this}}),o.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Bi,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof ci||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return!!this._popup&&this._popup.isOpen()},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){var e;this._popup&&this._map&&(Re(t),e=t.layer||t.target,this._popup._source!==e||e instanceof fi?(this._popup._source=e,this.openPopup(t.latlng)):this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng))},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){13===t.originalEvent.keyCode&&this._openPopup(t)}}),Ai.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){Ai.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=P("div",t),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+h(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i=this._map,n=this._container,o=i.latLngToContainerPoint(i.getCenter()),i=i.layerPointToContainerPoint(t),s=this.options.direction,r=n.offsetWidth,a=n.offsetHeight,h=m(this.options.offset),l=this._getAnchor(),i="top"===s?(e=r/2,a):"bottom"===s?(e=r/2,0):(e="center"===s?r/2:"right"===s?0:"left"===s?r:i.x<o.x?(s="right",0):(s="left",r+2*(h.x+l.x)),a/2);t=t.subtract(m(e,i,!0)).add(h).add(l),z(n,"leaflet-tooltip-right"),z(n,"leaflet-tooltip-left"),z(n,"leaflet-tooltip-top"),z(n,"leaflet-tooltip-bottom"),M(n,"leaflet-tooltip-"+s),Z(n,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&C(this._container,t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(t)},_getAnchor:function(){return m(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}})),Ri=(A.include({openTooltip:function(t,e,i){return this._initOverlay(Ii,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),o.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ii,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){var e,i;!t&&this._tooltipHandlersAdded||(e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip},this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t)},openTooltip:function(t){return this._tooltip&&(this instanceof ci||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e="function"==typeof t.getElement&&t.getElement();e&&(S(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),S(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){t="function"==typeof t.getElement&&t.getElement();t&&t.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){var e;this._tooltip&&this._map&&(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag?(this._openOnceFlag=!0,(e=this)._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)})):(this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)))},_moveTooltip:function(t){var e=t.latlng;this._tooltip.options.sticky&&t.originalEvent&&(t=this._map.mouseEventToContainerPoint(t.originalEvent),t=this._map.containerPointToLayerPoint(t),e=this._map.layerPointToLatLng(t)),this._tooltip.setLatLng(e)}}),di.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var t=t&&"DIV"===t.tagName?t:document.createElement("div"),e=this.options;return e.html instanceof Element?(me(t),t.appendChild(e.html)):t.innerHTML=!1!==e.html?e.html:"",e.bgPos&&(e=m(e.bgPos),t.style.backgroundPosition=-e.x+"px "+-e.y+"px"),this._setIconStyles(t,"icon"),t},createShadow:function(){return null}}));di.Default=_i;var Ni=o.extend({options:{tileSize:256,opacity:1,updateWhenIdle:b.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){c(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),T(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(fe(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ge(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){var t;return this._map&&(this._removeAllTiles(),(t=this._clampZoom(this._map.getZoom()))!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()),this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=j(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof p?t:new p(t,t)},_updateZIndex:function(){this._container&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e,i=this.getPane().children,n=-t(-1/0,1/0),o=0,s=i.length;o<s;o++)e=i[o].style.zIndex,i[o]!==this._container&&e&&(n=t(n,+e));isFinite(n)&&(this.options.zIndex=n+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!b.ielt9){C(this._container,this.options.opacity);var t,e=+new Date,i=!1,n=!1;for(t in this._tiles){var o,s=this._tiles[t];s.current&&s.loaded&&(o=Math.min(1,(e-s.loaded)/200),C(s.el,o),o<1?i=!0:(s.active?n=!0:this._onOpaqueTile(s),s.active=!0))}n&&!this._noPrune&&this._pruneTiles(),i&&(r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this))}},_onOpaqueTile:u,_initContainer:function(){this._container||(this._container=P("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(void 0!==t){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(T(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||((n=this._levels[t]={}).el=P("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),u(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n}},_onUpdateLevel:u,_onRemoveLevel:u,_onCreateLevel:u,_pruneTiles:function(){if(this._map){var t,e,i,n=this._map.getZoom();if(n>this.options.maxZoom||n<this.options.minZoom)this._removeAllTiles();else{for(t in this._tiles)(i=this._tiles[t]).retain=i.current;for(t in this._tiles)(i=this._tiles[t]).current&&!i.active&&(e=i.coords,this._retainParent(e.x,e.y,e.z,e.z-5)||this._retainChildren(e.x,e.y,e.z,e.z+2));for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)T(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var t=Math.floor(t/2),e=Math.floor(e/2),i=i-1,o=new p(+t,+e),o=(o.z=i,this._tileCoordsToKey(o)),o=this._tiles[o];return o&&o.active?o.retain=!0:(o&&o.loaded&&(o.retain=!0),n<i&&this._retainParent(t,e,i,n))},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var s=2*e;s<2*e+2;s++){var r=new p(o,s),r=(r.z=i+1,this._tileCoordsToKey(r)),r=this._tiles[r];r&&r.active?r.retain=!0:(r&&r.loaded&&(r.retain=!0),i+1<n&&this._retainChildren(o,s,i+1,n))}},_resetView:function(t){t=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),t,t)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return void 0!==e.minNativeZoom&&t<e.minNativeZoom?e.minNativeZoom:void 0!==e.maxNativeZoom&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e),o=void 0!==this.options.maxZoom&&o>this.options.maxZoom||void 0!==this.options.minZoom&&o<this.options.minZoom?void 0:this._clampZoom(o),s=this.options.updateWhenZooming&&o!==this._tileZoom;n&&!s||(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),void 0!==o&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),e=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();b.any3d?be(t.el,e,n):Z(t.el,e)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){this._map&&!this._map._animatingZoom&&this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),i=e.getZoomScale(i,this._tileZoom),t=e.project(t,this._tileZoom).floor(),e=e.getSize().divideBy(2*i);return new f(t.subtract(e),t.add(e))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(void 0===t&&(t=e.getCenter()),void 0!==this._tileZoom){var n,e=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(e),s=o.getCenter(),r=[],e=this.options.keepBuffer,a=new f(o.getBottomLeft().subtract([e,-e]),o.getTopRight().add([e,-e]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(n in this._tiles){var h=this._tiles[n].coords;h.z===this._tileZoom&&a.contains(new p(h.x,h.y))||(this._tiles[n].current=!1)}if(1<Math.abs(i-this._tileZoom))this._setView(t,i);else{for(var l=o.min.y;l<=o.max.y;l++)for(var u=o.min.x;u<=o.max.x;u++){var c,d=new p(u,l);d.z=this._tileZoom,this._isValidTile(d)&&((c=this._tiles[this._tileCoordsToKey(d)])?c.current=!0:r.push(d))}if(r.sort(function(t,e){return t.distanceTo(s)-e.distanceTo(s)}),0!==r.length){this._loading||(this._loading=!0,this.fire("loading"));for(var _=document.createDocumentFragment(),u=0;u<r.length;u++)this._addTile(r[u],_);this._level.el.appendChild(_)}}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}return!this.options.bounds||(e=this._tileCoordsToBounds(t),g(this.options.bounds).overlaps(e))},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),i=n.add(i);return[e.unproject(n,t.z),e.unproject(i,t.z)]},_tileCoordsToBounds:function(t){t=this._tileCoordsToNwSe(t),t=new s(t[0],t[1]);return t=this.options.noWrap?t:this._map.wrapLatLngBounds(t)},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var t=t.split(":"),e=new p(+t[0],+t[1]);return e.z=+t[2],e},_removeTile:function(t){var e=this._tiles[t];e&&(T(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){M(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=u,t.onmousemove=u,b.ielt9&&this.options.opacity<1&&C(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),a(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&x(a(this._tileReady,this,t,null,o)),Z(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);(i=this._tiles[n])&&(i.loaded=+new Date,this._map._fadeAnimated?(C(i.el,0),r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(M(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),b.ielt9||!this._map._fadeAnimated?x(this._pruneTiles,this):setTimeout(a(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new p(this._wrapX?H(t.x,this._wrapX):t.x,this._wrapY?H(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new f(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});var Di=Ni.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,(e=c(this,e)).detectRetina&&b.retina&&0<e.maxZoom?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),"string"==typeof e.subdomains&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&void 0===e&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return S(i,"load",a(this._tileOnLoad,this,e,i)),S(i,"error",a(this._tileOnError,this,e,i)),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),"string"==typeof this.options.referrerPolicy&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:b.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};return this._map&&!this._map.options.crs.infinite&&(t=this._globalTileRange.max.y-t.y,this.options.tms&&(e.y=t),e["-y"]=t),q(this._url,l(e,this.options))},_tileOnLoad:function(t,e){b.ielt9?setTimeout(a(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom;return(t=this.options.zoomReverse?e-t:t)+this.options.zoomOffset},_getSubdomain:function(t){t=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[t]},_abortLoading:function(){var t,e,i;for(t in this._tiles)this._tiles[t].coords.z!==this._tileZoom&&((i=this._tiles[t].el).onload=u,i.onerror=u,i.complete||(i.src=K,e=this._tiles[t].coords,T(i),delete this._tiles[t],this.fire("tileabort",{tile:i,coords:e})))},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",K),Ni.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(this._map&&(!i||i.getAttribute("src")!==K))return Ni.prototype._tileReady.call(this,t,e,i)}});function ji(t,e){return new Di(t,e)}var Hi=Di.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i,n=l({},this.defaultWmsParams);for(i in e)i in this.options||(n[i]=e[i]);var t=(e=c(this,e)).detectRetina&&b.retina?2:1,o=this.getTileSize();n.width=o.x*t,n.height=o.y*t,this.wmsParams=n},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=1.3<=this._wmsVersion?"crs":"srs";this.wmsParams[e]=this._crs.code,Di.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,i=_(i.project(e[0]),i.project(e[1])),e=i.min,i=i.max,e=(1.3<=this._wmsVersion&&this._crs===li?[e.y,e.x,i.y,i.x]:[e.x,e.y,i.x,i.y]).join(","),i=Di.prototype.getTileUrl.call(this,t);return i+U(this.wmsParams,i,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+e},setParams:function(t,e){return l(this.wmsParams,t),e||this.redraw(),this}});Di.WMS=Hi,ji.wms=function(t,e){return new Hi(t,e)};var Wi=o.extend({options:{padding:.1},initialize:function(t){c(this,t),h(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),M(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),n=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));b.any3d?be(this._container,n,i):Z(this._container,n)},_reset:function(){for(var t in this._update(),this._updateTransform(this._center,this._zoom),this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new f(i,i.add(e.multiplyBy(1+2*t)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Fi=Wi.extend({options:{tolerance:0},getEvents:function(){var t=Wi.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Wi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");S(t,"mousemove",this._onMouseMove,this),S(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),S(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){r(this._redrawRequest),delete this._ctx,T(this._container),k(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){for(var t in this._redrawBounds=null,this._layers)this._layers[t]._update();this._redraw()}},_update:function(){var t,e,i,n;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),t=this._bounds,e=this._container,i=t.getSize(),n=b.retina?2:1,Z(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",b.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update"))},_reset:function(){Wi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t);t=(this._layers[h(t)]=t)._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=t),this._drawLast=t,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,e=e.prev;i?i.prev=e:this._drawLast=e,e?e.next=i:this._drawFirst=i,delete t._order,delete this._layers[h(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if("string"==typeof t.options.dashArray){for(var e,i=t.options.dashArray.split(/[, ]+/),n=[],o=0;o<i.length;o++){if(e=Number(i[o]),isNaN(e))return;n.push(e)}t.options._dashArray=n}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||x(this._redraw,this))},_extendRedrawBounds:function(t){var e;t._pxBounds&&(e=(t.options.weight||0)+1,this._redrawBounds=this._redrawBounds||new f,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e])))},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t,e=this._redrawBounds;e?(t=e.getSize(),this._ctx.clearRect(e.min.x,e.min.y,t.x,t.y)):(this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore())},_draw:function(){var t,e,i=this._redrawBounds;this._ctx.save(),i&&(e=i.getSize(),this._ctx.beginPath(),this._ctx.rect(i.min.x,i.min.y,e.x,e.y),this._ctx.clip()),this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!i||t._pxBounds&&t._pxBounds.intersects(i))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,s,r=t._parts,a=r.length,h=this._ctx;if(a){for(h.beginPath(),i=0;i<a;i++){for(n=0,o=r[i].length;n<o;n++)s=r[i][n],h[n?"lineTo":"moveTo"](s.x,s.y);e&&h.closePath()}this._fillStroke(h,t)}}},_updateCircle:function(t){var e,i,n,o;this._drawing&&!t._empty()&&(e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),1!=(o=(Math.max(Math.round(t._radiusY),1)||n)/n)&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,2*Math.PI,!1),1!=o&&i.restore(),this._fillStroke(i,t))},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&0!==i.weight&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e,i,n=this._map.mouseEventToLayerPoint(t),o=this._drawFirst;o;o=o.next)(e=o.layer).options.interactive&&e._containsPoint(n)&&(("click"===t.type||"preclick"===t.type)&&this._map._draggableMoved(e)||(i=e));this._fireEvent(!!i&&[i],t)},_onMouseMove:function(t){var e;!this._map||this._map.dragging.moving()||this._map._animatingZoom||(e=this._map.mouseEventToLayerPoint(t),this._handleMouseHover(t,e))},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(z(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)(i=o.layer).options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(M(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(!!this._hoveredLayer&&[this._hoveredLayer],t),this._mouseHoverThrottled=!0,setTimeout(a(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e,i,n=t._order;n&&(e=n.next,i=n.prev,e&&((e.prev=i)?i.next=e:e&&(this._drawFirst=e),n.prev=this._drawLast,(this._drawLast.next=n).next=null,this._drawLast=n,this._requestRedraw(t)))},_bringToBack:function(t){var e,i,n=t._order;n&&(e=n.next,(i=n.prev)&&((i.next=e)?e.prev=i:i&&(this._drawLast=i),n.prev=null,n.next=this._drawFirst,this._drawFirst.prev=n,this._drawFirst=n,this._requestRedraw(t)))}});function Ui(t){return b.canvas?new Fi(t):null}var Vi=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch(t){}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),zt={_initContainer:function(){this._container=P("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Wi.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=Vi("shape");M(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=Vi("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;T(e),t.removeInteractiveTarget(e),delete this._layers[h(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e=e||(t._stroke=Vi("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=d(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i=i||(t._fill=Vi("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,23592600")},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){fe(t._container)},_bringToBack:function(t){ge(t._container)}},qi=b.vml?Vi:ct,Gi=Wi.extend({_initContainer:function(){this._container=qi("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=qi("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){T(this._container),k(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){var t,e,i;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),e=(t=this._bounds).getSize(),i=this._container,this._svgSize&&this._svgSize.equals(e)||(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),Z(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update"))},_initPath:function(t){var e=t._path=qi("path");t.options.className&&M(e,t.options.className),t.options.interactive&&M(e,"leaflet-interactive"),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){T(t._path),t.removeInteractiveTarget(t._path),delete this._layers[h(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,t=t.options;e&&(t.stroke?(e.setAttribute("stroke",t.color),e.setAttribute("stroke-opacity",t.opacity),e.setAttribute("stroke-width",t.weight),e.setAttribute("stroke-linecap",t.lineCap),e.setAttribute("stroke-linejoin",t.lineJoin),t.dashArray?e.setAttribute("stroke-dasharray",t.dashArray):e.removeAttribute("stroke-dasharray"),t.dashOffset?e.setAttribute("stroke-dashoffset",t.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),t.fill?(e.setAttribute("fill",t.fillColor||t.color),e.setAttribute("fill-opacity",t.fillOpacity),e.setAttribute("fill-rule",t.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,dt(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n="a"+i+","+(Math.max(Math.round(t._radiusY),1)||i)+" 0 1,0 ",e=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+n+2*i+",0 "+n+2*-i+",0 ";this._setPath(t,e)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){fe(t._path)},_bringToBack:function(t){ge(t._path)}});function Ki(t){return b.svg||b.vml?new Gi(t):null}b.vml&&Gi.include(zt),A.include({getRenderer:function(t){t=(t=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer)||(this._renderer=this._createRenderer());return this.hasLayer(t)||this.addLayer(t),t},_getPaneRenderer:function(t){var e;return"overlayPane"!==t&&void 0!==t&&(void 0===(e=this._paneRenderers[t])&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e)},_createRenderer:function(t){return this.options.preferCanvas&&Ui(t)||Ki(t)}});var Yi=xi.extend({initialize:function(t,e){xi.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return[(t=g(t)).getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});Gi.create=qi,Gi.pointsToPath=dt,wi.geometryToLayer=bi,wi.coordsToLatLng=Li,wi.coordsToLatLngs=Ti,wi.latLngToCoords=Mi,wi.latLngsToCoords=zi,wi.getFeature=Ci,wi.asFeature=Zi,A.mergeOptions({boxZoom:!0});var _t=n.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){S(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){k(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){T(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){0!==this._resetStateTimeout&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||1!==t.which&&1!==t.button)return!1;this._clearDeferredResetState(),this._resetState(),re(),Le(),this._startPoint=this._map.mouseEventToContainerPoint(t),S(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=P("div","leaflet-zoom-box",this._container),M(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var t=new f(this._point,this._startPoint),e=t.getSize();Z(this._box,t.min),this._box.style.width=e.x+"px",this._box.style.height=e.y+"px"},_finish:function(){this._moved&&(T(this._box),z(this._container,"leaflet-crosshair")),ae(),Te(),k(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){1!==t.which&&1!==t.button||(this._finish(),this._moved&&(this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(a(this._resetState,this),0),t=new s(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point)),this._map.fitBounds(t).fire("boxzoomend",{boxZoomBounds:t})))},_onKeyDown:function(t){27===t.keyCode&&(this._finish(),this._clearDeferredResetState(),this._resetState())}}),Ct=(A.addInitHook("addHandler","boxZoom",_t),A.mergeOptions({doubleClickZoom:!0}),n.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,i=t.originalEvent.shiftKey?i-n:i+n;"center"===e.options.doubleClickZoom?e.setZoom(i):e.setZoomAround(t.containerPoint,i)}})),Zt=(A.addInitHook("addHandler","doubleClickZoom",Ct),A.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0}),n.extend({addHooks:function(){var t;this._draggable||(t=this._map,this._draggable=new Xe(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))),M(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){z(this._map._container,"leaflet-grab"),z(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t,e=this._map;e._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity?(t=g(this._map.options.maxBounds),this._offsetLimit=_(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))):this._offsetLimit=null,e.fire("movestart").fire("dragstart"),e.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){var e,i;this._map.options.inertia&&(e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos,this._positions.push(i),this._times.push(e),this._prunePositions(e)),this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;1<this._positions.length&&50<t-this._times[0];)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){var t,e;this._viscosity&&this._offsetLimit&&(t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit,t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t))},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,n=(n+e+i)%t-e-i,t=Math.abs(o+i)<Math.abs(n+i)?o:n;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=t},_onDragEnd:function(t){var e,i,n,o,s=this._map,r=s.options,a=!r.inertia||t.noInertia||this._times.length<2;s.fire("dragend",t),!a&&(this._prunePositions(+new Date),t=this._lastPos.subtract(this._positions[0]),a=(this._lastTime-this._times[0])/1e3,e=r.easeLinearity,a=(t=t.multiplyBy(e/a)).distanceTo([0,0]),i=Math.min(r.inertiaMaxSpeed,a),t=t.multiplyBy(i/a),n=i/(r.inertiaDeceleration*e),(o=t.multiplyBy(-n/2).round()).x||o.y)?(o=s._limitOffset(o,s.options.maxBounds),x(function(){s.panBy(o,{duration:n,easeLinearity:e,noMoveStart:!0,animate:!0})})):s.fire("moveend")}})),St=(A.addInitHook("addHandler","dragging",Zt),A.mergeOptions({keyboard:!0,keyboardPanDelta:80}),n.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),S(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),k(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){var t,e,i;this._focused||(i=document.body,t=document.documentElement,e=i.scrollTop||t.scrollTop,i=i.scrollLeft||t.scrollLeft,this._map._container.focus(),window.scrollTo(i,e))},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){for(var e=this._panKeys={},i=this.keyCodes,n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){for(var e=this._zoomKeys={},i=this.keyCodes,n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){S(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){k(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e,i,n=t.keyCode,o=this._map;if(n in this._panKeys)o._panAnim&&o._panAnim._inProgress||(i=this._panKeys[n],t.shiftKey&&(i=m(i).multiplyBy(3)),o.options.maxBounds&&(i=o._limitOffset(m(i),o.options.maxBounds)),o.options.worldCopyJump?(e=o.wrapLatLng(o.unproject(o.project(o.getCenter()).add(i))),o.panTo(e)):o.panBy(i));else if(n in this._zoomKeys)o.setZoom(o.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[n]);else{if(27!==n||!o._popup||!o._popup.options.closeOnEscapeKey)return;o.closePopup()}Re(t)}}})),Et=(A.addInitHook("addHandler","keyboard",St),A.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60}),n.extend({addHooks:function(){S(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){k(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=He(t),i=this._map.options.wheelDebounceTime,e=(this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date),Math.max(i-(+new Date-this._startTime),0));clearTimeout(this._timer),this._timer=setTimeout(a(this._performZoom,this),e),Re(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0,n=(t._stop(),this._delta/(4*this._map.options.wheelPxPerZoomLevel)),n=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,i=i?Math.ceil(n/i)*i:n,n=t._limitZoom(e+(0<this._delta?i:-i))-e;this._delta=0,this._startTime=null,n&&("center"===t.options.scrollWheelZoom?t.setZoom(e+n):t.setZoomAround(this._lastMousePos,e+n))}})),kt=(A.addInitHook("addHandler","scrollWheelZoom",Et),A.mergeOptions({tapHold:b.touchNative&&b.safari&&b.mobile,tapTolerance:15}),n.extend({addHooks:function(){S(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){k(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){var e;clearTimeout(this._holdTimeout),1===t.touches.length&&(e=t.touches[0],this._startPos=this._newPos=new p(e.clientX,e.clientY),this._holdTimeout=setTimeout(a(function(){this._cancel(),this._isTapValid()&&(S(document,"touchend",O),S(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),600),S(document,"touchend touchcancel contextmenu",this._cancel,this),S(document,"touchmove",this._onMove,this))},_cancelClickPrevent:function t(){k(document,"touchend",O),k(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),k(document,"touchend touchcancel contextmenu",this._cancel,this),k(document,"touchmove",this._onMove,this)},_onMove:function(t){t=t.touches[0];this._newPos=new p(t.clientX,t.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){t=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});t._simulated=!0,e.target.dispatchEvent(t)}})),Ot=(A.addInitHook("addHandler","tapHold",kt),A.mergeOptions({touchZoom:b.touch,bounceAtZoomLimits:!0}),n.extend({addHooks:function(){M(this._map._container,"leaflet-touch-zoom"),S(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){z(this._map._container,"leaflet-touch-zoom"),k(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e,i,n=this._map;!t.touches||2!==t.touches.length||n._animatingZoom||this._zooming||(e=n.mouseEventToContainerPoint(t.touches[0]),i=n.mouseEventToContainerPoint(t.touches[1]),this._centerPoint=n.getSize()._divideBy(2),this._startLatLng=n.containerPointToLatLng(this._centerPoint),"center"!==n.options.touchZoom&&(this._pinchStartLatLng=n.containerPointToLatLng(e.add(i)._divideBy(2))),this._startDist=e.distanceTo(i),this._startZoom=n.getZoom(),this._moved=!1,this._zooming=!0,n._stop(),S(document,"touchmove",this._onTouchMove,this),S(document,"touchend touchcancel",this._onTouchEnd,this),O(t))},_onTouchMove:function(t){if(t.touches&&2===t.touches.length&&this._zooming){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&1<o)&&(this._zoom=e._limitZoom(this._zoom)),"center"===e.options.touchZoom){if(this._center=this._startLatLng,1==o)return}else{i=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(1==o&&0===i.x&&0===i.y)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(i),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),r(this._animRequest);n=a(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=x(n,this,!0),O(t)}},_onTouchEnd:function(){this._moved&&this._zooming?(this._zooming=!1,r(this._animRequest),k(document,"touchmove",this._onTouchMove,this),k(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))):this._zooming=!1}})),Xi=(A.addInitHook("addHandler","touchZoom",Ot),A.BoxZoom=_t,A.DoubleClickZoom=Ct,A.Drag=Zt,A.Keyboard=St,A.ScrollWheelZoom=Et,A.TapHold=kt,A.TouchZoom=Ot,t.Bounds=f,t.Browser=b,t.CRS=ot,t.Canvas=Fi,t.Circle=vi,t.CircleMarker=gi,t.Class=et,t.Control=B,t.DivIcon=Ri,t.DivOverlay=Ai,t.DomEvent=mt,t.DomUtil=pt,t.Draggable=Xe,t.Evented=it,t.FeatureGroup=ci,t.GeoJSON=wi,t.GridLayer=Ni,t.Handler=n,t.Icon=di,t.ImageOverlay=Ei,t.LatLng=v,t.LatLngBounds=s,t.Layer=o,t.LayerGroup=ui,t.LineUtil=vt,t.Map=A,t.Marker=mi,t.Mixin=ft,t.Path=fi,t.Point=p,t.PolyUtil=gt,t.Polygon=xi,t.Polyline=yi,t.Popup=Bi,t.PosAnimation=Fe,t.Projection=wt,t.Rectangle=Yi,t.Renderer=Wi,t.SVG=Gi,t.SVGOverlay=Oi,t.TileLayer=Di,t.Tooltip=Ii,t.Transformation=at,t.Util=tt,t.VideoOverlay=ki,t.bind=a,t.bounds=_,t.canvas=Ui,t.circle=function(t,e,i){return new vi(t,e,i)},t.circleMarker=function(t,e){return new gi(t,e)},t.control=Ue,t.divIcon=function(t){return new Ri(t)},t.extend=l,t.featureGroup=function(t,e){return new ci(t,e)},t.geoJSON=Si,t.geoJson=Mt,t.gridLayer=function(t){return new Ni(t)},t.icon=function(t){return new di(t)},t.imageOverlay=function(t,e,i){return new Ei(t,e,i)},t.latLng=w,t.latLngBounds=g,t.layerGroup=function(t,e){return new ui(t,e)},t.map=function(t,e){return new A(t,e)},t.marker=function(t,e){return new mi(t,e)},t.point=m,t.polygon=function(t,e){return new xi(t,e)},t.polyline=function(t,e){return new yi(t,e)},t.popup=function(t,e){return new Bi(t,e)},t.rectangle=function(t,e){return new Yi(t,e)},t.setOptions=c,t.stamp=h,t.svg=Ki,t.svgOverlay=function(t,e,i){return new Oi(t,e,i)},t.tileLayer=ji,t.tooltip=function(t,e){return new Ii(t,e)},t.transformation=ht,t.version="1.9.4",t.videoOverlay=function(t,e,i){return new ki(t,e,i)},window.L);t.noConflict=function(){return window.L=Xi,this},window.L=t});

;(()=>{"use strict";const {model:{db,index:atlasIndex},loadBook:atlasRead,loadParts:atlasParts}=window.atlasReady
db.surfaces=(function unpack([points, rings, polygons, rows]) {
  const decoded = rings.map(codes => {
    const ring = []
    let index = 0
    for (const token of codes) {
      if (token >= 0) {
        index = token
        ring.push(points[index])
      } else for (let i = 0; i > token; i--) ring.push(points[++index])
    }
    return ring
  })
  const shapes = polygons.map(poly => poly.map(id => decoded[id]))
  return rows.map(row => ({
    ...row, geometry: {...row.geometry, coordinates: row.geometry.coordinates.map(id => shapes[id])}
  }))
})(db.surfaces)
for(const t of Object.values(db.terrain))if(t.blocks)t.loadOffset=async()=>Uint8Array.from(atob(await atlasParts(t.blocks)),c=>c.charCodeAt(0))
const marker351=0,icons={"Map":"<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","UsersRound":"<path d=\"M18 21a8 8 0 0 0-16 0\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\"/>","Milestone":"<path d=\"M12 13v8\"/><path d=\"M12 3v3\"/><path d=\"M4 6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h13a2 2 0 0 0 1.152-.365l3.424-2.317a1 1 0 0 0 0-1.635l-3.424-2.318A2 2 0 0 0 17 6z\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","ChevronLeft":"<path d=\"m15 18-6-6 6-6\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","Play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","Pause":"<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>","SkipBack":"<polygon points=\"19 20 9 12 19 4 19 20\"/><line x1=\"5\" x2=\"5\" y1=\"19\" y2=\"5\"/>","SkipForward":"<polygon points=\"5 4 15 12 5 20 5 4\"/><line x1=\"19\" x2=\"19\" y1=\"5\" y2=\"19\"/>","LocateFixed":"<line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\"/><line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/><circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","Minus":"<path d=\"M5 12h14\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","Maximize":"<path d=\"M8 3H5a2 2 0 0 0-2 2v3\"/><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\"/><path d=\"M3 16v3a2 2 0 0 0 2 2h3\"/><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\"/>","Minimize":"<path d=\"M8 3v3a2 2 0 0 1-2 2H3\"/><path d=\"M21 8h-3a2 2 0 0 1-2-2V3\"/><path d=\"M3 16h3a2 2 0 0 1 2 2v3\"/><path d=\"M16 21v-3a2 2 0 0 1 2-2h3\"/>","Search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","MapPin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","Users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","User":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","Landmark":"<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"/><line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"/><line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"/><line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"/><line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"/><polygon points=\"12 2 20 7 4 7\"/>","ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","Compass":"<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","ScrollText":"<path d=\"M15 12h-5\"/><path d=\"M15 8h-5\"/><path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>","Layers3":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","ListFilter":"<path d=\"M3 6h18\"/><path d=\"M7 12h10\"/><path d=\"M10 18h4\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","MoveRight":"<path d=\"M18 8L22 12L18 16\"/><path d=\"M2 12H22\"/>","Crosshair":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"22\" x2=\"18\" y1=\"12\" y2=\"12\"/><line x1=\"6\" x2=\"2\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"6\" y2=\"2\"/><line x1=\"12\" x2=\"12\" y1=\"22\" y2=\"18\"/>","Flag":"<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\"/><line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\"/>","Calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","Clock3":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16.5 12\"/>","Route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","ExternalLink":"<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","Filter":"<polygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","EyeOff":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","Info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","Library":"<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>","CalendarRange":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M16 2v4\"/><path d=\"M3 10h18\"/><path d=\"M8 2v4\"/><path d=\"M17 14h-6\"/><path d=\"M13 18H7\"/><path d=\"M7 14h.01\"/><path d=\"M17 18h.01\"/>","Menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>","Navigation":"<polygon points=\"3 11 22 2 13 21 11 13 3 11\"/>","Mountain":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/>","Snowflake":"<line x1=\"2\" x2=\"22\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\"/><path d=\"m20 16-4-4 4-4\"/><path d=\"m4 8 4 4-4 4\"/><path d=\"m16 4-4 4-4-4\"/><path d=\"m8 20 4-4 4 4\"/>","Footprints":"<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>","CircleHelp":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>"};
function startReader(book,document,key,leave){
 const {entries,sources,images,places}=book,byId=new Map(entries.map(e=>[e.id,e]))
 const q=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const clean=v=>String(v||'').toLowerCase().replace(/[\s·\-，。、（）()年月日./]+/g,'')
 const parts=(s,n=4)=>String(s||'').slice(0,n)
 const when=s=>String(s||'').replaceAll('-','.')
 const dates=e=>[e.start||e.date,e.end&&e.end!==(e.start||e.date)?e.end:''].filter(Boolean).map(when).join(' — ')
 const kinds=['全部','人物','势力','部队','时期','战役','史事','同场','地域']
 const badges={人物:'人',势力:'势',部队:'军',时期:'史',战役:'战',史事:'事',同场:'会',地域:'地'}
const familiarPlaces=new Set('中国 全国 国内 东北 西北 华北 华南 华东 华中 西南 北方 南方 中原 江南 江北 长江 黄河 珠江 黄海 东海 南海 渤海 太平洋 亚洲 欧洲 美洲 日本 苏联 法国 美国 德国 英国 印度 越南 朝鲜 蒙古 缅甸 加拿大 俄罗斯 新加坡 巴黎 东京 莫斯科 伦敦 纽约 北京 北平 上海 南京 天津 武汉 汉口 武昌 重庆 广州 成都 沈阳 西安 长沙 福州 昆明 南昌 哈尔滨 长春 济南 太原 兰州 杭州 贵阳 南宁 郑州 西宁 石家庄 深圳 台湾 香港 澳门 台北 山东 河南 河北 湖北 湖南 江西 江苏 浙江 安徽 福建 广东 广西 四川 贵州 云南 甘肃 辽宁 吉林 黑龙江 内蒙古 新疆 陕西 宁夏 青海 西藏 山西 海南 延安 遵义 井冈山'.split(' '))
const noJumpWords=['中央军委','中央军政','中央军事','中央军校','中央军区','中央军政委员会','中国人民解放军','红军长征']
 const byText=new Map(),list=k=>entries.filter(e=>e.kind===k)
 for(const p of list('人物'))for(const n of [p.route[1],p.title,...(p.alias||[])])if(n&&n.length>1)byText.set(n,p)
 for(const u of list('势力'))for(const n of u.tags)if(n.length>=4&&/总部|军部|军区|书记处|前委|野战军/.test(n)&&!byText.has(n)&&u.rows.some(r=>r.label==='沿革'&&r.text.startsWith(n+' · ')))byText.set(n,u)
 for(const u of [...list('部队'),...list('势力'),...list('战役'),...list('史事')])if(!byText.has(u.title)&&u.title.length>=3)byText.set(u.title,u)
 for(const [term,key] of Object.entries({'中原军区':'md-central','八路军':'eighth','新四军':'fourth','中共中央':'cc','东北野战军':'fourth-field','第一野战军':'first-field','第二野战军':'second-field','第三野战军':'third-field','第四野战军':'fourth-field'}))if(byId.has('org.'+key))byText.set(term,byId.get('org.'+key))
 for(const v of ['皇帝','中央','中国','红军','国军','中共','上海','湖南','东北','长征'])byText.delete(v)
 byText.set('长征',byId.get('era.march'))
 for(const n of noJumpWords)byText.set(n,null)
 for(const n of Object.keys(places))if(n.length>=2&&!familiarPlaces.has(n)&&!byText.has(n))byText.set(n,{geo:true,title:n})
 const tokens=new RegExp('('+[...byText.keys()].filter(v=>!/[.*+?^$(){}|[\]\\]/.test(v)).sort((a,b)=>b.length-a.length).join('|')+')','g')
 const findByName=n=>entries.find(t=>t.title===n)?.id
 let id=byId.has(key)?key:findByName('李先念')||entries[0].id,category='全部',limit=70,hits=[]
 let parents=[],prev=[],next=[],filter='全部',expanded=false
 const rowLabels=r=>[...new Set([r.label,...(r.facets||[])].filter(Boolean))]
 const rowSearch=r=>clean([r.date,r.season,r.end,r.title,r.place,r.text,...rowLabels(r)].join(' '))
 const matchesLine=(r,keys)=>keys.every(k=>{
  if(rowSearch(r).includes(k))return true
  if(!r.end||!/^(?:18|19|20)\d{2}(?:\d\d){0,2}$/.test(k))return false
  // A year within a dated period also matches, without inventing a start or end for partial dates.
  const first=clean(r.date).slice(0,k.length),last=clean(r.end).slice(0,k.length)
  return first.length===k.length&&last.length===k.length&&first<=k&&k<=last
 })
 const renderLink=(t,label=t?.title)=>t?'<button class="inline '+(t.geo?'geo':t.kind==='人物'?'person':'topic')+'" '+(t.geo?'data-geo="'+esc(t.title)+'" title="在地图上定位 · '+esc(t.title)+'"':'data-id="'+esc(t.id)+'" title="阅读'+t.kind+' · '+esc(t.title)+'"')+'>'+(t.geo?'<svg viewBox="0 0 16 18" aria-hidden="true"><path d="M14 7C14 11 8 17 8 17S2 11 2 7a6 6 0 1 1 12 0Z"/><circle cx="8" cy="7" r="2"/></svg>':'')+esc(label)+'</button>':esc(label)
 const rich=(s,owner,atDate=owner.start||'')=>String(s||'').split(tokens).map((w,i)=>{
  if(!(i%2))return esc(w)
  let t=byText.get(w)
  if(w==='华中军区')t=byId.get(atDate>='1949'||/第四野战军|四野|1949年/.test(s)?'org.md-hz49':'org.md-huazhong')
  if(w==='李达'&&(/第二野战军|参谋长|金寨|晋冀鲁豫|刘邓大军/.test(s)||owner.title==='李达（上将）'))t=byText.get('李达（上将）')
  return !t||owner===t?esc(w):renderLink(t,w)
 }).join('').replaceAll('\n','<br>')
 const searchable=new Map(entries.map(e=>[e.id,clean([e.title,e.tags.join(' '),e.start,e.end,e.place,e.lead,e.before,e.after,e.sourceNote,e.rows.map(rowSearch).join(' ')].join(' '))]))
 const linkToPage=(m,extra={})=>{
  leave({atlas:'35',...m,...extra})
 }
 document.documentElement.lang='zh-CN'
 document.head.innerHTML='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+book.style+'</style>'
 document.body.className='reading'
 document.body.innerHTML=`<div class="frame"><button id="shadeIndex" aria-label="关闭检索" tabindex="-1"></button>
 <aside id="readerIndex"><header><span class="seal">史</span><div><h1>近代史百科</h1><span>中国近代史地图　1911 — 1951</span></div>
 <button id="smallPrev" aria-label="上一篇阅读记录">‹</button><button id="smallNext" aria-label="下一篇阅读记录">›</button><button id="closeIndex" aria-label="返回条目">×</button></header>
 <div class="finder"><label><span aria-hidden="true">⌕</span><input type="search" id="find" placeholder="中文、拼音或首字母" autocomplete="off" spellcheck="false" aria-label="检索百科"><kbd>/</kbd></label><div id="categories"></div></div>
 <div id="counter"></div><div id="matches" aria-label="检索结果"></div></aside>
 <main><nav><button id="backMap"><span>‹　</span>返回地图</button><button id="openIndex" aria-controls="readerIndex" aria-expanded="false" aria-label="打开百科检索">检索</button><button id="prev" aria-label="上一篇阅读记录" title="上一篇阅读记录">‹</button><button id="next" aria-label="下一篇阅读记录" title="下一篇阅读记录">›</button><span id="crumb"></span><span id="sent" role="status"></span><button id="correction"><span>我要</span>纠错</button><button id="showMap">在地图中查看</button><button id="closeEntry" type="button" hidden>×</button></nav>
 <div class="reading-desk"><div id="folds" aria-label="已折叠的条目" hidden></div><div id="scroll"><article></article></div></div></main></div>`
 const narrow=document.defaultView.matchMedia('(max-width:920px), (max-height:500px)')
 function showIndex(visible,focus=false){
  const drawer=visible&&narrow.matches
  q('.frame').classList.toggle('index-open',drawer)
  q('#openIndex').setAttribute('aria-expanded',drawer)
  q('main').inert=drawer
  if(visible&&focus){
   q('#find').focus({preventScroll:true})
   q('#find').select()
  }else if(focus)q('#openIndex').focus({preventScroll:true})
 }
 narrow.addEventListener('change',()=>showIndex(document.activeElement===q('#find')))
 function renderResults(keep=false){
  q('#categories').innerHTML=kinds.map(k=>'<button data-category="'+k+'" aria-pressed="'+(category===k)+'">'+k+'</button>').join('')
  const raw=q('#find').value.trim(),search=atlasQuery(raw)
  const keys=raw.split(/\s+/).map(clean).filter(Boolean)
  const rank=e=>keys.reduce((a,s)=>a+(clean(e.title)===s?300:clean(e.title).startsWith(s)?100:clean(e.title).includes(s)?65:e.tags.some(t=>clean(t)===s)?40:0),0)
  hits=entries.filter(e=>category==='全部'||category===e.kind)
  if(search.roman){
   // Resolve exact names in the text too. An entry's own title always precedes a passing reference.
   const subjects=[...byText.keys()].filter(s=>s.length>=2&&search.score(s)>=1000).map(s=>clean(s))
   const relevance=e=>{
    const name=search.score([e.title,e.alias])
    if(search.nameHit&&e.kind==='人物')return name>=1000?name:0
    return Math.max(name,search.score(e.place)*.32,search.score(e.tags)*.23,subjects.some(s=>searchable.get(e.id).includes(s))?25:0)
   }
   hits=hits.map(e=>[e,relevance(e)]).filter(v=>v[1]).sort((a,b)=>b[1]-a[1]).map(v=>v[0])
  }else if(keys.length){
   hits=hits.filter(e=>keys.every(s=>searchable.get(e.id).includes(s))).sort((a,b)=>rank(b)-rank(a))
  }else if(category==='全部')hits=[byId.get(id),...hits.filter(e=>e.id!==id)]
  q('#counter').textContent=(keys.length?'检索结果':'条目索引')+'　'+hits.length.toLocaleString('zh-CN')+' 条'
  const box=q('#matches'),top=keep?box.scrollTop:0
  box.innerHTML=hits.slice(0,limit).map(e=>'<button class="entry" data-id="'+esc(e.id)+'" aria-current="'+(id===e.id)+'"><i>'+badges[e.kind]+'</i><span><b>'+esc(e.title)+'</b><small>'+esc([e.kind,e.kind==='人物'?e.tags.find(t=>/^(元帅|上将|大将|中将)$/.test(t))||e.subtitle.split('  ·  ')[0]:'',parts(e.start)+(e.end&&parts(e.end)!==parts(e.start)?' — '+parts(e.end):'')].filter(Boolean).join(' · '))+'</small></span></button>').join('')+(hits.length>limit?'<button id="more">继续显示</button>':!hits.length?'<p class="no">没有匹配条目。可缩短关键词或切换到“全部”。</p>':'')
  box.scrollTop=top
 }
 // Reading history is separate from the visible chain. Only links inside the article fold a parent.
 const articleLinks=()=>[...document.querySelectorAll('article [data-id]')]
 const snapshot=origin=>{
  const box=q('#scroll')
  return {id,top:box.scrollTop,filter,expanded,term:q('#lineSearch')?.value||'',
   origin:origin?articleLinks().indexOf(origin):-1,
   position:origin?origin.getBoundingClientRect().top-box.getBoundingClientRect().top:0,
   query:q('#find').value,category,limit,listTop:q('#matches').scrollTop}
 }
 function saveHistory(list,origin){
  const page=snapshot(origin)
  list.push({page,parents})
  if(list.length>70)list.shift()
  return page
 }
 function open(target,origin=null){
  showIndex(false)
  if(!byId.has(target)||target===id)return
  if(origin){
   const at=parents.findIndex(p=>p.id===target)
   if(at!==-1){unfold(at);return}
  }
  const parent=saveHistory(prev,origin)
  next=[]
  parents=origin?[...parents,parent]:[]
  read(target)
 }
 function unfold(at){
  const page=parents[at]
  if(!page)return
  saveHistory(next)
  parents=parents.slice(0,at)
  const earlier=prev.findLastIndex(v=>v.page===page)
  if(earlier>=0)prev.length=earlier
  else prev=[]
  read(page.id,page)
 }
 function visit(list){
  const record=list.pop()
  if(!record)return
  showIndex(false)
  saveHistory(list===prev?next:prev)
  parents=record.parents
  read(record.page.id,record.page)
 }
 function renderFolds(){
  const rail=q('#folds'),last=parents.at(-1),exit=q('#closeEntry')
  q('#smallPrev').disabled=q('#prev').disabled=!prev.length
  q('#smallNext').disabled=q('#next').disabled=!next.length
  rail.hidden=exit.hidden=!last
  rail.innerHTML=parents.map(({id:key},i)=>{
   const title=esc(byId.get(key).title)
   return '<div class="fold-tab"><button data-unfold="'+i+'" aria-label="展开'+title+'" title="继续阅读'+title+'"><span>'+title+'</span></button><button data-drop="'+i+'" aria-label="关闭折叠的'+title+'" title="关闭折叠的'+title+'">×</button></div>'
  }).join('')
  if(last){
   exit.title='关闭本页，返回'+byId.get(last.id).title+'（Esc）'
   exit.setAttribute('aria-label',exit.title)
   rail.scrollTop=rail.scrollHeight
  }
 }
 function drop(at){
  const removed=parents[at]
  if(!removed)return
  const prune=a=>a.filter(p=>p!==removed)
  const kept=stack=>stack.filter(h=>h.page!==removed).map(h=>({page:h.page,parents:prune(h.parents)}))
  parents=prune(parents);prev=kept(prev);next=kept(next)
  renderFolds()
 }
 function restore(page){
  const box=q('#scroll')
  box.scrollTop=page?.top||0
  if(page?.origin>=0){
   const link=articleLinks()[page.origin]
   if(link){
    // Preserve the clicked line even if the user resized the reading pane in the meantime.
    const toc=q('#toc')
    const obscured=!link.closest('.hero')&&document.defaultView.getComputedStyle(toc).position==='sticky'
    const target=Math.max(obscured?toc.offsetHeight:0,Math.min(page.position,box.clientHeight-link.offsetHeight-6))
    box.scrollTop+=link.getBoundingClientRect().top-box.getBoundingClientRect().top-target
    link.focus({preventScroll:true})
    link.classList.add('resume-point')
    return
   }
  }
  q('h2').focus({preventScroll:true})
 }
 const common=['生平','任职','贡献与事迹','活动与影响','著作','授衔','史事','关联','分期','境外','纪事','活动']
 const hints={
  '生平':'出生、求学、家庭经历和主轴外的生平补叙。',
  '任职':'按资料记载的时间列出职务和任免。分期起止日表示资料覆盖期，未必是实际任期。',
  '贡献与事迹':'人物参与、推动或主持的主要工作，同一条目可能同时收在其他分类下。',
  '活动与影响':'按时间查看重要行动、倡议和影响。',
  '著作':'著述、报告和讲话的时间按原资料记载，写作、发表和出版可能在不同日期。',
  '分期':'按材料涵盖的时段列出职务、隶属或活动地区，地点精度见地图档案。',
  '关联':'人物与该事件有关，不能据此认定本人在场。',
  '史事':'点击“阅读条目”查看史事经过和相关人物。',
  '境外':'境外学习、工作、访问与其他行程。地点以当期资料为准。',
  '授衔':'军衔与当时所任职务分别记录。',
  '纪事':'按日期查阅个人经历和活动记录。',
  '活动':'部队或组织的行动与本人相关，个人位置仍以当日资料为准。',
  '指挥':'按时间查阅指挥行动。指挥机关驻地与前线位置可能不同。',
  '会议':'查阅与本人有关的会议，出席人员和议程见各条资料。',
  '会见':'查阅与其他人物的会见记录。点击姓名可阅读对方条目。',
  '会师':'查看会合时间和地点。先头部队与主力到达的日期可能不同。',
  '行军':'按资料时段查看行军和转移记录。',
  '关联人物':'点击人名阅读人物条目。'
 }
 function toolbar(e,labels){
  if(!e.rows.length||(!labels.length&&e.rows.length<12))return ''
  const chips=labels.length?'<div class="row-filters" aria-label="年表分类">'+['全部',...labels].map((t,i)=>
   '<button data-label="'+esc(t)+'" aria-label="'+esc(t)+'"'+(i>6?' class="minor"':'')+'>'+esc(t)+'<small></small></button>').join('')+
   (labels.length>6?'<button id="extraLabels" aria-expanded="false"></button>':'')+'</div>':''
  return chips+'<div class="filter-caption"><output id="lineCount"></output><span id="lineHint"></span></div>'
 }
 function filterRows(e){
  const labels=document.querySelectorAll('[data-label]'),more=q('#extraLabels')
  const raw=(q('#lineSearch')?.value||'').trim(),search=atlasQuery(raw)
  const keys=raw.split(/\s+/).map(clean).filter(Boolean)
  const subjects=search.roman?[...byText.keys()].filter(s=>s.length>=2&&search.score(s)>=1000):[]
  let shown=0
  const counts=new Map()
  for(const [i,r] of document.querySelectorAll('.step').entries()){
   const item=e.rows[i],tags=rowLabels(item)
   const match=!keys.length||(search.roman?[item.title,item.place,item.text,...tags].some(search.has)||subjects.some(s=>item.text.includes(s)):matchesLine(item,keys))
   if(match)for(const tag of ['全部',...tags])counts.set(tag,1+(counts.get(tag)||0))
   r.hidden=!match||(filter!=='全部'&&!tags.includes(filter))
   if(!r.hidden)shown++
  }
  for(const b of labels){
   const t=b.dataset.label
   b.setAttribute('aria-pressed',t===filter)
   b.disabled=t!==filter&&!counts.get(t)
   b.querySelector('small').textContent=counts.get(t)||0
   b.hidden=b.classList.contains('minor')&&!expanded&&t!==filter
  }
  if(more){
   const n=[...labels].filter(t=>t.hidden).length
   more.hidden=!expanded&&!n
   more.setAttribute('aria-expanded',expanded)
   more.textContent=expanded?'收起 ▴':'更多 '+n+' ▾'
  }
  if(q('#lineCount')){
   q('#lineCount').textContent=(filter==='全部'?'共 ':filter+'　')+shown+' 条'
   q('#lineHint').textContent=e.kind==='人物'?(hints[filter]||'分期按资料覆盖时间列出。关联史事不代表本人在场。'):''
  }
  if(q('#emptyLines'))q('#emptyLines').hidden=shown!==0
 }
 function read(target,page=null){
  const e=byId.get(target)
  if(!e)return
  id=e.id;filter=page?.filter||'全部';expanded=page?.expanded||false
  document.title=e.title+' · 近代史百科'
  renderFolds()
  q('#crumb').textContent='百科　/　'+e.kind+'　/　'+e.title
  q('#showMap').innerHTML=e.kind==='人物'?'<span>打开</span>地图档案':'<span>在</span>地图<span>中</span>查看'
  const sourceKeys=[...new Map(e.src.map(k=>[sources[k][1],k])).values()]
  function note(keys){
   const nums=[...new Set((keys||[]).map(k=>sourceKeys.findIndex(j=>sources[j][1]===sources[k]?.[1])+1).filter(Boolean))]
   return nums.slice(0,3).map(n=>'<button class="cite" data-ref="'+n+'" title="查看第 '+n+' 项出处">['+n+']</button>').join('')+(nums.length>3?'<button data-to="sources" class="cite">等'+nums.length+'项</button>':'')
  }
  const s=(key,title,body)=>body?'<section id="'+key+'"><h3>'+esc(title)+(key==='path'&&e.rows.length>=12?'<input id="lineSearch" type="search" aria-label="年表内检索" placeholder="查本条年表中的日期或文字">':'')+'</h3>'+body+'</section>':''
  const para=(v,src)=>v?'<p>'+rich(v,e)+note(src)+'</p>':''
  const adjacent=(key,title)=>{
   const t=byId.get(e[key]);if(!t)return ''
   return '<div class="neighbor"><span>'+title+'　'+when(t.start)+'</span>'+renderLink(t)+'<p>'+rich(t.lead,t)+'</p></div>'
  }
  const portrait=images[e.route[1]]
  const person=e.kind==='人物',timeline=person?'生平、任职与贡献':e.kind==='部队'||e.kind==='势力'?'沿革与组成':e.kind==='地域'?'各期范围':'经过与节点'
  const groups=new Set(e.rows.flatMap(rowLabels))
  const groupLabels=[...new Set([...common.filter(t=>groups.has(t)),...groups])]
  const linkGroups=kinds.slice(1).map(k=>[k,e.links.map(t=>byId.get(t)).filter(t=>t?.kind===k)]).filter(t=>t[1].length)
  const sections=[
   s('before',person?'早年经历':e.kind==='势力'?'组织与隶属':'背景与起因',para(e.before)),
   s('context',e.theme||'时代背景',para(e.context,e.contextSrc)),
   s('path',timeline,e.rows.length?toolbar(e,groupLabels)+
    '<div class="path">'+e.rows.map((r,i)=>{
     const go=r.date>='1911-01-01'&&r.date<='1951-12-31'&&r.date.length===10
     const other=byId.get(r.id)
     const tags=rowLabels(r)
     return '<div class="step" data-line="'+esc(r.label)+'" data-facets="'+esc(tags.join(' '))+'"><div class="date">'+(go?'<button data-date="'+r.date+'" title="在地图上查看这个时间">'+when(r.date)+' ↗</button>':when(r.date)+esc(r.season))+(r.end&&r.end!==r.date?'<small>至 '+when(r.end)+'</small>':'')+'</div><div><div class="row-top">'+tags.map((t,j)=>'<span'+(j?' class="also"':'')+'>'+esc(t)+'</span>').join('')+(r.place?(places[r.place]&&!familiarPlaces.has(r.place)?renderLink({geo:true,title:r.place}):esc(r.place)):'')+(other&&other!==e?renderLink(other,'阅读条目 ›'):'')+'</div><p>'+(r.title?'<strong>'+esc(r.title)+'</strong>　':'')+rich(r.text,e,r.date)+note(r.src)+'</p></div></div>'
    }).join('')+'</div><p id="emptyLines" hidden>没有匹配的记录。<button id="clearLines">查看全部记录</button></p>':''),
   s('after',e.areaDetail?'形成与演变':person?'后续生平':'结果与影响',para(e.result)+((e.after!==e.result)?para(e.after):'')),
   s('judgment',e.verdict?'官方文件与定性':'史料评述',para(e.sourceNote,e.noteSrc)),
   s('chain','同一线索的前后记录',adjacent('previous','此前')+adjacent('next','后来')),
   s('related','相关条目',linkGroups.map(([k,items])=>'<div class="rel"><b>'+k+'</b><div>'+items.map(t=>renderLink(t)).join('')+'</div></div>').join('')),
   s('sources','出处与考证','<p class="scope">文中为资料摘编。'+(!e.verdict?'未单列正式定性时，简介和相邻事件不代表正式结论。':'正式定性按所列文件概述，详见原文。')+'外部原文需要联网。</p>'+
    (e.variants||[]).map(v=>'<p>另有资料记'+(v.field==='birth'?'生于':'卒于')+esc(v.date)+note(v.src)+'</p>').join('')+
    sourceKeys.map((k,i)=>'<a class="source" id="ref'+(i+1)+'" href="'+esc(sources[k][1])+'" rel="noopener noreferrer" target="_blank"><span>['+(i+1)+']</span><b>'+esc(sources[k][0])+'</b><i>↗</i></a>').join('')+(portrait?'<a class="source" href="'+esc(portrait.url)+'" target="_blank" rel="noopener noreferrer">肖像　'+esc(portrait.credit)+' ↗</a>':''))
  ].join('')
  const short={before:'背景',context:'时代',path:person?'年表':'经过',after:'影响',judgment:'资料',chain:'前后',related:'相关',sources:'出处'}
  const toc=[...sections.matchAll(/<section id="(\w+)"><h3>([^<]+)/g)].map(t=>'<button data-to="'+t[1]+'" aria-label="'+t[2]+'"><span>'+t[2]+'</span><b>'+short[t[1]]+'</b></button>').join('')
  q('article').innerHTML='<div class="hero">'+(portrait?'<img alt="" src="'+portrait.uri+'" style="object-position:'+esc(portrait.position)+'">':'')+'<div class="meta"><span>'+e.kind+'</span>　'+esc(person?(when(e.start)||'生年未详')+' — '+(when(e.end)||'卒年未详'):dates(e))+(e.place?'　'+(places[e.place]?renderLink({geo:true,title:e.place}):esc(e.place)):'')+'</div><h2>'+esc(e.title)+'</h2>'+(e.subtitle?'<div class="sub">'+esc(e.subtitle)+'</div>':'')+'<p class="lead">'+rich(e.lead,e)+note(e.leadSrc||e.src.slice(0,1))+'</p></div><div id="toc">'+toc+'</div>'+sections+'<button class="totop" data-to="scroll">回到篇首 ↑</button>'
  q('h2').tabIndex=-1
  if(q('#lineSearch')){
   q('#lineSearch').value=page?.term||''
   q('#lineSearch').oninput=()=>filterRows(e)
  }
  filterRows(e)
  if(page){
   q('#find').value=page.query
   category=page.category;limit=page.limit
  }
  renderResults(true)
  if(page)q('#matches').scrollTop=page.listTop
  restore(page)
 }
 function goto(k){
  if(k==='scroll'){q('#scroll').scrollTop=0;return}
  const el=document.getElementById(k)
  if(!el)return
  const toc=q('#toc'),sticky=document.defaultView.getComputedStyle(toc).position==='sticky'
  q('#scroll').scrollTop+=el.getBoundingClientRect().top-q('#scroll').getBoundingClientRect().top-(sticky?toc.offsetHeight:0)-14
  if(k.startsWith('ref')){el.focus({preventScroll:true});el.classList.add('notice');setTimeout(()=>el.classList.remove('notice'),1800)}
 }
 document.addEventListener('click',ev=>{
  const b=ev.target.closest('button')
  if(!b)return
  const {id:target,geo,category:cat,to,ref,label,date,unfold:parent,drop:remove}=b.dataset
  if(b.id==='correction')return reportIssue(byId.get(id).title,byId.get(id).start)
  if(b.id==='openIndex')return showIndex(true,true)
  if(b.id==='closeIndex'||b.id==='shadeIndex')return showIndex(false,true)
  if(b.id==='backMap')leave()
  else if(cat){category=cat;limit=70;renderResults()}
  else if(b.id==='closeEntry')unfold(parents.length-1)
  else if(parent!==undefined)unfold(+parent)
  else if(remove!==undefined)drop(+remove)
  else if(target)open(target,b.closest('article')?b:null)
  else if(geo)linkToPage({id,place:geo})
  else if(date)linkToPage({id,date})
  else if(to||ref)goto(to||'ref'+ref)
  else if(label||b.id==='extraLabels'||b.id==='clearLines'){
   if(b.id==='extraLabels')expanded=!expanded
   else if(b.id==='clearLines'){filter='全部';q('#lineSearch').value=''}
   else filter=label
   filterRows(byId.get(id))
   if(b.id==='clearLines')goto('path')
  }else if(b.id==='showMap')linkToPage({id})
  else if(b.id==='more'){limit+=100;renderResults(true)}
  else if(['prev','next','smallPrev','smallNext'].includes(b.id))visit(b.id.toLowerCase().endsWith('prev')?prev:next)
 })
 q('#find').oninput=()=>{limit=70;renderResults()}
 document.addEventListener('keydown',ev=>{
  if(ev.isComposing)return
  if(ev.key==='Escape'){
   ev.preventDefault()
   if(q('.index-open')){showIndex(false,true);return}
   if(!ev.repeat){if(parents.length)unfold(parents.length-1);else leave()}
   return
  }
  if((ev.key==='/'&&!ev.target.matches('input'))||((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k')){ev.preventDefault();showIndex(true,true)}
  if(ev.key==='Enter'&&ev.target===q('#find')&&hits[0])open(hits[0].id)
 })
 read(id)
 return target=>{
  if(!byId.has(target))return
  showIndex(false)
  parents=[];prev=[];next=[]
  if(target!==id)read(target)
  else renderFolds()
 }
}

const bookData={entries:atlasIndex,loadEntries:atlasRead,style:"*{box-sizing:border-box}\n:root{--ink:#233634;--jade:#156659;--muted:#6c7772;--paper:#faf9f4;--line:#d8dcd2;--red:#9e3c2e;--serif:\"Source Han Serif SC\",\"Noto Serif SC\",\"Songti SC\",\"SimSun\",serif}\nbody{margin:0;color:var(--ink);background:var(--paper);font:15px/1.6 \"Microsoft YaHei UI\",\"PingFang SC\",sans-serif}\nbutton,input{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0;text-align:inherit}button:disabled{opacity:.25;cursor:default}input{min-width:0;width:100%;outline:none;cursor:text}button:focus-visible,a:focus-visible{outline:2px solid #ca8d47;outline-offset:2px}\n[hidden]{display:none!important}.frame{display:grid;grid-template-columns:clamp(285px,23vw,365px) minmax(0,1fr);height:100dvh;overflow:hidden}\naside,main{display:flex;min-width:0;min-height:0;flex-direction:column}aside{background:#122b2c;color:#f7f1e4}\nheader{display:flex;align-items:center;gap:15px;padding:26px 22px 22px}h1{font:700 26px/1.3 var(--serif);margin:0 0 3px;letter-spacing:.1em}header div span{font-size:12px;color:#b3c5bb}\n.seal{background:#aa3f30;font:700 30px/47px var(--serif);border-radius:6px;height:47px;width:45px;text-align:center;color:#fff5e7;box-shadow:inset 0 0 0 3px #aa3f30,inset 0 0 0 4px #f3c4a680}\n.finder{padding:0 18px}.finder label{border-radius:7px;background:#203b3b;border:1px solid #ffffff2d;display:flex;align-items:center;gap:8px;padding:3px 10px}.finder label:focus-within{border-color:#e6bc82}.finder label span{font-size:22px}.finder input{font-size:14px}.finder input::placeholder,kbd{color:#b6c6bf}kbd{border:1px solid #ffffff35;border-radius:4px;padding:0 6px;font-size:12px}\n#categories{display:flex;gap:4px;flex-wrap:wrap;margin-top:15px}#categories button,.row-filters button{font-size:13px;padding:3px 8px;border-radius:4px}\n#categories button{color:#c2d2c9}#categories button[aria-pressed=true]{color:#172f2e;background:#eacc99}#categories button:hover{box-shadow:inset 0 0 0 1px #eacc99}\n#counter{font-size:12px;color:#93ada5;letter-spacing:1.5px;margin:20px 20px 7px}\n#matches,#scroll{min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:#80938b66 transparent}\n.entry{display:flex;gap:13px;align-items:center;width:100%;padding:12px 16px;border-left:4px solid transparent;border-bottom:1px solid #ffffff0e}\n.entry i{width:29px;height:29px;flex:none;border:1px solid #ffffff2b;color:#c7b799;border-radius:50%;font:15px/27px var(--serif);text-align:center}.entry b{font-weight:500;line-height:1.45;display:block}.entry small{display:block;font-size:12px;color:#a5bcb3;margin-top:3px}\n.entry:hover{background:#203a39}.entry[aria-current=true]{border-left-color:#dfb16e;background:#2c4744;color:#ffe8bc}\n.no,#more{color:#dfc59e;padding:20px}nav{height:62px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:10px;padding:0 3vw;flex:none}\nnav button{font-size:24px;line-height:30px;width:32px;text-align:center;border:1px solid var(--line);border-radius:6px}nav button:enabled:hover{border-color:var(--jade)}\n#crumb{margin-left:10px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#4b635e;font-size:14px}\n#sent{color:var(--jade);font-size:13px;margin-left:auto}#showMap{background:#1e554f;border:0;width:auto;color:#fff;padding:3px 15px;font-size:14px;white-space:nowrap}#showMap:hover{background:#0c3d39}\n#scroll{flex:1}article{max-width:960px;margin:0 auto;padding:43px clamp(32px,5vw,68px) 80px}\n.meta{color:var(--muted);font-size:14px;font-variant-numeric:tabular-nums}.meta span{color:var(--red);padding:3px 7px;background:#f4e4d9;border:1px solid #dbb4a1;border-radius:4px}\n.hero img{float:right;width:97px;height:122px;object-fit:cover;border-radius:3px;margin:0 0 20px 30px;box-shadow:0 0 0 5px var(--paper),0 0 0 6px #cfc8b6}\n.hero h2:focus{outline:none}\n#toc b{display:none;font-weight:500}\nh2,h3{font-family:var(--serif)}h2{font-size:clamp(32px,2.9vw,49px);line-height:1.35;margin:14px 0 8px;letter-spacing:.05em}.sub{font-size:14px;color:#795d34}p{line-height:1.95;white-space:pre-line;margin:10px 0 0;overflow-wrap:anywhere}.lead{font-size:17px;line-height:2;color:#324843;margin:19px 0 24px}\n#toc{clear:both;display:flex;flex-wrap:wrap;gap:8px 23px;position:sticky;top:0;z-index:2;border-block:1px solid #cdd6cb;background:#faf9f4f5;backdrop-filter:blur(12px);padding:12px 1px;color:var(--jade);font-size:14px}\n#toc button:hover,.date button:hover,.totop:hover{color:var(--red)}h3{position:relative;font-size:23px;margin:34px 0 16px;padding-left:15px}h3:before{content:\"\";position:absolute;left:0;top:7px;bottom:7px;width:4px;background:#ab4937}\n.inline{display:inline;color:#2c5b92;line-height:inherit;text-underline-offset:4px;text-decoration:underline;text-decoration-color:#7996bd80}.inline.person{color:#855914;text-decoration:underline solid #b69860}.inline.geo{color:#09685f;text-decoration:underline dashed #478d80}.geo svg{fill:none;stroke:currentColor;stroke-width:1.5;width:.94em;height:1.08em;vertical-align:-2px;margin:0 2px}.inline:hover{background:#eae1cc;color:#922c1f}\n.cite{color:#7d7664;font:11px/1 Arial;vertical-align:super;margin-left:4px}.cite:hover{color:var(--red)}.scope{font-size:13px;color:var(--muted);margin-bottom:15px}\n.row-filters{display:flex;flex-wrap:wrap;gap:6px}.row-filters button{background:#e8eae1}.row-filters button[aria-pressed=true]{color:white;background:#286257}\n.step{display:grid;grid-template-columns:120px 1fr;gap:18px;padding:17px 0;border-bottom:1px solid #e1e4db}.step p{margin:4px 0 0}.date{font-variant-numeric:tabular-nums;font-size:14px;color:#32564d;font-weight:600}.date small{display:block;font-size:12px;color:#718179;font-weight:400}.row-top{display:flex;gap:10px;align-items:center;font-size:13px}.row-top span{background:#ebece3;color:#495a52;border-radius:3px;padding:1px 6px}\n.neighbor{border-left:2px solid #b7c8bb;padding:6px 0 8px 16px;margin:14px 0}.neighbor span{font-size:13px;color:var(--muted);margin-right:20px}.neighbor p{margin-top:4px}\n.rel{display:flex;gap:20px;padding:10px 0;border-bottom:1px solid var(--line)}.rel b{font-size:13px;color:#697b75;flex:none}.rel div{display:flex;flex-wrap:wrap;gap:7px 16px;font-size:14px}\n.source{display:flex;gap:12px;padding:10px 5px;color:#32564d;text-decoration:none;border-bottom:1px solid var(--line);font-size:14px}.source b{font-weight:400}.source span{font-variant-numeric:tabular-nums;color:#8b7048}.source i{margin-left:auto}.source:hover,.notice{background:#eee5d0}.totop{margin-top:40px;font-size:14px;color:#25675d}\n.highlight{display:grid;grid-template-columns:120px 1fr;gap:18px;margin:0;padding:15px 0;border-bottom:1px solid var(--line)}.highlight b{color:var(--jade);font-size:14px;font-weight:500}.highlight p{margin:3px 0 0}.highlight strong{font-size:16px}.highlight b button:hover{color:var(--red)}\n.inline.geo svg{display:none}\n#backMap{width:auto;white-space:nowrap;padding:0 12px;color:#892f25;font-weight:700;border:1px solid #b89176} #backMap:hover{background:#f4e7d8}.step p strong{color:#8e3825} .step[data-line=\"著作\"],.step[data-line=\"贡献与事迹\"]{background:#ae704913}\n#correction{width:auto;white-space:nowrap;font-size:13px;padding:0 12px}\r\n.reading-desk{flex:1;display:flex;min-height:0;min-width:0}\n#scroll{min-width:0;overflow-anchor:none;scrollbar-gutter:stable}\n#folds{flex:0 0 47px;display:flex;flex-direction:column;gap:8px;padding:14px 4px 16px 0;background:#eeeee6;border-right:1px solid var(--line);overflow-y:auto;scrollbar-width:thin;scrollbar-color:#748c8277 transparent}\n.fold-tab{flex:none;align-self:flex-start;display:grid;justify-items:center;width:37px;background:#fdfcf8;color:#3b5550;border:1px solid #ced7cc;border-left:0;border-radius:0 7px 7px 0}\n.fold-tab:last-child{background:#21554f;color:#fff8e7;border-color:#21554f}\n.fold-tab button{width:100%;display:grid;place-items:center}\n.fold-tab button[data-unfold]{font-size:14px;padding:11px 0 7px;line-height:22px}\n.fold-tab span{writing-mode:vertical-rl;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;max-height:9.5em;letter-spacing:1px}\n.fold-tab button[data-drop]{height:27px;font:19px/1 sans-serif;opacity:.78;border-top:1px solid #80968c40}\n.fold-tab button:hover{background:#c5a05c33;opacity:1}\n.fold-tab button:focus-visible{outline-offset:-2px}\n#closeEntry{color:#8d3d30;font:21px/30px Arial}\n#closeEntry:hover{background:#f4e7d8;border-color:#b89176}\n.resume-point{border-radius:3px;animation:resume-link 3s ease-out}\n@keyframes resume-link{0%,40%{background:#efd797;box-shadow:0 0 0 3px #efd797}100%{background:transparent;box-shadow:none}}\n@media(prefers-reduced-motion:reduce){.resume-point{animation:none;background:#f6e8c5}}\n#backMap{font-size:14px}\nnav button{flex-shrink:0}\narticle{padding-top:32px}\n#path h3{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px}\n#lineSearch{flex:0 1 235px;width:235px;border:1px solid #c6d1c7;border-radius:5px;background:#ffffff80;color:var(--ink);padding:6px 9px;font:13px/1.45 \"Microsoft YaHei UI\",sans-serif}\n#lineSearch:focus{border-color:var(--jade);box-shadow:0 0 0 2px #15665918}\n.row-filters{gap:5px;align-items:center}\n.row-filters button{display:flex;gap:5px;align-items:baseline;border:1px solid transparent;line-height:1.5;background:#e8ede6;color:#27483f;padding:3px 7px}\n.row-filters small{font:12px/1.4 Arial;opacity:.83}\n.row-filters button:hover{border-color:#3c6a5880}\n.row-filters #extraLabels{color:var(--jade);background:transparent}\n.filter-caption{display:flex;gap:15px;margin:10px 0 0;align-items:baseline;color:#67756b;font-size:12.5px;border-bottom:1px solid var(--line);padding:0 0 10px}\n#lineCount{font-weight:600;color:#365951;white-space:nowrap}\n#emptyLines{color:#67756b;padding:20px 0;text-align:center}\n#clearLines{color:var(--jade);text-decoration:underline;text-underline-offset:4px}\n.step{gap:12px;padding:14px 0}\n.step[data-line=\"著作\"],.step[data-line=\"贡献与事迹\"]{background:linear-gradient(to right,#ae704911,transparent)}\n.row-top{gap:8px;flex-wrap:wrap}\n.row-top .also,.step[data-line=\"任职\"] .row-top span{color:#22554e;background:#dcece5}\n#toc{gap:5px 18px}\n@media(max-width:1200px){nav{padding:0 18px;gap:7px}#crumb{margin-left:2px}article{padding-inline:30px}#toc{gap:4px 13px}}\n@media(max-width:1000px){.frame{grid-template-columns:252px minmax(0,1fr)}.step{grid-template-columns:103px 1fr;gap:12px}#showMap,#backMap,#correction{padding-inline:7px}article{padding-inline:20px}#folds{flex-basis:42px}}\n#openIndex,#closeIndex,#smallPrev,#smallNext,#shadeIndex{display:none}\nhtml{-webkit-text-size-adjust:100%;text-size-adjust:100%}\nbody{overflow:hidden}\n.frame{height:100vh;height:100dvh}\n#scroll,#matches,#folds{overscroll-behavior:contain}\n.step>*{min-width:0}\n.source b,.rel div,.entry b,.hero h2,.meta,.sub{overflow-wrap:anywhere}\n@media(pointer:coarse){\n button,a{touch-action:manipulation}\n nav button,#categories button,.row-filters button,.date button,.fold-tab button[data-drop]{min-height:36px}\n #toc button,.rel button,.row-top button{min-height:32px}\n .rel div{gap:4px 16px}\n .cite{font-size:12px;padding:5px 3px}\n #lineSearch,.finder input{font-size:16px}\n kbd{display:none}\n}\n/* Keep the current article visible on narrow screens. The index slides over it without resizing it. */\n@media(max-width:920px),(max-height:500px){\n .frame{display:flex;position:relative}\n main{flex:1}\n #openIndex,#closeIndex,.index-open #shadeIndex{display:block}\n #readerIndex{display:none;position:absolute;inset:0 auto 0 0;width:min(100%,390px);z-index:5;box-shadow:0 0 20px #0002;padding-top:env(safe-area-inset-top);padding-left:env(safe-area-inset-left)}\n .index-open #readerIndex{display:flex}\n #shadeIndex{position:absolute;inset:0;background:#102a2ac4;z-index:4}\n header{padding:16px 14px 14px;gap:10px}\n header h1{font-size:22px}\n header button{flex:none;border:1px solid #eff6e435;border-radius:5px;height:38px;width:36px;font:24px/1 Arial;text-align:center}\n header #closeIndex{margin-left:auto}\n #openIndex{width:auto;font-size:14px;line-height:1.45;padding:5px 12px;color:var(--jade)}\n nav{min-height:52px;height:auto;padding:6px 10px;gap:6px;padding-top:calc(6px + env(safe-area-inset-top));padding-inline-start:calc(10px + env(safe-area-inset-left));padding-inline-end:calc(10px + env(safe-area-inset-right))}\n nav button{min-height:38px;min-width:36px}\n #backMap{font-size:14px}\n #folds{flex-basis:42px;padding:9px 0 18px;gap:7px}\n .fold-tab{width:38px}\n .fold-tab button[data-drop]{height:35px}\n .fold-tab span{max-height:6.5em}\n .reading-desk{padding-inline:env(safe-area-inset-left) env(safe-area-inset-right)}\n article{padding:20px clamp(16px,4vw,30px) calc(48px + env(safe-area-inset-bottom))}\n #scroll{scrollbar-gutter:auto}\n #matches{padding-bottom:env(safe-area-inset-bottom)}\n .hero img{width:72px;height:90px;margin:3px 5px 12px 16px}\n h2{font-size:30px;margin:8px 0 6px}\n h3{font-size:21px;margin:24px 0 10px}\n .lead{font-size:16px;line-height:1.85;margin:12px 0 18px}\n #toc{flex-wrap:wrap;gap:0 16px;font-size:14px;padding:3px 0}\n #toc button{flex:none;white-space:nowrap;min-height:34px}\n #lineSearch{padding:7px 8px;font-size:15px}\n .row-filters button{min-height:35px;gap:5px;padding:4px 9px}\n .step{grid-template-columns:106px minmax(0,1fr)}\n}\n@media(max-width:610px){\n #toc button span{display:none}\n #toc button b{display:block}\n #toc button{min-width:38px;text-align:center}\n #toc{gap:0 10px}\n #prev,#next,#crumb,#backMap span,#correction span,#showMap span{display:none}\n #smallPrev,#smallNext{display:block}\n header #smallPrev{margin-left:auto}\n header #closeIndex{margin-left:0}\n header .seal{display:none}\n .finder{padding-inline:13px}\n #categories{margin-top:10px;gap:2px}\n #categories button{padding:5px 8px;font-size:14px;min-height:35px}\n #counter{margin:9px 16px 4px}\n .finder input,#lineSearch{font-size:16px}\n .hero img{width:57px;height:71px;margin:3px 5px 8px 12px}\n .meta,.sub{font-size:13px}\n .meta span{padding:2px 5px}\n h2{font-size:27px;letter-spacing:.03em}\n h3{font-size:20px;margin-top:18px;padding-left:11px}\n #path h3{display:block}\n #path h3:before{height:20px;top:6px}\n #lineSearch{display:block;width:calc(100% + 11px);margin:9px 0 0 -11px;padding:7px 9px}\n .row-filters{gap:6px 5px}\n .row-filters button{padding:4px 7px}\n .step{display:block;padding:12px 0}\n .date,.row-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 7px}\n .date{margin-bottom:5px}\n .date button{min-height:29px}\n .row-top button{min-height:30px}\n .rel{gap:10px}\n .rel div{gap:6px 13px}\n .source{gap:7px}\n .scope{font-size:13px}\n .filter-caption{display:block;font-size:13px;margin-top:8px}\n #lineCount{margin-right:9px}\n #openIndex,#showMap,#correction,#backMap{padding-inline:9px;font-size:14px}\n}\n@media(max-width:360px){\n nav{padding-inline:5px;gap:4px}\n #openIndex,#showMap,#correction,#backMap{padding-inline:6px;font-size:13px}\n article{padding-inline:12px}\n header h1{font-size:20px}\n header div span{font-size:11px}\n header{padding-inline:10px;gap:6px}\n .meta{font-size:12px}\n}\n@media(max-height:500px){\n header{padding:6px 12px;gap:8px}\n header .seal,header div span,kbd{display:none}\n header h1{font-size:19px;margin:0}\n #categories{flex-wrap:nowrap;overflow:auto;gap:2px;scrollbar-width:thin;margin-top:5px}\n #categories button{flex:none;padding-inline:7px;min-height:33px}\n #counter{margin:5px 14px 2px}\n .finder{padding-inline:12px}\n .entry{padding-block:9px}\n nav{min-height:44px;padding-block:4px}\n #toc{position:static}\n}\n",images:db.images,sources:db.sources,places:db.places};
// Framework-free data access. A period or a campaign is a filter, never an entity lifetime.
function createAtlas(data){
 if(data.schemaVersion!==1)throw new Error('Incompatible historical data version')
 const {people,armies,units,places,activities,long,days,sources}=data
 const milestones=data.milestones||[],episodes=data.episodes||[],groups=data.groups||[],byPerson=new Map()
 const ids=new Map([...people,...armies,...units].map(o=>[o.id,o]))
 const names=xs=>new Map(xs.map(o=>[o.name,o]))
 const persons=names(people),formations=names(armies),detachments=names(units)
 const byDate=(a,b)=>a.date.localeCompare(b.date)
 const contains=(x,d)=>(!x.start||x.start<=d)&&(!x.end||x.end>=d)
 const validDate=d=>{
  if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Number.isFinite(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d)throw new RangeError('Invalid ISO date '+d)
 }
 const num=d=>Date.parse(d)/86400000
 const checkPhase=phase=>{
  if(!Number.isFinite(phase)||phase<0||phase>=1)throw new RangeError('Fractional day must be in [0,1)')
 }
 const itinerary=new Map(),byUnit=new Map(),byId=new Map(),personal=new Map()
 for(const t of [...data.surfaces||[],...data.strongholds||[],...data.periods||[],...data.operations||[],...(data.operations||[]).flatMap(b=>b.phases),...data.territories||[],...data.overseas||[],...data.encounters||[],...data.zones?.areas||[],...data.zones?.fronts||[],...episodes,...groups,...milestones,...activities,...long,...days.flatMap(d=>d.events),...Object.values(data.tactics||{}).flat()])byId.set(t.id,t)
 for(const a of armies){
  byUnit.set(a.name,activities.filter(e=>e.unitId===a.id).sort((a,b)=>a.start.localeCompare(b.start)))
  const stops=a.waypoints||[]
  itinerary.set(a.name,stops.map((e,i)=>{
   const prior=stops[i-1],gap=!!e.breakBefore
   const path=prior&&!gap?[prior.coord,...(e.via||[]),e.coord]:[e.coord]
   const distances=[0]
   for(let j=1;j<path.length;j++){
    const [x,y]=path[j],[u,v]=path[j-1]
    distances.push(distances[j-1]+Math.hypot((x-u)*Math.cos((y+v)*Math.PI/360),y-v)*111.195)
   }
   const arrival=num(e.date),depart=prior?Math.min(arrival-.05,num(prior.end||prior.date)):arrival
   return {...e,path,distances,gap,arrival,depart,total:distances.at(-1)}
  }))
 }
 for(const p of people){
  byPerson.set(p.id,episodes.filter(e=>e.personId===p.id).sort((a,b)=>a.start.localeCompare(b.start)))
  const records=p.life.map(v=>({...v}))
  for(const d of days)d.events.forEach((e,i)=>{if(e.people?.includes(p.name))records.push({date:d.date,place:e.place,text:e.title+' · '+e.time,id:d.date+'#'+i,eventId:e.id,src:e.src,kind:'event'})})
  long.forEach((e,i)=>{if(!e.chapter&&e.present?.[p.name])records.push({date:e.date,end:e.end,place:e.place,text:e.present[p.name],id:i,eventId:e.id,src:e.src,kind:'march'})})
  for(const e of milestones)if(e.personIds.includes(p.id)){
   const associationOnly=!!e.associationOnly||!!e.associations?.includes(p.name)
   records.push({date:e.date,place:e.place,associationOnly,text:(associationOnly?'相关史事 · ':'')+e.title+' · '+e.text,eventId:e.id,src:e.src})
  }
  personal.set(p.id,records.sort(byDate))
 }
 function resolve(id){return ids.get(id)||byId.get(id)||persons.get(id)||formations.get(id)||detachments.get(id)}
 function position(id,date,phase=0){
  validDate(date)
  checkPhase(phase)
  const item=resolve(id)
  if(item?.track){
   const record=contains(item,date)?item.track.findLast(e=>e.date===date):null
   return {stage:record?'subunit':'unlocated',coord:places[record?.place]||null,precision:record?'site':'unknown',sourceIds:record?.src||[],current:record,tail:[],moving:false}
  }
  const name=item?.name||id,path=itinerary.get(name)||[],time=num(date)+phase
  const i=path.findLastIndex(x=>x.arrival<=time),current=path[i],next=path[i+1]
  const period=byUnit.get(name)?.find(e=>contains(e,date))
  const ended=!!current&&(!next||next.gap)&&time>=num(current.end||current.date)+1
  if(period){
   return {i,current,next,period,stage:'regional',coord:places[period.place]||null,tail:[],moving:false,waiting:false,ended:false,precision:places[period.place]?'area':'unknown',sourceIds:period.src}
  }
  if(!current||ended)return {i,current,next,stage:'unlocated',coord:null,tail:[],moving:false,waiting:i<0,ended,precision:'unknown',sourceIds:[]}
  let coord=current.coord,tail=[],moving=false
  if(next&&!next.gap&&next.total&&time>next.depart){
   const miles=Math.min(1,(time-next.depart)/(next.arrival-next.depart))*next.total
   const j=next.distances.findIndex(d=>d>miles)
   if(j>0){
    const a=next.path[j-1],b=next.path[j],f=(miles-next.distances[j-1])/(next.distances[j]-next.distances[j-1])
    coord=a.map((v,k)=>v+(b[k]-v)*f)
    tail=[...next.path.slice(0,j),coord];moving=true
   }
  }
  return {i,current,next,stage:'itinerary',coord,tail,moving,ended,precision:moving?'interpolated':'site',sourceIds:moving?[...new Set([...current.src,...next.src])]:current.src}
 }
 function term(id,date){validDate(date);const a=resolve(id);return a?.terms?.find(t=>contains(t,date))}
 function documented(id,date,phase=0){
  validDate(date)
  checkPhase(phase)
  const p=resolve(id)
  if(!p||!personal.has(p.id))return null
  const role=p.roles.findLast(t=>contains(t,date)),all=personal.get(p.id)
  const today=all.findLast(e=>!e.associationOnly&&e.date===date&&!e.end&&places[e.place])
  const area=all.findLast(e=>e.end&&e.date<=date&&e.end>=date&&places[e.place])
  const episode=byPerson.get(p.id).find(x=>contains(x,date))
  const result={id:p.id,name:p.name,episode,role:role||(episode?.role?{title:episode.role,src:episode.src,start:episode.start,end:episode.end}:null),precision:'unknown',coord:null,sourceIds:[]}
  if(p.death&&p.death<date.slice(0,p.death.length))return {...result,role:null,deceased:true}
  if(today)return {...result,personal:today,precision:'site',coord:places[today.place],sourceIds:today.src}
  if(area)return {...result,area,precision:'area',coord:places[area.place],sourceIds:area.src}
  if(episode){
   const e=episode,sourceIds=e.src,from=places[e.from],dest=places[e.place]
   if(from&&dest){
    const fraction=(num(date)-num(e.start)+phase)/(num(e.end)-num(e.start)+1)
    const coord=from.map((x,i)=>x+(dest[i]-x)*fraction)
    return {...result,precision:'interpolated',coord,journey:{from,dest,fraction},sourceIds}
   }
   if(dest)return {...result,precision:e.start===e.end&&!e.precision?'site':'area',coord:dest,sourceIds}
   if(e.unitId){
    const formation=resolve(e.unitId),r=position(e.unitId,date,phase)
    if(r.coord)return {...result,unit:formation,route:formation.terms?e.unit:null,reference:r.period||r.current,coord:r.coord,precision:'unit',sourceIds:[...new Set([...sourceIds,...r.sourceIds])]}
   }
   return {...result,sourceIds}
  }
  const sub=detachments.get(role?.unit)
  const spot=sub?.track.findLast(r=>r.date===date)
  if(spot)return {...result,unit:sub,reference:spot,coord:places[spot.place],precision:'unit',sourceIds:spot.src}
  const assignment=activities.find(e=>contains(e,date)&&e.present.includes(p.name))
  if(assignment&&!places[assignment.place])return {...result,region:assignment,sourceIds:assignment.src}
  if(assignment&&spanAt(p.id,date)?.place&&p.name==='粟裕'&&date>='1935-01-12'&&date<='1935-01-31')return result
  if(assignment&&places[assignment.place])return {...result,area:assignment,precision:'area',coord:places[assignment.place],sourceIds:assignment.src}
  if(spanAt(p.id,date)&&!spanAt(p.id,date).fromRole)return result
  const route=formations.get(role?.unit)||armies.find(a=>term(a.id,date)?.leaders.some(([who])=>who===p.name))
  if(route){
   const r=position(route.id,date,phase)
   const excluded=route.separations?.some(s=>s.names.includes(p.name)&&contains(s,date))
   const knownMember=r.period?.present.includes(p.name)||!r.period||r.period.followLeaders===true
   if(r.coord&&!excluded&&knownMember){
    return {...result,route:route.name,unit:route,reference:r.period||r.current,coord:r.coord,precision:'unit',sourceIds:r.sourceIds}
   }
  }
  return result
 }

 const bySpan=new Map(people.map(p=>[p.id,[]])),byForce=new Map()
 for(const row of data.spans||[]){bySpan.get(row.personId).push(row);byId.set(row.id,row)}
 for(const row of data.forces||[]){
  if(!byForce.has(row.key))byForce.set(row.key,[])
  byForce.get(row.key).push(row);byId.set(row.id,row)
 }
 function periods(id){return bySpan.get(resolve(id)?.id)||[]}
 function spanAt(id,date){return periods(id).find(e=>contains(e,date))}
 function forceAt(key,date){return byForce.get(key)?.find(e=>contains(e,date))}
 function forcesAt(date){validDate(date);return [...byForce.keys()].map(k=>forceAt(k,date)).filter(Boolean)}
 const parentAt=(id,date,phase=0)=>{
  const u=resolve(id)
  if(!u?.track||!contains(u,date))return
  const chain=[],links=[]
  let node=u
  while(node?.track&&!chain.includes(node.name)){
   chain.push(node.name)
   const link=data.command?.find(r=>r.name===node.name&&contains(r,date))
   if(!link)break
   if(link.alias)chain[chain.length-1]=link.alias
   links.push(...link.src)
   const up=resolve(link.parent)
   if(!up||!contains(up,date))break
   if(up.terms){
    const at=position(up.id,date,phase)
    if(!at.coord)return
    return {route:up.name,chain:[...chain,up.name],coord:at.coord,unit:up,reference:at.period||at.current,sourceIds:[...new Set([...links,...at.sourceIds])]}
   }
   const t=up.track?.findLast(r=>r.date===date)
   if(t&&places[t.place])return {chain:[...chain,up.name],coord:places[t.place],unit:up,reference:t,sourceIds:[...new Set([...links,...t.src])]}
   node=up
  }
 }
 function unitAt(id,date,phase=0){
  const pos=position(id,date,phase)
  if(pos.coord)return pos
  const ref=parentAt(id,date,phase)
  return ref?{...pos,...ref,precision:'parent',stage:'parent'}:pos
 }
 // Only observations can generate a last-seen marker. Never feed a derived point back into the resolver.
 const evidence=new Map()
 for(const p of people){
  const all=[...personal.get(p.id),...byPerson.get(p.id),...periods(p.id),...activities.filter(e=>e.personIds.includes(p.id))]
  const rows=all.filter(e=>!e.associationOnly&&places[e.place]&&(e.start||e.date)?.length===10&&!e.from).map(e=>({date:e.start||e.date,end:e.end||e.date||e.start,place:e.place,src:e.src}))
  evidence.set(p.id,rows.sort((a,b)=>a.end.localeCompare(b.end)))
 }
 function previousPoint(id,date){return evidence.get(resolve(id)?.id)?.findLast(r=>r.end<date)}
 const overseasByName=new Map()
 for(const e of data.overseas||[]){
  if(!overseasByName.has(e.person))overseasByName.set(e.person,[])
  overseasByName.get(e.person).push(e)
 }
 function overseasAt(id,date){
  return overseasByName.get(resolve(id)?.name)?.find(e=>contains(e,date))
 }
 function interactionsAt(date,ids=[]){
  validDate(date)
  const names=new Set(ids.map(id=>resolve(id)?.name))
  return (data.encounters||[]).filter(e=>contains(e,date)&&(!names.size||e.people.some(n=>names.has(n))))
 }
 function personAt(id,date,phase=0){
  const raw=documented(id,date,phase)
  if(!raw)return null
  const p=persons.get(raw.name)
  if(raw.deceased||p.birth&&p.birth>date)return {...raw,role:null,unborn:!raw.deceased,coord:null,precision:'unknown'}
  const sp=spanAt(p.id,date),ep=raw.episode
  const role=raw.role||(sp?{...sp,approximate:true}:null)
  const abroad=overseasAt(id,date)
  const r={...raw,role,span:sp}
  if(abroad&&!raw.personal&&!raw.journey&&!raw.area&&!raw.episode?.place){
   return {...r,overseas:abroad,coord:abroad.coord||null,precision:abroad.coord?'area':'unknown',sourceIds:[...new Set([...(sp?.src||[]),...abroad.src])]}
  }
  if(r.coord)return {...r,sourceIds:[...new Set([...(r.sourceIds||[]),...(role?.src||[])])]}
  const src=(...a)=>[...new Set([...(r.sourceIds||[]),...(role?.src||[]),...(sp?.src||[]),...a.flat().filter(Boolean)])]
  const unit=ep?.unit||role?.unit||sp?.unit
  const unitRef=unit&&detachments.get(unit)
  const parent=unitRef&&parentAt(unitRef.id,date,phase)
  if(sp?.areaBox){
   const [x1,y1,x2,y2]=sp.areaBox
   return {...r,coord:[(x1+x2)/2,(y1+y2)/2],precision:'area',extent:sp,areaBox:sp.areaBox,sourceIds:src()}
  }
  if(sp?.place&&places[sp.place])return {...r,coord:places[sp.place],precision:'area',extent:sp,sourceIds:src()}
  if(sp?.route){
   const a=formations.get(sp.route),at=position(a.id,date,phase)
   if(at.coord){
    const chain=parent?.route===sp.route?parent.chain:[...new Set([unit,sp.route].filter(Boolean))]
    return {...r,route:a.name,unit:a,chain,coord:at.coord,reference:at.period||at.current,precision:chain.length>1?'parent':'unit',sourceIds:src(at.sourceIds,parent?.sourceIds||[])}
   }
  }
  if((!sp?.area||sp.fromRole)&&!sp?.route&&!r.region){
   if(parent)return {...r,...parent,precision:'parent',sourceIds:src(parent.sourceIds)}
   const f=formations.get(unit)
   if(f&&!ep?.place){
    const at=position(f.id,date,phase)
    if(at.coord&&at.period&&!f.separations?.some(s=>s.names.includes(p.name)&&contains(s,date)))
      return {...r,coord:at.coord,precision:'area',extent:at.period,sourceIds:src(at.sourceIds)}
   }
  }
  const last=p.until&&p.until<date?null:previousPoint(p.id,date)
  if(last&&!sp&&!r.region&&!ep&&num(date)-num(last.end)<7){
   const next=evidence.get(p.id).filter(e=>e.date>date).sort(byDate)[0]
   if(next&&last.place===next.place&&num(next.date)-num(last.end)<=7)
    return {...r,coord:places[last.place],precision:'inferred',bracket:[last,next],sourceIds:src(last.src,next.src)}
  }
  return {...r,last,sourceIds:src()}
 }
 function at(date,opts={}){
  validDate(date)
  checkPhase(opts.phase??0)
  const include=new Set(opts.ids||[]),all=!include.size
  const groups=armies.filter(a=>all||include.has(a.id)).map(a=>({id:a.id,name:a.name,term:term(a.id,date),...position(a.id,date,opts.phase??0)}))
  const selected=people.filter(p=>all||include.has(p.id)).map(p=>personAt(p.id,date,opts.phase??0))
  const events=[...long.filter(e=>e.date<=date&&(e.end||e.date)>=date),...activities.filter(e=>contains(e,date)),...(days.find(x=>x.date===date)?.events||[])]
  const subunits=units.filter(u=>(all||include.has(u.id))&&contains(u,date)&&u.track.some(e=>e.date===date)).map(u=>{const record=u.track.findLast(e=>e.date===date);return {id:u.id,name:u.name,record,coord:places[record.place]||null}})
  const actions=(data.tactics?.[date]||[]).filter(e=>all||include.has(e.unitId))
  return {date,surfaces:(data.surfaces||[]).filter(e=>contains(e,date)),strongholds:(data.strongholds||[]).filter(e=>contains(e,date)),operations:(data.operations||[]).filter(e=>contains(e,date)).map(e=>({...e,current:e.phases.findLast(p=>p.date<=date)})),territories:(data.territories||[]).filter(e=>contains(e,date)),encounters:interactionsAt(date,opts.ids),campaigns:(data.campaigns||[]).filter(e=>contains(e,date)),forces:forcesAt(date).filter(e=>all||include.has(e.key)||include.has(e.id)),milestones:milestones.filter(e=>e.date===date&&(all||e.personIds.some(id=>include.has(id)))),episodes:episodes.filter(e=>contains(e,date)&&(all||include.has(e.personId))),formations:groups,people:selected,subunits,actions,events:all?events:events.filter(e=>[...e.personIds,...e.unitIds].some(id=>include.has(id)))}
 }
 function atPlace(place,date){
  const day=at(date)
  const located=p=>!p.areaBox&&(p.personal||p.area||p.reference||p.extent||p.episode)?.place===place&&p.coord&&!p.journey
  return {date,place,coord:places[place]||null,milestones:day.milestones.filter(e=>e.place===place),episodes:day.episodes.filter(e=>e.place===place&&!e.from),events:day.events.filter(e=>e.place===place),
   forces:day.forces.filter(e=>e.place===place),people:day.people.filter(p=>located(p)&&(!p.route||!position(p.route,date).moving)),
   formations:day.formations.filter(r=>r.coord&&!r.moving&&(r.period||r.current)?.place===place),
   subunits:day.subunits.filter(u=>u.record.place===place)}
 }
 function groupAt(id,date){
  validDate(date)
  const group=groups.find(g=>g.id===id)
  if(!group)return null
  const term=group.terms.find(t=>contains(t,date))
  return {id,title:group.title,covered:!!term,names:term?.names||[],personIds:term?.personIds||[],note:term?.note||'这一天尚无名录依据',src:term?.src||[]}
 }
 function history(ids=[],start=data.range.historyStart||data.range.start,end=data.range.historyEnd||data.range.end){
  validDate(start);validDate(end)
  const rows=[],selected=new Set(ids.map(id=>resolve(id)?.id))
  for(const p of people){
   if(ids.length&&!selected.has(p.id))continue
   const add=(e,category,date=e.start||e.date)=>{
    if(date.length!==10||date>end||(e.end||date)<start)return
    rows.push({personId:p.id,person:p.name,date,end:e.end||date,category,place:e.place,from:e.from,title:e.title||e.text,text:e.text,src:e.src,ref:e.eventId||e.id,precision:e.precision})
   }
   for(const e of overseasByName.get(p.name)||[])add({...e,text:e.title,precision:'period'},'境外活动')
   for(const e of data.encounters||[])if(e.people.includes(p.name))add(e,'同场记录')
   for(const e of periods(p.id))add({...e,text:e.area||e.title,precision:'period'},'任职与活动区')
   for(const e of byPerson.get(p.id))add(e,e.kind)
   for(const e of personal.get(p.id))if(e.place)add(e,e.associationOnly?'相关史事':e.kind==='event'?'战役':e.kind==='march'?'史事':'个人记录')
   for(const e of activities)if(e.personIds.includes(p.id))add(e,e.kind||'区域')
  }
  return rows.sort(byDate)
 }
 // Split each path at the time cutoffs, including the ongoing leg.
 function trails(id,date,phase=0,days=30){
  validDate(date);checkPhase(phase)
  const now=num(date)+phase,recent=[],faded=[]
  if(!days)return {recent,faded}
  const split=days===Infinity?-Infinity:now-Math.min(7,days/2)
  for(const leg of itinerary.get(resolve(id)?.name)||[]){
   if(leg.gap||!leg.total||leg.depart>=now||leg.arrival<now-days)continue
   for(let j=1;j<leg.path.length;j++){
    const pt=leg.path[j-1],to=leg.path[j]
    const time=k=>leg.depart+(leg.arrival-leg.depart)*leg.distances[k]/leg.total
    const a=time(j-1),b=time(j)
    if(b<=a)continue
    const at=t=>pt.map((v,i)=>v+(to[i]-v)*(t-a)/(b-a))
    const segment=(lo,hi,out)=>{const l=Math.max(lo,a),h=Math.min(hi,b);if(l<h)out.push([at(l),at(h)])}
    segment(now-days,split,faded);segment(split,now,recent)
   }
  }
  return {recent,faded}
 }
 return {overseasAt,interactionsAt,periods,spanAt,forceAt,forcesAt,previousPoint,unitAt,groupAt,history,trails,episodes:id=>byPerson.get(resolve(id)?.id)||[],at,atPlace,resolve,term,position,personAt,records:id=>personal.get(resolve(id)?.id)||[],itinerary:id=>resolve(id)?.track?[]:itinerary.get(resolve(id)?.name)||[],activities:id=>resolve(id)?.track?[]:byUnit.get(resolve(id)?.name)||[],source:id=>sources[id]}
}

/* Pronunciation keys generated from this edition with pinyin-pro 3.29.5
MIT License

Copyright (c) 2022-present zh-lx

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const atlasPhonetics={"singles":{"〇":"ling","一":"yi","丁":"ding","七":"qi","万":"wan","丈":"zhang","三":"san","上":"shang","下":"xia","不":"bu","与":"yu","丑":"chou","专":"zhuan","世":"shi","丘":"qiu","丙":"bing","业":"ye","丛":"cong","东":"dong","丝":"si","丞":"cheng","两":"liang","严":"yan","丧":"sang","丨":"gun","个":"ge","中":"zhong","丰":"feng","临":"lin","丹":"dan","为":"wei","主":"zhu","丽":"li","举":"ju","乃":"nai","久":"jiu","么":"me","义":"yi","之":"zhi","乌":"wu","乐":"le","乔":"qiao","乘":"cheng","九":"jiu","也":"ye","习":"xi","乡":"xiang","书":"shu","买":"mai","乱":"luan","乾":"qian","了":"liao","予":"yu","争":"zheng","事":"shi","二":"er","于":"yu","云":"yun","互":"hu","五":"wu","井":"jing","亘":"gen","亚":"ya","些":"xie","亟":"ji","亡":"wang","交":"jiao","亥":"hai","亦":"yi","产":"chan","亨":"heng","享":"xiang","京":"jing","亭":"ting","亮":"liang","亲":"qin","亳":"bo","人":"ren","什":"shen","仁":"ren","仅":"jin","仆":"pu","今":"jin","介":"jie","仍":"reng","从":"cong","仑":"lun","仓":"cang","仕":"shi","他":"ta","仗":"zhang","付":"fu","仙":"xian","代":"dai","令":"ling","以":"yi","仪":"yi","们":"men","仰":"yang","仲":"zhong","件":"jian","价":"jia","任":"ren","份":"fen","企":"qi","伉":"kang","伊":"yi","伍":"wu","伏":"fu","伐":"fa","休":"xiu","众":"zhong","优":"you","伙":"huo","会":"hui","伟":"wei","传":"chuan","伤":"shang","伦":"lun","伪":"wei","伯":"bo","估":"gu","伴":"ban","伸":"shen","似":"si","佃":"dian","但":"dan","位":"wei","低":"di","住":"zhu","佐":"zuo","佑":"you","体":"ti","何":"he","余":"yu","佛":"fo","作":"zuo","佟":"tong","你":"ni","佥":"qian","佩":"pei","佯":"yang","佳":"jia","使":"shi","例":"li","侍":"shi","侗":"dong","供":"gong","依":"yi","侠":"xia","侦":"zhen","侧":"ce","侨":"qiao","侮":"wu","侯":"hou","侵":"qin","便":"bian","促":"cu","俄":"e","俊":"jun","俗":"su","俘":"fu","保":"bao","信":"xin","俪":"li","俭":"jian","修":"xiu","俯":"fu","俱":"ju","俸":"feng","倉":"cang","倍":"bei","倒":"dao","候":"hou","借":"jie","倡":"chang","债":"zhai","值":"zhi","倾":"qing","假":"jia","做":"zuo","停":"ting","健":"jian","偷":"tou","偿":"chang","傀":"kui","傅":"fu","傍":"bang","傥":"tang","储":"chu","催":"cui","像":"xiang","僚":"liao","僧":"seng","僵":"jiang","儒":"ru","儡":"lei","儿":"er","允":"yun","元":"yuan","兄":"xiong","充":"chong","兆":"zhao","先":"xian","光":"guang","克":"ke","免":"mian","兑":"dui","兖":"yan","党":"dang","入":"ru","內":"nei","全":"quan","兩":"liang","八":"ba","公":"gong","六":"liu","兰":"lan","共":"gong","关":"guan","兴":"xing","兵":"bing","其":"qi","具":"ju","典":"dian","养":"yang","兼":"jian","冀":"ji","内":"nei","冈":"gang","冉":"ran","册":"ce","再":"zai","冒":"mao","冕":"mian","写":"xie","军":"jun","农":"nong","冠":"guan","冤":"yuan","冬":"dong","冯":"feng","冰":"bing","冲":"chong","决":"jue","况":"kuang","冶":"ye","冷":"leng","冻":"dong","冼":"xian","准":"zhun","凉":"liang","凌":"ling","减":"jian","凑":"cou","凝":"ning","几":"ji","凡":"fan","凤":"feng","凭":"ping","凯":"kai","凰":"huang","凶":"xiong","出":"chu","击":"ji","函":"han","刀":"dao","分":"fen","切":"qie","刊":"kan","刍":"chu","刑":"xing","划":"hua","列":"lie","刘":"liu","则":"ze","刚":"gang","创":"chuang","初":"chu","判":"pan","別":"bie","利":"li","别":"bie","到":"dao","制":"zhi","刷":"shua","刺":"ci","刻":"ke","剂":"ji","削":"xiao","前":"qian","剑":"jian","剥":"bao","剧":"ju","剩":"sheng","剪":"jian","副":"fu","割":"ge","剿":"jiao","劈":"pi","力":"li","劝":"quan","办":"ban","功":"gong","加":"jia","务":"wu","劣":"lie","动":"dong","助":"zhu","努":"nu","劫":"jie","励":"li","劲":"jin","劳":"lao","势":"shi","勃":"bo","勇":"yong","勉":"mian","勋":"xun","勒":"le","勘":"kan","募":"mu","勤":"qin","勿":"wu","包":"bao","匈":"xiong","化":"hua","北":"bei","匠":"jiang","匪":"fei","匹":"pi","区":"qu","医":"yi","匾":"bian","區":"qu","十":"shi","千":"qian","卅":"sa","升":"sheng","午":"wu","半":"ban","华":"hua","协":"xie","卒":"zu","卓":"zhuo","協":"xie","单":"dan","卖":"mai","南":"nan","博":"bo","占":"zhan","卡":"ka","卢":"lu","卧":"wo","卫":"wei","印":"yin","危":"wei","即":"ji","却":"que","卷":"juan","卸":"xie","卿":"qing","厂":"chang","厄":"e","厅":"ting","历":"li","压":"ya","厔":"zhi","厚":"hou","原":"yuan","厦":"sha","去":"qu","县":"xian","参":"can","又":"you","叉":"cha","及":"ji","友":"you","双":"shuang","反":"fan","发":"fa","叔":"shu","取":"qu","受":"shou","变":"bian","叙":"xu","叛":"pan","叠":"die","口":"kou","古":"gu","句":"ju","另":"ling","只":"zhi","召":"zhao","可":"ke","台":"tai","史":"shi","右":"you","叶":"ye","号":"hao","司":"si","吁":"xu","各":"ge","合":"he","吉":"ji","吊":"diao","同":"tong","名":"ming","后":"hou","吐":"tu","向":"xiang","吕":"lv","吗":"ma","君":"jun","吟":"yin","否":"fou","吧":"ba","含":"han","听":"ting","启":"qi","吴":"wu","吸":"xi","吹":"chui","吼":"hou","吾":"wu","呈":"cheng","告":"gao","呐":"na","员":"yuan","周":"zhou","呼":"hu","命":"ming","和":"he","咏":"yong","咨":"zi","咸":"xian","咽":"yan","哀":"ai","品":"pin","哈":"ha","哉":"zai","响":"xiang","哗":"hua","哥":"ge","哨":"shao","哪":"na","哲":"zhe","唁":"yan","唐":"tang","唯":"wei","唱":"chang","商":"shang","問":"wen","啥":"sha","喀":"ka","善":"shan","喇":"la","喉":"hou","喊":"han","喋":"die","喜":"xi","喷":"pen","嗣":"si","嗨":"hei","嘉":"jia","嘎":"ga","嘛":"ma","嘱":"zhu","嘴":"zui","器":"qi","噶":"ga","囚":"qiu","四":"si","回":"hui","因":"yin","团":"tuan","园":"yuan","困":"kun","围":"wei","固":"gu","国":"guo","图":"tu","圈":"quan","國":"guo","圖":"tu","土":"tu","圣":"sheng","在":"zai","圩":"xu","地":"di","圳":"zhen","场":"chang","址":"zhi","坂":"ban","均":"jun","坊":"fang","坍":"tan","坎":"kan","坏":"huai","坐":"zuo","坑":"keng","块":"kuai","坚":"jian","坛":"tan","坝":"ba","坟":"fen","坠":"zhui","坡":"po","坤":"kun","坦":"tan","坨":"tuo","坪":"ping","坳":"ao","垅":"long","型":"xing","垒":"lei","垛":"duo","垣":"yuan","垦":"ken","垭":"ya","垱":"dang","垴":"nao","埃":"ai","埋":"mai","城":"cheng","埔":"pu","域":"yu","埠":"bu","培":"pei","基":"ji","堂":"tang","堆":"dui","堌":"gu","堡":"bao","堤":"di","堪":"kan","堰":"yan","報":"bao","堵":"du","塌":"ta","塑":"su","塔":"ta","塘":"tang","塞":"sai","塾":"shu","境":"jing","墅":"shu","墓":"mu","墙":"qiang","增":"zeng","墟":"xu","墨":"mo","墩":"dun","壁":"bi","壕":"hao","壤":"rang","士":"shi","壮":"zhuang","声":"sheng","壶":"hu","处":"chu","备":"bei","変":"bian","复":"fu","夏":"xia","夕":"xi","外":"wai","夙":"su","多":"duo","夜":"ye","够":"gou","大":"da","天":"tian","太":"tai","夫":"fu","央":"yang","失":"shi","头":"tou","夷":"yi","夸":"kua","夹":"jia","夺":"duo","奇":"qi","奈":"nai","奉":"feng","奋":"fen","奎":"kui","奏":"zou","奔":"ben","奖":"jiang","套":"tao","奠":"dian","奥":"ao","奮":"fen","女":"nv","奴":"nu","奶":"nai","奸":"jian","她":"ta","好":"hao","如":"ru","妇":"fu","妙":"miao","妥":"tuo","始":"shi","姐":"jie","姑":"gu","姓":"xing","委":"wei","姚":"yao","姜":"jiang","姻":"yin","姿":"zi","威":"wei","娄":"lou","娘":"niang","娜":"na","婚":"hun","婴":"ying","婺":"wu","媒":"mei","嫁":"jia","嫡":"di","嫩":"nen","子":"zi","孔":"kong","字":"zi","存":"cun","孙":"sun","孚":"fu","孜":"zi","孝":"xiao","孟":"meng","季":"ji","孤":"gu","学":"xue","學":"xue","宁":"ning","它":"ta","宅":"zhai","宇":"yu","守":"shou","安":"an","宋":"song","完":"wan","宏":"hong","宕":"dang","宗":"zong","官":"guan","定":"ding","宛":"wan","宜":"yi","宝":"bao","实":"shi","审":"shen","客":"ke","宣":"xuan","室":"shi","宪":"xian","宫":"gong","害":"hai","宴":"yan","家":"jia","容":"rong","宽":"kuan","宾":"bin","宿":"su","寄":"ji","寅":"yin","密":"mi","寇":"kou","富":"fu","寒":"han","寓":"yu","察":"cha","寨":"zhai","寸":"cun","对":"dui","寺":"si","寻":"xun","导":"dao","寿":"shou","封":"feng","射":"she","将":"jiang","將":"jiang","尊":"zun","小":"xiao","少":"shao","尔":"er","尖":"jian","尘":"chen","尚":"shang","尝":"chang","尤":"you","尧":"yao","就":"jiu","尸":"shi","尹":"yin","尺":"chi","尼":"ni","尽":"jin","尾":"wei","局":"ju","层":"ceng","居":"ju","屈":"qu","届":"jie","屋":"wu","屏":"ping","展":"zhan","属":"shu","屠":"tu","屡":"lv","履":"lv","屯":"tun","山":"shan","屿":"yu","岁":"sui","岐":"qi","岑":"cen","岔":"cha","岕":"jie","岗":"gang","岚":"lan","岛":"dao","岩":"yan","岭":"ling","岱":"dai","岳":"yue","岷":"min","岸":"an","峄":"yi","峒":"dong","峙":"zhi","峡":"xia","峥":"zheng","峨":"e","峪":"yu","峭":"qiao","峰":"feng","峻":"jun","崇":"chong","崎":"qi","崖":"ya","崩":"beng","崭":"zhan","崮":"gu","崴":"wai","嵘":"rong","嵩":"song","嶷":"yi","川":"chuan","州":"zhou","巡":"xun","巢":"chao","工":"gong","左":"zuo","巧":"qiao","巨":"ju","巩":"gong","差":"cha","己":"ji","已":"yi","巴":"ba","巷":"xiang","巽":"xun","币":"bi","市":"shi","布":"bu","帅":"shuai","帆":"fan","师":"shi","希":"xi","帜":"zhi","帝":"di","带":"dai","席":"xi","帮":"bang","常":"chang","幕":"mu","干":"gan","平":"ping","年":"nian","并":"bing","幸":"xing","幼":"you","幽":"you","广":"guang","庄":"zhuang","庆":"qing","床":"chuang","序":"xu","庐":"lu","库":"ku","应":"ying","底":"di","店":"dian","庙":"miao","庚":"geng","府":"fu","庞":"pang","废":"fei","度":"du","座":"zuo","庫":"ku","庭":"ting","庵":"an","庶":"shu","康":"kang","庸":"yong","庾":"yu","廉":"lian","廊":"lang","廓":"kuo","廖":"liao","延":"yan","廷":"ting","建":"jian","开":"kai","异":"yi","弃":"qi","弄":"nong","弊":"bi","弋":"yi","式":"shi","引":"yin","弘":"hong","弟":"di","张":"zhang","弥":"mi","弦":"xian","弱":"ruo","弹":"tan","强":"qiang","弼":"bi","归":"gui","当":"dang","录":"lu","彝":"yi","形":"xing","彦":"yan","彩":"cai","彪":"biao","彬":"bin","彭":"peng","彰":"zhang","影":"ying","役":"yi","彻":"che","彼":"bi","往":"wang","征":"zheng","径":"jing","待":"dai","很":"hen","律":"lv","後":"hou","徐":"xu","徒":"tu","得":"de","徙":"xi","從":"cong","御":"yu","循":"xun","微":"wei","德":"de","徽":"hui","心":"xin","必":"bi","忆":"yi","志":"zhi","忘":"wang","忙":"mang","忠":"zhong","忧":"you","快":"kuai","忱":"chen","念":"nian","忻":"xin","怀":"huai","态":"tai","怎":"zen","怒":"nu","怕":"pa","思":"si","怡":"yi","急":"ji","性":"xing","总":"zong","恒":"heng","恢":"hui","恩":"en","恭":"gong","息":"xi","恶":"e","恺":"kai","恽":"yun","悉":"xi","悍":"han","悟":"wu","患":"huan","悦":"yue","悬":"xuan","悲":"bei","悼":"dao","情":"qing","惊":"jing","惑":"huo","惜":"xi","惟":"wei","惠":"hui","惨":"can","想":"xiang","惺":"xing","愈":"yu","愉":"yu","意":"yi","愚":"yu","感":"gan","愤":"fen","愧":"kui","愿":"yuan","慈":"ci","慎":"shen","慕":"mu","慢":"man","慧":"hui","慨":"kai","慰":"wei","慷":"kang","憲":"xian","憶":"yi","懂":"dong","懈":"xie","懋":"mao","懦":"nuo","戈":"ge","戊":"wu","戌":"xu","戍":"shu","戎":"rong","戏":"xi","成":"cheng","我":"wo","戒":"jie","或":"huo","战":"zhan","戦":"zhan","截":"jie","戮":"lu","戰":"zhan","戴":"dai","户":"hu","房":"fang","所":"suo","手":"shou","才":"cai","扎":"zha","扑":"pu","打":"da","托":"tuo","扛":"kang","扣":"kou","执":"zhi","扩":"kuo","扫":"sao","扬":"yang","扭":"niu","扰":"rao","扳":"ban","扶":"fu","批":"pi","扼":"e","找":"zhao","承":"cheng","技":"ji","抄":"chao","抉":"jue","把":"ba","抑":"yi","抓":"zhua","投":"tou","抗":"kang","折":"zhe","抚":"fu","抢":"qiang","护":"hu","报":"bao","披":"pi","抬":"tai","抱":"bao","抵":"di","押":"ya","抽":"chou","拂":"fu","担":"dan","拉":"la","拍":"pai","拐":"guai","拒":"ju","拓":"tuo","拔":"ba","拖":"tuo","拘":"ju","招":"zhao","拜":"bai","拟":"ni","拢":"long","拥":"yong","拦":"lan","拨":"bo","择":"ze","括":"kuo","拯":"zheng","拱":"gong","拷":"kao","拼":"pin","拾":"shi","拿":"na","持":"chi","挂":"gua","指":"zhi","按":"an","挑":"tiao","挖":"wa","挝":"wo","挠":"nao","挡":"dang","挤":"ji","挥":"hui","挫":"cuo","振":"zhen","挺":"ting","挽":"wan","捉":"zhuo","捍":"han","捐":"juan","捕":"bu","损":"sun","换":"huan","据":"ju","捷":"jie","掀":"xian","授":"shou","掉":"diao","掌":"zhang","掏":"tao","排":"pai","掖":"ye","掘":"jue","掠":"lve","探":"tan","掣":"che","接":"jie","控":"kong","推":"tui","掩":"yan","措":"cuo","描":"miao","提":"ti","插":"cha","握":"wo","揭":"jie","援":"yuan","揽":"lan","搁":"ge","搜":"sou","搬":"ban","搭":"da","携":"xie","摄":"she","摆":"bai","摇":"yao","摘":"zhai","摧":"cui","摩":"mo","撑":"cheng","撤":"che","播":"bo","撰":"zhuan","撷":"xie","撼":"han","擇":"ze","操":"cao","攀":"pan","支":"zhi","收":"shou","攸":"you","改":"gai","攻":"gong","放":"fang","政":"zheng","故":"gu","效":"xiao","敌":"di","敏":"min","救":"jiu","教":"jiao","敢":"gan","散":"san","敦":"dun","敬":"jing","数":"shu","整":"zheng","數":"shu","文":"wen","斋":"zhai","斌":"bin","斐":"fei","斑":"ban","斗":"dou","料":"liao","斜":"xie","斡":"wo","斤":"jin","斥":"chi","斩":"zhan","断":"duan","斯":"si","新":"xin","方":"fang","施":"shi","旁":"pang","旅":"lv","旋":"xuan","旌":"jing","族":"zu","旗":"qi","无":"wu","既":"ji","日":"ri","旦":"dan","旧":"jiu","旨":"zhi","早":"zao","旬":"xun","旭":"xu","时":"shi","旺":"wang","昂":"ang","昆":"kun","昌":"chang","明":"ming","昏":"hun","易":"yi","星":"xing","映":"ying","春":"chun","昭":"zhao","是":"shi","昼":"zhou","显":"xian","時":"shi","晋":"jin","晒":"shai","晓":"xiao","晚":"wan","晤":"wu","晨":"chen","普":"pu","景":"jing","智":"zhi","暂":"zan","暖":"nuan","暗":"an","暨":"ji","暴":"bao","曙":"shu","曲":"qu","更":"geng","書":"shu","曹":"cao","曼":"man","曾":"ceng","替":"ti","最":"zui","會":"hui","月":"yue","有":"you","朋":"peng","服":"fu","朗":"lang","望":"wang","朝":"chao","期":"qi","木":"mu","未":"wei","末":"mo","本":"ben","札":"zha","术":"shu","朱":"zhu","朴":"pu","机":"ji","朽":"xiu","杀":"sha","杂":"za","权":"quan","杆":"gan","李":"li","杏":"xing","材":"cai","村":"cun","杖":"zhang","杜":"du","杞":"qi","束":"shu","杠":"gang","条":"tiao","来":"lai","杨":"yang","杭":"hang","杰":"jie","東":"dong","松":"song","板":"ban","极":"ji","构":"gou","析":"xi","林":"lin","枚":"mei","果":"guo","枝":"zhi","枞":"cong","枢":"shu","枣":"zao","枪":"qiang","枫":"feng","枯":"ku","架":"jia","柏":"bai","某":"mou","染":"ran","柔":"rou","柞":"zha","查":"cha","柩":"jiu","柯":"ke","柱":"zhu","柳":"liu","标":"biao","栋":"dong","栏":"lan","树":"shu","栓":"shuan","栗":"li","校":"xiao","株":"zhu","样":"yang","核":"he","根":"gen","格":"ge","栾":"luan","桂":"gui","桃":"tao","框":"kuang","案":"an","桌":"zhuo","桐":"tong","桑":"sang","桓":"huan","桔":"ju","档":"dang","桥":"qiao","桧":"gui","梁":"liang","梅":"mei","梓":"zi","梦":"meng","梧":"wu","梯":"ti","械":"xie","检":"jian","棉":"mian","棋":"qi","棒":"bang","棠":"tang","森":"sen","植":"zhi","楚":"chu","楠":"nan","楷":"kai","楼":"lou","概":"gai","榆":"yu","榘":"ju","榜":"bang","榨":"zha","榮":"rong","槐":"huai","槽":"cao","樊":"fan","樟":"zhang","模":"mo","横":"heng","樵":"qiao","橘":"ju","橡":"xiang","檀":"tan","檔":"dang","權":"quan","欠":"qian","次":"ci","欢":"huan","欣":"xin","欧":"ou","欺":"qi","款":"kuan","歇":"xie","歌":"ge","歙":"xi","止":"zhi","正":"zheng","此":"ci","步":"bu","武":"wu","歧":"qi","歪":"wai","歲":"sui","歷":"li","死":"si","歼":"jian","殃":"yang","殆":"dai","殇":"shang","殉":"xun","殊":"shu","残":"can","殖":"zhi","殴":"ou","段":"duan","殷":"yin","殿":"dian","毁":"hui","毅":"yi","母":"mu","每":"mei","毒":"du","毓":"yu","比":"bi","毕":"bi","毙":"bi","毛":"mao","氏":"shi","民":"min","气":"qi","氧":"yang","水":"shui","永":"yong","汀":"ting","求":"qiu","汇":"hui","汉":"han","汕":"shan","汗":"han","汛":"xun","汝":"ru","江":"jiang","池":"chi","污":"wu","汤":"tang","汨":"mi","汪":"wang","汭":"rui","汶":"wen","汽":"qi","汾":"fen","沁":"qin","沂":"yi","沃":"wo","沅":"yuan","沈":"shen","沉":"chen","沐":"mu","沔":"mian","沙":"sha","沛":"pei","沟":"gou","没":"mei","沣":"feng","沦":"lun","沧":"cang","沩":"wei","沪":"hu","沫":"mo","河":"he","油":"you","治":"zhi","沽":"gu","沾":"zhan","沿":"yan","泄":"xie","泉":"quan","泊":"bo","法":"fa","泗":"si","泛":"fan","波":"bo","泥":"ni","注":"zhu","泪":"lei","泰":"tai","泸":"lu","泽":"ze","泾":"jing","洁":"jie","洋":"yang","洒":"sa","洗":"xi","洛":"luo","洞":"dong","津":"jin","洪":"hong","洮":"tao","洱":"er","洲":"zhou","洹":"huan","活":"huo","洼":"wa","洽":"qia","派":"pai","流":"liu","浅":"qian","浆":"jiang","浇":"jiao","测":"ce","济":"ji","浏":"liu","浑":"hun","浒":"hu","浓":"nong","浔":"xun","浙":"zhe","浚":"jun","浦":"pu","浩":"hao","浪":"lang","浮":"fu","浯":"wu","浴":"yu","海":"hai","涂":"tu","消":"xiao","涉":"she","涌":"yong","涔":"cen","涛":"tao","涞":"lai","涟":"lian","涤":"di","润":"run","涧":"jian","涨":"zhang","涪":"fu","涯":"ya","涵":"han","涿":"zhuo","淅":"xi","淇":"qi","淑":"shu","淖":"nao","淘":"tao","淞":"song","淡":"dan","淫":"yin","淬":"cui","淮":"huai","深":"shen","淳":"chun","混":"hun","淹":"yan","添":"tian","清":"qing","渊":"yuan","渐":"jian","渔":"yu","渝":"yu","渠":"qu","渡":"du","渣":"zha","渤":"bo","温":"wen","渭":"wei","港":"gang","渴":"ke","游":"you","湃":"pai","湖":"hu","湘":"xiang","湛":"zhan","湟":"huang","湾":"wan","溃":"kui","溅":"jian","溆":"xu","源":"yuan","溥":"pu","溧":"li","溪":"xi","溯":"su","溶":"rong","滇":"dian","滑":"hua","滓":"zi","滕":"teng","滚":"gun","滞":"zhi","满":"man","滦":"luan","滨":"bin","滩":"tan","滬":"hu","滴":"di","漂":"piao","漏":"lou","演":"yan","漠":"mo","漢":"han","漫":"man","漱":"shu","漳":"zhang","潇":"xiao","潍":"wei","潘":"pan","潜":"qian","潞":"lu","潢":"huang","潭":"tan","潮":"chao","潼":"tong","澄":"cheng","澍":"shu","澎":"peng","澜":"lan","澧":"li","澳":"ao","激":"ji","濉":"sui","濑":"lai","濒":"bin","濛":"meng","濮":"pu","灌":"guan","火":"huo","灭":"mie","灯":"deng","灰":"hui","灵":"ling","灾":"zai","灿":"can","炉":"lu","炎":"yan","炬":"ju","炭":"tan","炮":"pao","炯":"jiong","炳":"bing","炸":"zha","点":"dian","為":"wei","炼":"lian","炽":"chi","烂":"lan","烈":"lie","烛":"zhu","烟":"yan","烦":"fan","烧":"shao","烫":"tang","热":"re","烽":"feng","焉":"yan","焕":"huan","焘":"tao","焚":"fen","焦":"jiao","然":"ran","煊":"xuan","煌":"huang","煤":"mei","照":"zhao","熄":"xi","熊":"xiong","熔":"rong","熟":"shu","燃":"ran","燎":"liao","燦":"can","爆":"bao","爛":"lan","爭":"zheng","爱":"ai","父":"fu","爷":"ye","片":"pian","版":"ban","牌":"pai","牒":"die","牙":"ya","牛":"niu","牡":"mu","牢":"lao","牤":"mang","牧":"mu","物":"wu","牲":"sheng","牵":"qian","特":"te","牺":"xi","犁":"li","犬":"quan","犯":"fan","状":"zhuang","犹":"you","狂":"kuang","狐":"hu","独":"du","狭":"xia","狮":"shi","狱":"yu","狼":"lang","猛":"meng","猫":"mao","献":"xian","猴":"hou","猿":"yuan","獨":"du","玄":"xuan","率":"lv","玉":"yu","王":"wang","环":"huan","现":"xian","珊":"shan","珍":"zhen","珠":"zhu","珩":"heng","班":"ban","球":"qiu","理":"li","琉":"liu","琏":"lian","琛":"chen","琢":"zhuo","琦":"qi","琴":"qin","琼":"qiong","瑚":"hu","瑞":"rui","瑶":"yao","璃":"li","璋":"zhang","璜":"huang","璧":"bi","瓒":"zan","瓜":"gua","瓦":"wa","甘":"gan","甚":"shen","甜":"tian","生":"sheng","產":"chan","甦":"su","用":"yong","甩":"shuai","甫":"fu","甬":"yong","田":"tian","由":"you","甲":"jia","申":"shen","电":"dian","男":"nan","甸":"dian","町":"ting","画":"hua","畅":"chang","界":"jie","畏":"wei","畔":"pan","留":"liu","畢":"bi","略":"lve","番":"fan","畴":"chou","畹":"wan","畿":"ji","疆":"jiang","疏":"shu","疑":"yi","疗":"liao","疟":"nve","疴":"ke","疾":"ji","病":"bing","痊":"quan","瘐":"yu","瘤":"liu","瘦":"shou","発":"fa","登":"deng","白":"bai","百":"bai","的":"de","皆":"jie","皇":"huang","皋":"gao","皎":"jiao","皖":"wan","皮":"pi","盆":"pen","益":"yi","盏":"zhan","盐":"yan","监":"jian","盖":"gai","盘":"pan","盛":"sheng","盟":"meng","盩":"zhou","目":"mu","盱":"xu","直":"zhi","相":"xiang","盾":"dun","省":"sheng","眉":"mei","看":"kan","眙":"yi","真":"zhen","眠":"mian","眸":"mou","眼":"yan","着":"zhe","睢":"sui","督":"du","睹":"du","瞩":"zhu","瞬":"shun","瞻":"zhan","瞿":"qu","矗":"chu","矛":"mao","矢":"shi","知":"zhi","短":"duan","石":"shi","矶":"ji","矿":"kuang","砀":"dang","码":"ma","砍":"kan","研":"yan","砚":"yan","砥":"di","砭":"bian","破":"po","砻":"long","础":"chu","确":"que","碉":"diao","碍":"ai","碎":"sui","碑":"bei","碞":"yan","碟":"die","碧":"bi","碾":"nian","磅":"bang","磋":"cuo","磐":"pan","磨":"mo","礴":"bo","示":"shi","礼":"li","社":"she","祁":"qi","祈":"qi","祖":"zu","祝":"zhu","神":"shen","祠":"ci","祥":"xiang","票":"piao","祭":"ji","祸":"huo","祺":"qi","禁":"jin","禄":"lu","福":"fu","禧":"xi","禹":"yu","离":"li","禾":"he","秀":"xiu","私":"si","秉":"bing","秋":"qiu","种":"zhong","科":"ke","秘":"mi","租":"zu","秣":"mo","秦":"qin","秩":"zhi","积":"ji","称":"cheng","移":"yi","程":"cheng","税":"shui","稚":"zhi","稳":"wen","稻":"dao","稼":"jia","稿":"gao","穗":"sui","究":"jiu","穷":"qiong","空":"kong","穿":"chuan","突":"tu","窄":"zhai","窑":"yao","窒":"zhi","窗":"chuang","窝":"wo","窟":"ku","窦":"dou","立":"li","竖":"shu","站":"zhan","竞":"jing","竟":"jing","章":"zhang","竣":"jun","童":"tong","竭":"jie","端":"duan","竹":"zhu","笑":"xiao","笔":"bi","第":"di","筆":"bi","等":"deng","筏":"fa","筑":"zhu","答":"da","策":"ce","筛":"shai","筠":"yun","筹":"chou","签":"qian","简":"jian","算":"suan","管":"guan","箭":"jian","箱":"xiang","篇":"pian","篮":"lan","篾":"mie","籍":"ji","米":"mi","类":"lei","籽":"zi","粉":"fen","粟":"su","粤":"yue","粮":"liang","精":"jing","系":"xi","紀":"ji","素":"su","索":"suo","紧":"jin","紫":"zi","累":"lei","統":"tong","經":"jing","維":"wei","網":"wang","總":"zong","繁":"fan","纂":"zuan","纠":"jiu","红":"hong","约":"yue","级":"ji","纪":"ji","纬":"wei","纯":"chun","纱":"sha","纲":"gang","纳":"na","纵":"zong","纷":"fen","纸":"zhi","纺":"fang","纽":"niu","纾":"shu","线":"xian","练":"lian","组":"zu","绅":"shen","细":"xi","织":"zhi","终":"zhong","绍":"shao","经":"jing","绒":"rong","结":"jie","绕":"rao","绘":"hui","给":"gei","络":"luo","绝":"jue","绞":"jiao","统":"tong","绥":"sui","继":"ji","绩":"ji","绪":"xu","续":"xu","维":"wei","绵":"mian","绸":"chou","综":"zong","绿":"lv","缅":"mian","缉":"ji","缓":"huan","缔":"di","编":"bian","缘":"yuan","缠":"chan","缨":"ying","缩":"suo","缴":"jiao","缺":"que","网":"wang","罗":"luo","罘":"fu","罢":"ba","罪":"zui","置":"zhi","署":"shu","羁":"ji","羅":"luo","羊":"yang","羌":"qiang","美":"mei","群":"qun","翁":"weng","翊":"yi","翌":"yi","習":"xi","翔":"xiang","翘":"qiao","翠":"cui","翰":"han","翻":"fan","翼":"yi","耀":"yao","老":"lao","考":"kao","者":"zhe","耆":"qi","而":"er","耕":"geng","耗":"hao","耶":"ye","耻":"chi","耿":"geng","聂":"nie","职":"zhi","联":"lian","聘":"pin","聚":"ju","聞":"wen","聿":"yu","肃":"su","肇":"zhao","肉":"rou","肖":"xiao","肘":"zhou","肠":"chang","股":"gu","肢":"zhi","肤":"fu","肥":"fei","肩":"jian","肯":"ken","育":"yu","肺":"fei","肿":"zhong","胁":"xie","胄":"zhou","胆":"dan","背":"bei","胎":"tai","胜":"sheng","胞":"bao","胡":"hu","胥":"xu","胶":"jiao","胸":"xiong","能":"neng","脂":"zhi","脉":"mai","脊":"ji","脑":"nao","脚":"jiao","脱":"tuo","腊":"la","腥":"xing","腰":"yao","腹":"fu","腾":"teng","腿":"tui","膜":"mo","膺":"ying","臂":"bi","臣":"chen","自":"zi","至":"zhi","致":"zhi","臺":"tai","臻":"zhen","舅":"jiu","舆":"yu","與":"yu","舍":"she","舜":"shun","舞":"wu","舟":"zhou","航":"hang","般":"ban","舰":"jian","船":"chuan","艇":"ting","艮":"gen","良":"liang","艰":"jian","色":"se","艺":"yi","节":"jie","芒":"mang","芜":"wu","芝":"zhi","芦":"lu","芬":"fen","芭":"ba","花":"hua","芳":"fang","芽":"ya","苍":"cang","苏":"su","苑":"yuan","苓":"ling","苟":"gou","若":"ruo","苦":"ku","英":"ying","苹":"ping","茂":"mao","范":"fan","茅":"mao","茨":"ci","茶":"cha","茸":"rong","荆":"jing","草":"cao","荐":"jian","荒":"huang","荔":"li","荡":"dang","荣":"rong","荫":"yin","药":"yao","荷":"he","荻":"di","莒":"ju","莞":"wan","莫":"mo","莱":"lai","莲":"lian","获":"huo","菁":"jing","菊":"ju","菏":"he","菜":"cai","華":"hua","菲":"fei","萃":"cui","萌":"meng","萍":"ping","萝":"luo","营":"ying","萧":"xiao","萨":"sa","萼":"e","落":"luo","葆":"bao","著":"zhu","葛":"ge","董":"dong","葫":"hu","葬":"zang","蒋":"jiang","蒙":"meng","蒲":"pu","蓉":"rong","蓝":"lan","蓬":"peng","蔓":"man","蔚":"wei","蔡":"cai","蔣":"jiang","蔺":"lin","蔽":"bi","蕉":"jiao","蕲":"qi","薄":"bao","薛":"xue","薪":"xin","藏":"cang","藩":"fan","虎":"hu","虏":"lu","虑":"lv","虚":"xu","虞":"yu","虹":"hong","虽":"sui","蚀":"shi","蚌":"bang","蚕":"can","蚣":"gong","蛇":"she","蛋":"dan","蛮":"man","蜀":"shu","蜂":"feng","融":"rong","蟠":"pan","蟾":"chan","血":"xue","行":"xing","衔":"xian","街":"jie","衙":"ya","衛":"wei","衡":"heng","衢":"qu","衣":"yi","补":"bu","表":"biao","衰":"shuai","袁":"yuan","袍":"pao","袖":"xiu","被":"bei","袭":"xi","裁":"cai","裂":"lie","装":"zhuang","裕":"yu","褂":"gua","褒":"bao","襄":"xiang","襟":"jin","西":"xi","要":"yao","覃":"qin","覆":"fu","见":"jian","观":"guan","规":"gui","视":"shi","览":"lan","觉":"jue","角":"jiao","解":"jie","触":"chu","言":"yan","訊":"xun","記":"ji","訪":"fang","詹":"zhan","誉":"yu","誓":"shi","誕":"dan","謇":"jian","警":"jing","議":"yi","计":"ji","订":"ding","认":"ren","讨":"tao","让":"rang","讫":"qi","训":"xun","议":"yi","讯":"xun","记":"ji","讲":"jiang","许":"xu","论":"lun","讼":"song","设":"she","访":"fang","证":"zheng","诂":"gu","评":"ping","识":"shi","诉":"su","诊":"zhen","词":"ci","诏":"zhao","译":"yi","试":"shi","诗":"shi","诚":"cheng","话":"hua","诞":"dan","诠":"quan","询":"xun","该":"gai","详":"xiang","诬":"wu","语":"yu","误":"wu","诱":"you","说":"shuo","诵":"song","请":"qing","诸":"zhu","诺":"nuo","读":"du","课":"ke","谁":"shui","调":"tiao","谅":"liang","谈":"tan","谊":"yi","谋":"mou","谍":"die","谏":"jian","谓":"wei","谘":"zi","谙":"an","谢":"xie","谦":"qian","谨":"jin","谭":"tan","谯":"qiao","谱":"pu","谴":"qian","谷":"gu","豁":"huo","象":"xiang","豪":"hao","豫":"yu","豹":"bao","貌":"mao","貴":"gui","賀":"he","資":"zi","贝":"bei","贞":"zhen","负":"fu","贡":"gong","财":"cai","责":"ze","贤":"xian","败":"bai","货":"huo","质":"zhi","贪":"tan","贫":"pin","购":"gou","贯":"guan","贲":"ben","贵":"gui","贷":"dai","贸":"mao","费":"fei","贺":"he","贻":"yi","贼":"zei","贾":"jia","贿":"hui","资":"zi","赈":"zhen","赋":"fu","赎":"shu","赏":"shang","赓":"geng","赖":"lai","赛":"sai","赞":"zan","赠":"zeng","赣":"gan","赤":"chi","赦":"she","赫":"he","走":"zou","赴":"fu","赵":"zhao","赶":"gan","起":"qi","趁":"chen","超":"chao","越":"yue","趋":"qu","趟":"tang","趣":"qu","足":"zu","跃":"yue","跌":"die","跑":"pao","距":"ju","跟":"gen","跨":"kua","路":"lu","跳":"tiao","践":"jian","踏":"ta","踩":"cai","踪":"zong","蹄":"ti","身":"shen","躲":"duo","軍":"jun","輝":"hui","輟":"chuo","车":"che","轨":"gui","转":"zhuan","轮":"lun","软":"ruan","轰":"hong","轴":"zhou","轶":"yi","轻":"qing","载":"zai","较":"jiao","辅":"fu","辆":"liang","辈":"bei","辉":"hui","辍":"chuo","辎":"zi","辑":"ji","输":"shu","辕":"yuan","辖":"xia","辗":"nian","辛":"xin","辜":"gu","辞":"ci","辟":"pi","辨":"bian","辩":"bian","辫":"bian","辰":"chen","边":"bian","辽":"liao","达":"da","迁":"qian","迂":"yu","迅":"xun","过":"guo","迈":"mai","迎":"ying","运":"yun","近":"jin","返":"fan","还":"hai","这":"zhe","进":"jin","远":"yuan","连":"lian","迟":"chi","迪":"di","迫":"po","迭":"die","述":"shu","迷":"mi","迹":"ji","追":"zhui","退":"tui","送":"song","适":"shi","逃":"tao","逆":"ni","选":"xuan","逊":"xun","透":"tou","逐":"zhu","递":"di","途":"tu","通":"tong","逝":"shi","速":"su","造":"zao","逮":"dai","進":"jin","逵":"kui","逸":"yi","逼":"bi","遂":"sui","遇":"yu","遊":"you","遍":"bian","過":"guo","遏":"e","道":"dao","遗":"yi","遣":"qian","遥":"yao","適":"shi","遭":"zao","遴":"lin","遵":"zun","遷":"qian","避":"bi","邀":"yao","邑":"yi","邓":"deng","邕":"yong","邛":"qiong","邢":"xing","那":"na","邦":"bang","邪":"xie","邮":"you","邯":"han","邱":"qiu","邳":"pi","邵":"shao","邸":"di","邹":"zou","邻":"lin","郃":"he","郊":"jiao","郎":"lang","郑":"zheng","郓":"yun","郛":"fu","郡":"jun","部":"bu","郭":"guo","郴":"chen","郸":"dan","都":"dou","郿":"mei","鄂":"e","鄜":"fu","鄠":"hu","鄱":"po","酉":"you","配":"pei","酒":"jiu","酝":"yun","酿":"niang","醒":"xing","醫":"yi","醴":"li","采":"cai","释":"shi","里":"li","重":"zhong","野":"ye","量":"liang","金":"jin","釜":"fu","鉴":"jian","錄":"lu","錕":"kun","録":"lu","鏖":"ao","针":"zhen","钊":"zhao","钟":"zhong","钢":"gang","钦":"qin","钧":"jun","钩":"gou","钱":"qian","钳":"qian","钻":"zuan","铁":"tie","铃":"ling","铅":"qian","铎":"duo","铜":"tong","铭":"ming","银":"yin","铸":"zhu","铺":"pu","链":"lian","铿":"keng","销":"xiao","锁":"suo","锋":"feng","锐":"rui","错":"cuo","锟":"kun","锡":"xi","锦":"jin","键":"jian","锴":"kai","锷":"e","锻":"duan","镇":"zhen","镒":"yi","镜":"jing","镣":"liao","镳":"biao","長":"chang","长":"chang","開":"kai","間":"jian","门":"men","闪":"shan","闭":"bi","问":"wen","闯":"chuang","闲":"xian","间":"jian","闷":"men","闸":"zha","闻":"wen","闽":"min","阀":"fa","阁":"ge","阅":"yue","阈":"yu","阎":"yan","阐":"chan","阔":"kuo","阜":"fu","队":"dui","阡":"qian","阪":"ban","防":"fang","阳":"yang","阴":"yin","阵":"zhen","阶":"jie","阻":"zu","阿":"a","陀":"tuo","陂":"bei","附":"fu","际":"ji","陆":"lu","陇":"long","陈":"chen","陉":"xing","降":"jiang","限":"xian","陕":"shan","陡":"dou","院":"yuan","除":"chu","险":"xian","陪":"pei","陳":"chen","陵":"ling","陶":"tao","陷":"xian","陸":"lu","陽":"yang","隆":"long","随":"sui","隐":"yin","隔":"ge","隘":"ai","隙":"xi","障":"zhang","隧":"sui","隰":"xi","隶":"li","难":"nan","雁":"yan","雄":"xiong","雅":"ya","集":"ji","雇":"gu","雒":"luo","雨":"yu","雩":"yu","雪":"xue","雳":"li","零":"ling","雷":"lei","電":"dian","雾":"wu","需":"xu","霄":"xiao","震":"zhen","霍":"huo","霖":"lin","霜":"shuang","霞":"xia","露":"lu","霸":"ba","霹":"pi","青":"qing","靖":"jing","静":"jing","非":"fei","靠":"kao","面":"mian","革":"ge","靶":"ba","鞋":"xie","鞍":"an","韦":"wei","韩":"han","韬":"tao","音":"yin","韵":"yun","韶":"shao","頁":"ye","項":"xiang","頻":"bin","页":"ye","顶":"ding","项":"xiang","顺":"shun","须":"xu","顽":"wan","顾":"gu","顿":"dun","颁":"ban","颂":"song","预":"yu","领":"ling","颌":"he","颍":"ying","频":"pin","颖":"ying","颗":"ke","题":"ti","颜":"yan","风":"feng","飚":"biao","飞":"fei","食":"shi","餐":"can","館":"guan","饥":"ji","饶":"rao","饷":"xiang","饿":"e","馆":"guan","馈":"kui","首":"shou","香":"xiang","駐":"zhu","驅":"qu","马":"ma","驰":"chi","驱":"qu","驳":"bo","驴":"lv","驶":"shi","驹":"ju","驻":"zhu","驼":"tuo","驾":"jia","驿":"yi","骁":"xiao","骆":"luo","骋":"cheng","验":"yan","骏":"jun","骑":"qi","骨":"gu","骸":"hai","骼":"ge","高":"gao","鬼":"gui","魂":"hun","魅":"mei","魏":"wei","魔":"mo","鮀":"tuo","鱼":"yu","鲁":"lu","鲜":"xian","鸡":"ji","鸣":"ming","鸦":"ya","鸭":"ya","鸳":"yuan","鸿":"hong","鹏":"peng","鹤":"he","鹿":"lu","麒":"qi","麓":"lu","麟":"lin","麦":"mai","麻":"ma","黄":"huang","黎":"li","黑":"hei","黔":"qian","默":"mo","黟":"yi","黨":"dang","鼎":"ding","鼐":"nai","鼓":"gu","鼻":"bi","齐":"qi","龄":"ling","龙":"long","龚":"gong","龟":"gui"},"overrides":{"上海四行仓库":"shang hai si hang cang ku","上海文化界发表对外呼吁":"shang hai wen hua jie fa biao dui wai hu yu","中共代表团抵达重庆":"zhong gong dai biao tuan di da chong qing","中国人民志愿军跨过鸭绿江":"zhong guo ren min zhi yuan jun kua guo ya lu jiang","中国人民银行成立":"zhong guo ren min yin hang cheng li","中国战区受降典礼":"zhong guo zhan qu shou xiang dian li","中英在重庆签订新约":"zhong ying zai chong qing qian ding xin yue","主持西藏问题谈判":"zhu chi xi zang wen ti tan pan","云南重九起义":"yun nan chong jiu qi yi","八路军太行":"ba lu jun tai hang","六安":"lu an","共同率领红二六军团长征":"gong tong shuai ling hong er liu jun tuan chang zheng","出击澧水下游补充给养":"chu ji li shui xia you bu chong ji yang","华中军政长官公署":"hua zhong jun zheng zhang guan gong shu","华中军政长官公署所属部队":"hua zhong jun zheng zhang guan gong shu suo shu bu dui","厦门":"xia men","厦门岛与鼓浪屿解放":"xia men dao yu gu lang yu jie fang","参与重建鄂豫边解放区":"can yu chong jian e yu bian jie fang qu","发动云南重九起义":"fa dong yun nan chong jiu qi yi","发动复辟":"fa dong fu bi","四川保路运动与成都血案":"si chuan bao lu yun dong yu cheng du xue an","四行仓库守军坚守闸北":"si hang cang ku shou jun jian shou zha bei","国军成都方向":"guo jun cheng du fang xiang","国军蚌埠桥头":"guo jun beng bu qiao tou","国民政府宣布迁往重庆":"guo min zheng fu xuan bu qian wang chong qing","在桑植重建武装":"zai sang zhi chong jian wu zhuang","在重庆从事地下工作":"zai chong qing cong shi di xia gong zuo","在重庆创办育才学校":"zai chong qing chuang ban yu cai xue xiao","太行山":"tai hang shan","太行山区":"tai hang shan qu","太行山南段":"tai hang shan nan duan","孙中山重返广州":"sun zhong shan chong fan guang zhou","寻乌调查与反对本本主义":"xun wu diao cha yu fan dui ben ben zhu yi","山西都督府":"shan xi du du fu","山西都督府晋军":"shan xi du du fu jin jun","川东与重庆解放区":"chuan dong yu chong qing jie fang qu","工兵重新架桥":"gong bing chong xin jia qiao","张勋复辟":"zhang xun fu bi","往返延安促成重庆谈判":"wang fan yan an cu cheng chong qing tan pan","成都":"cheng du","成都与川中解放区":"cheng du yu chuan zhong jie fang qu","成都举行入城式":"cheng du ju xing ru cheng shi","成都解放":"cheng du jie fang","指挥侵华日军围攻太行根据地":"zhi hui qin hua ri jun wei gong tai hang gen ju di","新四军军部在盐城重建":"xin si jun jun bu zai yan cheng chong jian","日军厦门岛":"ri jun xia men dao","日机大规模轰炸重庆":"ri ji da gui mo hong zha chong qing","旧国会重新开会":"jiu guo hui chong xin kai hui","昆明重九起义":"kun ming chong jiu qi yi","昌都城区解放":"chang du cheng qu jie fang","曾希圣":"zeng xi sheng","曾春鉴":"zeng chun jian","曾生":"zeng sheng","柏林":"bo lin","柏林等地":"bo lin deng di","海南特别行政区长官公署":"hai nan te bie xing zheng qu zhang guan gong shu","海参崴":"hai shen wai","清室复辟政权":"qing shi fu bi zheng quan","率团赴南京呼吁和平":"lv tuan fu nan jing hu yu he ping","率部坚守四行仓库":"lv bu jian shou si hang cang ku","第九战区司令长官部":"di jiu zhan qu si ling zhang guan bu","第五战区司令长官部":"di wu zhan qu si ling zhang guan bu","组织中国古建筑调查测绘":"zu zhi zhong guo gu jian zhu diao cha ce hui","组织导弹和核试验基地建设":"zu zhi dao dan he he shi yan ji di jian she","统率国民革命军北伐":"tong shuai guo min ge ming jun bei fa","薄一波":"bo yi bo","蚌埠":"beng bu","蚌埠与固镇":"beng bu yu gu zhen","蚌埠与淮河沿线":"beng bu yu huai he yan xian","蚌埠北援集团":"beng bu bei yuan ji tuan","西藏和平解放":"xi zang he ping jie fang","西藏地方政府":"xi zang di fang zheng fu","西藏地方政府和谈代表团":"xi zang di fang zheng fu he tan dai biao tuan","赴苏联从事纪录片音乐工作":"fu su lian cong shi ji lu pian yin yue gong zuo","重庆":"chong qing","重庆各界组织反内战联合会":"chong qing ge jie zu zhi fan nei zhan lian he hui","重庆至仰光航线开通":"chong qing zhi yang guang hang xian kai tong","重庆解放":"chong qing jie fang","重庆谈判开始":"chong qing tan pan kai shi","重建武汉大学哲学系":"chong jian wu han da xue zhe xue xi","长冈乡和才溪乡调查":"chang gang xiang he cai xi xiang diao cha","闽南与厦门解放区":"min nan yu xia men jie fang qu","阿q正传开始连载":"a q zheng zhuan kai shi lian zai","毛泽覃":"mao ze tan","江竹筠":"jiang zhu yun","李公朴":"li gong pu","单县":"shan xian","长沙":"chang sha","长征":"chang zheng","长征时期":"chang zheng shi qi","长征全程":"chang zheng quan cheng"},"names":["林彪","聂荣臻","彭德怀","陈赓","杨尚昆","宋任穷","朱德","刘伯承","毛泽东","周恩来","邓小平","王稼祥","张闻天","洛甫","博古","秦邦宪","李德","奥托布劳恩","华夫","刘少奇","陈云","张国焘","董振堂","陈树湘","杨成武","耿飚","左权","叶剑英","李卓然","徐向前","陈昌浩","李天佑","钟赤兵","陈光","刘亚楼","杨勇","沈述清","黄克诚","张宗逊","韩伟","罗荣桓","罗炳辉","蔡树藩","蒋介石","蒋中正","白崇禧","李宗仁","何键","薛岳","刘建绪","周浑元","陈济棠","胡震","黄冕昌","杜中美","易荡平","汤世积","曾春鉴","吴子雄","程翠林","韩振纪","李维汉","罗迈","邓发","李聚奎","赖传珠","彭绍辉","萧华","肖华","白志文","罗元发","曹德清","徐策","陈伯钧","王光道","周昆","黄甦","黄苏","项英","陈毅","陈世俊","粟裕","刘英","刘声沐","可夫","何克全","凯丰","李富春","林伯渠","林祖涵","伍修权","吴寿泉","杨得志","韦国清","贺龙","任弼时","关向应","萧克","王震","王树声","徐海东","程子华","吴焕先","韩先楚","刘震","王明","陈绍禹","孙中山","袁世凯","蔡锷","张作霖","黄兴","宋教仁","蔡元培","章太炎","胡汉民","廖仲恺","汪精卫","唐绍仪","孙武","蒋翊武","黎元洪","段祺瑞","冯国璋","徐世昌","曹锟","吴佩孚","张勋","段芝贵","阎锡山","唐继尧","陆荣廷","陈炯明","梁启超","张謇","詹天佑","严复","林纾","鲁迅","陈独秀","李大钊","冯玉祥","孙传芳","郭松龄","宋庆龄","胡适","瞿秋白","李立三","邓中夏","彭湃","恽代英","叶挺","林祥谦","施洋","顾正红","李达","陈望道","何香凝","李济深","邹韬奋","陶行知","宋哲元","佟麟阁","赵登禹","谢晋元","张自忠","卫立煌","孙连仲","戴安澜","杜聿明","孙立人","方先觉","余程万","龙云","杨靖宇","赵尚志","松井石根","冈村宁次","陈纳德","冼星海","梅贻琦","黄炎培","张澜","沈钧儒","李公朴","闻一多","马叙伦","史良","许德珩","张学良","杨虎城","傅作义","陈诚","张治中","张伯苓","林巧稚","梁思成","马寅初","柳亚子","李先念","谭政","谭世名","萧劲光","肖劲光","张云逸","张运镒","罗瑞卿","许光达","许德华","陈明仁","陶峙岳","董其武","董必武","邓颖超","王若飞","蔡和森","方志敏","刘志丹","谢子长","赵一曼","李坤泰","彭雪枫","向警予","向俊贤","陈潭秋","贺子珍","何叔衡","张太雷","王尽美","邓恩铭","李汉俊","刘仁静","陈公博","周佛海","包惠僧","毛泽民","毛泽覃","邓萍","卢德铭","韦拔群","刘伯坚","刘胡兰","江竹筠","江姐","白求恩","张思德","黄公略","赵世炎","陈延年","罗亦农","夏明翰","王尔琢","何孟雄","徐特立","谢觉哉","何长工","吴玉章","高岗","李井泉","邓子恢","彭真","薄一波","陆定一","习仲勋","康生","张鼎丞","曾希圣","冯白驹","曾生","谭震林","王平","王宏坤","王建安","王新亭","邓华","叶飞","甘泗淇","吕正操","朱良才","许世友","苏振华","李达上将","李涛","李志民","李克农","杨至成","陈士榘","陈再道","陈奇涵","陈锡联","周士第","周桓","周纯全","赵尔陆","洪学智","钟期光","贺炳炎","郭天民","唐亮","宋时轮","傅秋涛","傅钟","张爱萍","黄永胜","阎红彦","谢富治","乌兰夫"]}

// Shared by the map, timeline, watch list and the in-page encyclopedia. Full names
// outrank prefixes and abbreviations. Ties are retained in their original order.
const atlasQuery=(()=>{
 const {singles,overrides}=atlasPhonetics
 const forms=new Map(),names=new Set(atlasPhonetics.names)
 const normalize=s=>String(s??'').normalize('NFKD').toLowerCase().replace(/u\u0308|u:/g,'v').replace(/[^\p{Script=Han}〇a-z0-9]/gu,'')
 const otherReadings={'江竹筠':['jiangzhujun','jzj'],'毛泽覃':['maozeqin','mzq'],'六安':['liuan','la']}
 const compact=s=>s.replace(/[一二三四五六七八九零〇十]+/g,t=>{
  const digits=t.replace(/[一二三四五六七八九零〇]/g,c=>'〇一二三四五六七八九'.indexOf(c==='零'?'〇':c))
  return digits.replace(/^(\d)?十(\d)?$/,(_,a,b)=>(a||'1')+(b||'0'))
 })
 function spelling(text){
  let f=forms.get(text)
  if(f)return f
  const literal=normalize(text)
  const tokens=Object.hasOwn(overrides,literal)?overrides[literal].split(' '):[...literal].map(c=>singles[c]||c)
  const full=tokens.join(''),abbr=tokens.map(s=>s[0]).join('')
  f={literal,full,abbr,alternate:Object.hasOwn(otherReadings,literal)?otherReadings[literal]:[]}
  if(names.has(literal)&&tokens.length<=4){
   const mixed=tokens.reduce((a,t)=>a.flatMap(p=>[p+t,p+t[0]]),[''])
   f.alternate=[...f.alternate,...mixed.filter(t=>t!==full&&t!==abbr)]
  }
  if(full.includes('v'))f.alternate=[...f.alternate,full.replaceAll('v','u')]
  if(/[一二三四五六七八九零〇十]/.test(literal)){
   const asNumber=compact(literal),numeric=[...asNumber].map(c=>singles[c]||c)
   f.alternate=[...f.alternate,asNumber,numeric.join(''),numeric.map(t=>t[0]).join('')]
  }
  if(forms.size<24000)forms.set(text,f)
  return f
 }
 return raw=>{
  const q=normalize(raw),roman=/[a-z]/.test(q),scores=new Map()
  const variants=roman&&/[^a-z0-9]/.test(q)?[spelling(q).full,spelling(q).abbr]:[q]
  const rank=(s,key,weight)=>{
   if(s===key)return weight
   if(s.startsWith(key))return 630+Math.round(weight/20)-Math.min(120,s.length)
   if(key.length>1&&s.includes(key))return 320-Math.min(100,s.length)
   return 0
  }
  const score=value=>{
   if(!q)return 1
   if(Array.isArray(value))return Math.max(0,...value.map(score))
   if(!value)return 0
   const text=String(value)
   if(scores.has(text))return scores.get(text)
   let n=0
   if(text.length>70){
    if(!roman&&normalize(text).includes(q))n=30
   }else if(!roman&&!/\d/.test(q)){
    const s=normalize(text)
    n=s===q?1300:s.startsWith(q)?800-Math.min(s.length,100):s.includes(q)?400-Math.min(s.length,100):0
   }else{
    const f=spelling(text)
    n=rank(f.literal,q,1300)
    for(const key of variants){
     if(roman)n=Math.max(n,rank(f.full,key,1200),rank(f.abbr,key,1100))
     for(const extra of f.alternate)n=Math.max(n,rank(extra,key,1050))
    }
   }
   if(/（上将）$|（学者）$/.test(text))n=Math.max(n,score(text.slice(0,-4))-1)
   scores.set(text,n)
   return n
  }
  const has=v=>score(v)>0
  // Once an entire name or alias matches, a coincidental run of initials in another
  // person's long résumé must not turn that person into a homophone candidate.
  const nameHit=roman&&atlasPhonetics.names.some(n=>score(n)>=1000)
  const personMatches=p=>score([p.name,p.alias])>=1000
  return {q,roman,score,has,nameHit,personMatches,order:field=>(a,b)=>score(field(b))-score(field(a))}
 }
})()

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const ic=k=>`<svg viewBox="0 0 24 24" class="ico" aria-hidden="true">${icons[k]||''}</svg>`
$$('[data-i]').forEach(el=>el.outerHTML=ic(el.dataset.i))
const B=(a,t,v='',c='',title='')=>{
 if(!title)title=a==='person'?'查看人物档案 · '+v:a==='place'?'在地图上定位 · '+v:a==='unit'||a==='route'?'查看部队沿革 · '+v:''
 return `<button class="${c}" data-a="${a}" data-v="${esc(v)}" ${title?'title="'+esc(title)+'"':''}>${t}</button>`}
const iso=d=>new Date(d).toISOString().slice(0,10),add=(s,i)=>iso(Date.parse(s)+86400000*i)
const delta=(s,t)=>Math.round((Date.parse(t)-Date.parse(s))/86400000), cn=s=>s?.replaceAll('-','.'), md=s=>+s.slice(5,7)+'月'+ +s.slice(8)+'日'
const unique=a=>[...new Set(a.filter(Boolean))], sorted=a=>[...a].sort((a,b)=>a.date.localeCompare(b.date))
const index=a=>Object.fromEntries(a.map(x=>[x.name,x]))
const {days,places,people,units,images,sources,long}=db, U=index(units),P=index(people)
const first=days[0].date,last=days.at(-1).date,wideStart=db.range.start,wideEnd=db.range.end,engine=createAtlas(db)
const state={date:'1911-10-10',history:true,only:false,zones:true,interactions:true,recent:true,cameraKey:"",skip:false,context:true,trailDays:-1,lens:'all',powers:true,muted:new Set(),ghosts:true,legend:true,wide:true,concurrent:true,phase:0,dark:true,follow:false,stack:[],fold:false,future:false,unit:'',person:'',hidden:new Set(),level:-1,enemy:true,tracks:true,labels:true,allied:true,speed:1,playing:false}
const touchAtlas=()=>matchMedia("(max-width:1180px), (max-width:1366px) and (pointer:coarse)").matches
let touchDayOpen=false
const small=()=>innerWidth<=760,inBattle=()=>state.date>=first&&state.date<=last, day=()=>days.find(d=>d.date===state.date)
const head=()=>state.stack.at(-1), span=()=>!state.wide?[first,last]:!state.history?[wideStart,wideEnd]:typeof scopeWindow==='function'?scopeWindow():[db.range.historyStart,db.range.historyEnd]
const active=(r,d=state.date)=>(!r.start||r.start<=d)&&(!r.end||r.end>=d)
const findRole=p=>p&&focusRecord(p.name).role
const fallen=p=>p?.death&&p.death<state.date.slice(0,p.death.length)
const years=p=>{if(!p?.birth||p.birth>state.date||fallen(p))return '';let n=+state.date.slice(0,4)-Number(p.birth.slice(0,4));if(!Number.isFinite(n)||n<0)return '';return p.birth.length===10?(n-(state.date.slice(5)<p.birth.slice(5)?1:0))+' 岁':'约 '+n+' 岁'}
const previous=arr=>arr.filter(e=>e.date<=state.date).at(-1)
const children=n=>units.filter(u=>u.parent===n&&active(u))
function branch(n){let a=[];while(U[n]&&!a.includes(n)){a.unshift(n);n=U[n].parent}return a}
const red=u=>u.side==='红军'
const onMap=u=>active(u)&&!branch(u.name).some(n=>state.hidden.has(n))&&(red(u)?state.allied:state.enemy)
const nowTrack=u=>u&&previous(u.track)
const lookup=(p)=>places[p]||null
const eventId=(d,i)=>d.date+'#'+i
const eventKeys=days.flatMap(d=>d.events.map((e,i)=>eventId(d,i)))
const getEvent=id=>{let [date,i]=id.split('#');const d=days.find(x=>x.date===date);return {...d.events[+i],date}}
const longTitle=e=>e.name==='遵义'?'遵义会议':e.name==='两河口'?'两河口会议':/渡赤水|再入遵义/.test(e.name)?e.name+' · '+e.title:e.title
const dayRecords=()=>long.filter(e=>e.date<=state.date&&(e.end||e.date)>=state.date)
const A=index(db.armies),oldRoutes=['中央红军','红二方面军','红四方面军','红二十五军']
const formations=db.armies.map(a=>a.name),regional=formations.filter(n=>!A[n].campaign)
const armyName=()=>head()?.type==='route'?head().key:''
const armyTerm=(n,date=state.date)=>engine.term(n,date)
const listedRole=p=>p&&(fallen(p)||p.birth&&p.birth>state.date)?'':findRole(p)?.title||engine.episodes(p?.name).find(e=>active(e))?.role||formations.flatMap(n=>armyTerm(n)?.leaders||[]).find(l=>l[0]===p?.name)?.[1]
const tacticList=()=>db.tactics[state.date]||[]
const locations=unique([...Object.keys(places),...days.flatMap(d=>d.events.map(e=>e.place))])
const lives=n=>engine.records(n),focusRecord=n=>engine.personAt(n,state.date,state.phase)||{}
const relatedNames=unique([...units.flatMap(u=>u.leaders||[]),...days.flatMap(d=>d.events.flatMap(e=>e.people||[])),...people.flatMap(p=>p.related||[])])
for(const n of relatedNames){if(!P[n]&&typeof n==='string'&&n.length>=2){
 const uu=units.filter(u=>u.leaders?.includes(n))
 const p={name:n,group:'关联人物',roles:[],life:[],related:[],src:unique(uu.flatMap(u=>u.src)),associations:uu.map(u=>u.name)}
 people.push(p);P[n]=p
}}
const aliases={}
for(const p of people)for(let a of (Array.isArray(p.alias)?p.alias:[p.alias]).filter(Boolean))if(a.length>1&&!P[a])aliases[a]=p.name
const orgLinks=Object.fromEntries(db.forces.filter(f=>f.name.length>=4&&!places[f.name]&&!U[f.name]&&!P[f.name]).map(f=>[f.name,f.key]))
Object.assign(orgLinks,{八路军:"eighth",新四军:"fourth"})
const familiarPlaces=new Set('中国 全国 国内 东北 西北 华北 华南 华东 华中 西南 北方 南方 中原 江南 江北 长江 黄河 珠江 黄海 东海 南海 渤海 太平洋 亚洲 欧洲 美洲 日本 苏联 法国 美国 德国 英国 印度 越南 朝鲜 蒙古 缅甸 加拿大 俄罗斯 新加坡 巴黎 东京 莫斯科 伦敦 纽约 北京 北平 上海 南京 天津 武汉 汉口 武昌 重庆 广州 成都 沈阳 西安 长沙 福州 昆明 南昌 哈尔滨 长春 济南 太原 兰州 杭州 贵阳 南宁 郑州 西宁 石家庄 深圳 台湾 香港 澳门 台北 山东 河南 河北 湖北 湖南 江西 江苏 浙江 安徽 福建 广东 广西 四川 贵州 云南 甘肃 辽宁 吉林 黑龙江 内蒙古 新疆 陕西 宁夏 青海 西藏 山西 海南 延安 遵义 井冈山'.split(' '))
const noJumpWords=['中央军委','中央军政','中央军事','中央军校','中央军区','中央军政委员会','中国人民解放军','红军长征']
const linkables=unique([...noJumpWords,...Object.keys(orgLinks),...Object.keys(P),...Object.keys(U),...formations,...Object.keys(aliases),...locations.filter(x=>x.length>=2)]).sort((a,b)=>b.length-a.length)
const re=new RegExp('('+linkables.filter(n=>!/[.*+?^$(){}|[\]\\]/.test(n)).join('|')+')','g')
function prose(s,except='',atDate=state.date){
 const highlighted=new Set()
 return String(s||'').split(re).map((piece,i)=>{
  if(i%2===0||noJumpWords.includes(piece)||piece===except||aliases[piece]===except)return esc(piece)
  const target=piece==='李达'&&/晋冀鲁豫|参谋长|第二野战军|金寨|刘邓大军/.test(s)?'李达（上将）':aliases[piece]||piece
  const action=P[target]?'person':U[piece]||A[piece]?'unit':orgLinks[piece]?'force':'place'
  if(action==='place'){
   if(familiarPlaces.has(piece)||highlighted.has(piece)||highlighted.size>=2)return esc(piece)
   highlighted.add(piece)
  }
  const matched=action==='force'&&(piece==='华中军区'||piece==='太原绥靖公署'||piece==='国民政府')?db.forces.find(t=>t.name===piece&&t.start.slice(0,atDate.length)<=atDate&&t.end.slice(0,atDate.length)>=atDate):null
  return B(action,esc(piece),action==='force'?matched?.key||orgLinks[piece]:target,'link',action==='force'?'查看势力详情 · '+piece:'')
 }).join('')
}
function avatar(n){
 let p=images[n]
 return p?`<img draggable="false" class="face" src="${p.uri}" style="object-position:${p.position}" alt="${n}">`:`<span class="face noimg">${esc(n[0])}</span>`
}
function peopleRow(names){
 if(!names?.length)return ''
 return `<div class="who">${unique(names||[]).filter(n=>P[n]).map(n=>B('person',avatar(n)+'<span>'+n+'</span>',n,'human')).join('')}</div>`
}
function unitRow(names){return `<div class="unitrow">${unique(names||[]).filter(n=>U[n]||A[n]).map(n=>B('unit',ic('Flag')+(A[n]?periodName(n):n),n,'tag '+(A[n]||red(U[n])?'':'blue'))).join('')}</div>`}
let panelSources=null
const refs=s=>{let keys=unique(s||[]).filter(k=>sources[k]);if(panelSources){for(const k of keys)panelSources.add(k);return ''}return keys.length?B('refs',ic('BookOpen')+'史料依据 · '+keys.length,keys.join(','),'refs'):''}
function record(e,except=''){
 let label=cn(e.date)+esc(e.season||'')+(e.end&&e.end!==e.date?' — '+cn(e.end):'')
 let canGo=e.date.length===10&&e.date>=db.range.historyStart&&e.date<=db.range.historyEnd
 return `<div class="record ${e.date===state.date?'today':''}"><div>${canGo?B(e.kind||'at',label+' '+ic('ArrowRight'),e.id??e.date,'link'):label}${e.place&&lookup(e.place)?familiarPlaces.has(e.place)?'<span class="plainLoc">'+esc(e.place)+'</span>':B('place',e.place,e.place,'loc'):''}</div><p>${e.act?'<b>'+esc(e.title)+'</b>　':''}${prose(e.text,except,e.date)}</p>${refs(e.src)}</div>`
}
function section(title,html,more=''){return html?`<div class="part"><h3>${title}${more}</h3>${html}</div>`:''}
function heading(kicker,title,sub=''){return `<div class="heading"><div class="kicker">${kicker}</div><h2>${title}</h2>${sub?'<div class="sub">'+sub+'</div>':''}</div>`}
function earlier(a,n){let arr=[...a].reverse();return arr.map(e=>record(e,n)).join('')}
function later(a,n){return a.length?`<details class="after" ${state.future?'open':''}><summary>${ic('ChevronRight')}后续经历 <span>${a.length}</span></summary>${a.map(e=>record(e,n)).join('')}</details>`:''}
function notice(msg){
 clearTimeout(notice.timer);$('#toast').textContent=msg;$('#toast').hidden=false
 notice.timer=setTimeout(()=>$('#toast').hidden=true,2400)
}

// One measured itinerary per formation. Rendering, following and the diary read it together.
const routeColors=['#d54330','#178f85','#8c63c9','#cf861d','#b84c76','#15799a','#487a40','#6c6086']
const routeInks=['#ff684f','#3edfc4','#caabff','#ffbd57','#ffa1c8','#6fd9ff','#bade80','#bea3e4']
const routeColor=n=>(state.dark?routeInks:routeColors)[formations.indexOf(n)%routeInks.length]
const routeData=Object.fromEntries(formations.map(n=>[n,engine.itinerary(n)]))
const routePoint=n=>engine.position(n,state.date,state.phase)
const periodName=(n,date=state.date)=>(armyTerm(n,date)?.label||n).split(' · ')[0]
const contemporaries=()=>regional.filter(n=>routePoint(n).period)
const activityRow=e=>B('activity','<small>'+cn(e.start)+' · '+esc(e.place||e.kind)+'</small>'+esc(e.title)+ic('ChevronRight'),e.id,'row')
const asRecord=e=>({date:e.start,end:e.end,text:e.title+'。'+e.text,place:e.place,src:e.src,kind:'activity',id:e.id})
function activityBlock(e,except=''){
 const info=cn(e.start)+(e.end!==e.start?' — '+cn(e.end):'')
 return '<div class="record areaStory"><div>'+B('activity',info+ic('ArrowRight'),e.id,'link')+(e.place?B('place',ic('MapPin')+e.place,e.place,'loc'):'')+'</div><b>'+esc(e.title)+'</b><p>'+prose(e.text,except)+'</p>'+peopleRow(e.present.filter(n=>n!==except))+refs(e.src)+'</div>'
}
const routeRecords=n=>long.filter(e=>e.unit===n)
const eventName=e=>e.chapter?'湘江战役':longTitle(e)
const chapterLabel='湘江战役'
function eventAt(e){
 const index=long.indexOf(e)
 return B(e.chapter?'battle':'march',`<small>${cn(e.date)} · ${e.place}</small><b>${eventName(e)}</b><span>${esc(e.text)}</span>`,e.chapter?(inBattle()?state.date:e.date):index,'item chronicle')
}
const journeyRow=(n)=>{
 const route=routePoint(n),term=armyTerm(n)
 const reg=route.period
 const loc=reg?(reg.area||reg.place):!route.coord?'当日位置待考':route.moving?route.current.place+' → '+route.next.place:route.current.place
 const who=reg?.present.slice(0,2).join('、')
 return B('route',`<i style="--c:${routeColor(n)}"></i><b>${esc(periodName(n))}${!A[n].campaign&&who?'<em>'+who+'</em>':''}</b><small>${esc(loc)}</small>${ic('ChevronRight')}`,n,'journeyRow',n+' · '+(term?.label||'')+' · '+loc)
}
function armyPanel(n){
 const a=A[n],r=routePoint(n),term=armyTerm(n),leaders=term?.leaders||[]
 const notes=routeRecords(n),history=[...a.history,...engine.activities(n).map(asRecord)]
 const earlierRows=sorted([...notes,...history]).filter(e=>e.date<=state.date).reverse()
 if(r.period)earlierRows.sort((a,b)=>Number(b.id===r.period.id)-Number(a.id===r.period.id))
 const upcoming=sorted([...notes,...history]).filter(e=>e.date>state.date)
 const render=e=>e.kind==='activity'?activityBlock(engine.resolve(e.id),n):e.unit?eventAt(e):record(e,n)
 const activeLeg=r.period?'活动区 · '+esc(r.period.area||r.period.place):!r.coord?'当日位置待考':r.next&&!r.next.gap&&r.next.total?r.current.place+' → '+r.next.place:r.current.place
 const key=term?.label&&term.label!==n?term.label:''
 return `<div class="kicker">${cn(state.date)} · 部队沿革 ${followBtn()}</div>
 <div class="between armytitle"><h2>${A[n].campaign?n:periodName(n)}</h2>${B('units','切换部队'+ic('ChevronDown'),'','link')}</div>
 <div class="leg">${ic('MapPin')}${activeLeg}</div>
 ${key&&key!==(a.campaign?n:periodName(n))?'<div class="note">'+key+'</div>':''}
 ${mileage(n)}<div class="commands">${leaders.map(([who,post])=>B('person','<span>'+post+'</span>'+who,who)).join('')}</div>
 ${routeComposition(n)}<details class="synopsis" ${head().intro?'open':''}><summary>建制简介与依据</summary>
 <p class="remark">${prose(a.desc,n)}</p>${refs(unique([...a.src,...(term?.src||[])]))}</details>
 <div class="historyHead"><h3>沿革与行动</h3>${B('future','后续 '+upcoming.length+ic('ChevronDown'),'','link')}</div>
 ${head().future||state.future?'<div class="upcoming">'+upcoming.map(render).join('')+'</div>':''}
 <div class="diary">${earlierRows.map(render).join('')||'<p class="note">还没有到这支部队的首条记录。</p>'}</div>`
}
function unitCoord(u){
 const at=nowTrack(u)
 if(!at||at.date!==state.date)return
 const start=lookup(at.place)
 if(!state.phase||state.date===last)return start
 const next=u.track.find(e=>e.date===add(state.date,1))
 if(!next)return start
 const end=lookup(next.place)
 return start.map((n,i)=>n+(end[i]-n)*state.phase)
}

const followBtn=()=>{
 const k=detailKey(),on=watch.includes(k),follow=on&&state.follow&&(!state.cameraKey||state.cameraKey===k)
 return '<div class="objectTools">'+B('locate',ic('MapPin')+(on?'取消定位':'定位'),k,'followBtn '+(on?'picked':''),on?'从地图移除此项':'把这项加到地图，保留镜头与已有定位')+B('bring','移到眼前',k,'followBtn','只移动一次镜头，保留定位')+B('objectFollow',ic('LocateFixed')+(follow?'停止跟随':'跟随'),k,'followBtn '+(follow?'picked':''),'镜头跟随当前对象，其他定位保留')+'</div>'
}
const jump=(v,t)=>B('go',ic('CalendarDays')+cn(v)+' · '+t,v,'jump')
function snapshot(){
 const d=day()
 if(activeOp())return operationPanel(activeOp())
 if(!d||state.wide)return resultCard()+widePanel()
 const i=days.indexOf(d), count=d.events.length
 const tactics=tacticList().map((v,j)=>B('tactic',`<strong>${v.kind}</strong><span>${v.unit} · ${v.label}</span>${ic('ChevronRight')}`,j,'maneuver '+(red(U[v.unit])?'':'opponent'))).join('')
 const marks=d.events.map((e,j)=>B('event',`<span class="evloc">${esc(e.place)}<small>${e.time}</small></span><span class="evtitle">${e.title}</span>${ic('ChevronRight')}`,eventId(d,j),'evline')).join('')
 const persons=unique(d.events.flatMap(e=>e.people||[]))
 return heading(`<span class="chapter">湘江战役</span> ${i===0?'战前部署':i===1?'战前展开':i<=6?'第 '+(i-1)+' 日':'战后转移'}<span class="rdate">${cn(d.date)}</span>`,d.title)+
 `<p class="summary">${prose(d.text)}</p>`+
 section('攻防与行军',tactics,B('replay','重演'+ic('Play'),'','link'))+
 section('当日战况',marks,`<em>${count} 条记录　${persons.length?B('who','人物 '+persons.length+ic('ChevronDown'),'','link'):''}</em>`)+
 (persons.length?section('在场人物',peopleRow(persons),'<em>按各地记录汇集</em>'):'')+
 section('相关部队',unitRow(unique(d.events.flatMap(e=>e.units||[]))))+
 refs(d.src)
}
function detailsPanel(e,isLong=false){
 const names=isLong?Object.keys(e.present||{}):e.people,us=isLong?[e.unit]:e.units
 const ttl=isLong?longTitle(e):e.title
 const sub=B('place',ic('MapPin')+esc(e.area||e.place),e.place,'loc')
 const pos=eventKeys.indexOf(head().key)
 const browse=isLong?'':`<div class="browse">${pos>0?B('adjacent',ic('ChevronLeft')+'上一条',eventKeys[pos-1]):'<span></span>'}<small>战况 ${pos+1} / ${eventKeys.length}</small>${pos<eventKeys.length-1?B('adjacent','下一条'+ic('ChevronRight'),eventKeys[pos+1]):'<span></span>'}</div>`
 return heading(cn(e.date)+(e.end?' — '+cn(e.end):'')+(e.time?' · '+e.time:''),ttl,sub)+
 `<p class="summary">${prose(e.text)}</p>`+
 browse+
 (names?.length?section(e.end?'期间有记录的人物':'在场人物',peopleRow(names)):'')+
 (isLong?Object.entries(e.present||{}).map(([p,t])=>`<p class="remark">${B('person',p,p,'link')}　${prose(t,p)}</p>`).join(''):'')+
 section('相关部队',unitRow(us))+refs(e.src)+
 (isLong?'':section('同日其他战况',days.find(d=>d.date===e.date).events.map((q,k)=>q.title===e.title?'':B('adjacent',q.place+' · '+q.title+ic('ChevronRight'),e.date+'#'+k,'row')).join('')))
}
function personPanel(n){
 const areaRows=db.activities.filter(e=>e.present.includes(n)),p=P[n],r=findRole(p),a=sorted([...(p.contributions||[]).map(e=>({...e,act:true})),...(p.appointments||[]),...p.roles.map(o=>({...o,date:o.start,text:o.title})),...(p.chronicle||[]),...lives(n),...areaRows.map(asRecord),...engine.episodes(n).map(episodeRecord),...engine.periods(n).map(e=>({date:e.start,end:e.end,place:e.place,text:e.title+(e.area&&e.area!==e.place?' · '+e.area:''),spanKey:e.id,src:e.src}))]).filter((e,i,rows)=>rows.findIndex(r=>r.date===e.date&&r.text===e.text)===i),before=a.filter(e=>e.date<=state.date),after=a.filter(e=>e.date>state.date)
 const at=before.filter(e=>!e.associationOnly&&!e.kind?.includes('activity')&&e.date===state.date&&e.place&&!e.end),prior=previous(before.filter(e=>!e.associationOnly&&e.place&&lookup(e.place)))
 const locs=unique(at.map(e=>e.place))
 const role=fallen(p)?cn(p.death)+' 去世':p.birth&&p.birth>state.date?'尚未出生':listedRole(p)|| (p.birth&&Number(state.date.slice(0,4))-Number(p.birth.slice(0,4))<16?'早年经历待补':p.associations?.length?'见关联部队':'当前任职待补')
 const {unit,reference,area,route,region,episode}=focusRecord(n)
 const isEngineer=unit?.name==='干部团'&&['1934-11-27','1934-11-28'].includes(state.date)
 const proof=focusRecord(n),why=evidenceLabel(proof)
 const loc=proof.overseas?esc(abroadText(proof.overseas)):why?esc(why):locs.length?locs.map(x=>familiarPlaces.has(x)?esc(x):B('place',x,x,'link')).join('、'):fallen(p)?'最后记录':area?(area.start?'活动区 · '+(area.area||area.place):'跨日事件 · '+area.place):region?esc(region.area)+' · 具体位置待考':episode?.place?(episode.from?episode.from+' → ':'')+episode.place+(episode.from?' · 行程示意':episode.start!==episode.end?' · 活动区':''):'本人位置待考'
 const extra=why?'':reference?`<div class="note">头像随${B('unit',unit.name,unit.name,'link')} · ${isEngineer?'工兵连架桥任务地':'部队位置示意'}${route?'':' '+B('place',reference.place,reference.place,'link')}</div>`:(!locs.length&&prior&&!area)?`<div class="note">最近地名记录 · ${cn(prior.date)} ${B('place',prior.place,prior.place,'link')}${prior.end?'（事件期间）':''}</div>`:''
 const assoc=unique([r?.unit,proof.span?.unit,route,...(p.associations||[]),...(inBattle()?units.filter(u=>u.leaders.includes(n)).map(u=>u.name):[])])
 return `<div class="kicker">${cn(state.date)} · 人物档案 ${B('book',ic('BookOpen')+' 百科',p.id,'articleBook','在本页查看完整生平')}</div>
 <div class="bio slim">${avatar(n)}<h2>${n==='李达'?'李达（学者）':n}<small>${years(p)}</small></h2><em>${esc(p.alias?[p.alias].flat().join('、'):p.transition&&state.date>=p.transition?'起义将领':p.group)}</em></div>
 <div class="roleLine">${prose(role,n)}</div>${followBtn()}
 <div class="where">${ic('MapPin')}${loc}${extra}</div>`+
 periodCard(proof,role)+B('historyOne',ic('CalendarRange')+'跨年行迹'+ic('ChevronRight'),n,'historyJump')+interactionLinks(n)+commandLinks(n)+unitRow(assoc)+
 (episode?episodePanel(episode):'')+
 (area?.start||region?section('同期活动',activityBlock(area||region,n)):'')+
 (area?.start?'<div class="regionNote">按资料所载活动范围示意，图标仅标示区域参考点。</div>':'')+
 section('生平、任职与贡献',earlier(before.filter(e=>!(e.spanKey&&e.spanKey===proof.span?.id)).filter(e=>e.id!==(area||region)?.id||!e.id),n)||'<p class="note">截至这一天，尚未收录更早的个人经历。</p>','<em>截至所选日期</em>')+
 later(sorted([...after,...(p.rank&&!p.chronicle?.some(e=>e.date.startsWith(String(p.rankYear))&&e.text.includes(p.rank))?[{date:String(p.rankYear),text:'获授'+p.rank+'军衔。',src:p.rankSrc}]:[])]),n)+
 (p.review?section(p.review.official?'文献评价':'史料评述','<p>'+prose(p.review.text,n)+'</p>'+refs(p.review.src)):'')+section('关联人物',peopleRow(p.related||[]),'<em>生平关联</em>')+refs(unique([...(p.src||[]),...(r?.src||[])]))
}
const servesHere=(u,n)=>u.name!=='红三十四师'||(n!=='程翠林'||state.date>='1934-11-29')&&(n!=='朱良才'||state.date<='1934-11-29')
function unitPanel(n){
 const u=U[n],tr=nowTrack(u),path=branch(n)
 const subs=inBattle()?children(n):[],known=active(u)&&inBattle(),actual=tr?.date===state.date
 const inferred=state.wide&&engine.unitAt(u.id,state.date,state.phase)
 let msg=inferred?.chain?'随上级 · '+inferred.chain.join(' › '):known?(actual?'当日记录':tr?'最近记录':'当日活动地点待考'):'编制资料以湘江战役为主'
 const route=n==='中央红军'?long.filter(e=>e.unit===n&&e.date>last).map(e=>({...e,kind:'march',id:long.indexOf(e),text:longTitle(e)})):[]
 const battles=days.flatMap(d=>d.events.map((e,i)=>e.units.includes(n)?{date:d.date,place:e.place,kind:'event',id:eventId(d,i),text:e.time+' · '+e.title,src:e.src}:null)).filter(Boolean)
 const trail=sorted([...u.history,...u.track,...battles,...route]).filter((e,i,a)=>a.findIndex(f=>f.date===e.date&&f.text===e.text)===i)
 return heading(cn(state.date)+' · 部队沿革'+followBtn(),(displayUnit(n)===n?n:displayUnit(n)+' · 原'+n),path.slice(0,-1).map(k=>B('unit',k,k,'link')).join(' › ')||u.side)+
 `<p class="summary">${prose(state.date>=last?u.desc:u.intro||u.desc,n)}</p>
 <div class="where">${ic('MapPin')}${msg} ${tr&&known?B('place',tr.place,tr.place,'link')+' '+cn(tr.date):''}
 ${tr&&known?'<p>'+prose(tr.text,n)+'</p>':''}</div>`+
 (state.wide&&!inBattle()?B('at','查看湘江战役编制'+ic('ChevronRight'),'1934-11-30','jump'):'')+
 (u.leaders?.length?section(known?'战役期间负责人':'湘江战役相关人物',peopleRow(u.leaders.filter(n=>!inBattle()||servesHere(u,n)))):'')+
 section('下属部队',subs.map(c=>unitButton(c)).join(''))+
 section('沿革与行动',earlier(trail.filter(e=>e.date<=state.date),n))+
 later(trail.filter(e=>e.date>state.date),n)+refs(u.src)
}
function unitButton(u){
 return `<div class="unitline">${B('unit',ic('Flag')+u.name+'<small>'+esc((u.leaders||[]).slice(0,2).join('、'))+'</small>'+ic('ChevronRight'),u.name,'unitopen '+(red(u)?'':'blue'))}
 ${B('eye',ic(onMap(u)?'Eye':'EyeOff'),u.name,'eye','切换'+u.name+'可见性')}</div>`
}
function placePanel(n){
 const local=db.activities.filter(e=>e.place===n),a=local.map(asRecord),atPlace=engine.atPlace(n,state.date)
 for(const e of db.milestones.filter(e=>e.place===n))a.push({...e,text:e.title+' · '+e.text,kind:'historic'})
 for(const e of db.episodes.filter(e=>e.place===n))a.push({...episodeRecord(e),text:e.person+' · '+e.title})
 for(const d of days)d.events.forEach((e,i)=>{if(e.place===n)a.push({...e,date:d.date,kind:'event',id:eventId(d,i),text:e.title+' · '+e.time})})
 long.forEach((e,i)=>{if(e.place===n)a.push({date:e.date,text:e.title,kind:'march',id:i})})
 const who=people.filter(p=>p.life.some(e=>e.date===state.date&&e.place===n)||day()?.events.some(e=>e.place===n&&e.people.includes(p.name))||dayRecords().some(e=>!e.end&&e.place===n&&e.present[p.name])).map(p=>p.name)
 for(const p of atPlace.people)if(p.precision==='site'&&!who.includes(p.name))who.push(p.name)
 const us=unique([...atPlace.formations,...atPlace.subunits].map(u=>u.name))
 for(const u of units)for(const e of u.track)if(e.place===n&&!a.some(x=>x.date===e.date&&x.text===e.text))a.push({...e,text:u.name+' · '+e.text})
 const past=sorted(a).filter(e=>e.date<=state.date),after=sorted(a).filter(e=>e.date>state.date)
 const geoNote={'蕉江界顶':'按今天蕉江乡同名聚落近似标示，具体过山路线待考。','界首':'按湘江相应江段示意。三官堂在西岸，光华铺在南面约五公里。'}
 return heading(cn(state.date)+' · 地点',n,geoNote[n]||'地名位置为示意')+(who.length?section('在场人物',peopleRow(who)):'')+
 section('期间相关人物',peopleRow([...dayRecords().filter(e=>e.end&&e.place===n).flatMap(e=>Object.keys(e.present)),...local.filter(e=>active(e)).flatMap(e=>e.present),...atPlace.people.filter(x=>x.precision==='area').map(p=>p.name)].filter(n=>!who.includes(n))),'')+
 section('随部定位',peopleRow(atPlace.people.filter(p=>p.precision==='unit'&&!who.includes(p.name)).map(p=>p.name)))+
 (us.length?section('当日部队',unitRow(us)):'')+
 section('相关机关与部队',atPlace.forces.map(e=>forceButton(e)).join(''))+section('相关记录',earlier(past)||'<p class="note">暂未收录截至当日的地点记录。</p>')+
 later(after)
}
function widePanel(){
 const evt=guided?.event
 if(evt&&evt.date<=state.date){
  const rest=dayRecords().filter(e=>e!==evt)
  const recent=(evt.end||evt.date)<state.date
  return heading((recent?'此前 · ':'')+esc(evt.unit)+'<span class="rdate">'+cn(evt.date)+'</span>',eventName(evt))+
   '<p class="summary">'+prose(evt.text)+'</p>'+refs(evt.src)+
   (evt.chapter?B('battle','进入战役'+ic('ArrowRight'),recent?evt.date:state.date,'moreEvent'):'')+
   section('四路红军',oldRoutes.map(journeyRow).join(''),'<em>点选查看详情</em>')+
   (rest.length?section('同期行动',rest.map(eventAt).join('')):'')
 }
 if(watch.length||liveGroup)return showRoster()
 if(!onTrial(state.date))return eraPanel()
 const act=dayRecords(),before=long.filter(e=>e.date<=state.date)
 const now=act.length?act:before.slice(-1)
 const title=act.length?(act.length===1?eventName(act[0]):'同日史事'):'行军途中'
 return (isExtended()?stageBar():'')+heading('长征时期<span class="rdate">'+cn(state.date)+'</span>',title)+
  db.milestones.filter(e=>e.date===state.date).map(e=>'<div class="currentActivity">'+B('place',e.place+' · '+e.title,e.place,'link')+'<p>'+prose(e.text)+'</p>'+refs(e.src)+'</div>').join('')+
  (act.length===1?`<p class="summary">${prose(act[0].text)}</p>`+B(act[0].chapter?'battle':'march',(act[0].chapter?'进入战役':'查看详情')+ic('ArrowRight'),act[0].chapter?state.date:long.indexOf(act[0]),'moreEvent'):
  (!act.length?'<div class="note">最近记录</div>':'')+now.map(eventAt).join(''))+
  section('四路红军',oldRoutes.map(journeyRow).join(''),'<em>点选查看详情</em>')+
  section('同期各地',state.concurrent?contemporaries().map(journeyRow).join(''):'<div class="note">已隐藏同期活动</div>',B('concurrent',state.concurrent?'只看长征':'显示同期活动','','link'))+
  (!act.length?'<p class="note">两次记录间的行进为示意，非逐日驻地。</p>':'')
}
function tacticPanel(i){
 const t=tacticList()[i],u=U[t.unit]
 const path=unique([t.from,...t.via||[],t.to])
 const weight=['','局部行动','重点行动','主力行动'][t.weight]
 return heading(cn(state.date)+' · '+u.side+' · '+weight,t.unit+' · '+t.kind,path.map(n=>B('place',n,n,'link')).join(' → '))+
 '<p class="summary">'+prose(t.text)+'</p>'+unitRow([u.name])+refs(t.src)+
 section('战役期间负责人',peopleRow(u.leaders.filter(n=>servesHere(u,n))))+
 section('当日战况',day().events.map((e,j)=>e.units.includes(u.name)?B('event',e.time+' · '+e.title+ic('ChevronRight'),eventId(day(),j),'row'):'').join(''))
}
function renderPanel(keep=false){
 const root=$('#sheet'),scroll=root.querySelector('.content')?.scrollTop||0
 const render={territory:landPanel,coalition:coalitionPanel,district:districtPanel,regionalGroup:regionalPanel,force:forcePanel,day:snapshot,event:k=>detailsPanel(getEvent(k)),person:personPanel,unit:unitPanel,place:placePanel,march:k=>detailsPanel(long[k],true),route:armyPanel,tactic:tacticPanel}
 const cards=state.stack,cur=head()
 if(touchAtlas()&&cur.type==='day'&&!touchDayOpen)state.fold=true
 const bk=hereBook()
 const openEntry=bk&&bookIndex.has(bk)?B('book',ic('BookOpen')+' 百科 ↗',bk,'articleBook','在本页打开百科条目'):''
 const from=Math.max(0,cards.length-(small()?3:5))
 const tabs=(from?B('pop',ic('Menu'),0,'rib all','回到当日'):'')+cards.slice(from,-1).map((v,i)=>{
  if(v.type==='day'&&!v.linked)return ''
  const j=i+from
  return `<div class="ribwrap">${B('pop',ic('ChevronLeft')+'<span>'+esc(v.title.slice(0,11))+'</span>',j,'rib',v.title)}${j?B('closeTab',ic('X'),j,'cut','关闭'+v.title):''}</div>`
 }).join('')
 const makeContent=()=>{
  const keys=panelSources=new Set()
  let inside
  try{inside=render[cur.type](cur.key)}finally{panelSources=null}
  return inside+(keys.size?'<div class="panelAttribution">'+refs([...keys])+'</div>':'')
 }
 root.className=state.fold?'fold':''
 root.innerHTML=state.fold?B('open',ic('ChevronRight')+'<span>'+cur.title.slice(0,10)+'</span>','','rib open','展开详情'):
 `${tabs}<article><div class="content">${cards.length>1?B('closeTab',ic('X'),cards.length-1,'closeCurrent','关闭当前页'):''}${cur.type==='person'?'':openEntry}${makeContent()}</div>${B('collapse',ic('ChevronLeft'),'','tabhide','向左收起详情')}</article>`
 for(const group of root.querySelectorAll('.actGroup'))group.ontoggle=()=>{cur[group.classList.contains('priorActs')?'priorActs':'laterActs']=group.open}
 if(root.querySelector('.synopsis'))root.querySelector('.synopsis').ontoggle=e=>cur.intro=e.target.open
 if(keep&&root.querySelector('.content'))root.querySelector('.content').scrollTop=scroll
}
function initCard(){state.stack=[{type:'day',key:'',title:state.wide?(state.history?'近代史全程':'长征时期'):'湘江战役'}];state.unit=state.person=''}
function snapshotView(){
 return {lens:state.lens,center:map.getCenter(),zoom:map.getZoom(),date:state.date,phase:state.phase,wide:state.wide,history:state.history,unit:state.unit,person:state.person,follow:state.follow,followView:state.followView,cameraKey:state.cameraKey,scroll:$('#sheet .content')?.scrollTop||0,hidden:[...state.hidden],enemy:state.enemy,allied:state.allied,level:state.level}
}
function restoreView(v){
 cancelCamera()
 const {zoom,center,scroll,hidden,priorWatch,...s}=v
 if(priorWatch)watch=[...priorWatch]
 Object.assign(state,s);state.hidden=new Set(hidden);state.fold=v.fold??false
 refresh();map.setView(center,zoom,{animate:false});queue()
 if($('#sheet .content'))$('#sheet .content').scrollTop=scroll
}
let fromDetail=false
function navigate(type,key,title){
 if(!guided&&['march','event','tactic'].includes(type)){pause();cancelCamera()}
 dismiss()
 key=String(key)
 if(type==='unit'&&A[key]&&(state.wide||key!=='中央红军'))type='route'
 if(type==='march'&&long[key].chapter){enterBattle(inBattle()?state.date:long[key].date);return}
 if(type==='event'&&state.wide)enterBattle(key.split('#')[0],false)
 if(type==='force'&&!state.wide)returnToMarch(false)
 if(type==='route'&&!state.wide)returnToMarch(false)
 if(type==='person'&&!state.wide&&watchSpot('p:'+key).elsewhere){const d=state.date;returnToMarch(false);changeDate(d)}
 if(type==='tactic')title=tacticList()[key].unit+' · '+tacticList()[key].kind
 if(type==='force')title=forceName(key)
 if(!fromDetail&&head().type!=='day')initCard()
 const cur=head()
 cur.linked=fromDetail
 const old=state.stack.findIndex(s=>s.type===type&&s.key===key)
 if(old>=0){
  if(old!==state.stack.length-1){popCard(old);return}
  state.fold=false;refresh();return
 }
 cur.returnTo=snapshotView()
 if(type==='event'){state.date=key.split('#')[0];state.wide=false;title=getEvent(key).title;state.phase=0}
 if(type==='march'){
  const e=long[key];title=longTitle(e)
  if(!guided){
   if(e.date<span()[0]||e.date>span()[1]){opId='';periodId='firstwar';state.history=false}
   state.date=e.date;state.wide=true;state.phase=0
  }
 }
 if(type==='unit'&&U[key]){for(const v of branch(key))state.hidden.delete(v);if(red(U[key]))state.allied=true;else state.enemy=true;state.level=-1}

 if(state.stack.length>=5)state.stack.splice(1,1)
 state.stack.push({type,key,title:title||key})
 state.fold=false;state.person=type==='person'?key:'';state.unit=type==='unit'?key:''
 if(type==='place'&&lookup(key)){
  manual();state.lens='area';refresh();focusTransition(lookup(key),Math.max(map.getZoom(),7.25))
 }else if(guided||['territory','person','route','unit','force','coalition','district','regionalGroup'].includes(type)&&state.wide){
  refresh()
  if(guided&&touchAtlas())size()
 }else{
  refresh();locate(true)
 }
}
function popCard(i){
 dismiss()
 const v=state.stack[i]?.returnTo;if(!v)return
 state.stack.length=i+1
 if(state.wide===v.wide){
  state.person=head().type==='person'?head().key:''
  state.unit=head().type==='unit'?head().key:''
  state.fold=false;refresh();if(guided&&touchAtlas())size()
  if($('#sheet .content'))$('#sheet .content').scrollTop=v.scroll
 }else restoreView(v)
}
function closeTab(i){
 if(i===state.stack.length-1){popCard(i-1);return}
 if(i>0){state.stack.splice(i,1);renderPanel(true);queue()}
}
let parentView
function enterBattle(d,focus=true){
 if(guided)suspendGuide()
 pause();dismiss()
 if(state.wide&&(state.history||activeOp()))switchChapter('trial','',d,{enteringBattle:true})
 hideGuide();heldArea=false;resetDispatch()
 if(state.wide&&!parentView?.guide){parentView={cards:state.stack,view:snapshotView(),cameraKey:state.cameraKey};state.cameraKey=""}
 state.wide=false;state.date=d>=first&&d<=last?d:'1934-11-27';state.phase=0
 state.fold=false;state.follow=true;state.level=-1;state.hidden.clear();state.enemy=state.allied=true
 initCard();refresh();if(focus)fitMap(false,true)
}
function returnToMarch(advance=false){
 if(leaveGuideVisit(true,advance?add(last,1):null))return
 pause();dismiss()
 if(!parentView||state.wide){setScope(true);return}
 const {cards,view}=parentView;state.cameraKey=watch.includes(parentView.cameraKey)?parentView.cameraKey:'';parentView=null
 state.stack=cards
 if(advance){
  view.date=state.date===last?add(last,1):state.date;view.phase=0
  if(!['day','route'].includes(head().type)){state.stack.length=1;view.person=view.unit=''}
 }
 restoreView(view)
 if(advance&&state.follow)locate(false)
}

const map=L.map('map',{zoomControl:false,attributionControl:false,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false,zoomSnap:0,zoomDelta:.65,maxZoom:14,minZoom:6,scrollWheelZoom:true,wheelPxPerZoomLevel:95,inertia:true,maxBounds:db.terrain.national.bounds,maxBoundsViscosity:1,keyboard:false})
const surfaces={}
for(const [name,t] of Object.entries(db.terrain)){
 if(t.offset){t.hmap=Uint8Array.from(atob(t.offset),c=>c.charCodeAt(0));delete t.offset}
 else if(t.loadOffset)t.loadOffset().then(values=>{t.hmap=values;queue()}).catch(()=>notice('局部地形校正暂未下载，联网后请刷新'))
}
let previewLayer
function theme(){
 document.body.classList.toggle('dark',state.dark)
 updateTerrain()
 for(const k of ['dark','light'])$('[data-a="'+k+'"]').classList.toggle('active',(k==='dark')===state.dark)
}
function updateTerrain(){
 const z=map.getZoom()||0,style=state.dark?'dark':'light'
 const names=['national']
 if(previewLayer&&!state.dark){previewLayer.remove();previewLayer=null}
 const national=db.terrain.national
 if(state.dark&&national.preview&&!surfaces.nationaldark&&!previewLayer){
  previewLayer=L.imageOverlay(national.preview,national.bounds,{interactive:false,zIndex:0}).addTo(map)
 }
 const focus=activeOp(),cut=focus&&db.relief?.[focus.id]&&z>5.45&&map.getBounds().intersects(db.relief[focus.id].bounds)
 if(cut)names.push('local-'+focus.id)
 if(z>5.5&&map.getBounds().intersects(db.terrain.wide.bounds))names.push('wide')
 if(z>7.4&&map.getBounds().intersects(db.terrain.valley.bounds))names.push('valley')
 const target=names.map(n=>n+style)
 if(target.every(k=>surfaces[k])&&target.length===Object.keys(surfaces).length)return
 for(const [k,o] of Object.entries(surfaces)){
  if(target.includes(k))continue
  o.remove();o.getElement()?.removeAttribute('src');delete surfaces[k]
 }
 for(const name of names){
  const t=name.startsWith('local-')?db.relief[focus.id]:db.terrain[name]
  surfaces[name+style]??=L.imageOverlay(t[style],t.bounds,{interactive:false,className:name.startsWith('local-')?'localDetail':'',zIndex:name.startsWith('local-')?4:name==='national'?1:name==='wide'?2:3}).addTo(map)
  if(name==='national'&&state.dark&&previewLayer){
   const layer=surfaces.nationaldark
   layer.once('load',()=>{if(layer===surfaces.nationaldark){previewLayer?.remove();previewLayer=null}})
  }
 }
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),localOpacity=()=>clamp((map.getZoom()-7.65)/.95,0,1)
function elevation(t,pt,z){
 if(!t.hmap)return [0,0]
 const x=pt.x*2**(t.z-z)-t.x*256,y=pt.y*2**(t.z-z)-t.y*256
 if(x<0||x>=t.w||y<0||y>=t.h)return [0,0]
 const W=t.w/t.s,i=clamp(x/t.s-.5,0,W-1.001),j=clamp(y/t.s-.5,0,t.h/t.s-1.001),ix=Math.floor(i),jy=Math.floor(j)
 const k=jy*W+ix,h=t.hmap,a=i-ix,b=j-jy
 const value=((h[k]*(1-a)+h[k+1]*a)*(1-b)+(h[k+W]*(1-a)+h[k+W+1]*a)*b)/4
 return [value*2**(z-t.z),clamp(Math.min(x,y,t.w-x,t.h-y)/240,0,1)]
}
function offset(pt,z){
 if(!state.dark||activeOp()&&db.relief?.[opId]&&z>5.45)return 0
 const [n]=elevation(db.terrain.national,pt,z),[a,r]=elevation(db.terrain.wide,pt,z),[b,m]=elevation(db.terrain.valley,pt,z)
 return n+(a-n)*clamp((z-5.75)/.65,0,1)*r+(b-a)*clamp((z-7.65)/.95,0,1)*m
}
const proj=(pair,z=map.getZoom())=>{let p=map.project([pair[1],pair[0]],z);p.y-=offset(p,z);return p}
const point=pair=>proj(pair).subtract(map.getPixelOrigin()).add(map.layerPointToContainerPoint(L.point(0,0)))
const geo=p=>point(lookup(p))
function rect(){
 const {x:w,y:h}=map.getSize()
 if(touchAtlas()){
  const tall=innerHeight>=innerWidth,open=!state.fold
  const card=$('#sheet').getBoundingClientRect(),mapBox=$('#map').getBoundingClientRect()
  let left=open&&!tall?Math.min(w*.55,card.right-mapBox.left+36):10,right=w-18
  let top=tall||w<700?80:49,bottom=open&&tall?card.top-mapBox.top-8:h-47
  if(bottom-top<90)top=Math.max(22,bottom-90)
  return {w,h,left,right,top,bottom:Math.max(top+65,bottom)}
 }
 const left=small()?10:Math.max(35,$('#sheet').getBoundingClientRect().right+20)
 return {w,h,left,right:w-(small()?45:85),top:small()?86:108,bottom:small()?Math.max(193,$('#sheet').getBoundingClientRect().top-$('#map').getBoundingClientRect().top-9):h-157}
}
function centerOn(coord,z,animate=false){
 if(!coord)return
 let {w,h,left,right,top,bottom}=rect()
 z=clamp(z,map.getMinZoom(),map.getMaxZoom())
 const p=proj(coord,z).subtract([(left+right-w)/2,(top+bottom-h)/2]),to=map.unproject(p,z)
 if(animate&&Math.abs(map.getZoom()-z)<.02&&!matchMedia('(prefers-reduced-motion:reduce)').matches)map.panTo(to,{animate:true,duration:.46})
 else map.setView(to,z,{animate:false})
}
const levels=['全军','军团','师','团','营连']
const zoomLevel=()=>map.getZoom()>=12.65?4:map.getZoom()>=11.85?3:map.getZoom()>=11.12?2:1
function currentLevel(){
 if(state.level>=0)return state.level
 const u=U[state.unit]
 if(!u)return zoomLevel()
 const max=Math.max(...units.filter(v=>branch(v.name).includes(u.name)).map(v=>v.level))
 return Math.min(max,Math.max(zoomLevel(),u.level+1))
}
function target(){
 let {type,key}=head()
 if(type==='event')return getEvent(key).place
 if(type==='tactic')return tacticList()[key]?.to
 if(type==='place')return key
 if(type==='march')return long[key].place
 if(type==='route')return routePoint(key).period?.place||routePoint(key).current?.place
 if(type==='person'){
  const f=focusRecord(key)
  return ((f.personal?.date===state.date?f.personal:null)||f.reference||f.area)?.place
 }
 if(type==='unit'){
  if(state.wide&&key==='中央红军'&&!inBattle())return previous(long.filter(e=>e.unit===key))?.place
  if(!inBattle()&&!active(U[key]))return
  const t=nowTrack(U[key]);return t?.date===state.date?t.place:null
 }
 return state.wide?dayRecords()[0]?.place||day()?.place||previous(long)?.place:day()?.place
}
function fitMap(full=state.wide,transition=false){
 let {left,right,top,bottom}=rect(),w=Math.max(200,right-left),h=Math.max(145,bottom-top)
 const bounds=full&&state.lens==='all'?[[17.2,73],[54,135]]:full?(!onTrial(state.date)?[[21.5,99],[41,123]]:[[23.7,99.5],[37.6,121.7]]):state.date<'1934-11-27'?[[25.36,110.63],[26.05,111.64]]:state.date>='1934-12-02'?[[25.42,110.4],[26.02,111.34]]:[[25.46,110.54],[26.01,111.39]]
 const a=L.latLngBounds(bounds),zoom=map.getBoundsZoom(a,false,[map.getSize().x-w,map.getSize().y-h])
 const z=Math.min(full?7.3:11.02,zoom),c=map.unproject(map.project(a.getNorthEast(),z).add(map.project(a.getSouthWest(),z)).divideBy(2),z)
 if(transition)focusTransition([c.lng,c.lat],z);else centerOn([c.lng,c.lat],z)
}
function locate(explicit=false){
 if(state.wide&&state.lens==='all'&&(watch.length||state.follow)){if(explicit)fitMap(true,true);return}
 if(watch.length){
  if(!explicit&&restoreTracking())return
  if(!cameraGoal().length)return
  if(explicit)focusGroup(true)
  else if(!state.playing){const b=L.latLngBounds(cameraGoal().map(([x,y])=>[y,x])),c=b.getCenter();centerOn([c.lng,c.lat],map.getZoom());focusGroup(false)}
  return
 }
 if(state.wide){focusWide(explicit);return}
 const p=target(),{type,key}=head()
 // Fit the current day's subordinate formations, ignoring points from other dates.
 if(type==='unit'&&!state.wide&&U[key].level===0&&(explicit||map.getZoom()<=10.86)){
  const coords=[U[key],...children(key)].filter(onMap).map(nowTrack).filter(t=>t?.date===state.date).map(t=>lookup(t.place))
  if(coords.length){
   const b=L.latLngBounds(coords.map(([x,y])=>[y,x])),c=b.getCenter()
   const {left,right,top,bottom,w,h}=rect()
   const z=map.getBoundsZoom(b,false,[w-Math.max(right-left-145,200),h-Math.max(bottom-top-98,155)])
   centerOn([c.lng,c.lat],Math.min(small()?10.35:10.85,z),!explicit)
   return
  }
 }
 if(!lookup(p)){
  if(explicit&&!state.unit&&!state.person)notice('当日暂无可定位记录')
  if(type==='unit'&&U[key].level===0&&inBattle())fitMap(false)
  return
 }
 if(type==='day'){if(explicit)fitMap();return}
 let z=map.getZoom()
 if(explicit){
  if(type==='unit')z=state.wide?7.55:Math.min(13,[10.85,11.42,12,12.56,13][U[key].level])-(small()?.55:0)
  else if(type==='event'||type==='tactic'||type==='place'||type==='person')z=state.wide?8.25:11.73
  else z=7.8
 }
 if(type==='day'&&!state.wide&&!explicit&&z<11){
  // Follow the day's main action while leaving space on both flanks.
  const [x,y]=lookup(p)
  centerOn([110.958+(x-110.958)*.53,25.73+(y-25.73)*.4],z,true)
 }else centerOn(lookup(p),z,!explicit)
}
let waiting=0
function queue(){if(waiting)return;waiting=requestAnimationFrame(()=>{waiting=0;draw()})}
function paintFrame(){if(waiting)cancelAnimationFrame(waiting);waiting=0;draw()}
function redrawControls(){
 displayAvailability();lensBar();renderBrief()
 setMarkup($('#focus'),(state.only?B('restoreAll','显示全部','','restore'):'')+(state.unit||state.person||armyName()||head().type==='force'?B('overview',ic('ArrowLeft')+(state.wide?'概览':'全战区'),'','backmap'):'')+
 B('follow',ic(state.follow?'LocateFixed':'Crosshair')+(state.follow?watch.length?'停止跟随':'跟随 · '+(state.person||state.unit||armyName()||(state.wide?'史事':'战况')):watch.includes(state.cameraKey)?'恢复 · '+(state.cameraKey.startsWith('f:')?forceName(state.cameraKey.slice(2)):state.cameraKey.slice(2)):watch.length?'跟随所选':'跟随'),'','followmode '+(state.follow?'active':''),trackingView()?(state.lens==='all'?'全国视角固定，切回区域恢复原跟随。点击停止跟随':'拖动和缩放保留跟随，点击停止'):'跟随定位对象')+multiButton())
 if(state.wide){warLegend();return}
 $('#legend').hidden=false;$('#unfoldLegend').hidden=true
 setMarkup($('#legend'),B('unit','<i></i>中央红军','中央红军','legendred')+B('unit','<i></i>国民党军','国民党军','legendblue')+
 B('tactics','箭头 · 攻防','','starbtn')+
 B('layers',ic('Layers3')+(state.level<0?'自动 · ':'')+levels[currentLevel()]+'级','','lvbtn'))

}
const rivers=db.water.map(([name,kind,line])=>({name,kind,line,bounds:L.latLngBounds(line.map(p=>[p[1],p[0]]))}))
const overviewCities={'成都':[104.07,30.66],'重庆':[106.55,29.56],'昆明':[102.7,25.05],'贵阳':[106.7,26.58],'西安':[108.94,34.26],'南昌':[115.85,28.68],'长沙':[112.98,28.19],'武汉':[114.29,30.55],'桂林':[110.28,25.28],'赣州':[114.94,25.85],'兰州':[103.8,36.1],'延安':[109.48,36.59]}
const battlePlaces=unique([...days.flatMap(d=>[d.place,...d.events.map(e=>e.place)]),...units.flatMap(u=>u.track.map(t=>t.place))])
function draw(){
 const z=map.getZoom()
 if(!z)return
 updateTerrain()
 for(let k of ['widedark','widelight'])surfaces[k]?.setOpacity(clamp((map.getZoom()-5.75)/.65,0,1))
 for(let k of ['valleydark','valleylight'])surfaces[k]?.setOpacity(localOpacity())
 let {w,h,left,right,top,bottom}=rect()
 if(state.wide){drawWide();drawScale();return}
 const night=state.dark,paint=night?'#ff644c':'#b73120',blue=night?'#7dc2ff':'#275fa6'
 let ink='',pins='',leaders=''
 const taken=[],anchored=new Set()
 const pt=a=>a.x.toFixed(1)+' '+a.y.toFixed(1),inside=(p,f=0)=>p.x>0-f&&p.x<w+f&&p.y>0-f&&p.y<h+f
 const color=(v)=>v?paint:blue
 function line(points,c,sw,alpha,dash='',arrow=false){
  if(points.length<2)return
  const d='M'+points.map(pt).join('L')
  if(arrow)ink+=`<path d="${d}" stroke="${night?'#0c1719':'#fff7dc'}" stroke-width="${sw+2.5}" opacity="${alpha*.64}"/>`
  ink+=`<path d="${d}" stroke="${c}" stroke-width="${sw}" opacity="${alpha}" stroke-dasharray="${dash||'none'}"/>`
  if(arrow)for(let i=1;i<points.length;i++){
   let a=points[i-1],b=points[i],len=a.distanceTo(b);if(len<27)continue
   for(let j=0,n=Math.min(10,Math.floor(len/143)+1);j<n;j++){
    let m=a.add(b.subtract(a).multiplyBy((j+.56)/n))
    ink+=`<path transform="translate(${pt(m)}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI})" d="M-7 -4L3 0L-7 4" stroke="${c}" fill="${c}" opacity="${alpha}"/>`
   }
  }
 }
 function pointMark(p,c,r,glow=false){
  if(!inside(p,10))return
  if(glow)ink+=`<circle cx="${p.x}" cy="${p.y}" r="${r+7}" fill="${c}" stroke="${c}" stroke-width="1.3" fill-opacity=".23"/>`
  ink+=`<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${c}" stroke="${night?'#fff5d9':'#fffbf3'}" stroke-width="${r>3?1.75:1.1}"/>`
 }
 function label(p,html,cls,action,val,W,H=26,prefer=1,force=false,clr='',title=''){
  if(!inside(p,4))return false
  const A=small()?6:Math.max(10,left-16),D=small()?bottom+20:h-110
  const Y=small()?53:12
  if(p.x<A-100||p.y>D+55)return false
  const blocked=(x,y)=>x<A||x+W>w-6||y<Y||y+H>D||
   (y<(small()?53:70)&&x+W>w-343)||(y<115&&x+W>w-256&&!small())||
   (y+H>D-56&&x+W>w-166&&!small())||(x+W>w-69&&y+H>h*.21&&y<h*.74)||
   (y+H>D-49&&x+W>w*.4&&x<w*.75)||
   taken.some(([a,b,c,d])=>x<c+4&&y<d+4&&x+W>a-4&&y+H>b-4)
  for(let s of [0,1,2,3]){
   if(!force&&s>0)break
   const gap=11+s*22
   const dirs=prefer===0?[[0,-1],[0,1],[1,0],[-1,0]]:[[prefer,0],[-prefer,0],[0,-1],[0,1]]
   for(let [dx,dy] of [...dirs,[prefer||1,-1],[-(prefer||1),1],[prefer||1,1],[-(prefer||1),-1]]){
    let x=Math.round(p.x-W/2+dx*(W/2+gap)),y=Math.round(p.y-H/2+dy*(H/2+gap))
    if(blocked(x,y))continue
    taken.push([x,y,x+W,y+H])
    if(clr)leaders+=`<path d="M${pt(p)} L${clamp(p.x,x,x+W)} ${clamp(p.y,y,y+H)}" stroke="${clr}" stroke-width="1.3" opacity=".9"/>`
    const tag=action?'button':'span'
    pins+=`<${tag} class="pin ${cls}" style="left:${x}px;top:${y}px;width:${W}px;height:${H}px" ${action?'data-a="'+action+'" data-v="'+esc(val)+'"':''} title="${esc(title||val)}">${html}</${tag}>`
    return true
   }
  }
  return false
 }
 if(z>8.1){
  const bounds=map.getBounds().pad(.15)
  for(const r of rivers)if(r.bounds.intersects(bounds)){
   const xi=r.name==='湘江',major=xi||['灌江','灌阳河','灌水','漓江','资江'].includes(r.name)
   if(r.kind==='stream'&&z<11.5)continue
   const thick=clamp(2**(z-10.65),.65,4)
   line(r.line.map(point),xi?(night?'#83d6f9':'#368ca9'):(night?'#5597bb':'#559fbb'),(xi?3.4:major?1.9:.85)*thick,xi?.97:major?.8:.46)
  }
 }
 if(watch.length)appendWatched(s=>pins+=s,s=>leaders+=s,taken)
 const marks=[],addMark=(place,text,cls,action,val,priority,desc='')=>{if(lookup(place))marks.push({place,text,cls,action,val,priority,desc})}
 {
  const activeTactics=tacticList().filter(t=>onMap(U[t.unit])&&(!state.unit||branch(t.unit).includes(state.unit)||branch(state.unit).includes(t.unit)))
  const focusTactic=head().type==='tactic'?tacticList()[head().key]:null
  const tactical=state.tracks&&state.level<0&&(!state.unit||U[state.unit].level===0||activeTactics.length)
  if(tactical){
   for(const t of activeTactics){
    const index=tacticList().indexOf(t)
    const strong=!focusTactic||focusTactic===t
    ink+=tacticalPath(t,index,strong)
    const anchor=t.kind==='防守'?geo(t.to):tacticalAnchor(t)
    const part=t.unit+' · '+t.kind
    if(!watch.length&&(strong||!focusTactic))label(anchor,part,'command '+(red(U[t.unit])?'':'foe'),'tactic',String(index),part.length*13+12,24,t.kind==='防守'?-1:1,true,color(red(U[t.unit])),t.text)
   }
  }
  const level=currentLevel(),sel=U[state.unit],d=day()
  const scoped=units.filter(u=>onMap(u)&&(!sel||branch(u.name).includes(sel.name)))
  const group=new Map()
  for(const u of scoped){
   const chosen=sel===u
   const matched=chosen||u.level===level||(!sel&&state.level<0&&!small()&&level===1&&['红五师','红四师','红三十四师'].includes(u.name))
   if(!matched&&!(u.name==='中央红军'&&!sel))continue
   const c=color(red(u)),t=nowTrack(u),exact=t?.date===state.date
   const pre=u.track.filter(e=>e.date<=state.date&&lookup(e.place))
   if(state.tracks&&!tactical&&(exact||chosen||!u.level)){
    const path=pre.slice(chosen||!u.level?0:-4).map(e=>geo(e.place))
    if(chosen&&unitCoord(u))path.push(point(unitCoord(u)))
    const thick=chosen||u.level===0
    line(path,c,thick?4.1:red(u)?2.45:3,thick?1:red(u)?.83:.9,!red(u)?'8 6':thick?'':'5 3',true)
    if(state.future)line(u.track.filter(e=>e.date>state.date||e===t).map(e=>geo(e.place)),c,1.9,.72,'3 7')
   }
   if(!exact||!matched)continue
   if(tactical&&!chosen&&!state.unit)continue
   const k=t.place+u.side+(chosen?'*':'')
   if(!group.has(k))group.set(k,[])
   group.get(k).push(u)
  }
  for(const arr of group.values()){
   arr.sort((a,b)=>a===sel?-1:b===sel?1:a.level-b.level)
   const u=arr[0],t=nowTrack(u),exact=t.date===state.date
   const official=red(u)
   const desc=arr.map(v=>v.name+' · '+nowTrack(v).place+' '+nowTrack(v).text).join('\n')
   addMark(t.place,(exact?'':cn(t.date).slice(5)+' ')+u.name+(arr.length>1?' +'+(arr.length-1):''),'flag '+(official?'':'blue ')+(exact?'':'stale'),arr.length>1?'stackunit':'unit',arr.map(u=>u.name).join(','),u===sel?120:official?68-u.level:61,desc)
  }
  for(let p of unique(d.events.map(e=>e.place))){
   const rows=d.events.filter(e=>e.place===p)
   addMark(p,p,'hot','place',p,['界首','脚山铺','光华铺','新圩','凤凰嘴'].includes(p)?91:72,rows.map(e=>e.title).join(' · '))
  }
  if(state.labels)for(const place of ['界首','脚山铺','光华铺','新圩','凤凰嘴','全州','兴安','灌阳','文市','道县','石塘','老山界','屏山渡','大坪渡',...(tactical?[]:battlePlaces)])addMark(place,place,'town','place',place,4)
 }
 const match=target()
 if(match&&head().type!=='day'&&lookup(match))addMark(match,match,'select','place',match,116)
 if(!watch.length&&state.labels&&(!tacticList().length||!!state.person||!!state.unit||head().type==='event'||state.level>=0)){
  const main=['林彪','彭德怀','陈树湘','朱德','毛泽东','周恩来','李天佑','杨成武','曾春鉴']
  const list=state.person?[state.person]:head().type==='event'?getEvent(head().key).people:state.unit?unique([...(state.unit==='中央红军'?main:[]),...U[state.unit].leaders,...children(state.unit).flatMap(u=>u.leaders)]):main
  let ct=0
  for(const n of list){
   if(!P[n])continue
   const found=lives(n).filter(e=>e.date===state.date&&lookup(e.place)&&!e.end)
   let spot=found.at(-1)
   if(!spot&&n===state.person&&focusRecord(n).personal?.date===state.date)spot=focusRecord(n).personal
   if(!spot||ct>=(small()?2:4))continue
   if(!state.person&&!state.unit&&!state.allied)continue
   const stale=spot.date!==state.date
   addMark(spot.place,n,'portrait '+(stale?'stale':''),'person',n,state.person?125:state.unit?101:81-ct,cn(spot.date)+' · '+spot.text);ct++
  }
 }
 for(const m of marks.sort((a,b)=>b.priority-a.priority)){
  const {place,text,cls,action,val,priority,desc}=m,p=action==='unit'&&val===state.unit&&unitCoord(U[val])?point(unitCoord(U[val])):geo(place)
  if(!inside(p)||anchored.has(place)&&(cls==='town'||cls==='hot'&&match===place&&head().type!=='day'))continue
  const isFlag=cls.includes('flag'),hot=cls.includes('hot')||cls.includes('select'),isPerson=cls.includes('portrait')
  const c=cls.includes('blue')?blue:cls.includes('stale')?'#aea79d':hot?'#ffcb6e':paint
  const W=isPerson?text.length*14+48:isFlag?text.length*13+29:hot?text.length*16+18:text.length*14+14
  const side=cls.includes('blue')?1:isPerson?-1:place==='三官堂'||place==='光华铺'?-1:1
  const content=isPerson?identityPin(text,cls.includes('inferred')?'随部':''):(isFlag?ic('Flag'):'')+esc(text)
  const caption=isPerson?(listedRole(P[text])||mapRole(text))+' · '+(desc||text):desc||text
  const shown=label(p,content,cls+(isPerson?' hasRole':''),action,val,isPerson?138:W,isPerson?44:hot?29:25,hot?0:side,priority>=58,c&&priority>=58?c:'',caption)
  if(!shown&&priority<58)continue
  if(!anchored.has(place))pointMark(p,priority<50?(night?'#e6d3ac':'#796348'):c,hot?5:priority>50?3.8:2.2,priority>=90)
  anchored.add(place)
 }
 if(state.labels){
  if(z<9)for(const [n,coord] of Object.entries(overviewCities))label(point(coord),n,'city','',n,54,28)
  if(z>=9)for(const [n,x,y] of [['湘 江',110.847,25.762],['湘 江',111.113,25.998],['越 城 岭',110.575,25.808],['灌 江',111.151,25.554],['都 庞 岭',111.334,25.513]])label(point([x,y]),n,n.includes('江')?'river':'summit','',n,85,24,1)
 }

 $('#ink').innerHTML=ink+leaders;$('#ink').dataset.renderedDay=state.date;syncHTML($('#pins'),pins)
 drawScale()
}
function drawScale(){
 const z=map.getZoom()
 const km=40075*Math.cos(map.getCenter().lat*Math.PI/180)/(256*2**z),scale=[.2,.5,1,2,5,10,20,50,100,200,500].filter(v=>v/km<100).at(-1)||.2
 $('#scale').style.width=Math.round(scale/km)+'px';$('#scale').textContent=scale>=1?scale+' km':scale*1000+' m'
}
function manual(){
 resetComposition()
 if(guided)freeGuideCamera()
 state.exploring=true;state.lastJump='';heldArea=false;state.phaseFocus=false;cancelCamera()
 if(!state.follow)return
 state.follow=false;redrawControls();queue()
 renderPanel(true)
}
map.on('dragstart',dragView).on('move zoom resize',queue).on('zoomend',()=>{if(!changingZoom)redrawControls();queue()})
// Empty map clicks intentionally leave the timeline and selection alone.
map.on('click',e=>{
 if(state.wide)return
 const nearest=battlePlaces.filter(n=>lookup(n)).map(n=>[n,geo(n).distanceTo(e.containerPoint)]).sort((a,b)=>a[1]-b[1])[0]
 if(nearest&&nearest[1]<7)navigate('place',nearest[0])
})
// A drag can start over a portrait or place label as well as bare terrain.
let pinDrag=null,swallowUntil=0
$('#pins').addEventListener('dragstart',e=>e.preventDefault())
$('#pins').addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!e.target.closest('button'))return
 pinDrag={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false}
})
document.addEventListener('pointermove',e=>{
 const d=pinDrag
 if(!d||d.id!==e.pointerId)return
 const dx=d.x-e.clientX,dy=d.y-e.clientY
 if(!d.drag&&Math.hypot(dx,dy)<6)return
 if(!d.drag){d.drag=true;dragView()}
 d.x=e.clientX;d.y=e.clientY
 map.panBy([dx,dy],{animate:false})
})
for(const type of ['pointerup','pointercancel','blur'])window.addEventListener(type,e=>{
 if(type==='blur'&&e.target!==window)return
 if(pinDrag?.drag){
  swallowUntil=performance.now()+240
  pinDrag=null;draggingView=false;settleView()
 }else pinDrag=null
},true)
document.addEventListener('click',e=>{
 if(performance.now()<swallowUntil&&e.target.closest('#pins,#map')){e.stopImmediatePropagation();e.preventDefault()}
},true)

// Use wall-clock time and a fixed world anchor per label. No relayout on a pan.
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
let watch=[],draft=[],frameId=0,followFrame=0,changingZoom=false,animateStart=0
function setMarkup(el,html){if(el._markup!==html){el.innerHTML=html;el._markup=html}}
function syncHTML(el,html){
 if(el._old===html)return
 el._old=html
 const tpl=document.createElement('template');tpl.innerHTML=html
 const id=e=>e.className+'|'+e.dataset.a+'|'+e.dataset.v
 const old=new Map()
 for(const child of [...el.children]){const key=id(child);if(old.has(key))child.remove();else old.set(key,child)}
 for(const n of [...tpl.content.children]){
  const key=id(n),live=old.get(key)
  if(live){
   if(n.dataset.key)live.dataset.key=n.dataset.key
   if(live.style.cssText!==n.style.cssText)live.style.cssText=n.style.cssText
   if(live.title!==n.title)live.title=n.title
   if(live.textContent!==n.textContent||live.classList.contains("warCaption")&&live.innerHTML!==n.innerHTML)live.innerHTML=n.innerHTML
   old.delete(key)
  }else if(![...el.children].some(e=>id(e)===key))el.appendChild(n)
 }
 old.forEach(e=>e.remove())
}
function cancelCamera(){cancelAnimationFrame(frameId);cancelAnimationFrame(followFrame);changingZoom=false}
function focusTransition(coord,end,group=false){
 cancelCamera()
 if(!coord)return
 const z0=map.getZoom()
 if(!z0||reduced()){centerOn(coord,end);return}
 const {w,h,left,right,top,bottom}=rect()
 const origin=map.getCenter(),goal=map.unproject(proj(coord,end).subtract([(left+right-w)/2,(top+bottom-h)/2]),end)
 const start=performance.now()
 const duration=group?clamp(Math.abs(z0-end)*365,620,1000):560
 const from=map.project(origin,0),to=map.project(goal,0)
 changingZoom=true
 function step(t){
  const v=clamp((t-start)/duration,0,1),s=v*v*(3-2*v)
  const z=z0+(end-z0)*s
  if(group){
   // Blend projected extents instead of latitudes. A point visible in both
   // frames then stays inside the viewport even on a large change of scale.
   const f=Math.abs(end-z0)<1e-6?s:(2**(z0-z)-1)/(2**(z0-end)-1)
   map.setView(map.unproject(from.add(to.subtract(from).multiplyBy(f)),0),z,{animate:false})
  }else map.setView([origin.lat+(goal.lat-origin.lat)*s,origin.lng+(goal.lng-origin.lng)*s],z,{animate:false})
  if(v<1)frameId=requestAnimationFrame(step)
  else{changingZoom=false;redrawControls();queue()}
 }
 frameId=requestAnimationFrame(step)
}
function personSpot(n){
 const f=focusRecord(n)
 const {unit,reference,area,personal,route,episode,coord,journey,precision}=f
 if(f.overseas)return {coord,overseas:f.overseas,caption:abroadText(f.overseas),area:true}
 if(!coord)return {}
 if(f.extent)return {coord,box:f.areaBox,caption:evidenceLabel(f),tag:f.areaBox?'范围':'区域',area:true,regional:true}
 if(precision==='inferred')return {coord,caption:evidenceLabel(f),tag:'推定',inferred:true}
 if(precision==='parent')return {coord,caption:evidenceLabel(f),tag:'随上级',parent:true}
 if(precision==='unit'&&f.span)return {coord,caption:evidenceLabel(f),proxy:true}
 if(episode&&!personal&&!area){
  const caption=episode.kind+' · '+(episode.from?episode.from+' → ':'')+(episode.place||episode.unit||episode.title)
  return {coord,caption,journey,tag:episode.kind,proxy:precision==='unit',area:precision==='area'}
 }
 if(route)return {coord:routePoint(route).coord,caption:'随'+periodName(route)+' · '+(reference?.start?'活动区示意':'路线示意'),proxy:true}
 if(reference)return {coord:lookup(reference.place),caption:'随'+unit.name+' · '+reference.place+' · '+(reference.text||'部队记录'),proxy:true}
 if(area)return {coord:lookup(area.place),caption:(area.start?'活动区 · ':'事件期间 · ')+(area.area||area.place),area:true,regional:!!area.start}
 if(personal?.date===state.date)return {coord:lookup(personal.place),caption:cn(personal.date)+' · '+personal.place,stale:personal.date!==state.date}
 return {}
}
function watchSpot(key){
 const n=key.slice(2),kind=key[0]
 if(kind==='f'&&state.wide)return {n,kind,...forceSpot(n)}
 if(kind==='u'&&state.wide){
  const t=engine.unitAt(U[n].id,state.date,state.phase)
  if(t.coord)return {n,kind,coord:t.coord,parent:t.precision==='parent',caption:t.chain?'随上级 · '+t.chain.join(' › '):t.current.place}
 }
 if(kind==='p'){
  const spot=personSpot(n)
  if(!state.wide&&spot.coord&&!inValley(spot.coord))return {n,kind,elsewhere:true,caption:'在同期地图查看'}
  return {n,kind,...spot}
 }
 if(kind==='r'&&state.wide){
  const track=routePoint(n)
  if(track.coord)return {n,kind,coord:track.coord,area:!!track.period,caption:track.period?'活动区 · '+(track.period.area||track.period.place):'行军示意'}
 }
 if(inBattle()&&U[n]){
  let t=nowTrack(U[n])
  if(t&&t.date===state.date)return {n,kind,coord:unitCoord(U[n])||lookup(t.place),caption:cn(t.date)+' · '+t.place,stale:t.date!==state.date}
 }
 return {n,kind}
}
const tracked=()=>watch.map(watchSpot).filter(v=>v.coord)
function cameraGoal(){
 if(watch.length)return tracked().filter(x=>!x.overseas&&(!state.follow||!state.cameraKey||state.cameraKey===x.kind+":"+x.n)).flatMap(x=>x.journey&&x.tag==='乘机'?[x.journey.from,x.journey.dest]:[x.coord])
 if(activeOp())return phaseOf(activeOp()).actions.map(a=>opCoord(a.to))
 if(liveGroup)return []
 if(state.person)return focusRecord(state.person).overseas?[]:[personSpot(state.person).coord].filter(Boolean)
 if(head().type==='force')return [forceSpot(head().key).coord].filter(Boolean)
 if(state.unit)return [watchSpot('u:'+state.unit).coord].filter(Boolean)
 if(armyName())return [watchSpot('r:'+armyName()).coord].filter(Boolean)
 if(head().type==='day'&&state.wide){
  if(isExtended()&&!onTrial(state.date))return [lookup(todayMain()?.place)].filter(Boolean)
  const lead=state.date<='1935-10-21'?'中央红军':state.date<'1935-11-19'?'红四方面军':'红二方面军'
  return [routePoint(lead).coord].filter(Boolean)
 }
 if(head().type==='day')return []
 return [lookup(target())].filter(Boolean)
}
// While an object is followed, user gestures compose the view. Only an
// explicit stop changes the target. Normalized offsets survive screen rotation.
let composing=false,settleTimer=0,draggingView=false,pinchingView=false
const trackingView=()=>state.wide&&state.follow&&watch.length>0
const regionalFollow=()=>trackingView()&&state.lens==='area'
const viewKey=()=>state.cameraKey||'*'
const rememberedView=()=>state.followView?.key===viewKey()?state.followView:null
function endComposition(){
 clearTimeout(settleTimer)
 composing=draggingView=pinchingView=false
}
function resetComposition(){
 endComposition();state.followView=null
}
function retainView(){
 if(!regionalFollow())return
 const {left,right,top,bottom}=rect(),w=Math.max(1,right-left),h=Math.max(1,bottom-top)
 const coords=cameraGoal(),prev=rememberedView()
 const p=coords.length?L.bounds(coords.map(point)).getCenter():null
 state.followView={key:viewKey(),zoom:map.getZoom(),
  x:p?clamp((p.x-left)/w,.16,.84):prev?.x??.5,
  y:p?clamp((p.y-top)/h,.18,.82):prev?.y??.5}
}
function settleView(ms=65){
 if(!composing||draggingView||pinchingView||pinDrag?.drag)return
 clearTimeout(settleTimer)
 settleTimer=setTimeout(()=>{
  if(!composing||draggingView||pinchingView||pinDrag?.drag)return
  retainView();endComposition();queue()
 },ms)
}
function composeView(){
 if(!regionalFollow())return
 clearTimeout(settleTimer);composing=true
 heldArea=false;state.phaseFocus=false;state.lastJump='';cancelCamera()
}
function dragView(){
 state.exploring=true
 if(!trackingView()){manual();return}
 if(!regionalFollow())return
 composeView();draggingView=true
}
function restoreTracking(animate=false){
 if(!regionalFollow()||composing)return false
 const view=rememberedView(),coords=cameraGoal()
 if(!view||!coords.length)return false
 const {left,right,top,bottom}=rect(),z=clamp(view.zoom,map.getMinZoom(),map.getMaxZoom())
 const center=L.bounds(coords.map(c=>proj(c,z))).getCenter()
 const c=map.unproject(center.subtract([(view.x-.5)*(right-left),(view.y-.5)*(bottom-top)]),z)
 if(animate)focusTransition([c.lng,c.lat],z,true)
 else centerOn([c.lng,c.lat],z)
 return true
}
// A programmatic zoom also fires Leaflet events. Start only from real input.
map.on('dragend',()=>{draggingView=false;settleView(100)})
map.on('moveend zoomend',()=>settleView(90))
const mapEl=$('#map')
for(const type of ['wheel','dblclick'])mapEl.addEventListener(type,()=>{
 if(regionalFollow()){composeView();settleView(170)}
},{passive:true,capture:true})
mapEl.addEventListener('touchstart',e=>{
 if(e.touches.length>=2&&regionalFollow()){composeView();pinchingView=true}
},{passive:true,capture:true})
for(const type of ['touchend','touchcancel'])window.addEventListener(type,e=>{
 if(pinchingView&&e.touches.length<2){pinchingView=false;settleView(120)}
},{passive:true,capture:true})
window.addEventListener('blur',()=>{if(composing){draggingView=pinchingView=false;settleView()}})
function focusGroup(explicit){
 if(state.wide&&state.lens==='all'){if(explicit)fitMap(true,true);return}
 const coords=cameraGoal();if(!coords.length)return
 const b=L.latLngBounds(coords.map(([x,y])=>[y,x])),c=b.getCenter()
 const {w,h,left,right,top,bottom}=rect()
 const cap=state.wide?(small()?6.1:6.95):11.45
 const z=clamp(map.getBoundsZoom(b,false,[w-Math.max(98,right-left-208),h-Math.max(90,bottom-top-185)]),map.getMinZoom(),cap)
 const target=map.unproject(map.project(b.getNorthEast(),z).add(map.project(b.getSouthWest(),z)).divideBy(2),z)
 if(explicit)focusTransition([target.lng,target.lat],z)
 else if(map.getZoom()>z+.24&&!changingZoom)focusTransition([c.lng,c.lat],z-.1)
}
function focusWide(explicit){
 const coords=cameraGoal()
 if(!coords.length)return
 const coord=coords[0]
 if(explicit){
  if(head().type==='day'&&onTrial(state.date)){fitMap(true,true);return}
  focusTransition(coord,armyName()?7.95:head().type==='person'?8.2:8.45)
 }else if(state.follow&&!state.playing)centerOn(coord,map.getZoom())
}
function smoothFollow(dt){
 if(state.wide&&state.lens==='all')return
 if(composing||!state.follow||changingZoom||!state.wide&&!watch.length&&head().type==='day')return
 const coords=cameraGoal()
 if(!coords.length)return
 const view=regionalFollow()&&rememberedView()
 if(coords.length>1&&!view)focusGroup(false)
 if(changingZoom)return
 const {left,right,top,bottom}=rect(),w=right-left,h=bottom-top
 const points=coords.map(coord=>point(coord))
 const bound=L.bounds(points),p=bound.getCenter(),size=bound.getSize()
 const free=view?0:head().type==='day'&&!watch.length?.24:.095
 const dx=Math.max(0,Math.min(w*free,(w-size.x)/2-68)),dy=Math.max(0,Math.min(h*free,(h-size.y)/2-52))
 const t=1-Math.exp(-8*dt)
 const v=p.subtract([left+w*(view?.x??.5),top+h*(view?.y??.5)])
 v.x=(v.x-clamp(v.x,-dx,dx))*t
 v.y=(v.y-clamp(v.y,-dy,dy))*t
 if(Math.abs(v.x)>=.5||Math.abs(v.y)>=.5){const cap=Math.max(1,dt*690);if(v.distanceTo([0,0])>cap)v._multiplyBy(cap/v.distanceTo([0,0]));map.panBy(v.round(),{animate:false})}
}
const cityRank=['瑞金','于都河','宜章','界首','通道','黎平','遵义','太平渡','皎平渡','泸定桥','两河口','吴起镇','会宁','将台堡','何家冲','庾家河','永坪镇','桑植','甘孜','塔子山']
let cacheNames={}
function fixedLabels(z){
 const broad=!onTrial(state.date)||state.lens==='all'
 const capital=state.date>='1928-06-20'&&state.date<'1949-09-27'?'北平':'北京'
 if(cacheNames.z===z&&cacheNames.broad===broad&&cacheNames.capital===capital)return cacheNames.items
 const taken=[],items=[]
 const add=(n,coord,link)=>{
  if((n==='北京'||n==='北平')&&n!==capital)return
  const p=map.project([coord[1],coord[0]],z)
  const W=n.length*14+8
  const dir=['黎平','遵义','界首','达维','宜章','会宁'].includes(n)?-1:1
  for(const [a,b] of [[0,dir],[1,0],[0,-dir],[-1,0]]){
   const x=p.x-W/2+a*(W/2+8),y=p.y-10+b*19
   if(taken.some(q=>x<q.x+q.w+14&&x+W>q.x-14&&y<q.y+29&&y+29>q.y))continue
   items.push({n,link,coord,W,x:x-p.x,y:y-p.y})
   taken.push({x,y,w:W});break
  }
 }
 if(broad){
  const important=['拉萨','迪化','喀什','西宁','哈尔滨','海口','台北',capital,'南京','上海','武汉','重庆','西安','广州','成都','昆明','长沙','南昌','济南','沈阳','延安','太原','青岛','兰州','杭州','哈尔滨','南宁','福州','贵阳','郑州','合肥','开封','天津','桂林']
  if(z>=3.75)for(const [n,c] of Object.entries(foreignTowns))add(n,c,false)
  const names=unique([...important,...db.milestones.map(e=>e.place),...db.episodes.map(e=>e.place)])
  for(const n of names){
   const coord=lookup(n)||overviewCities[n]
   if(coord&&(important.includes(n)||z>=6.45))add(n,coord,!!lookup(n))
  }
  cacheNames={z,broad,items,capital};return items
 }
 const names=unique([...cityRank,...long.map(e=>e.place),...db.activities.map(e=>e.place)])
 for(const n of (z<5.38?['瑞金','界首','遵义','会宁','两河口','吴起镇','桑植','何家冲']:names.slice(0,cityRank.length)))if(lookup(n))add(n,lookup(n),true)
 if(z>=5.38)for(const [n,c] of Object.entries(overviewCities))if(!names.includes(n))add(n,c,false)
 if(z>=5.38)for(const n of names.slice(cityRank.length))if(lookup(n)&&(z>=7.2||['白沙河','腊子口','泸定桥','安顺场','娄山关','达维','石鼓','黎平','毛儿盖','乌江','独树镇','盘县','道孚','石阡'].includes(n)))add(n,lookup(n),true)
 cacheNames={z,broad,items,capital};return items
}
function drawWide(){
 const z=map.getZoom(),{w,h}=rect(),night=state.dark
 let ink='',pins=''
 const reserved=[]
 const operation=activeOp()
 if(!operation){ink+=landShapes();drawZones(frag=>ink+=frag)}
 else if(opFront[operation.id])ink+=defenseOverlay(true)
 const legend=$('#legend').getBoundingClientRect(),mapRect=$('#map').getBoundingClientRect()
 reserved.push([legend.left-mapRect.left-5,legend.top-mapRect.top-5,legend.right-mapRect.left+5,legend.bottom-mapRect.top+5])
 const on=p=>p.x>-150&&p.x<w+150&&p.y>-50&&p.y<h+50
 const path=coords=>coords.map(a=>{const p=point(a);return p.x.toFixed(1)+','+p.y.toFixed(1)}).join(' ')
 const spot=(p,c,r)=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${c}" stroke="${night?'#1e2727':'#fff2db'}" stroke-width="1.5"/>`
 function pin(p,x,y,label,cls,act,key,title){
  if(!on(p))return
  const tag=act?'button':'span'
  pins+=`<${tag} class="pin ${cls}" style="left:${(p.x+x).toFixed(1)}px;top:${(p.y+y).toFixed(1)}px" data-v="${esc(key)}" ${act?'data-a="'+act+'"':''} title="${esc(title||key)}">${label}</${tag}>`
 }
 for(const el of ['#focus','#lens','#toptools','#availability','#rail','#attribute','#unfoldLegend','#guide','#dispatch']){
  const box=$(el).getBoundingClientRect()
  if(box.width)reserved.push([box.left-mapRect.left-3,box.top-mapRect.top-3,box.right-mapRect.left+3,box.bottom-mapRect.top+3])
 }
 appendWatched(content=>pins+=content,frag=>ink+=frag,reserved)
 if(operation){
  actionArt(pin,frag=>ink+=frag,reserved,operation)
  $('#ink').innerHTML=ink;syncHTML($('#pins'),pins);return
 }
 drawAftermath(pin,frag=>ink+=frag,reserved)
 if(!activeOp()&&state.date>='1945-08-15')drawContext(pin,reserved,true)
 drawZoneCaptions(pin,frag=>ink+=frag,reserved,'fronts')
 holdLabels(pin,frag=>ink+=frag,reserved)
 if(!onTrial(state.date))landCaptions(pin,frag=>ink+=frag,reserved)
 if(state.labels)for(const l of fixedLabels(z)){
  const p=point(l.coord);if(!on(p))continue
  ink+=spot(p,night?'#ffedc4':'#795d42',2.5)
  pin(p,l.x,l.y,l.n,'atlasPlace',l.link?'place':'',l.n)
 }
 const routes=watch.filter(k=>k.startsWith('r:')).map(k=>k.slice(2))
 const peopleFocus=personKeys(watch)
 const relevant=unique(peopleFocus.map(n=>{
  const e=focusRecord(n)
  return e.route||e.area?.unit||e.region?.unit||db.activities.find(t=>t.present.includes(n)&&active(t))?.unit
 }))
 const show=state.only&&activeWatch().length?unique([...routes,...relevant,...(!watch.length?[armyName()]:[])]).filter(n=>A[n]):state.concurrent?formations:unique([...oldRoutes,...routes,...relevant,armyName()])
 
 for(const n of show){
  if(state.muted.has('中共')&&!routes.includes(n)&&!relevant.includes(n)&&armyName()!==n)continue
  const data=routeData[n],track=routePoint(n),c=routeColor(n),p=track.coord?point(track.coord):null
  const line=parts=>parts.map(part=>'M'+path(part)).join('')
  const trail=engine.trails(n,state.date,state.phase,duration())
  const selected=routes.includes(n)||armyName()===n||relevant.includes(n)
  const thick=selected?4.2:3.1
  if(trail.faded.length)ink+=`<path class="oldTrail" data-route="${n}" d="${line(trail.faded)}" stroke="${c}" stroke-width="2.3" opacity=".48" stroke-dasharray="5 5"/>`
  if(trail.recent.length){
   const d=line(trail.recent)
   ink+=`<path d="${d}" stroke="${night?'#081816':'#fff8dc'}" stroke-width="${thick+2.4}" opacity=".67"/><path class="recentTrail" data-route="${n}" d="${d}" stroke="${c}" stroke-width="${thick}"/>`
  }
  if(state.future&&state.trailDays&&selected){
   const future=data.filter((e,i)=>i>0&&!e.gap&&i>track.i).map(e=>e.path)
   if(future.length)ink+=`<path d="${line(future)}" stroke="${c}" stroke-width="2.2" opacity=".48" stroke-dasharray="2 7"/>`
  }
  if(!p||!selected&&!state.concurrent&&track.period)continue
  if(track.period){
   ink+=`<circle class="areaRing" data-route="${n}" cx="${p.x}" cy="${p.y}" r="21" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-dasharray="4 4" stroke-width="1.6"/>`
   if(!routes.includes(n)&&!A[n].campaign&&track.period.present.some(w=>watch.includes('p:'+w)||state.person===w))continue
  }
  if(track.moving){
   const prev=point(track.tail.at(-2))
   const angle=Math.atan2(p.y-prev.y,p.x-prev.x)*180/Math.PI
   ink+=`<path transform="translate(${p.x} ${p.y}) rotate(${angle})" d="M21 0 L7 -7 L10 0 L7 7 Z" fill="${c}" stroke="${night?'#142420':'#fff9df'}" stroke-width="1.4"/>`
  }
  const i=formations.indexOf(n)
  ink+=`<circle class="headDot" data-route="${n}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="11" fill="${c}" fill-opacity=".24" stroke="${c}" stroke-width="1.6"/>`+spot(p,c,5.8)
  const isRegion=!A[n].campaign,info=track.period
  const who=null
  if(routes.includes(n))continue
  const label=periodName(n).replace(/（.*?）/g,'').replace(/、中央政府办事处/,'').replace('中国工农红军','红军').replace('红一方面军红十五军团','红十五军团')
  const text=isRegion&&who?avatar(who)+'<span><b>'+who+'</b><small>'+esc(label)+'</small></span>':esc(label)
  const cls=isRegion&&who?'regional badge'+i:'badge route'+i
  const width=isRegion&&who?(small()?98:124):Math.max(small()?62:90,label.length*(small()?11:13)+14)
  const height=isRegion&&who?43:26
  const title=info?'活动区 · '+(info.area||info.place):track.moving?track.current.place+' → '+track.next.place+' · 沿途位置示意':track.current.place
  let placed=false
  let x=i===0||i===4?-width-12:13,y=i===0||i===2?15:-height-12
  const options=[[x,y],[x,-y-height],[-x-width,y],[-x-width,-y-height],[x,y+height+8],[x,y-height-8],[-width-12,-height-56],[14,-height-56],[-width*.55,-height-28],[14,42]]
  if(small()){
   for(const heightOffset of [-height-6,9,-height-51,53,-height-96,98]){
    for(const step of [-width-8,8,-width/2,-width-58]){
     options.push([clamp(p.x+step,6,w-45-width)-p.x,heightOffset])
    }
   }
  }
  for(const [a,b] of options){
   const u=p.x+a,v=p.y+b
   if(u<5||u+width>w-(small()?43:8)||v<4||v+height>h-(small()?38:120)||reserved.some(([l,t,r,d])=>u<r&&u+width>l&&v<d&&v+height>t))continue
   x=a;y=b;placed=true;break
  }
  if(!placed)continue
  if(on(p))ink+=`<path d="M${p.x} ${p.y} l${x>0?x:x+width} ${y+height/2}" stroke="${c}" stroke-width="1.5"/>`
  reserved.push([p.x+x-3,p.y+y-3,p.x+x+width+3,p.y+y+height+3])
  pin(p,x,y,text,cls,isRegion&&who?'person':'route',isRegion&&who?who:n,n+' · '+title)
 }
 const evt=!state.context||state.muted.has('中共')?[]:guided?guideMarkers().filter(e=>!state.only||show.includes(e.unit)):head().type==='march'?[long[head().key]].filter(e=>e.date<=state.date):dayRecords().filter(e=>!state.only||show.includes(e.unit))
 const evPlaces=new Set()
 for(const e of evt){
  if(evPlaces.has(e.place))continue
  evPlaces.add(e.place)
  const p=point(e.coord)
  if(!on(p))continue
  const name=e.chapter?'湘江战役':/渡赤水|再入遵义/.test(e.name)?e.name:longTitle(e)
  if(guided){
   const caption=marchCaptions[e.title]||marchCaptions[e.name]||name
   const past=(e.end||e.date)<state.date
   const v=rect(),half=small()?19+caption.length*6:24+caption.length*7
   if(p.x<v.left-8||p.x>v.right+8||p.y<v.top-12||p.y>v.bottom+12||half*2>v.right-v.left)continue
   const cx=clamp(p.x,v.left+half,v.right-half)
   // Put the badge next to its historical position, away from moving units.
   const places=[-58,30].map(y=>[cx,p.y+y])
   for(const dy of [-14,-52,24,-90,62]){
    for(const dir of [-1,1])places.push([p.x+dir*(half+18),p.y+dy])
   }
   for(const y of [-95,67,-132,104])places.push([cx,p.y+y])
   const pos=places.find(([x,y])=>x-half>=v.left&&x+half<=v.right&&y>=v.top&&y+30<=v.bottom&&
    !reserved.some(([a,b,c,d])=>x-half<c&&x+half>a&&y<d&&y+30>b))
   if(!pos)continue
   const [x,y]=pos
   reserved.push([x-half-2,y-3,x+half+2,y+33])
   const tx=clamp(p.x,x-half+5,x+half-5),ty=clamp(p.y,y+1,y+27)
   ink+='<g class="marchAnchor" opacity="'+(past ? .64 : 1)+'"><path d="M'+p.x+' '+p.y+' L'+tx+' '+ty+'" stroke="#ffe0a2" stroke-width="1.6"/>'+spot(p,'#ffdf96',3.8)+'</g>'
   pin(p,x-p.x,y-p.y,ic('ScrollText')+esc(caption),'eventBadge marchMark'+(past?' isPast':''),e.chapter?'battle':'march',e.chapter?(past?e.date:state.date):long.indexOf(e),cn(e.date)+' · '+e.place+' · '+name)
   continue
  }
  const half=26+name.length*7
  const v=rect()
  const y=[-62,30,-97,65,-131,99].find(y=>p.x-half>=v.left&&p.x+half<=v.right&&p.y+y>=v.top&&p.y+y+30<=v.bottom&&!reserved.some(([a,b,c,d])=>p.x-half<c&&p.x+half>a&&p.y+y<d&&p.y+y+30>b))
  if(y===undefined)continue
  reserved.push([p.x-half,p.y+y,p.x+half,p.y+y+30])
  pin(p,0,y,ic('ScrollText')+esc(name),'eventBadge',e.chapter?'battle':'march',e.chapter?state.date:long.indexOf(e),name)
 }
 if(head().type==='place'&&lookup(head().key))ink+=spot(geo(head().key),'#ffbe56',7)
 if(onTrial(state.date))landCaptions(pin,frag=>ink+=frag,reserved)
 if(!guided)drawContext(pin,reserved)
 drawPowers(pin,frag=>ink+=frag,reserved)
 $('#ink').innerHTML=ink;syncHTML($('#pins'),pins)
 for(const el of document.querySelectorAll('#pins .atlasPlace')){
  const x=parseFloat(el.style.left),y=parseFloat(el.style.top),W=el.textContent.length*(small()?11:14)+8
  const behind=reserved.some(([a,b,c,d])=>x<c&&x+W>a&&y<d&&y+20>b)
  el.toggleAttribute('data-occluded',behind)
 }
}

// Missing evidence never displaces the camera. The selected identities survive gaps.
function activeWatch(){
 if(watch.length)return watch
 if(head()?.type==='force')return [detailKey()]
 if(armyName())return ['r:'+armyName()]
 if(state.person)return ['p:'+state.person]
 if(state.unit)return ['u:'+state.unit]
 return []
}
const mapRole=n=>{
 const role=listedRole(P[n])
 if(!role)return '当时职务待考'
 const title=role
 return title.replace('中央政治局委员','政治局委员').replace('西北革命军事委员会','西北军委').replace('中国人民解放军','解放军').replace('中国工农红军','红军').replace('红军挺进师','挺进师')
}
function identityPin(n,tag=''){
 return avatar(n)+`<span class="mapName"><b>${esc(n)}${years(P[n])?'<small>'+esc(years(P[n]))+'</small>':''}</b><em>${esc(mapRole(n))}</em></span>`
}
function nextEvidence(k){
 const n=k.slice(2),type=k[0],p=P[n],today=state.date,dates=[]
 const addDate=d=>{if(d?.length===10&&d>today&&d<=db.range.historyEnd)dates.push(d)}
 if(type==='p'){
  if(fallen(p))return
  engine.periods(n).forEach(e=>addDate(e.start))
  engine.episodes(n).forEach(e=>addDate(e.start))
  db.activities.filter(e=>e.place&&(e.present.includes(n)||e.followLeaders&&armyTerm(e.unit,e.start)?.leaders.some(([who])=>who===n))).forEach(e=>addDate(e.start))
  lives(n).filter(e=>e.place&&lookup(e.place)).forEach(e=>addDate(e.date))
  for(const r of p.roles){
   if(U[r.unit])for(const e of U[r.unit].track)if(active(r,e.date))addDate(e.date)
  }
  for(const key of oldRoutes)for(const t of A[key].terms){
   if(t.leaders.some(([who])=>who===n)){
    for(const stop of routeData[key])if(active(t,stop.date)&&!(key==='中央红军'&&['朱德','张国焘'].includes(n)&&stop.date>='1935-08-01'))addDate(stop.date)
   }
  }
 }else if(type==='f'){
  for(const e of forceIndex.get(n)||[])addDate(e.start)
 }else if(type==='r'){
  engine.activities(n).filter(e=>e.place).forEach(e=>addDate(e.start))
  routeData[n]?.forEach(e=>addDate(e.date))
 }else if(U[n]){
  for(const e of U[n].track)if(e.date>=first&&e.date<=last)addDate(e.date)
 }
 return dates.sort().find(d=>type!=='p'||engine.personAt(n,d)?.coord)
}
function statusInfo(key){
 const n=key.slice(2),type=key[0],spot=watchSpot(key)
 if(spot.elsewhere)return {n,key,label:'同期其他地区',next:state.date,available:false}
 if(spot.coord)return {n,key,label:spot.proxy?'随部定位':spot.area?'活动区域':'有位置记录',available:true}
 let label='当日位置待考'
 if(type==='f')return {n:forceName(n),key,label:'本期未录 · 名单保留',next:nextEvidence(key),available:false}
 if(type==='p'){
  const p=P[n],born=p.birth&&p.birth>state.date
  if(focusRecord(n).overseas)label=abroadText(focusRecord(n).overseas)
  else if(born)label='尚未出生'
  else if(fallen(p))label=cn(p.death)+' 已故'
  else if(focusRecord(n).span?.area)label=focusRecord(n).span.area
  else if(!lives(n).some(e=>e.date<=state.date)&&!listedRole(p))label='尚无个人记录'
 }else if(type==='r'){
  const r=routePoint(n)
  label=r.ended?'该阶段结束，后续位置待考':'尚无当日位置记录'
 }else{
  const u=U[n]
  if(u.start&&state.date<u.start)label='尚未组建'
  else if(u.end&&state.date>u.end)label='原建制已调整'
  else if(!inBattle())label='本级位置仅收录于战役期'
  else if(!u.track.length)label='暂无独立部队位置'
 }
 return {n,key,label,next:nextEvidence(key),available:false}
}
function statusAction(v){
 return v.next?B('evidence',cn(v.next)+ic('ArrowRight'),v.key,'link','前往下一条有据的位置记录'):''
}
function displayAvailability(){
 const holder=$('#availability')
 if(state.wide){holder.hidden=true;return}
 const keys=activeWatch(),rows=keys.map(statusInfo),absent=rows.filter(r=>!r.available)
 holder.hidden=!absent.length
 if(!absent.length)return
 const one=absent[0]
 const count=rows.length-absent.length
 const last=one.key[0]==='p'&&!fallen(P[one.n])&&focusRecord(one.n).last?{date:focusRecord(one.n).last.end,place:focusRecord(one.n).last.place}:null
 const html=rows.length>1?B('missing',count+' / '+rows.length+' 可定位 · 查看缺失记录'+ic('ChevronRight')):`<div>${esc(one.n)} · ${one.label}${last?'<small>上次 · '+cn(last.date)+' '+esc(last.place)+'</small>':''}</div>${statusAction(one)}`
 setMarkup(holder,html)
}
function missingDetails(){
 box('跟随名单与位置',`<div class="results"><p class="note">镜头只跟随有定位依据的对象。名单会保留，重新出现时自动恢复显示。点击日期前往下一条记录。</p>
 ${activeWatch().map(statusInfo).map(v=>'<div class="lostRow"><div><b>'+v.n+'</b><div class="note">'+v.label+'</div></div>'+statusAction(v)+'</div>').join('')}</div>`)
}
function jumpEvidence(key){
 if(watchSpot(key).elsewhere){const d=state.date;dismiss();returnToMarch(false);changeDate(d);navigate('person',key.slice(2));return}
 const next=nextEvidence(key);if(!next)return
 dismiss();cancelCamera();const follow=state.follow
 if(key[0]==='u'&&state.wide){
  const remembered=[...watch]
  enterBattle(next,false)
  watch=remembered
  if(!watch.length)navigate('unit',key.slice(2))
 }
 if(!state.wide&&next>last){
  const remembered=[...watch],focus=state.person
  returnToMarch(false)
  if(focus)navigate('person',focus)
  watch=remembered
 }
 state.follow=follow;visitDate(next);locate(true)
}

// The direction of each attack describes an objective, never proof of occupation.
function tacticalCurve(t){
 const anchors=[t.from,...t.via,t.to].map(geo),arr=[anchors[0]]
 for(let i=1;i<anchors.length;i++){
  const a=anchors[i-1],b=anchors[i],d=b.subtract(a),len=Math.max(d.distanceTo(L.point(0,0)),.1)
  const lift=Math.min(30,len*.105)*(t.kind==='撤退'?-1:1)
  for(let step=1;step<=22;step++){
   const k=step/22,s=4*k*(1-k)*lift/len
   arr.push(L.point(a.x+d.x*k-d.y*s,a.y+d.y*k+d.x*s))
  }
 }
 return arr
}
function tacticalAnchor(t){
 const a=tacticalCurve(t)
 return a[Math.floor(a.length*.47)]
}
let replayId,animProgress=1
function replay(){
 cancelAnimationFrame(replayId)
 if(state.wide||reduced()){animProgress=1;queue();return}
 const start=performance.now()
 function step(t){
  if(state.wide){animProgress=1;return}
  animProgress=clamp((t-start)/((state.playing?3100:1750)/(state.playing?state.speed:1)),0,1)
  queue()
  if(animProgress<1)replayId=requestAnimationFrame(step)
 }
 replayId=requestAnimationFrame(step)
}
function tacticalPath(t,i,strong){
 const color=red(U[t.unit])?(state.dark?'#ff5f43':'#c42f1a'):(state.dark?'#62baff':'#1356aa')
 const rim=state.dark?'#101e20':'#fff6d7'
 const xy=p=>p.x.toFixed(1)+' '+p.y.toFixed(1)
 const group=`<g class="tacticPath" data-a="tactic" data-v="${i}" data-kind="${t.kind}" data-weight="${t.weight}" opacity="${strong?1:.22}" stroke-linecap="butt"><title>${esc(t.unit+' · '+t.label)}</title>`
 const w=[0,5,9,14][t.weight]*(small()?.73:1)
 if(t.kind==='防守'){
  const p=geo(t.to),enemy=tacticList().find(v=>v.to===t.to&&v.kind==='进攻')
  let angle=0
  if(enemy){const q=geo(enemy.from);angle=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI-90}
  let d='M-29 7 Q0 -6 29 7'
  for(let x=-24;x<=24;x+=12)d+=' M'+x+' '+(.008*x*x)+' l'+x*.12+' 8'
  return group+`<g transform="translate(${xy(p)}) rotate(${angle}) scale(${small()?.74:1})"><path d="${d}" stroke="${rim}" stroke-width="${w*.38+3.8}"/><path d="${d}" stroke="${color}" stroke-width="${w*.38+1.6}"/></g></g>`
 }
 const arr=tacticalCurve(t)
 const frac=Math.min(1,animProgress*1.07)
 const pos=Math.max(.02,frac)*(arr.length-1)
 const end=Math.floor(pos),cur=arr[end],last=arr[end+1]
 const arrow=last?cur.add(last.subtract(cur).multiplyBy(pos-end)):cur
 const prev=arr[Math.max(0,end-1)]
 const angle=Math.atan2(arrow.y-prev.y,arrow.x-prev.x)*180/Math.PI
 const thick=Math.min(w,Math.max(3,arr[0].distanceTo(arr.at(-1))*.15))
 const size=thick*1.85+5
 const head=t.kind==='进攻'?'M1 0L-1.1 -0.82 -0.63 0 -1.1 .82Z':'M.8 0 L-.92 -.66 -.61 0 -.92 .66 Z'
 const unit=L.point(Math.cos(angle*Math.PI/180),Math.sin(angle*Math.PI/180))
 const stem=arrow.subtract(unit.multiplyBy(Math.min(size*.56,arr[0].distanceTo(arrow)*.93)))
 const line=arr.slice(0,end+1)
 while(line.length>1&&line.at(-1).distanceTo(arrow)<size*.56)line.pop()
 line.push(stem)
 const d='M'+line.map(xy).join('L')
 return group+`<path d="${d}" stroke="${rim}" stroke-width="${thick+3}" opacity=".8"/>
 <path d="${d}" stroke="${color}" stroke-width="${thick}" opacity=".96"/>
 <path d="${d}" stroke="white" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="${t.kind==='撤退'?'4 4':t.kind==='进攻'?'none':'14 6'}"/>
 <path d="${head}" stroke="${rim}" stroke-width=".1" fill="${color}" transform="translate(${xy(arrow)}) rotate(${angle}) translate(${-size*.4} 0) scale(${size*.56})"/></g>`
}

// Filters, editable watch selection and a date index shared by the two timelines.
let filterKey='all',onlyLocated=false,draftGroup='',liveGroup='',historySelection=[],historyFilter=''
const groupNow=(id,date=state.date)=>engine.groupAt(id,date)
const groupKeys=(id,date=state.date)=>(groupNow(id,date)?.names||[]).map(n=>'p:'+n)
const groupMode=id=>db.groups.some(g=>g.id===id)
const nameOf=k=>k.slice(2)
const personKeys=keys=>keys.filter(x=>x.startsWith('p:')).map(nameOf)
const onTrial=d=>d>=wideStart&&d<=wideEnd
const isExtended=()=>state.wide&&state.history
const selectedPeople=()=>watch.length?personKeys(watch):state.person?[state.person]:[]
const episodeKind=n=>engine.episodes(n).find(e=>active(e))?.kind
const filterNames=[['all','全部'],['people','人物'],['army','部队'],['force','势力'],['founders','辛亥与民初'],['army1937','八路军三师'],['field','野战军主官'],['secretariat','七届五大书记'],['standing','政治局常委'],['marshals','1955 年元帅'],['generals','10 位大将'],['senior55','首授 55 上将'],['senior57','开国 57 上将'],['pioneers','革命前辈'],['congress1','一大代表'],['staff','党政与后勤'],['opposition','国民党军'],['beiyang','北洋与地方'],['democrats','民主人士'],['culture','教育与文化'],['workers','工农与社会'],['foreign','外国人员']]
const catalogFilter={beiyang:/北洋|东北军|西北军|地方实力派|清廷旧臣|民国政界|立宪派/,democrats:/民主人士/,culture:/教育|知识|医学|文艺|出版|学术|技术/,workers:/工运|农运|妇女运动|实业|青年/,foreign:/侵华日军|美国援华|国际援华|军事顾问/}
const multiButton=()=>B('multi',ic('ListFilter')+(watch.length?'已选 '+watch.length:'筛选定位'),'','multi '+(watch.length?'active':''),'筛选人物、部队或整组跟随')
function openWatch(){
 draft=watch.length?[...watch]:detailKey()?[detailKey()]:[]
 draftGroup=liveGroup;filterKey=draftGroup||'all';onlyLocated=false
 box('定位与镜头跟随',`<div class="watchIntro">${cn(state.date)} · 定位只添加标记。跟随所选会同时移动镜头。</div>
 <label class="field">${ic('Search')}<input id="watchQ" placeholder="姓名、职务或部队 · 支持拼音和首字母" autocomplete="off" spellcheck="false"></label>
 <div id="basket"></div><div id="filterRow"></div><div id="groupHint"></div>
 <div id="watchList" class="results"></div><div class="watchBottom">${B('clearWatch','清空','','link')}${B('historyDraft',ic('CalendarRange')+'跨年行迹','','link')}${B('applyCamera','跟随所选','','link')}${B('applyWatch','定位所选','','primary')}</div>`,'watch')
 paintWatch();if(!touchAtlas())$('#watchQ').focus()
}
function watchMatch(k,query){
 const {q,has}=query
 const n=nameOf(k),type=k[0],p=P[n],unit=A[n],spot=watchSpot(k)
 if(onlyLocated&&!spot.coord)return false
 if(type==='f')return ['force','army','all'].includes(filterKey)&&forceIndex.get(n).some(e=>[e.name,e.parent,e.area,e.title,e.side].some(has))
 if(filterKey==='force')return false
 if(catalogFilter[filterKey]&&(type!=='p'||!catalogFilter[filterKey].test(p.group)))return false
 if(groupMode(filterKey)&&!groupKeys(filterKey).includes(k))return false
 if(filterKey==='army'&&type==='p'||filterKey==='people'&&type!=='p')return false
 if(filterKey==='opposition'&&!(type==='p'?p.group==='国民党军'&&(!p.transition||state.date<p.transition):type==='u'&&!red(U[n])))return false
 if(filterKey==='staff'&&(type!=='p'||!['中共中央','军事顾问','红军干部'].includes(p.group)&&![...p.roles,...engine.periods(n)].some(r=>/政治|政委|供给|后勤|财政|书记|中央委员/.test(r.title))))return false
 if(!q)return true
 if(type==='p'&&query.nameHit)return query.personMatches(p)
 const terms=type==='p'?[n,p.alias,p.group,p.rank,...p.roles.map(r=>r.title),...db.overseas.filter(e=>e.person===n).flatMap(e=>[e.country,e.place,e.title]),...engine.periods(n).flatMap(e=>[e.unit,e.title,e.area,e.place]),...engine.episodes(n).flatMap(e=>[e.kind,e.title,e.place])]:type==='r'?[n,...unit.terms.flatMap(t=>[t.label,...t.leaders.flat()])]:[n,...U[n].leaders]
 return terms.some(has)
}
function watchLabel(k){
 const n=nameOf(k),spot=watchSpot(k),isP=k[0]==='p'
 if(k[0]==='f'){const e=forceRow(n);return sideChip(e.side)+'<span class="identity"><b>'+esc(e.name)+'</b><em>'+esc(e.side)+'</em></span><small>'+esc(spot.coord?e.place:'本期未录')+'</small>'}
 const role=isP?listedRole(P[n])||P[n].group:k[0]==='r'?periodName(n):displayUnit(n)===n?U[n].side:displayUnit(n)
 const status=spot.coord?(spot.journey?spot.caption:engine.episodes(n).find(e=>active(e))?.place||episodeKind(n)||spot.caption):statusInfo(k).label
 return `${isP?avatar(n):'<span class="face">'+ic('Flag')+'</span>'}<span class="identity"><b>${n}</b><em>${esc(role)}</em></span><small class="${spot.coord?'hasSpot':''}">${esc(status)}</small>`
}
function paintWatch(reset=false){
 const list=$('#watchList'),q=$('#watchQ').value.trim(),sc=reset?0:list.scrollTop
 const group=groupMode(filterKey)?groupNow(filterKey):null
 const categories=[['人物',people.map(p=>'p:'+p.name)],...(state.wide?[['各方势力',Array.from(forceIndex.keys(),n=>'f:'+n)],['部队沿革',formations.map(n=>'r:'+n)]]:[]),['战役编制',units.filter(u=>!state.wide||!A[u.name]).map(u=>'u:'+u.name)]]
 const search=atlasQuery(q)
 const byKey=k=>k[0]==='f'?forceIndex.get(nameOf(k)).map(e=>e.name):[nameOf(k),P[nameOf(k)]?.alias]
 const rows=categories.map(([title,keys])=>[title,keys.filter(k=>!draft.includes(k)&&watchMatch(k,search)).sort(search.order(byKey))])
 if(search.q)rows.sort((a,b)=>search.score(b[1].length?byKey(b[1][0]):'')-search.score(a[1].length?byKey(a[1][0]):''))
 $('#basket').innerHTML=draft.length?'<div class="selectedTitle">已选 '+draft.length+'</div>'+draft.map(k=>B('watch',(k[0]==='p'?avatar(nameOf(k)):ic('Flag'))+esc(k[0]==='f'?forceName(nameOf(k)):nameOf(k))+ic('X'),k,'chip','取消选择 '+nameOf(k))).join(''):''
 $('#basket').hidden=!draft.length
 $('#filterRow').innerHTML=filterNames.map(([id,label])=>B('pickFilter',label,id,filterKey===id?'picked':'')).join('')
 const opt=group?B('pickGroup',draftGroup===filterKey?'已选整组 ✓':'选整组 '+group.names.length,filterKey,'link'):B('located',(onlyLocated?'✓ ':'')+'只看当日有位置','','link')
 $('#groupHint').innerHTML=`<div class="between"><span>${group?(group.title+' · '+group.names.length+' 人'):'还可选择 '+rows.reduce((a,r)=>a+r[1].length,0)+' 项'}</span>${group&&!group.covered?B('covered','回到名录覆盖期',filterKey,'link'):opt}</div>`+(group?'<details><summary>名录口径与依据</summary><p>'+esc(group.note)+'</p>'+sourceList(group.src)+'</details>':'')
 list.innerHTML=section('已选对象',draft.map(k=>B('watch',watchLabel(k)+'<i>✓</i>',k,'watchRow selected')).join(''))+rows.map(([title,keys])=>section(title,keys.map(k=>B('watch',watchLabel(k)+'<i>+</i>',k,'watchRow')).join(''))).join('')||'<p class="note">当前筛选下没有更多对象。</p>'
 if(q&&!rows.some(([,keys])=>keys.length)&&(filterKey!=='all'||onlyLocated))list.insertAdjacentHTML('afterbegin','<p class="note">当前筛选内没有更多匹配项。'+B('searchEverywhere','在全部对象中搜索','','link')+'</p>')
 list.scrollTop=sc
 $('#basket').scrollTop=0
 const count=draft.length
 $('#box [data-a="applyWatch"]').textContent=draft.length?'定位 '+count+' 项':'清空定位'
 $('#box [data-a="applyCamera"]').disabled=!draft.length
 $('#box [data-a="historyDraft"]').disabled=!personKeys(draft).length
}
function pickFilter(v){
 filterKey=v;onlyLocated=false;$('#watchQ').value='';paintWatch(true)
}
function setWatch(camera=false){
 const tracking=regionalFollow()
 watch=[...draft];liveGroup=draftGroup;dismiss();$('#toast').hidden=true
 if(!watch.length){resetWatch();return}
 if(camera){resetComposition();heldArea=false;state.cameraKey=watch.length===1&&!liveGroup?watch[0]:'';state.follow=true;if(state.wide)state.lens='area'}
 else if(state.cameraKey&&!watch.includes(state.cameraKey)){state.cameraKey='';state.follow=false;resetComposition();cancelCamera()}
 if(state.wide){state.fold=false;initCard()}
 if(guided&&tracking&&!state.follow){restoreGuideCamera();return}
 refresh()
 if(camera&&cameraGoal().length)focusGroup(true)
 else if(heldArea)futureFrame()
}
function showRoster(){
 const n=tracked().length,group=liveGroup&&groupNow(liveGroup)
 const names=selectedPeople()
 if(group&&!group.covered)return heading('定位名单',group.title)+'<p class="summary">此期名录待补，已保留筛选。可返回已核名录时段。</p>'+B('go','查看已录时段',db.groups.find(g=>g.id===liveGroup).terms[0].start,'jump')+B('stopWatch','清空定位','','jump')
 return heading('定位名单<span class="rdate">'+cn(state.date)+'</span>',group?group.title:watch.length===1?(watch[0][0]==='f'?forceName(nameOf(watch[0])):nameOf(watch[0])):'同日行迹')+
 `<div class="rosterbar"><span>${n} / ${watch.length} 可定位</span>${B('multi','编辑名单','','link')}${names.length?B('historyList','跨年行迹'+ic('ChevronRight'),'','link'):''}</div>`+
 (group?'<details class="sourceNote"><summary>名录口径与依据</summary><p>'+esc(group.note)+'</p>'+refs(group.src)+'</details>':'')+
 watch.map(k=>{
  const n=nameOf(k),v=watchSpot(k),kind=k[0],p=kind==='p'?focusRecord(n):null
  const hint=v.coord?v.caption:statusInfo(k).label
  const current=p?.episode
  const where=current?current.kind+' · '+current.title:hint
  return '<div class="watchCard">'+B(kind==='p'?'person':kind==='r'?'route':kind==='f'?'force':'unit',watchLabel(k)+ic('ChevronRight'),n,'watchRow')+'<p>'+esc(where)+'</p>'+
   (current&&watch.length===1?'<p>'+prose(current.text,n)+'</p>'+refs(current.src):'')+
   (v.coord?'':statusAction(statusInfo(k)))+'</div>'
 }).join('')+B('stopWatch','清空定位','','jump')
}
function browseHistory(names){
 if(!guided)pause()
 historySelection=[...names];historyFilter=''
 const body=`<div class="watchIntro">${names.length?esc(names.join('、')):'全部人物'} · 按资料日期选看，空白年份不推算位置</div>
 <div class="historyForm"><select id="histKind" aria-label="活动类别"></select><input type="number" id="yearA" aria-label="起始年份" min="1911" max="1951" value="1911"><span>至</span><input type="number" id="yearB" aria-label="结束年份" min="1911" max="1951" value="1951"></div>
 <div id="histList" class="results"></div>`
 box('跨年行迹',body,'history')
 const rows=engine.history(names)
 const categories=unique(rows.map(r=>r.category))
 $('#histKind').innerHTML='<option value="">所有活动</option>'+categories.map(s=>'<option>'+esc(s)+'</option>').join('')
 function render(){
  const a=+$('#yearA').value,b=+$('#yearB').value,kind=$('#histKind').value
  const matches=rows.filter(e=>+e.date.slice(0,4)<=b&&+e.end.slice(0,4)>=a&&(!kind||kind===e.category))
  const group=new Map()
  for(const e of matches){
   const key=[e.date,e.end,e.category,e.title,e.place].join('|')
   if(!group.has(key))group.set(key,{...e,who:[]})
   group.get(key).who.push(e.person)
  }
  let prev='',result=''
  for(const e of group.values()){
   const year=e.date.slice(0,4)
   if(prev!==year){result+='<h3>'+year+' 年</h3>';prev=year}
   const place=e.from?e.from+' → '+e.place:e.place||''
   const label=e.precision==='period'?cn(e.date)+' — '+cn(e.end)+' · 分期':e.precision==='month'?cn(e.date).slice(0,7)+' 起（按月）':cn(e.date)+(e.end!==e.date?' — '+cn(e.end):'')
   result+=B('histGo',`<small>${label}　${esc(e.category)} · ${esc(place)}</small><b>${esc(e.title)}</b><span>${esc(unique(e.who).join('、'))}</span>`,e.date+'|'+e.who.join(','),'item chronicle')
  }
  $('#histList').innerHTML=result||'<p class="note">这一范围内暂无收录记录。</p>'
  $('#histList').scrollTop=0
 }
 for(const s of ['#histKind','#yearA','#yearB'])$(s).oninput=render
 render()
}
function openHistoricDay(v){
 const [date,str]=v.split('|')
 const names=historySelection.length?historySelection:str.split(',')
 if(guided&&onTrial(date)){
  dismiss();watch=unique([...names.map(n=>'p:'+n),...watch])
  initCard();changeDate(date);return
 }
 if(guided)finishGuide()
 if(parentView?.guide)leaveGuideVisit(false)
 dismiss();cancelCamera();resetDispatch();periodId=opId="";returnOp=null;state.wide=true;state.history=true;state.date=date;state.phase=0;state.fold=false
 liveGroup=liveGroup==='marshals'&&names.length===10?'marshals':''
 watch=unique([...names.map(n=>'p:'+n),...watch])
 initCard();refresh();if(state.follow&&cameraGoal().length)focusGroup(true)
}
function episodeRecord(e){return {date:e.start,end:e.end,text:e.kind+' · '+e.title+'。'+e.text,src:e.src,place:e.place,kind:'episode',id:e.id}}
function episodePanel(e){return '<div class="currentActivity"><b>'+esc(e.kind)+' · '+esc(e.title)+'</b><p>'+prose(e.text,e.person)+'</p>'+refs(e.src)+'</div>'}

const inValley=([x,y])=>x>109.9&&x<112.15&&y>24.6&&y<27
const eraTicks=[['1911-10-10','辛亥革命'],['1919-05-04','五四运动'],['1927-08-01','南昌起义'],['1934-10-10','长征时期',wideEnd],['1937-07-07','七七事变'],['1945-09-09','受降典礼'],['1949-10-01','新中国成立'],['1951-05-23','西藏和平解放']]
const detailKey=()=>head()?.type==='force'?'f:'+head().key:state.person?'p:'+state.person:state.unit?'u:'+state.unit:armyName()?'r:'+armyName():''
const outside=e=>!onTrial(e.start)
const highlights=[...db.milestones,...db.episodes.filter(e=>outside(e)&&e.place).map(e=>({...e,date:e.start,people:[e.person]}))]
 .sort((a,b)=>a.date.localeCompare(b.date))
const eventGroups=new Map()
for(const row of highlights){
 const key=[row.date,row.place,row.title].join('|')
 const obj=eventGroups.get(key)||{...row,people:[]}
 obj.people=unique([...obj.people,...row.people]);eventGroups.set(key,obj)
}
const datesIndex=[...eventGroups.values()]
const yearList=()=>datesIndex.filter(e=>e.date.slice(0,4)===state.date.slice(0,4))
const todayMain=()=>yearList().find(e=>e.date===state.date)
function eraPanel(){
 const list=yearList().filter(matchesEvent),today=list.filter(e=>e.date===state.date),prev=list.filter(e=>e.date<state.date).reverse(),later=list.filter(e=>e.date>state.date)
 const card=e=>'<div class="record">'+B('historic',cn(e.date)+' · '+esc(e.place)+'　'+ic('ArrowRight'),e.id,'link')+'<p><b>'+esc(e.title)+'</b></p><p>'+prose(e.text)+'</p>'+(e.people?.length?'<small class="note">相关人物</small>'+peopleRow(e.people):'')+refs(e.src)+'</div>'
 return stageBar()+eventBar()+heading('中国近代史<span class="rdate">'+cn(state.date)+'</span>',today.length?today[0].title:state.date.slice(0,4)+' 年纪事')+
 (!today.length?'<p class="note">'+(activePeriod()?activePeriod().note+'。':stageAt(state.date)[3]+' 淡色标记表示近期史事。')+'</p>':'')+
 today.map(card).join('')+engagements()+section('此前史事',prev.map(card).join(''))+(later.length?'<details class="after"><summary>本年后续史事 · '+later.length+'</summary>'+later.map(card).join('')+'</details>':'')+
 B('historyList','查看人物跨年行迹'+ic('ChevronRight'),'','jump')
}
function drawContext(pin,reserved,city=false){
 if(state.only&&activeWatch().length||!state.context)return
 const earliest=[state.date.slice(0,4)+'-01-01',add(state.date,-45)].sort()[1]
 const candidates=datesIndex.filter(e=>!!e.city===city&&e.date<=state.date&&(e.date>=earliest||e.end>=state.date)&&matchesEvent(e)&&(!watch.length||e.city||e.date===state.date||e.broadcast==='major'))
 const used=new Set(),bounds=rect()
 candidates.sort((a,b)=>Math.abs(Date.parse(a.date)-Date.parse(state.date))-Math.abs(Date.parse(b.date)-Date.parse(state.date)))
 for(const e of [...candidates].sort((a,b)=>Number(b.date===state.date)-Number(a.date===state.date))){
  if(e.date!==state.date&&used.size>=(small()?2:city?4:2))break
  if(!lookup(e.place)||used.has(e.place))continue
  const active=e.date===state.date||e.end>=state.date,p=e.city?point(e.city.coord):geo(e.place)
  const stamp=e.date.slice(0,4)===state.date.slice(0,4)?md(e.date):cn(e.date)
  const label=e.city?stamp+' · '+e.city.title:(active?'':stamp+' · ')+e.title
  const width=Math.min(200,14*label.length+18)
  for(const [dx,dy] of [-31,6,-66,40,-99,74].flatMap(y=>[[7,y],[-width-7,y]])){
   const x=p.x+dx,y=p.y+dy
   if(x<bounds.left||x+width>bounds.right||y<bounds.top||y+27>bounds.bottom||reserved.some(([a,b,c,d])=>x<c&&x+width>a&&y<d&&y+29>b))continue
   pin(p,dx,dy,esc(label),'eraMark'+(e.city?' liberatedCity':'')+(active?' active':''),'historic',e.id,cn(e.date)+' · '+e.place+' · '+e.title)
   reserved.push([x,y,x+width,y+29]);used.add(e.place);break
  }
 }
}
function journeyLine(t){
 const a=point(t.from),b=point(t.dest),px=p=>p.x.toFixed(1)+' '+p.y.toFixed(1)
 return `<path class="travelPath" d="M${px(a)} L${px(b)}" stroke="#f6ce79" stroke-dasharray="5 5" stroke-width="2.4" opacity=".86"/>`
}
function lastKnown(n){
 const rows=engine.history([n]).filter(e=>e.date<state.date&&e.place)
 const last=rows.at(-1)
 return last?{date:last.end<state.date?last.end:last.date,place:last.place}:null
}
function locateObject(){
 const k=detailKey()
 if(!k)return
 const tracking=regionalFollow()
 liveGroup=''
 if(watch.includes(k)){
  watch=watch.filter(v=>v!==k)
  if(k===state.cameraKey||!watch.length){state.cameraKey='';state.follow=false;resetComposition();cancelCamera()}
  if(!watch.length)state.only=false
 }else watch=[k,...watch]
 if(guided&&tracking&&!state.follow){restoreGuideCamera();return}
 refresh(true)
 if(heldArea)futureFrame()
}
function bringTo(k,once=false){
 const m=watchSpot(k)
 if(!m.coord){notice(m.overseas?abroadText(m.overseas)+' · 无可用坐标':'此时没有可用的地点记录');return}
 manual()
 heldArea=false;state.lastJump=k
 if(!once&&!watch.includes(k)){watch=[k,...watch];liveGroup=''}
 if(state.wide)state.lens='area'
 refresh(true)
 focusTransition(m.coord,state.wide?clamp(map.getZoom(),5.7,7.4):Math.max(map.getZoom(),9))
}
function followObject(k){
 heldArea=false;state.lastJump=''
 if(!k){switchFollow();return}
 if(state.follow&&(state.cameraKey===k||!state.cameraKey&&watch.length===1&&watch[0]===k)){stopFollowing();return}
 if(!watch.includes(k)){watch=[k,...watch];liveGroup=''}
 resetComposition();state.follow=true;state.cameraKey=k
 if(state.wide)state.lens='area'
 refresh(true)
 const coord=cameraGoal()
 if(coord.length)focusGroup(true)
}
function applySpan(extended){switchChapter(extended?'all':'trial')}
function resetWatch(){
 const restore=guided&&regionalFollow()
 state.lastJump='';heldArea=false
 watch=[];liveGroup='';state.only=false;state.follow=false;state.cameraKey='';resetComposition();cancelCamera();initCard()
 if(restore)restoreGuideCamera()
 else refresh()
}
function historyJump(id){
 const e=engine.resolve(id)
 if(!e)return
 visitDate(e.start||e.date)
 if(e.city){initCard();state.fold=false;refresh()}
 if(e.person&&!watch.length&&state.person!==e.person)navigate('person',e.person)
 if(!watch.length&&!state.person){initCard();refresh()}
 const dest=e.city?.coord||lookup(e.place)
 if(dest&&!state.follow&&state.lens!=='all')focusTransition(dest,6.95)
}
function selectedDays(){
 const names=selectedPeople()
 const dates=names.length?engine.history(names).map(e=>e.date):datesIndex.map(e=>e.date)
 if(names.length)for(const n of names){
  const p=P[n]
  for(const r of p.roles)if(U[r.unit])for(const row of U[r.unit].track)if(active(r,row.date))dates.push(row.date)
  for(const a of db.armies)for(const t of a.terms)if(t.leaders.some(l=>l[0]===n))for(const row of a.waypoints)if(active(t,row.date))dates.push(row.date)
 }
 if(!names.length)dates.push(wideStart)
 return unique(dates).filter(d=>d>=db.range.historyStart&&d<=db.range.historyEnd).sort()
}
function advanceDate(next){
 if(activeOp()||!isExtended()||!state.skip||!state.playing)return next
 if(onTrial(next)&&!selectedPeople().length)return next
 const targets=selectedPeople()
 if(targets.some(n=>{const p=engine.personAt(n,next);return p?.coord||p?.episode?.start===next||p?.region?.start===next}))return next
 if(!targets.length&&datesIndex.some(e=>e.date===next))return next
 const nearest=selectedDays().find(d=>d>=next)
 if(nearest){if(delta(next,nearest)>6)notice('已跳至下一条记录 · '+cn(nearest));return nearest}
 pause();notice('已到当前筛选的最后一条记录');return state.date
}
function timeTools(){
 return '<div class="trails"><b>行迹保留时间</b><div>'+[[-1,'自动'],[7,'7 天'],[30,'30 天'],[180,'180 天'],[Infinity,'全部'],[0,'关闭']].map(([v,t])=>B('trails',t,v,state.trailDays===v?'picked':'')).join('')+'</div><small>自动模式下，长征时期保留 180 天，其余 30 天。旧路段渐隐为虚线。</small></div>'
}

// Stage, affiliation and event roles are independent. No colour denotes permanent enmity.
const stages=[
 ['1911-01-01','辛亥与民初','清廷、新军与革命派','从保路运动、武昌起义看到各省响应和南北议和。'],
 ['1912-02-12','民初政局','北京政府与革命党人','观察北京政府、地方军政势力以及护国运动。'],
 ['1916-06-06','北洋与护法','北洋各系与南方政府','北京、广州和地方军政中心并立。'],
 ['1924-01-20','国民革命','国共合作与北伐','同一战线中的不同组织保留各自标识。'],
 ['1927-04-12','政局分裂','南京、武汉与各地武装','关注国共关系破裂、武装起义和各地根据地。'],
 ['1931-09-18','局部抗战','侵华与国内冲突并存','东北局势、各地抗日力量与苏区战事并行。'],
 ['1934-10-10','长征时期','主力转移与留守','同时显示长征路线与同期活动。可进入下层时间轴。'],
 ['1936-10-23','抗日合作酝酿','西安事变前后','从红军会师到西安事变，观察各方由对峙到谈判。'],
 ['1937-07-07','全面抗战','正面战场与敌后战场','国共合作抗日，分列不同指挥系统。日军标记表示相应活动范围。'],
 ['1945-08-15','抗战胜利与谈判','受降与战后协商','观察受降、各地接收、国共谈判与军事冲突。'],
 ['1946-06-26','解放战争','国共双方多战区作战','从中原突围到战略决战，查看部队改编和区域转移。'],
 ['1949-10-01','新中国成立','政权更替与战事延续','北京举行开国大典，其他地区的作战和接管仍在继续。'],
 ['1950-01-01','大陆解放进程','西南、沿海与西藏','观察滇南、海南等地战事，进军西藏与新中国初期建设。'],
 ['1951-05-23','西藏和平解放','协议签订与部队进驻','协议在北京签订，先遣部队和主力分批抵达拉萨。']
]
const stageAt=d=>stages.findLast(t=>t[0]<=d)||stages[0]
let eventFilter='全部'
function category(e){
 if(e.category)return e.category
 if(e.person||e.kind)return '人物'
 const t=e.title
 if(/学校|教育|大学|学社|报》|文物|博览|研究院|文艺|报纸|创办|文化|银行|大水|洪水|水灾|工会|学生|工人|罢工|抗议|民权|救国|游行|请愿|作家|书店|妇女|学堂|博物馆|义演|救亡|募捐|出版|联名|开学|迁校|文学|铁路通车/.test(t))return '社会'
 if(/会议|谈判|会谈|宣言|发布|内阁|签订|签署|协定|总统|条例|选举/.test(t))return '政治'
 if(/战|会师|北伐|受降|起义|进军|解放|入城|突围|抗击|攻|撤离|整编|改编|占领|收复|渡江|强渡|反击|伏击|兵变/.test(t))return '军事'
 if(/运动|罢工|创刊|文化|惨案|屠杀|演讲|出版|游行|青年|书社|座谈会|救国|生产|袭击/.test(t))return '社会'
 return '政治'
}
const matchesEvent=e=>eventFilter==='全部'||eventFilter===category(e)
const eventBar=()=>'<div class="eventFilter">'+['全部','军事','政治','社会','人物'].map(k=>B('eventType',k,k,eventFilter===k?'picked':'')).join('')+'</div>'+ (state.date>='1945-08-15'?B('cities','城市解放与接管　›','','historyJump'):'')
const forceIndex=new Map()
for(const t of db.forces){if(!forceIndex.has(t.key))forceIndex.set(t.key,[]);forceIndex.get(t.key).push(t)}
const palette={'清廷':'#ad8051','革命派':'#bc6437','北洋':'#8168ad','地方势力':'#997434','国民政府':'#3b73b1','中共':'#c24e3f','日本':'#725665','其他':'#487a76'}
const forceName=k=>forceRow(k)?.name||k
const forceRow=k=>engine.forceAt(k,state.date)||forceIndex.get(k)?.findLast(e=>e.start<=state.date)||forceIndex.get(k)?.[0]
const forceSpot=k=>{const e=engine.forceAt(k,state.date);return e?{coord:lookup(e.place),caption:e.area||e.place,area:true,tag:e.side}:{}}
const availableForces=()=>engine.forcesAt(state.date)
const selectedForces=()=>[...new Set([...watch.filter(k=>k.startsWith('f:')).map(k=>k.slice(2)),head().type==='force'?head().key:null].filter(Boolean))]
function sideChip(side){return '<i class="sideDot" style="--side:'+palette[side]+'"></i>'}
function stageBar(){
 if(activePeriod()&&state.history&&!activeOp())return '<div class="epoch">'+B('parent',activePeriod().title+ic('ChevronDown'),'','epochName')+'<span>'+cn(activePeriod().start).slice(0,4)+' — '+cn(activePeriod().end).slice(0,4)+'</span></div>'
 const [d,t,r,txt]=stageAt(state.date)
 return '<div class="epoch">'+B('epochs',t+ic('ChevronDown'),'','epochName')+'<span>'+r+'</span></div>'
}
function openEpochs(){
 const list=stages.map(([d,t,r,txt],i)=>B('epoch','<small>'+cn(d)+' — '+cn(stages[i+1]?add(stages[i+1][0],-1):db.range.historyEnd)+'</small><b>'+t+'　'+r+'</b><span>'+txt+'</span>',d,'item chronicle '+(stageAt(state.date)[0]===d?'picked':''))).join('')
 box('选择历史阶段','<div class="results"><p class="note">阶段用于导航，其他地区的事件仍可同时查看。切换时保留跟随名单。</p>'+list+'</div>')
}
const forceButton=(e,full=false)=>B('force',sideChip(e.side)+'<span><strong>'+esc(e.name)+'</strong><small>'+esc(full?e.area:e.place)+'</small></span>'+ic('ChevronRight'),e.key,'forceItem')
function powersPanel(){
 const rows=availableForces(),sides=unique(db.forces.map(e=>e.side))
 const action=(k,text,on)=>B('powerFilter',text,k,on?'picked':'')
 box('势力与部队 · '+cn(state.date),'<div class="results powerList">'+stageBar()+'<p>'+stageAt(state.date)[3]+'</p><div class="sideFilter">'+action('all','全部显示',state.powers&&!state.muted.size)+action('none','隐藏势力',!state.powers)+sides.map(k=>action(k,sideChip(k)+k,state.powers&&!state.muted.has(k))).join('')+'</div><p class="note">颜色区分组织，合作或交战关系随时间变化。圆点仅示机关驻地或活动区。开关同时作用于已有长征路线，主动跟随的对象保留。</p>'+areaList()+section('本日收录 · '+rows.length,rows.map(e=>forceButton(e,true)).join(''))+B('powerIndex','查找其他时期的势力和部队'+ic('ChevronRight'),'','jump')+'</div>','powers')
}
const forcesIndexHtml=(has,all)=>[...forceIndex.values()].filter(rows=>rows.some(e=>[e.side,e.name,e.parent,e.title,e.area,e.place].some(has))).map(rows=>{const row=rows.find(x=>active(x))||rows.find(e=>[e.side,e.name,e.parent,e.title,e.area,e.place].some(has))
 return B('force',sideChip(row.side)+'<span><strong>'+esc(row.name)+'</strong><small>'+cn(rows[0].start).slice(0,4)+' — '+cn(rows.at(-1).end).slice(0,4)+' · '+esc(active(row)?row.place:'分期档案')+'</small></span>'+ic('ChevronRight'),row.key,'forceItem')
}).join('')
function forcePanel(key){
 const e=forceRow(key),now=active(e),rows=forceIndex.get(key)||[]
 const names=now?people.filter(p=>[focusRecord(p.name).span?.unit,findRole(p)?.unit].some(n=>n===e.name)).map(p=>p.name):[]
 return '<div class="kicker">'+cn(state.date)+' · 势力与部队 '+followBtn()+'</div>'+heading(sideChip(e.side)+e.side,e.name,esc(e.parent||''))+
 (now?'<div class="where">'+ic('MapPin')+esc(e.area||e.place)+'</div><p class="summary">'+prose(e.title)+'</p>'+refs(e.src):'<p class="note">所选日期没有该组织的活动记录。下方列出已收录阶段。</p>')+
 formationLinks(key)+section('任职关联',peopleRow(names))+section('分期与转换',rows.map(t=>'<div class="record">'+B('go',cn(t.start)+' — '+cn(t.end)+ic('ArrowRight'),t.start,'link')+'<p><b>'+esc(t.name)+' · '+esc(t.place)+'</b></p><p>'+esc(t.title)+'</p>'+refs(t.src)+'</div>').join(''))
}
function drawPowers(pin,draw,reserved){
 const keys=selectedForces(),list=availableForces().filter(e=>keys.includes(e.key)||state.powers&&!state.muted.has(e.side)&&!(state.only&&activeWatch().length))
 const {left,right,top,bottom}=rect()
 let named=0
 const maxNames=state.zones&&currentAreas().length>6?(small()?1:currentFronts().length&&map.getZoom()<6?2:map.getZoom()<5.1?3:7):Infinity
 for(const e of list.sort((a,b)=>Number(keys.includes(b.key))-Number(keys.includes(a.key)))){
  if(watch.includes('f:'+e.key))continue
  // Broad operational references often coincide with a defender's garrison.
  // Show the named defence there and keep the area's force entry in the panel.
  if(!keys.includes(e.key)&&state.zones&&!skippedLayers.has('control')&&defenses().length&&
   (frontKeys[e.key]&&principal(frontKeys[e.key])||e.side==='中共'&&['东北','平津地区','徐蚌战区','锦州','沈阳','碾庄','双堆集'].includes(e.place)))continue
  const chosen=keys.includes(e.key),p=geo(e.place),c=palette[e.side]||palette.其他
  if(p.x<left-85||p.x>right+85||p.y<top-45||p.y>bottom+70)continue
  const label=esc(e.name),width=Math.min(small()?117:170,Math.max(58,25+e.name.length*(small()?11:13)))
  const offsets=[]
  for(const y of [-30,6,-64,40,-98,74,-132,108])for(const x of [10,-width-10,22,-width-22])offsets.push([x,y])
  let choice
  for(const [dx,dy] of offsets){
   const x=p.x+dx,y=p.y+dy
   if(x<left||x+width>right||y<top||y+27>bottom||reserved.some(([a,b,c,d])=>x<c&&x+width>a&&y<d&&y+27>b))continue
   choice=[dx,dy];break
  }
  if(typeof drawZoneReference==='function')drawZoneReference(draw,e,p,c,chosen)
  else draw('<circle cx="'+p.x+'" cy="'+p.y+'" r="'+(chosen?7:4.5)+'" fill="'+c+'" stroke="#fff1d2" stroke-width="1.6"/>')
  if((!choice||named>=maxNames)&&!chosen){pin(p,-7,-7,'','forceDot','force',e.key,e.name+' · '+e.place);continue}
  named++
  const [dx,dy]=choice||[10,0]
  draw('<path d="M'+p.x+' '+p.y+' l'+(dx>0?dx:dx+width)+' '+(dy+13)+'" stroke="'+c+'" stroke-width="1.7"/>')
  reserved.push([p.x+dx-3,p.y+dy-3,p.x+dx+width+3,p.y+dy+30])
  pin(p,dx,dy,sideChip(e.side)+label,'forcePin'+(chosen?' chosen':''),'force',e.key,e.side+' · '+e.name+' · '+e.area)
 }
 if(typeof drawZoneCaptions==='function')drawZoneCaptions(pin,draw,reserved,'areas')
}
function evidenceLabel(r){
 if(r.overseas)return abroadText(r.overseas)
 if(r.unborn)return '尚未出生'
 if(r.deceased)return '已故，停止定位'
 if(r.precision==='parent')return '随上级 · '+r.chain.map(n=>A[n]?periodName(n):n).join(' › ')+'（路线示意）'
 if(r.precision==='unit')return '随部 · '+(r.route?periodName(r.route):r.unit?.name||'')+' · '+(r.reference?.area||(r.route&&routePoint(r.route).moving?'路线示意':r.reference?.place)||'部队示意')
 if(r.precision==='inferred')return '推定 · '+r.bracket[0].place+'（前后七天内同地）'
 if(r.areaBox)return '范围中心 · '+r.extent.area+'（不代表个人驻地）'
 if(r.extent)return '活动区 · '+(r.extent.area||r.extent.place)
 if(!r.coord&&r.span?.area)return r.span.area
 if(!r.coord&&r.last&&state.ghosts)return '暂无当期定位 · 灰标为上次记录'
 return ''
}
function displayUnit(n){return db.command.find(e=>e.name===n&&active(e))?.alias||n}
function relatedForces(unit){
 if(!unit)return []
 const normal=u=>u.replace(/第十八集团军（八路军）|国民革命军第八路军/g,'八路军').replace(/主力|军部|总部|司令部/g,'')
 const t=normal(unit)
 return [...forceIndex.keys()].filter(k=>forceIndex.get(k).some(e=>normal(e.name)===t&&t.length>=2)).slice(0,2)
}
function engagements(){
 const list=db.campaigns.filter(e=>active(e)&&['全部','军事'].includes(eventFilter))
 return list.map(e=>'<div class="engagement"><b>'+esc(e.title)+'</b><small>'+cn(e.start)+' — '+cn(e.end)+'</small><p>'+e.first+'　对阵　'+e.second+'</p>'+B('compare','同看参战部队'+ic('ChevronRight'),e.keys.join(','),'link')+refs(e.src)+'</div>').join('')
}
function periodCard(r,shownRole){
 const row=r.span
 const range=row?cn(row.start)+' — '+cn(row.end):''
 const origin=row?'<div class="periodInfo">'+(row.title===shownRole?'':'<strong>'+prose(row.title,r.name)+'</strong>')+'<small>'+range+' · 资料分期</small></div>':''
 const rel=relatedForces(row?.unit).map(k=>B('force',ic('Flag')+esc(row.unit),k,'tag')).join('')
 return origin+rel+refs(unique([...(r.sourceIds||[]),...(row?.src||[])]))
}
function ghostPoints(){
 if(!state.wide||!state.ghosts)return []
 return unique([...personKeys(watch),state.person]).map(n=>{
  const r=focusRecord(n)
  if(r.coord||r.deceased||r.unborn||r.span||!r.last||/境外|超出|苏联|日本留学|法国|欧洲/.test(r.span?.area||'')||n==='王明'&&onTrial(state.date))return
  return {kind:'p',n,coord:lookup(r.last.place),stale:true,tag:'旧址',caption:'最后记录 · '+cn(r.last.end)+' '+r.last.place}
 }).filter(Boolean)
}
function mileage(n){
 const steps=routeData[n],pos=routePoint(n)
 if(!steps.length||pos.i<0)return ''
 const km=steps.slice(0,pos.i+1).reduce((sum,x)=>sum+(x.gap?0:x.total||0),0)
 const t=pos.next,partial=pos.moving&&t&&!t.gap?t.total*clamp((Date.parse(state.date)/86400000+state.phase-t.depart)/(t.arrival-t.depart),0,1):0
 return '<div class="mileage">图上累计约 <b>'+Math.round(km+partial).toLocaleString('zh-CN')+' 公里</b><small>按示意折线估算，缺段不计，非史载里程</small></div>'
}
function duration(){return state.trailDays===-1?(onTrial(state.date)?180:30):state.trailDays}
function setLens(v){
 if(trackingView()){
  if(regionalFollow()&&(!changingZoom||composing))retainView()
  endComposition();cancelCamera();heldArea=false;state.lastJump='';state.phaseFocus=false
  state.lens=v;state.exploring=false
  if(v==='all')fitMap(true,true)
  else if(!restoreTracking(true)&&cameraGoal().length)focusGroup(true)
  if(guided)syncGuide()
  redrawControls();queue();return
 }
 if(guided&&v==='area'){restoreGuideCamera();return}
 manual();state.follow=false;state.lens=v;cancelCamera();heldArea=v==='area'
 if(v==='all'){state.exploring=false;fitMap(true,true)}
 else futureFrame()
 redrawControls();queue()
}
function lensBar(){
 $('#lens').hidden=!state.wide
 $('#powers').hidden=!state.wide||!!activeOp()
 const tip=heldArea?'区域取景至 '+cn(areaUntil):'按定位对象未来 '+areaDays+' 天的境内活动范围取景，可在图层修改'
 setMarkup($('#lens'),B('lens','全国','all',state.lens==='all'?'picked':'','固定显示中国本土，保留原跟随对象')+B('lens','区域','area',heldArea||regionalFollow()?'picked':'',trackingView()?'切回区域，按原比例跟随当前对象':tip))
}

// A cartographic envelope links named locations in the record. Its screen-space
// padding is for legibility only. Never use this geometry for location or hit tests.
const activityZones=(()=>{
 const data=db.zones||{areas:[],fronts:[]}
 const night={'中共':'#ff8065','国民政府':'#73bbff','清廷':'#ebb875','革命派':'#ef9960','地方势力':'#edc16e','北洋':'#bca4fb','日本':'#dda3c6','其他':'#73cabc'}
 const color=side=>state.dark?night[side]||night.其他:palette[side]||palette.其他
 const paper=()=>state.dark?'#19231f':'#fff6e0'
 const fmt=p=>p.x.toFixed(1)+' '+p.y.toFixed(1)
 const items={areas:[],fronts:[]}
 function visible(row,selected){
  if(selected.has(row.key))return true
  if(!state.powers||state.muted.has(row.side))return false
  if(state.only&&activeWatch().length)return !!row.route&&(armyName()===row.route||watch.includes('r:'+row.route))
  return true
 }
 function hull(a){
  const cross=(u,v,w)=>(v.x-u.x)*(w.y-u.y)-(v.y-u.y)*(w.x-u.x)
  const half=xs=>{
   const out=[]
   for(const p of xs){
    while(out.length>1&&cross(out.at(-2),out.at(-1),p)<=0)out.pop()
    out.push(p)
   }
   out.pop()
   return out
  }
  const pts=[...a].sort((p,q)=>p.x-q.x||p.y-q.y)
  return [...half(pts),...half(pts.reverse())]
 }
 function area(draw,e,i,selected,view){
  if(!visible(e,selected))return
  const pts=e.points.filter(n=>lookup(n)).map(geo)
  if(pts.length<2)return
  const xs=pts.map(a=>a.x),ys=pts.map(a=>a.y),x=Math.min(...xs),r=Math.max(...xs),y=Math.min(...ys),b=Math.max(...ys)
  if(x>view.w+15||r< -15||y>view.h+15||b< -15)return
  const chosen=selected.has(e.key),color1=color(e.side)
  const span=Math.hypot(r-x,b-y)
  // Retire overview shapes at street scale. Never expand a whole theatre to a town.
  if(span>Math.max(view.w,view.h)*3.6||map.getZoom()>9.75)return
  const radius=clamp(5+span*.10,small()?7:11,18)
  const edge=hull(pts.flatMap(p=>Array.from({length:10},(_,j)=>{
   const rad=Math.PI*j/5
   return {x:p.x+radius*Math.cos(rad),y:p.y+radius*Math.sin(rad)}
  })))
  if(edge.length<3)return
  const mid=(a,b)=>fmt({x:(a.x+b.x)*.5,y:(a.y+b.y)*.5})
  const d='M'+mid(edge.at(-1),edge[0])+edge.map((p,j)=>' Q'+fmt(p)+' '+mid(p,edge[(j+1)%edge.length])).join('')+' Z'
  const subdued=selected.size&&!chosen,alpha=chosen?1:subdued?.56:.94
  draw('<g class="activityEnvelope" data-zone="'+i+'" opacity="'+alpha+'"><title>'+esc(e.label+' · 活动范围示意')+'</title><path d="'+d+'" fill="'+color1+'" fill-opacity="'+(chosen?.28:.19)+'" stroke="'+paper()+'" stroke-opacity=".45" stroke-width="3.4" stroke-dasharray="6 5"/><path d="'+d+'" stroke="'+color1+'" stroke-dasharray="6 5" stroke-width="'+(chosen?2.4:1.65)+'"/></g>')
  if(chosen||span>=(small()?52:30)||e.main)items.areas.push({e,i,chosen,p:{x:(x+r)*.5,y:(y+b)*.5},bounds:[x,y,r,b],span})
 }
 function front(draw,e,i,selected,view){
  if(!lookup(e.at))return
  const actors=e.actors.filter(a=>visible(a,selected))
  if(!actors.length)return
  const p=geo(e.at),chosen=actors.some(a=>selected.has(a.key))
  if(p.x< -10||p.x>view.w+10||p.y< -10||p.y>view.h+10)return
  const rim=paper()
  const lines=[]
  for(const a of actors){
   const c=color(a.side)
   if(!a.from||!lookup(a.from))continue
   // Arrows encode the documented approach, never a moving unit or exact distance.
   const s=geo(a.from),dx=s.x-p.x,dy=s.y-p.y,len=Math.hypot(dx,dy)
   if(len<1)continue
   const w=clamp(len,small()?22:31,small()?56:84),angle=Math.atan2(dy,dx)*180/Math.PI
   const d='M'+w+' -2 Q'+(w*.72)+' 2 17 0 L17 -4.4 9 0 17 4.4 17 0'
   lines.push('<g transform="translate('+fmt(p)+') rotate('+angle+')"><path d="'+d+'" stroke="'+rim+'" stroke-width="5.5"/><path d="'+d+'" stroke="'+c+'" fill="'+c+'" stroke-width="2.7"/></g>')
  }
  const civic=e.category&&e.category!=='军事'
  const halves=actors.map((a,j)=>'<path d="M0 -7 A7 7 0 '+(actors.length===1?'1 1 .1 -7':j?'0 1 0 7':'0 0 0 7')+'" stroke="'+color(a.side)+'" stroke-width="3.6"/>').join('')
  draw('<g class="zoneFront" data-front="'+i+'"><title>'+esc(e.title)+'</title>'+lines.join('')+'<g transform="translate('+fmt(p)+')"><circle r="9" fill="'+rim+'" stroke="'+rim+'" stroke-width="2"/>'+halves+'<path d="'+(civic?'M-3 -2H3 M-3 2H3':'M-2.5 -2.5L2.5 2.5M2.5 -2.5L-2.5 2.5')+'"  stroke="'+(state.dark?'#ffeccd':'#673c29')+'" stroke-width="1.65"/></g></g>')
  items.fronts.push({e,i,p,actors,chosen})
 }
 function draw(draw){
  items.areas=[];items.fronts=[]
  if(state.zones===false)return
  const set=new Set(selectedForces()),box=rect()
  if(!currentAreas().some(e=>e.side!=='日本'))data.areas.forEach((e,i)=>{if(active(e))area(draw,e,i,set,box)})
  if(state.context!==false)data.fronts.forEach((e,i)=>{if(active(e)&&['全部',e.category||'军事'].includes(eventFilter))front(draw,e,i,set,box)})
 }
 function captions(pin,draw,reserved,type){
  if(state.zones===false)return
  const front=type==='fronts',compact=small(),view=rect()
  let count=0
  const rows=items[type].sort((a,b)=>Number(b.chosen)-Number(a.chosen)||Number(!!b.e.main)-Number(!!a.e.main)||(b.span||0)-(a.span||0))
  for(const {e,i,p,actors,chosen,bounds} of rows){
   if(!chosen&&!front&&count>=(compact?3:8))continue
   const key=type+'_'+i,fs=compact?11:12
   const width=front?Math.max(e.title.length,...actors.map(t=>t.text.length+1))*fs+26:e.label.length*fs+12
   const height=front?7+(actors.length+1)*(fs+4):fs+8
   const u=p.x-width/2,v=p.y-height/2
   const choices=front?[]:[[u,v],[u,bounds[1]-height-3],[u,bounds[3]+4]]
   for(const dy of [0,-height*.78,height*.78,-height*1.5,height*1.5]){
    choices.push([p.x+15,v+dy],[p.x-15-width,v+dy])
    if(!dy)choices.push([u,p.y-height-20],[u,p.y+20])
   }
   const ok=choices.find(([x,y])=>x>=view.left&&x+width<=view.right&&y>=view.top&&y+height<=view.bottom&&!reserved.some(([l,t,r,b])=>x<=r+3&&x+width>=l-3&&y<=b+3&&y+height>=t-3))
   if(!ok)continue
   const [x,y]=ok,c=front?color(actors[0].side):color(e.side)
   if(front||x>p.x+8||x+width<p.x-8||y>p.y+8||y+height<p.y-8){
    const end={x:clamp(p.x,x+3,x+width-3),y:clamp(p.y,y+3,y+height-3)}
    draw('<path class="zoneLeader" d="M'+fmt(p)+'L'+fmt(end)+'" stroke="'+c+'" stroke-width="1.25" opacity=".76"/>')
   }
   const html=front?'<b>'+esc(e.title)+'</b>'+actors.map(a=>'<span><i style="--tone:'+color(a.side)+'"></i>'+esc(a.text)+'</span>').join(''):'<span style="--tone:'+c+'">'+esc(e.label)+'</span>'
   const title=(front?e.title+' · '+actors.map(a=>a.text).join('、'):e.label+' · 活动范围示意')+' · 查看详情'
   pin(p,x-p.x,y-p.y,html,front?'zoneCard':'zoneTag','zoneInfo',key,title)
   reserved.push([x-2,y-2,x+width+2,y+height+2]);count++
  }
 }
 function info(id){
  const [type,number]=id.split('_'),e=data[type]?.[+number]
  if(!e||!active(e))return
  const combat=type==='fronts',rows=combat?e.actors:[e]
  const list=unique(rows.map(a=>a.key)).map(k=>engine.forceAt(k,state.date)).filter(Boolean)
  const where=combat?e.at:e.points.join('、')
  const note=combat&&e.category&&e.category!=='军事'?'并列文字说明各方在这件事中的行动，所标为事件地点。':combat?'所列行动概括这一阶段。短箭头仅示史料记载的来向，长度不表示行程或兵力。':'虚线按主要活动地点概括，局部可重叠。轮廓为示意，不能据此判定实际控制线。'
  box(e.title||e.label,'<div class="results zoneInfo"><small>'+cn(e.start)+' — '+cn(e.end)+'</small><p>'+esc(where)+'</p>'+rows.map(a=>'<p>'+sideChip(a.side)+esc(a.text||a.label)+'</p>').join('')+'<p class="note">'+note+'</p>'+refs(e.src)+list.map(a=>forceButton(a,true)).join('')+(list.length>1?B('compare','同看相关部队',list.map(a=>a.key).join(','),'jump'):'')+'</div>')
 }
 return {draw,captions,info,color}
})()
function drawZones(draw){activityZones.draw(draw)}
function drawZoneCaptions(pin,draw,reserved,type){activityZones.captions(pin,draw,reserved,type)}
function drawZoneReference(draw,e,p,c,chosen){
 const ref=state.zones!==false&&/战区|作战|方向|活动区|指挥区/.test(e.area)
 const r=chosen?6.5:4.4
 draw('<g class="zoneReference" transform="translate('+p.x+' '+p.y+')">'+(ref?'<circle r="'+(r+4)+'" stroke="'+activityZones.color(e.side)+'" stroke-width="1.5" stroke-dasharray="2 3"/>':'')+'<circle r="'+r+'" fill="'+c+'" stroke="#fff1d2" stroke-width="1.6"/></g>')
}
document.addEventListener('click',e=>{
 if(e.target.closest('.zoneInfo [data-a="compare"]'))dismiss()
 const button=e.target.closest('[data-a="zoneInfo"]')
 if(button){
  e.stopPropagation()
  activityZones.info(button.dataset.v)
 }
},true)

// Timeline and map share the same dated events. A temporary guest never changes the pinned list.
const foreignTowns=Object.fromEntries([['莫斯科',[37.62,55.75]],['巴黎',[2.35,48.86]],['柏林',[13.4,52.52]],['里昂',[4.84,45.76]],['东京',[139.69,35.68]],['海参崴',[131.89,43.12]],['伦敦',[-.12,51.51]],['纽约',[-74,40.71]],['伊尔库茨克',[104.3,52.3]],['乌兰巴托',[106.91,47.92]],['布鲁塞尔',[4.35,50.85]],['新加坡',[103.8,1.35]],['河内',[105.85,21.02]]])
const abroadText=e=>unique([e.place.startsWith(e.country)&&e.place!==e.country?'':e.country,e.title.includes(e.place)?'':e.place,e.title]).join(' · ')
let briefSmall=false
const briefEvents=[
 ...db.milestones.map(e=>({...e,start:e.date,kind:e.city?'城市':'史事',title:e.city?.title||e.title})),
 ...db.zones.fronts.map(e=>({...e,kind:e.category&&e.category!=='军事'?e.category:'战事',text:e.actors.map(a=>a.text).join('，'),keys:e.actors.map(a=>a.key)})),
 ...db.campaigns.map(e=>({...e,text:e.first+' 与 '+e.second+' 作战。',kind:'战役'})),
 ...db.encounters.map((e,i)=>({...e,kind:'互动',slot:i})),
 ...long.map(e=>({...e,title:longTitle(e),start:e.date,people:Object.keys(e.present||{}),kind:'长征'})),
 ...db.activities.map(e=>({...e,people:e.present,kind:e.kind||'活动'})),
 ...db.episodes.map(e=>({...e,people:[e.person],kind:e.kind||'人物'})),
 ...days.flatMap(d=>d.events.map(e=>({...e,start:d.date,kind:'湘江'})))
].sort((a,b)=>b.start.localeCompare(a.start))
const within=e=>e.start<=state.date&&state.date<=(e.end||e.start)
function encountersNow(){
 if(!state.interactions||!state.wide||!personKeys(watch).length||state.only)return []
 return engine.interactionsAt(state.date,personKeys(watch))
}
function interactionLinks(n){
 const list=db.encounters.filter(e=>e.people.includes(n)&&within(e))
 return list.length?section('同场记录',list.map(e=>'<p class="remark">'+B('encounter',esc(e.title),db.encounters.indexOf(e),'link')+' · '+prose(e.text,n)+'</p>'+peopleRow(e.people.filter(k=>k!==n))).join('')):''
}
function showEncounter(i){
 const e=db.encounters[i];if(!e)return
 box('同场记录',`<div class="results"><h3>${esc(e.title)}</h3><p class="note">${cn(e.start)}${e.end!==e.start?' — '+cn(e.end):''} · ${esc(e.place)}</p><p class="summary">${prose(e.text)}</p>${peopleRow(e.people)}${refs(e.src)}<p class="note">按共同出席或直接交往的记录展示。同行人物的临时标牌会在活动结束时收起。</p>${B('dispatchJump','回到这一天',e.start,'jump')}</div>`)
}
let pendingNews=[],newsLog=[],reading=null,nextNewsAt=0,newsTimer=0
const newsPool=[...briefEvents.filter(e=>['major','route'].includes(e.broadcast)),...db.operations.map(b=>({...b,text:b.intro,kind:'战役'}))].sort((a,b)=>a.start.localeCompare(b.start))
function newsForScope(){
 const b=activeOp(),[firstDay,lastDay]=span()
 if(b)return b.phases.map(p=>({...p,start:p.date,src:b.src,kind:b.title}))
 return newsPool.filter(e=>e.start>=firstDay&&e.start<=lastDay&&(e.kind!=='长征'||!state.muted.has('中共')&&(!state.only||watch.includes('r:'+e.unit))))
}
function resetDispatch(){clearTimeout(newsTimer);reading=null;pendingNews=[];newsLog=[];nextNewsAt=0}
// Playback time can advance by years while the wall clock advances by seconds.
// A reading delay never extends a pin or a headline's historical validity.
const newsFresh=e=>!!e&&e.start<=state.date&&e.start.slice(0,4)===state.date.slice(0,4)&&delta(e.start,state.date)<=45
function trimNews(){
 if(reading&&!newsFresh(reading)){reading=null;nextNewsAt=0}
 pendingNews=pendingNews.filter(newsFresh).slice(-5)
}
function startDispatch(){
 const now=recentRows().pick
 if(now&&!reading&&within(now)){
  if(!newsLog.some(x=>x.start===now.start&&x.title===now.title))newsLog.push(now)
  reading=now
  nextNewsAt=performance.now()+Math.max(3200,Math.min(6500,now.title.length*210))
 }
 drainNews()
}
function drainNews(){
 clearTimeout(newsTimer);trimNews()
 if(!pendingNews.length||!state.playing)return
 const wait=nextNewsAt-performance.now()
 if(wait<=0){
  // Collapse a burst to the nearest date. The full set stays accessible in 回看.
  const last=pendingNews.at(-1)
  reading=pendingNews.find(r=>r.city&&r.start===last.start)||last
  pendingNews=[]
  nextNewsAt=performance.now()+Math.min(6500,Math.max(3200,reading.title.length*210))
  renderBrief()
 }
 if(pendingNews.length)newsTimer=setTimeout(drainNews,Math.max(20,nextNewsAt-performance.now()+10))
}
function updateNews(prev,d,play){
 if(!play||d<prev){resetDispatch();return}
 const crossed=newsForScope().filter(e=>prev<e.start&&e.start<=d)
 if(crossed.length){newsLog.push(...crossed);pendingNews.push(...crossed)}
 drainNews()
}
function recentRows(){
 const list=newsForScope().filter(e=>e.start<=state.date).reverse()
 const log=[...new Map([...newsLog.filter(e=>e.start<=state.date),...list.slice(0,40)].map(e=>[e.start+'|'+e.title,e])).values()].sort((a,b)=>b.start.localeCompare(a.start))
 const held=newsFresh(reading)&&performance.now()<nextNewsAt&&list.some(t=>t.start===reading.start&&t.title===reading.title)
 const pick=held?reading:list.find(e=>e.start===state.date&&e.city)||list.find(within)||list.find(newsFresh)
 return {pick,log}
}
function showBriefs(){
 const {log}=recentRows()
 const text=log.map(e=>'<article class="briefItem">'+B('dispatchJump',cn(e.start)+' · '+esc(e.kind==='长征'?e.unit:e.kind)+' '+ic('ArrowRight'),e.start,'link')+'<h3>'+esc(e.title)+'</h3><p>'+prose(e.text||e.area||'')+'</p>'+ (e.kind==='互动'?peopleRow(e.people):'')+refs(e.src)+'</article>').join('')
 box('史事回看 · '+cn(state.date),'<div class="results"><p class="note">按开始日期倒序，含城市解放、主要战事、政治节点及长征行动。点击日期回到当时。</p>'+ (text||'<p>当前筛选下还没有更早的记录。</p>')+'</div>')
}
function renderBrief(){
 const root=$('#dispatch')
 if(!state.recent||!state.wide){root.hidden=true;if(root.firstChild)root.replaceChildren();return}
 const {pick:e,log}=recentRows()
 if(!e){
  root.hidden=!log.length;if(root.hidden&&root.firstChild)root.replaceChildren()
  if(!root.hidden){
   root.style.left=(small()?10:rect().left+2)+'px';root.style.width='auto';root.classList.add('mini')
   setMarkup(root,B('recap',ic('ScrollText')+'史事回看','','briefOpen','查看已发生的史事'))
  }
  return
 }
 root.hidden=false
 const b=rect(),start=b.left+2
 const room=small()?b.w-20:Math.max(110,b.w-start-394)
 root.style.left=(small()?10:start)+'px';root.style.width=Math.min(room,small()?500:396)+'px'
 const mini=briefSmall||room<195
 const text=esc((e.kind==='长征'?e.unit+' · ':'')+e.title)
 root.classList.toggle('mini',mini)
 const now=within(e)&&!e.city
 setMarkup(root,B('recap',ic('ScrollText')+(mini?'回看':'<small>'+ (now?'正在发生':cn(e.start))+'</small><b>'+text+'</b><em>回看 ›</em>'),'','briefOpen',cn(e.start)+' · '+esc(e.title||'')+' · 查看近期史事')+B('briefFold',ic(briefSmall?'ChevronRight':'ChevronLeft'),'','briefToggle',briefSmall?'展开史事':'收起史事'))
}
function factsFor(n){
 const f=focusRecord(n),r=f.role||f.span,day=f.personal||f.episode||f.area
 const text=f.span?.area&&f.role?.title!==f.span.title&&!day?.text&&!f.episode?f.span.area:day?.text||day?.title||f.span?.area||f.reference?.text||''
 const where=day?.place||f.extent?.place||f.reference?.place
 const job=listedRole(P[n])||'任职资料待补'
 const work=unique([where&&!text.includes(where)?where:'',text&&text!==job?text:'']).join(' · ')
 return {job,work}
}

// Screen labels share one set of obstacles with events, formation labels and theatre marks.
function markerRows(){
 const result=[]
 const guests=encountersNow(),linked=new Map()
 for(const e of guests)for(const n of e.people)if(!linked.has(n))linked.set(n,e)
 for(const k of watch){
  const m=watchSpot(k)
  if(m.kind==='p'){
   const f=focusRecord(m.n)
   if(f.deceased||f.unborn)continue
   if(linked.has(m.n)&&!f.overseas){
    m.scene=linked.get(m.n)
    if(!m.coord&&!m.elsewhere&&!f.overseas&&!f.journey&&!f.region&&!f.span&&lookup(m.scene.place)){m.coord=lookup(m.scene.place);m.box=null;m.area=true;m.caption='仅有同场记录 · '+m.scene.place}
   }
   if(!m.coord){
    m.missing=true
    m.caption=f.overseas?abroadText(f.overseas):m.elsewhere?'同期在战区以外':(f.span?.area||f.region?.area||'资料不足，暂无法定位')
    if(f.last&&state.ghosts&&!f.overseas&&!m.elsewhere)m.previous='上次 '+cn(f.last.end)+' · '+f.last.place
   }
  }else if(!m.coord){
   const u=U[m.n],rows=forceIndex.get(m.n)
   if(m.kind==='u'&&(u?.start&&u.start>state.date||u?.end&&u.end<state.date))continue
   if(m.kind==='f'&&(!rows||rows[0].start>state.date||rows.at(-1).end<state.date))continue
   if(m.kind==='r'&&routePoint(m.n).ended&&!armyTerm(m.n))continue
   m.missing=true;m.caption='本期位置待考'
  }
  result.push(m)
 }
 for(const [n,scene] of linked){
  if(!P[n]||watch.includes('p:'+n)||fallen(P[n]))continue
  const prior=result.filter(v=>v.guest&&v.scene===scene)
  if(prior.length>=(small()||watch.length>=7?1:3)){prior.at(-1).others=(prior.at(-1).others||0)+1;continue}
  const host=result.find(x=>x.kind==='p'&&scene.people.includes(x.n)&&x.coord)
  const coord=lookup(scene.place)||host?.coord
  if(coord)result.push({n,kind:'p',guest:true,coord,scene,caption:scene.title+' · '+scene.text})
 }
 return result
}
function edgeList(){
 box('地图上的定位对象',`<div class="results">${watch.map(k=>B(k[0]==='p'?'person':k[0]==='f'?'force':k[0]==='r'?'route':'unit',watchLabel(k),k.slice(2),'watchRow')).join('')}</div>`)
}
// Name-first layout. Keys identify objects, never clusters. Offscreen people use
// the same size budget as their peers. Tile labels are laid out after this pass.
const nameplateLayout=(()=>{
 let lastKey='',lastPlan=null
 const prior=new Map()
 const compass={W:'←',E:'→',N:'↑',S:'↓',NW:'↖',SE:'↘',NE:'↗',SW:'↙','?':'？'}
 const overlap=(x,y,w,h,[l,t,r,b],gap=0)=>x<r+gap&&x+w>l-gap&&y<b+gap&&y+h>t-gap
 const ccw=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)
 const cross=(a,b,c,d)=>ccw(a,b,c)*ccw(a,b,d)<0&&ccw(c,d,a)*ccw(c,d,b)<0
 function cuts(a,b,[l,t,r,d]){
  if(Math.max(a.x,b.x)<=l||Math.min(a.x,b.x)>=r||Math.max(a.y,b.y)<=t||Math.min(a.y,b.y)>=d)return false
  return cross(a,b,{x:l,y:t},{x:r,y:d})||cross(a,b,{x:l,y:d},{x:r,y:t})
 }
 function groupSlots(marks,mobile){
  const groups=[],radius=mobile?34:58
  for(const m of marks){
   if(m.edge)continue
   let group=groups.find(g=>g.every(t=>Math.hypot(t.p.x-m.p.x,t.p.y-m.p.y)<radius))
   if(!group)groups.push(group=[])
   group.push(m)
  }
  for(const g of groups){
   if(g.length===1)continue
   const center=g.reduce((s,m)=>({x:s.x+m.p.x/g.length,y:s.y+m.p.y/g.length}),{x:0,y:0})
   // Keep the leftmost points on the left, and the topmost on top.
   // Interleaving equal points would create unnecessary crossing lines.
   g.sort((a,b)=>a.p.x-b.p.x)
   const half=Math.ceil(g.length/2)
   for(const [sign,col] of [[-1,g.slice(0,half)],[1,g.slice(half)]]){
    col.sort((a,b)=>a.p.y-b.p.y)
    col.forEach((m,i)=>{m.slot={center,sign,row:i-(col.length-1)/2,count:g.length}})
   }
  }
 }
 function dimensions(m,level,mobile,windowW){
  const arrow=m.edge?17:0,face=m.kind==='p'?(mobile?22:24):15
  const textWidth=(mobile?12:13)*m.real.length+2
  const limit=Math.floor(windowW)
  if(level<2){
   const pad=(level?face+18:12)+arrow
   const W=Math.min(limit,Math.max(mobile?40:46,textWidth+pad))
   const lines=Math.ceil(textWidth/Math.max(10,W-pad))
   return {level,W,H:Math.max(level?mobile?30:34:mobile?24:26,lines*17+5)}
  }
  const rich=level===3
  const W=Math.min(limit,(mobile?rich?209:149:rich?245:172)+(m.edge?8:0))
  const available=W-(mobile?rich?51:47:rich?67:55)-arrow
  if(available<Math.max(76,textWidth+(m.cap?36:0)))return
  // A CJK closing punctuation mark cannot start the next line. Reserve a
  // character when a role contains punctuation so the last line stays visible.
  const cols=Math.max(1,Math.floor(available/(mobile&&!m.overseas?11:12)))
  const roleCols=/[，。、；：！）】》《（]/.test(m.captionText)?Math.max(1,cols-1):cols
  const rows=Math.max(1,Math.ceil(m.captionText.length/roleCols))
  if(rows>(rich?5:3))return
  const extra=rich&&m.story?Math.min(2,Math.ceil(m.story.length/cols)):0
  const H=Math.max(mobile?45:48,32+rows*16+(extra?extra*15+2:0))
  return {level,W,H}
 }
 function plan(marks,bounds,obstacles,mobile){
  const {left,right,top,bottom}=bounds
  const width=right-left,height=bottom-top,middleX=(left+right)/2,middleY=(top+bottom)/2
  const stamp=[left,right,top,bottom,mobile,...obstacles.flat().map(Math.round),...marks.map(m=>[m.key,m.side,m.guest,Math.round(m.p?.x),Math.round(m.p?.y),m.real.length,m.captionText,m.story?.length||0,m.cap].join('/'))].join('|')
  if(stamp===lastKey)return lastPlan
  const occupied=obstacles.reduce((sum,[x,y,r,b])=>sum+Math.max(0,Math.min(right,r)-Math.max(left,x))*Math.max(0,Math.min(bottom,b)-Math.max(top,y)),0)
  const area=Math.max(0,width*height-occupied)
  const each=area/Math.max(1,marks.length)
  const roomForRole=(marks.length<=(mobile?3:6)&&each>=(mobile?26500:62000))||(!mobile&&marks.length<=12&&each>=115000)
  const maxTier=marks.length===1?3:roomForRole?2:each>=(mobile?10800:16500)?1:0
  // Leave breathing room for leaders and the military layer. A long selection
  // can exceed the map's useful area before it exceeds its raw pixel count.
  const capacity=clamp(Math.floor(area/(mobile?3900:8700)),12,mobile?36:96)
  const dense=marks.length>(mobile?15:25)
  groupSlots(marks,mobile)
  const unlocated=marks.filter(m=>m.missing).length
  const parkMissing=unlocated>(mobile?4:7)
  const entries=marks.map((m,id)=>{
   let tier=m.kind!=='p'?Math.min(maxTier,1):m.guest?Math.min(2,maxTier):maxTier
   if(marks.length>6&&m.slot?.count>2)tier=Math.min(1,tier)
   if(m.edge&&marks.length>1&&!m.overseas&&!m.missing)tier=Math.min(tier,1)
   if(m.guest&&marks.length<=4&&!mobile)tier=Math.max(tier,2)
   const sizes=[]
   for(let level=tier;level>=0;level--){
    const size=dimensions(m,level,mobile,width)
    if(size&&size.H<=height)sizes.push(size)
   }
   const order=m.guest?3:m.missing?2:m.edge?0:1
   return {m,id,sizes,order}
  }).sort((a,b)=>a.order-b.order||(b.m.slot?.count||0)-(a.m.slot?.count||0))
  const anchors=marks.filter(m=>!m.edge).map(m=>m.p)
  function place(cap,shelf){
   const boxes=shelf?[...obstacles,shelf.box]:obstacles.slice(),links=[],out=[],spill=[]
   const gap=mobile?3:5
   for(const {m,id,sizes} of entries){
    const p=m.p||{x:left,y:bottom}
    const previous=prior.get(m.key)
    let best
    if(out.length>=capacity||parkMissing&&m.missing){spill.push(id);continue}
    for(const {level,W,H} of sizes){
     if(level>cap)continue
     const last=previous&&previous.W===W&&previous.H===H&&previous.side===m.side&&previous.count===(m.slot?.count||0)?previous:null
     const stay=last&&Math.abs(last.p.x-p.x)<32&&Math.abs(last.p.y-p.y)<32
     const oldX=stay?last.x+(m.edge?0:p.x-last.p.x):0,oldY=stay?last.y+(m.edge?0:p.y-last.p.y):0
     function evaluate(x,y,penalty=0){
      x=clamp(x,left,right-W);y=clamp(y,top,bottom-H)
      if(boxes.some(b=>overlap(x,y,W,H,b,gap)))return
      const q={x:clamp(p.x,x,x+W),y:clamp(p.y,y,y+H)}
      if(q.x!==p.x)q.y=clamp(q.y,y+6,y+H-6)
      else q.x=clamp(q.x,x+6,x+W-6)
      const d=Math.hypot(p.x-q.x,p.y-q.y)
      if(!m.edge&&d<8)return
      let score=penalty+(m.edge?0:Math.abs(d-17)*.8)
      if(stay)score+=Math.min(64,Math.hypot(oldX-x,oldY-y)*.68)
      if(score>=best?.score)return
      const candidate=[x,y,x+W,y+H]
      for(const t of anchors)if(t.x>x-6&&t.x<x+W+6&&t.y>y-6&&t.y<y+H+6)score+=155
      if(!m.edge){
       for(const {p:v,q:w} of links){
        if(cross(p,q,v,w))score+=105
        if(cuts(v,w,candidate))score+=95
       }
       for(const box of boxes)if(cuts(p,q,box))score+=85
       if(d<13)score+=18
      }
      if(boxes.some(b=>overlap(x,y,W,H,b,mobile?6:10)))score+=7
      if(!best||best.score>score)best={id,x,y,q,p,score,W,H,level,side:m.side,count:m.slot?.count||0}
     }
     if(stay)evaluate(oldX,oldY)
     if(!best||best.score>26){
      if(m.edge){
       const vertical=m.side.includes('E')||m.side.includes('W')
       const x=vertical?(m.side.includes('E')?right-W:left):clamp((m.overseas?middleX:p.x)-W/2,left,right-W)
       const y=vertical?clamp((m.overseas?middleY:p.y)-H/2,top,bottom-H):m.side==='N'?top:bottom-H
       // On a busy edge, tuck a tag immediately next to a control. Jumping a
       // full tag-width at a time can miss the only opening at the top.
       evaluate(x,y)
       for(const [l,t,r,b] of boxes){
        if(vertical){
         if(x>=r+gap||x+W<=l-gap)continue
         for(const Y of [t-H-gap,b+gap])evaluate(x,Y,Math.abs(Y-y)*.6)
        }else{
         if(y>=b+gap||y+H<=t-gap)continue
         for(const X of [l-W-gap,r+gap])evaluate(X,y,Math.abs(X-x)*.6)
        }
       }
      }else{
       if(m.slot){
        const {center,sign,row}=m.slot
        const dx=sign*(W/2+(mobile?17:26)+Math.min(20,Math.abs(row)*5))
        const dy=row*(H+(mobile?6:12))
        evaluate(center.x+dx-W/2,center.y+dy-H/2,-37)
        evaluate(center.x+dx-W/2,center.y+dy-H/2+(row>=0?1:-1)*(mobile?8:15),-16)
       }
       for(const r of [16,35,62])for(const [dx,dy] of [[1,0],[-1,0],[0,-1],[0,1],[1,-1],[-1,-1],[1,1],[-1,1]]){
        evaluate(p.x-W/2+dx*(W/2+r),p.y-H/2+dy*(H/2+r*.78),dx*dy?3:0)
       }
      }
      if(!best||!dense&&best.score>85){
       // Last resort for dense areas. Sample both rows and columns from
       // the anchor outwards before reducing information.
       const dx=Math.max(12,W*.45),dy=Math.max(10,H*.53)
       const x0=m.edge?clamp(p.x-W/2,left,right-W):p.x-W/2,y0=m.edge?clamp(p.y-H/2,top,bottom-H):p.y-H/2
       const n=dense?7:Math.ceil(Math.max(width/dx,height/dy))
       for(let s=0;s<=n;s++){
        if(best&&(dense||s*Math.min(dx,dy)>best.score+W))break
        for(let j=-s;j<=s;j++){
         const penalty=16+(m.edge?Math.hypot(s,j)*Math.min(dx,dy):0)
         for(const sign of [1,-1]){
          evaluate(x0+j*dx,y0+s*dy*sign,penalty)
          if(Math.abs(j)<s)evaluate(x0+s*dx*sign,y0+j*dy,penalty)
         }
        }
       }
      }
     }
     if(best)break
    }
    if(!best){spill.push(id);continue}
    const {x,y,W,H}=best
    boxes.push([x,y,x+W,y+H]);out.push(best)
    if(!m.edge)links.push(best)
   }
   return {out,spill,shelf}
  }
  const knownOverflow=Math.max(parkMissing?unlocated:0,marks.length-capacity)
  let layout=knownOverflow?{spill:entries.slice(-knownOverflow)}:place(maxTier)
  if(!knownOverflow&&layout.spill.length&&maxTier>0)layout=place(0)
  if(layout.spill.length){
   const rows=layout.spill.length*70>Math.min(760,width)?2:1
   const W=Math.min(width,Math.max(160,Math.min(760,(layout.spill.length+3)*65))),H=rows*30+8
   let shelf
   outer:for(const size of [W,W*.7,W*.45])for(const h of [H,37]){
    for(let y=bottom-h;y>=top;y-=7)for(const x of [left,right-size,middleX-size/2]){
     if(obstacles.some(b=>overlap(x,y,size,h,b,2)))continue
     shelf={x,y,W:size,H:h,box:[x,y,x+size,y+h]}
     break outer
    }
   }
   if(!shelf)shelf={x:left,y:bottom-36,W:width,H:36,box:[left,bottom-36,right,bottom]}
   layout=place(parkMissing?maxTier:0,shelf)
  }
  prior.clear()
  for(const item of layout.out)prior.set(marks[item.id].key,item)
  lastKey=stamp
  return lastPlan=layout
 }
 return {plan,compass}
})()
function appendWatched(put,draw,reserved){
 if(!watch.length)return
 const b=rect(),mobile=small(),night=state.dark
 const left=b.left,right=b.right+(mobile?0:12),top=mobile?79:13,bottom=b.bottom+(mobile?4:13)
 if(right-left<64||bottom-top<42)return
 if(!state.wide){
  const origin=$('#map').getBoundingClientRect()
  for(const el of ['#focus','#toptools','#rail','#availability','#attribute','#legend','#lens','#guide','#dispatch']){
   const q=$(el)?.getBoundingClientRect()
   if(q?.width)reserved.push([q.left-origin.left-3,q.top-origin.top-3,q.right-origin.left+3,q.bottom-origin.top+3])
  }
 }
 const midX=(left+right)/2,midY=(top+bottom)/2
 const cnView=!state.exploring||map.getCenter().lng>=72&&map.getCenter().lng<=127&&map.getCenter().lat>=18&&map.getCenter().lat<=49
 const marks=markerRows()
 if(!marks.length)return
 for(const m of marks){
  m.key=m.kind+':'+m.n
  const isP=m.kind==='p'
  m.real=isP?m.n:m.kind==='f'?forceName(m.n):m.kind==='r'?periodName(m.n):displayUnit(m.n)
  const p=m.p=m.coord&&point(m.coord)
  if(!p||p.x<left+2||p.x>right-2||p.y<top+2||p.y>bottom-2||reserved.some(([x,y,r,d])=>p.x>x&&p.x<r&&p.y>y&&p.y<d)||m.overseas&&cnView){
   const a=p?Math.atan2(p.y-midY,p.x-midX)*4/Math.PI:0
   m.side=m.overseas&&cnView?m.overseas.direction:!p?'?':['E','SE','S','SW','W','NW','N','NE'][(Math.round(a)+8)%8]
   m.edge=true
  }
  const age=isP?years(P[m.n]).replaceAll(' ',''):''
  const facts=isP?factsFor(m.n):{job:m.caption||'',work:''}
  m.cap=m.guest?'同场':age
  m.story=m.overseas?'':m.scene?.text||facts.work
  m.captionText=m.overseas?abroadText(m.overseas):m.missing?m.elsewhere?'在当前战区以外':'资料不足，暂无法定位':m.guest?m.scene.title:facts.job
  m.title=unique([m.real,age,facts.job,m.caption,m.story,m.previous]).join(' · ')
 }
 const {out,spill,shelf}=nameplateLayout.plan(marks,{left,right,top,bottom},reserved,mobile)
 const ink=night?'#ffda90':'#9b6123',seenRanges=new Set(),seenPoints=new Set()
 function button(m,level,style){
  const isP=m.kind==='p',locked=state.follow&&(!state.cameraKey||m.key===state.cameraKey)&&!m.guest
  const cls=['pin','watchPin','atlasTag','nameplate','tier'+level,locked?'locked':'',m.guest?'guest':'',m.missing?'stale':'',m.edge?'edgeTag':'',m.overseas?'abroad':''].filter(Boolean).join(' ')
  const action=m.overseas&&m.edge&&m.coord?'overseas':m.guest?'encounter':m.kind==='f'?'force':m.kind==='r'?'route':isP?'person':'unit'
  const value=m.guest?db.encounters.indexOf(m.scene)+'@'+m.n:m.n
  const help=m.coord&&!m.guest?(action==='overseas'?'点击前往':'双击移到眼前'):''
  const tip=m.title+(help?' · '+help:'')
  const arrow=m.edge?'<span class="pointDir">'+(nameplateLayout.compass[m.side]||'？')+'</span>':''
  const cap=level>=2&&m.cap?'<small>'+esc(m.cap)+'</small>':''
  const detail=level>=2?'<em>'+esc(m.captionText)+'</em>':''
  const extra=level===3&&m.story?'<span class="work">'+esc(m.story)+'</span>':''
  const face=level?isP?avatar(m.n):ic('Flag'):''
  return '<button class="'+cls+'" style="'+style+'" data-a="'+action+'" data-v="'+esc(value)+'" data-key="'+esc(m.key)+'" title="'+esc(tip)+'">'+arrow+face+'<span class="pinCopy"><b>'+esc(m.real)+cap+'</b>'+detail+extra+'</span></button>'
 }
 for(const item of out){
  const {id,x,y,W,H,level}=item,m=marks[id],p=m.p
  reserved.push([x-2,y-2,x+W+2,y+H+2])
  if(!m.edge){
   if(m.journey&&state.trailDays)draw(journeyLine(m.journey))
   let rx=0,ry=0
   if(m.box){
    const [a,b,c,d]=m.box,tl=point([a,d]),br=point([c,b])
    rx=Math.max(15,(br.x-tl.x)/2);ry=Math.max(12,(br.y-tl.y)/2)
   }else if(m.area||m.proxy||m.parent||m.inferred||m.guest){rx=mobile?13:20;ry=mobile?10:16}
   const color=m.guest?(night?'#92e1d3':'#17635b'):ink
   const pointId=p.x+'/'+p.y,rangeId=pointId+'/'+rx+'/'+ry
   if(rx&&!seenRanges.has(rangeId)){
    seenRanges.add(rangeId)
    draw(`<ellipse class="rangeOutline" cx="${p.x}" cy="${p.y}" rx="${rx}" ry="${ry}" fill="${color}" fill-opacity=".08" stroke="${color}" stroke-width="1.3" stroke-dasharray="4 5"/>`)
   }
   const q=item.q
   draw(`<path d="M${p.x} ${p.y}L${q.x} ${q.y}" stroke="${color}" stroke-width="1.35"/>`)
   if(!seenPoints.has(pointId)){
    seenPoints.add(pointId)
    draw(`<circle cx="${p.x}" cy="${p.y}" r="4" fill="${color}" stroke="#41351e" stroke-width="1"/>`)
   }
  }
  put(button(m,level,`left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${W}px;height:${H}px`))
 }
 if(spill.length){
  const {x,y,W,H,box}=shelf
  reserved.push(box)
  const shelfKey=spill.map(i=>marks[i].key+'/'+marks[i].side).join('|')
  put(`<div class="nameShelf" role="group" data-v="${esc(shelfKey)}" aria-label="其余定位姓名，可滚动" style="left:${x}px;top:${y}px;width:${W}px;height:${H}px">${spill.map(i=>button(marks[i],0,'')).join('')}</div>`)
 }
}
// A name-list swipe scrolls the list and must never drag the map behind it.
$('#pins').addEventListener('pointerdown',e=>{if(e.target.closest('.nameShelf'))e.stopPropagation()},true)

// Periods are parallel histories, so their dates can overlap.
let periodId='',opId='',returnOp=null,areaDays=90,areaUntil='',heldArea=false
const activeOp=()=>state.wide&&state.history&&db.operations.find(o=>o.id===opId)
const activePeriod=()=>db.periods.find(x=>x.id===periodId)
function scopeWindow(){const s=activeOp()||activePeriod();return s?[s.start,s.end]:[db.range.historyStart,db.range.historyEnd]}
const phaseOf=b=>b.phases.findLast(p=>p.date<=state.date)||b.phases[0]
const opCoord=n=>db.opPlaces[n]||lookup(n)
const opPath=a=>[a.from,...a.via||[],a.to].filter(Boolean)
function framePhase(b){
 if(!b)return
 manual();state.phaseFocus=true;state.lens='area'
 const pts=phaseOf(b).actions.flatMap(a=>opPath(a).map(opCoord))
 if(pts.length)fitPoints(pts,true,12.3,small()?.6:.62)
 lensBar()
}
const opPoints=b=>b.phases.flatMap(p=>p.actions.flatMap(a=>opPath(a).map(opCoord)))
const warKinds={attack:'进攻',move:'机动',retreat:'撤退',defend:'防守'}
const warTitles={control:'控制区',corridor:'交通线',theater:'作战责任区',base:'根据地',influence:'主要活动区'}
const currentAreas=()=>db.territories.filter(t=>active(t))
const chapterName=()=>!state.wide?'湘江战役':!state.history?'长征时期':activeOp()?.title||activePeriod()?.title||'1911 — 1951'
function fitPoints(coords,animate=false,cap=8,scale=.8){
 coords=coords.filter(p=>p&&p.every(Number.isFinite))
 if(!coords.length)return false
 const {left,right,top,bottom,w,h}=rect(),size=[Math.max(100,(right-left)*scale),Math.max(85,(bottom-top)*(scale-.04))]
 const bounds=L.latLngBounds(coords.map(([x,y])=>[y,x]))
 const z=clamp(map.getBoundsZoom(bounds,false,[w-size[0],h-size[1]]),map.getMinZoom(),cap)
 const c=map.unproject(map.project(bounds.getNorthEast(),z).add(map.project(bounds.getSouthWest(),z)).divideBy(2),z)
 if(animate)focusTransition([c.lng,c.lat],z);else centerOn([c.lng,c.lat],z)
 return true
}
function futureFrame(animate=true){
 const from=state.date,end=span()[1],until=add(from,areaDays-1)
 areaUntil=until<end?until:end
 const keys=watch.length?watch:detailKey()?[detailKey()]:[]
 const coords=[]
 for(const k of keys){
  const n=k.slice(2)
  if(k[0]==='f'){
   for(const r of forceIndex.get(n)||[]){
    if(r.end<from||r.start>areaUntil)continue
    coords.push(lookup(r.place))
    for(const t of db.territories)if(t.side===r.side&&t.end>=from&&t.start<=areaUntil&&t.end>=r.start&&t.start<=r.end&&matchesRegion(r,t))coords.push(...t.points)
   }
   continue
  }
  for(let d=from;d<=areaUntil;d=add(d,1)){
   const r=k[0]==='p'?engine.personAt(n,d):k[0]==='u'&&U[n]?engine.unitAt(U[n].id,d):A[n]?engine.position(A[n].id,d):null
   if(!r||r.overseas)continue
   if(r.areaBox){const [l,t,x,y]=r.areaBox;coords.push([l,t],[x,y])}
   if(r.coord)coords.push(r.coord)
   if(r.journey)coords.push(r.journey.from,r.journey.dest)
  }
 }
 if(fitPoints(coords,animate))return true
 if(keys.length)notice('所选时段没有可用的境内位置，保留国内视野')
 if(activeOp())return fitPoints(opPoints(activeOp()),animate,11.8)
 if(!keys.length&&activePeriod())return periodFrame(animate)
 fitMap(true,animate)
}
function matchesRegion(r,t){
 if(t.frontKey&&frontKeys[r.key])return frontKeys[r.key]===t.frontKey
 const word=r.name.replace(/^国民革命军|^中国|^国民政府|^日本|^国民党/,'').split(/[（·、]/)[0]
 if(word.length>=2&&t.label.includes(word))return true
 const families={eighth:'八路军|晋察冀|太行|冀中|胶东|晋绥|晋冀鲁豫|晋西北',fourth:'新四军|华中根据地',zone5:'第五战区',zone9:'第九战区',nra:'北伐|国民革命军',kwantung:'日伪|关东军|日军·热河',guangxi:'桂系',zhili:'直系',beiyang:'北洋','japan-command':'日军·','japan-front':'日军·',soviet:'中央苏区',border:'陕甘宁',nanjing:'国民政府|南京政府',cc:'中共中央', 'central-pl':'解放区','central-kmt':'国民党军'}
 return !!families[r.key]&&new RegExp(families[r.key]).test(t.label)
}
function periodFrame(animate){
 const frames={revolution:[[101,22],[123,41]],warlords:[[101,21],[126,43]],north:[[105,22],[124,40]],firstwar:[[96,22],[122,39]],coalitions:[[104,23],[124,39]],northeast:[[110,29],[132,50]],resistance:[[102,22],[129,42]],liberation:[[100,21],[129,46]],mainland:[[78,18.2],[127,44]]}
 return fitPoints(frames[periodId]||[[100,21],[128,45]],animate,6.5,.95)
}
function switchChapter(kind,id,date,{enteringBattle=false}={}){
 const b=kind==='operation'?db.operations.find(x=>x.id===id):null
 if(guided&&b?.march)suspendGuide()
 // Xiangjiang uses a separate day-by-day map, reached via the march chapter.
 else if(parentView?.guide&&!b?.march&&!enteringBattle)leaveGuideVisit(false)
 else if(guided||!$('#guide').hidden)finishGuide()
 const viaMarch=b?.march&&!state.history
 pause();dismiss();cancelCamera();resetComposition();resetDispatch()
 if(!state.wide&&!parentView?.guide)parentView=null
 Object.assign(state,{wide:true,phase:0,fold:false,follow:false,history:kind!=='trial',lens:kind==='all'?'all':'area'})
 state.phaseFocus=false;state.lastJump='';eventFilter='全部';heldArea=false;opId=b?.id||'';periodId=b?.period||(kind==='trial'?'firstwar':kind==='period'?id:'')
 returnOp=null
 if(b)state.viaMarch=!!viaMarch
 const [s,e]=span(),preferred=date||state.date
 state.date=preferred>=s&&preferred<=e?preferred:s
 if(b&&!date)state.date=b.start
 initCard();refresh()
 if(b)framePhase(b)
 else if(kind==='period')periodFrame(true)
 else fitMap(true,true)
}
function upChapter(finish=false){
 if(!state.wide){returnToMarch(finish);return}
 const b=activeOp(),d=finish&&b?add(b.end,1):state.date
 if(b){
  if(leaveGuideVisit(true,finish?add(b.end,1):null))return
  const via=state.viaMarch||b.march
  switchChapter(via?'trial':'period',b.period,d)
  returnOp=b;initCard();refresh();if(finish)outcomeFrame(b);return
 }
 if(!state.history)switchChapter('period','firstwar',d)
 else if(activePeriod())switchChapter('all','',d)
 else chapterIndex()
}
function chapterIndex(){
 const list=db.periods.map(p=>{
  const battles=db.operations.filter(b=>b.period===p.id)
  const one=b=>B('operation',b.title,b.id,'tag',cn(b.start)+' — '+cn(b.end))
  return '<div class="periodEntry">'+B('period','<small>'+cn(p.start)+' — '+cn(p.end)+'</small><b>'+p.title+'</b><span>'+p.note+'</span>',p.id,'item chronicle '+(active(p)?'picked':''))+'<div>'+battles.filter(b=>!b.march).map(one).join('')+(p.id==='firstwar'?B('trial','长征时期','','tag')+B('battle','湘江战役','1934-11-27','tag')+battles.filter(b=>b.march).map(one).join(''):'')+'</div></div>'
 }).join('')
 box('战争时期与战役','<div class="results"><p class="note">时间轴按主题分层，年代可以重叠。点时期查看大势，点战役查看分段攻防。</p>'+B('allYears','回到 1911 — 1951 全程','','jump')+list+'</div>')
}
function chapterMarks(){
 if(!state.wide)return days.map(d=>[d.date,cn(d.date).slice(5),'tick',d.date,d.date])
 const b=activeOp(),p=activePeriod()
 if(b)return b.phases.map((x,i)=>[x.date,(i+1)+' '+x.title,'phase',x.date,x.end])
 const opRow=o=>[o.start,o.title,'operation',o.id,o.end]
 if(!state.history)return [...wideTicks.map(([d,t,e])=>[d,t,t===chapterLabel?'battle':'tick',d,e||d]),...db.operations.filter(o=>o.march).map(opRow)].sort((a,b)=>a[0].localeCompare(b[0]))
 const march=[wideStart,'长征时期','trial','',wideEnd]
 if(p){
  const rows=db.operations.filter(o=>o.period===p.id&&!o.march).map(opRow)
  if(p.id==='firstwar')rows.push(march)
  const extra={revolution:['1911-10-10','1912-01-01','1912-02-12','1915-12-25'],warlords:['1919-05-04','1921-07-23','1924-01-20'],north:['1926-07-09','1927-04-12','1928-12-29'],firstwar:['1927-08-01','1927-09-09','1936-12-12'],northeast:['1931-09-18','1936-12-12'],resistance:['1937-07-07','1941-01-06','1945-08-15'],mainland:['1950-05-01','1950-10-19','1951-05-23','1951-10-26'],liberation:['1945-08-28','1946-06-26','1949-10-01']}
  for(const d of extra[p.id]||[]){const e=db.milestones.find(e=>e.date===d);if(e)rows.push([d,e.title,'tick',d,d])}
  return rows.sort((a,b)=>a[0].localeCompare(b[0]))
 }
 return [...db.periods.map(x=>[x.start,x.title,'period',x.id,x.end]),march].sort((a,b)=>a[0].localeCompare(b[0]))
}
function operationPanel(b){
 const ph=phaseOf(b),num=b.phases.indexOf(ph)+1
 const actions=ph.actions.map((a,i)=>B('maneuverInfo',sideChip(a.side)+'<b>'+esc(a.name)+'</b> · '+warKinds[a.type]+'<small>'+opPath(a).map(esc).join(' → ')+'</small>',i,'warAction')).join('')
 return heading(cn(b.start)+' — '+cn(b.end),b.title)+
 '<div class="warStep"><small>第 '+num+' / '+b.phases.length+' 阶段　'+cn(ph.date)+(ph.end!==ph.date?' — '+md(ph.end):'')+'</small><h3>'+esc(ph.title)+'</h3><p>'+esc(ph.text)+'</p></div>'+
 actions+'<div class="viewPhase">'+B('phase','重演本阶段 '+ic('Play'),ph.date,'link')+B('opFrame',ic('Maximize')+' 战役全域','','link')+'</div>'+
 section('战后态势','<p class="summary">'+esc(b.result)+'</p>'+B('afterBattle','回到上层看战后态势 '+ic('ArrowRight'),'','jump'))+
 section('战役背景','<p class="summary">'+esc(b.intro)+'</p>'+refs(b.src))+
 '<p class="note">箭头示意本阶段作战方向，粗细区分主次。地名与方位为概略落点，动画不表示逐日实测路线。</p>'
}
function outcomeFrame(b){
 const center=opCoord(b.outcome?.point||b.phases[0].actions[0].to)
 const [x,y]=center
 fitPoints([...opPoints(b),[x-6,y-4],[x+6,y+4]],true,6.9)
}
function resultCard(){
 const b=returnOp
 if(!b||head().type!=='day'||![add(b.start,-1),add(b.end,1),b.end].includes(state.date))return ''
 return '<div class="outcome"><div class="kicker">'+b.title+' · '+(state.date<b.start?'战前':'战后')+'　'+cn(state.date)+'</div><p>'+esc((state.date<b.start?b.outcome?.before||b.intro:b.outcome?.after||b.result))+'</p><div>'+B('compareDay','战前',add(b.start,-1),'tag')+B('compareDay','战后',add(b.end,1),'tag')+B('operation','重看战役',b.id,'tag')+'</div></div>'
}
function phaseDetails(i){
 const b=activeOp(),p=phaseOf(b),a=p.actions[i]
 box(a.name+' · '+warKinds[a.type],'<div class="results"><p class="note">'+cn(p.date)+' — '+cn(p.end)+'　'+a.side+' · '+['','局部行动','重点行动','主力行动'][a.weight]+'</p><h3>'+opPath(a).join(' → ')+'</h3><p class="summary">'+esc(p.text)+'</p><p class="note">图上方向为阶段示意，箭头终点不代表已占领。点击时间轴的阶段名称可以重演。</p>'+refs(b.src)+'</div>')
}

// Dated outlines are compiled on land. Never infer territory from roads in the client.
const currentFronts=()=>db.surfaces.filter(f=>active(f))
const currentHolds=()=>db.strongholds.filter(h=>active(h))
const frontTitle={occupied:'日军占领范围',liberated:'解放区',kmt:'国民党军主要防区',nra:'北伐军主要活动区',nanjing:'南京方面主要活动区'}
const frontColor={occupied:'#ce89ce',liberated:'#f66b50',kmt:'#609fea',nra:'#69aff8',nanjing:'#69aff8'}
const frontStops=[
 ['1927-03-25','北伐抵宁沪'],['1937-12-26','平津与沪宁'],['1938-10-28','武汉失守'],['1940-08-20','百团大战'],['1944-12-01','豫湘桂战局'],['1945-08-14','抗战胜利前夕'],
 ['1948-09-11','辽沈战前'],['1948-10-05','太原战役初期'],['1948-11-03','辽沈战后'],['1948-11-05','淮海战前'],['1948-11-28','平津战前'],['1949-01-11','淮海战后'],['1949-02-01','平津战后'],['1949-04-19','渡江前夕'],['1949-04-24','南京解放后'],['1949-05-28','上海解放后'],['1949-10-01','新中国成立'],['1950-05-01','海南岛解放'],['1950-10-19','昌都解放'],['1951-05-23','西藏和平解放'],['1951-10-26','主力进驻拉萨']
]
function visitFront(d){
 const chapter=d<'1937'?'north':d<'1945-08-15'?'resistance':d<'1950'?'liberation':'mainland'
 state.only=false;state.powers=state.zones=true;state.muted.clear();skippedLayers.clear()
 switchChapter('period',chapter,d)
 const areas={'1948-09-11':'liaoshen','1948-10-05':'taiyuan','1948-11-05':'huaihai','1948-11-28':'pingjin'}
 if(areas[d]){
  const k=areas[d]
  navigate('district',k,frontNames[k]);inspectFront(k)
 }else if(chapter==='mainland'&&d>='1950-10-19')fitPoints([[81,25],[105,38]],true,6.35,.91)
 else if(chapter==='liberation')fitPoints(d<'1949-07-01'?[[104,27],[126,44]]:[[100,20],[129,45]],true,6.8,.97)
}
function frontIndex(){
 return '<div class="frontIndex"><div class="kicker">关键节点 · 选择日期查看当时范围</div>'+frontStops.map(([d,k])=>B('showFront','<small>'+cn(d)+'</small>'+k,d,d===state.date?'picked':'')).join('')+'</div>'
}
function holdInfo(id){
 const h=engine.resolve(id)
 const last=h.end===db.range.historyEnd?'本图截止时仍保留标记':'显示至 '+cn(h.end)
 box(h.name+' · '+(h.side==='其他'?'单列地区':'国民党军据点'),'<div class="results"><p class="note">'+last+'</p><p class="summary">'+esc(h.note)+'</p>'+refs(h.src)+'<p class="note">圆点只示城市或据点，保留的空隙用于读图，不能用来判定驻防半径。</p>'+B('seeHold','移至'+esc(h.name),id,'jump')+'</div>')
}
function mapGuide(){
 const q=state.date
 const late=q>='1947-01-01'
 const war=q>='1937-07-07'&&q<='1945-08-14'
 const note=war?'紫色面表示日军占领的大致范围，细线标主要交通线。红色点纹为敌后根据地，与占领范围可能交错。蓝色虚线是国军作战责任区。':late?'朱红为解放区，蓝色为国民党军防区，亮蓝边线标出重点部署与被围地区。空心蓝点只标守军所在城市。点下方势力或防区名称查看当期编成。':'同一方相连的色块表示主要活动地带。不同势力的行动范围可以重叠。'
 return '<p class="note">'+note+' 分期轮廓按历史节点概括，空白处未推定归属。</p>'
}
// Merged polygons persist, but a bridgehead or captured city is a dated caption.
function showAreaCaption(t){
 if(t.mapGroup!=='liberated'||state.date<'1950')return true
 if(t.id==='late-land')return true
 if(t.id==='late-hn1'&&state.date>='1950-05-01')return false
 if(t.id==='late-cd'&&state.date>='1951-05-23')return false
 if(t.id==='late-xz')return true
 return t.start.slice(0,4)===state.date.slice(0,4)&&delta(t.start,state.date)<=45
}
function frontLabel(e){
 if(e.id==='def-ne-jx'&&state.date>='1948-07-01')return '锦州·辽西防区'
 if(e.frontKey&&map.getZoom()<5.7)return e.label.replace('傅作义集团','傅作义').replace('阎锡山部','阎锡山')
 if(e.mapGroup==='occupied')return e.label.replace(/^日军[·・]/,'').replace('日军占领区','').replace('日伪统治','日伪占领')
 return e.label
}
const pathMemo=new WeakMap()
function ringPath(r){
 const z=map.getZoom(),anchor=map.layerPointToContainerPoint(L.point(0,0)).subtract(map.getPixelOrigin())
 const signature=[z,state.dark,anchor.x,anchor.y].join(':')
 const old=pathMemo.get(r)
 if(old?.signature===signature)return old.path
 let path='',px=-Infinity,py=-Infinity
 for(const c of r){
  const pt=proj(c,z),x=pt.x+anchor.x,y=pt.y+anchor.y
  if(Math.abs(px-x)+Math.abs(py-y)<.85)continue
  path+=(path?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)
  px=x;py=y
 }
 pathMemo.set(r,{signature,path});return path
}
function facePath(f){
 return f.geometry.coordinates.map(poly=>poly.map(r=>ringPath(r)+'Z').join('')).join('')
}
function mergedGround(rows){
 const ids=new Set(rows.map(t=>t.id)),drawn=new Set()
 let svg=''
 const priority=['kmt','nra','nanjing','occupied','liberated']
 for(const f of currentFronts().sort((a,b)=>priority.indexOf(a.mapGroup)-priority.indexOf(b.mapGroup))){
  if(!f.members.every(id=>ids.has(id)))continue
  const key=f.mapGroup,occ=key==='occupied',pla=key==='liberated',ink=frontColor[key]
  const rim=occ?'#f2bbe8':pla?'#ffae88':'#9fcfff'
  const fill=occ?(state.dark?'#a94695':'#ad4990'):pla?'#e34a33':'#3577c8'
  const d=facePath(f)
  const alpha=state.dark?(occ?.6:pla?.57:.43):(occ?.47:pla?.45:.35)
  const strokes=state.dark?rim:occ?'#762c6f':pla?'#a22d1b':'#254d8c'
  svg+='<g class="frontArea" data-band="'+key+'" data-surface="'+f.id+'" fill-rule="evenodd" stroke-linejoin="round"><path d="'+d+'" fill="'+fill+'" fill-opacity="'+alpha+'" stroke="'+(state.dark?'#201f28':'#fff3db')+'" stroke-width="3.1" stroke-opacity=".52"/><path d="'+d+'" fill="'+(occ?'url(#occupied)':'none')+'" stroke="'+strokes+'" stroke-width="1.4"/>'
  for(const id of f.members){drawn.add(id);svg+='<desc data-area="'+id+'">'+esc(engine.resolve(id).label)+'</desc>'}
  svg+='</g>'
 }
 return {svg:svg+defenseOverlay(false),drawn}
}
function defenseOverlay(battle){
 const rows=defenses(battle?opId:'').filter(visibleArea)
 if(!rows.length)return ''
 const regions=currentFronts().find(f=>f.mapGroup==='kmt')?.defenses||{}
 const chosen=head()?.type==='district'?head().key:head()?.type==='force'?frontKeys[head().key]:''
 const grouped=unique(rows.map(t=>t.frontKey))
 return grouped.map(k=>{
  const pieces=rows.filter(t=>t.frontKey===k)
  const band=regions[k],merged=band&&band.members.length===pieces.length
  const emphasis=chosen===k||state.person&&pieces.some(t=>t.command.split('、').includes(state.person))
  const d=merged?facePath(band):pieces.map(t=>facePath(t)).join(''),rim=state.dark?'#b9e5ff':'#123f70'
  const fill=state.dark?'#2575cc':'#185cab'
  return '<g data-defense="'+k+'" fill-rule="'+(merged?'evenodd':'nonzero')+'" stroke-linejoin="round"><title>'+frontNames[k]+'</title><path d="'+d+'" stroke="'+(state.dark?'#10293b':'#f7f8ec')+'" stroke-width="'+(emphasis?4:2.7)+'" stroke-opacity=".8" fill="'+fill+'" fill-opacity="'+(battle?.24:emphasis?.61:.45)+'"/><path d="'+d+'" fill="none" stroke="'+(emphasis&&state.dark?'#fff3be':rim)+'" stroke-width="'+(emphasis?2:1.3)+'" '+(battle?'stroke-dasharray="6 3"':'')+'/></g>'
 }).join('')
}
function showHolds(){return state.powers&&state.zones&&!(state.only&&watch.length)&&!skippedLayers.has('hold')}
function showHold(h){return showHolds()&&!state.muted.has(h.side||'国民政府')}
function holdSigns(){
 if(!showHolds())return ''
 let s=''
 for(const h of currentHolds().filter(showHold)){
  const q=point(h.coord),other=h.side==='其他'
  if(q.x<0||q.x>map.getSize().x||q.y<0||q.y>map.getSize().y)continue
  s+='<g data-hold="'+h.id+'" transform="translate('+q.x+' '+q.y+')"><title>'+esc(h.name)+'</title>'+(other?'<path d="M0 -5L5 0L0 5L-5 0Z" fill="#435353" stroke="#ffffff" stroke-width="1.6"/>':'<circle r="5.1" fill="#24599b" stroke="#e8f4ff" stroke-width="1.45"/><circle r="2.55" stroke="#79bcff" stroke-width="1.25" fill="#152f52"/>')+'</g>'
 }
 return s
}
function holdLabels(pin,draw,reserved){
 if(!showHolds())return
 const z=map.getZoom(),visible=currentHolds().filter(showHold),r=rect()
 const covered=new Set(skippedLayers.has('control')?[]:currentFronts().find(f=>f.mapGroup==='kmt')?.coveredPosts)
 let count=0
 for(const h of visible){
  const q=point(h.coord)
  if(q.x<r.left||q.x>r.right||q.y<r.top||q.y>r.bottom)continue
  reserved.push([q.x-7,q.y-7,q.x+7,q.y+7])
 }
 for(const h of visible){
  if(covered.has(h.id))continue
  if(z<6.35&&!/太原|青岛|平津|北平|天津|浦口|徐州|济南|长春|锦州|沈阳|上海|武汉|西安|南京/.test(h.name))continue
  const q=point(h.coord)
  if(warCaption(pin,draw,reserved,q,h.name+(h.side==='其他'?'':'·守军'),h.side==='其他'?'#d5eee3':'#94c8ff','holdInfo',h.id,h.note))count++
  if(count>=(z<5.75?3:6))break
 }
}
function riverTrace(){
 if(state.date<'1948-11-01'||state.date>'1949-06-30'||!state.zones||!state.powers||state.only)return ''
 const d=ringPath(db.yangtze)
 return '<path data-river="yangtze" d="'+d+'" fill="none" stroke="'+(state.dark?'#b8e5fa':'#437ba3')+'" stroke-opacity=".85" stroke-width="1.6"/>'
}

// Headings are navigation. Visibility changes belong to the layer dialog.
const frontNames={liaoshen:'东北防区',pingjin:'平津张防区',taiyuan:'山西防区',huaihai:'徐蚌防区'}
const frontKeys={'kmt-liao':'liaoshen','kmt-ping':'pingjin','kmt-tai':'taiyuan','kmt-huai':'huaihai'}
const opFront={liaoshen:true,pingjin:true,huaihai:true}
const defenses=(k='')=>currentAreas().filter(t=>t.frontKey&&(!k||t.frontKey===k))
const principal=k=>defenses(k)[0]
function districtName(k){
 const rows=defenses(k)
 if(rows.length===1&&rows[0].id==='def-ne-port')return '锦葫撤运据点'
 if(k==='pingjin'&&rows.length&&rows.every(t=>t.id==='def-hb-sui'))return '绥远防区'
 if(k==='taiyuan'&&rows.length&&rows.every(t=>t.id==='def-hb-dt1'))return '大同防区'
 return frontNames[k]
}
function sideTitle(s){
 const d=state.date
 if(d>='1937-07-07'&&d<='1945-09-02')return ({中共:'八路军 · 新四军',日本:'日军',国民政府:'国军战区'})[s]||s
 if(d>='1946-06-26')return ({中共:'解放军',国民政府:'国民党军'})[s]||s
 if(d>='1926-07-09'&&d<='1928-12-29')return ({国民政府:'北伐军',北洋:'北洋各系'})[s]||s
 return s
}
function frontChips(){
 const b=activeOp(),list=b?[b.id]:Object.keys(frontNames)
 return list.filter(k=>principal(k)).map(k=>B('district','<i></i>'+districtName(k).replace('防区','')+(k==='taiyuan'&&state.date>='1948-07-21'&&state.date<'1949-04-24'?'·太原':''),k,'byFront'+(head()?.type==='district'&&head().key===k?' picked':''),'查看'+frontNames[k]+'部署与组成')).join('')
}
function inspectFront(k){
 const areas=defenses(k)
 if(!areas.length)return
 dismiss();manual();state.lens='area';state.zones=state.powers=true;skippedLayers.delete('control');state.muted.delete('国民政府')
 fitPoints(areas.flatMap(t=>t.points),true,10,.87);redrawControls();queue()
}
const groupButton=(k,rows)=>B('district','<b>'+districtName(k)+ic('ChevronRight')+'</b><small>'+esc(unique(rows.map(t=>t.command).filter(Boolean)).join('、'))+'</small><small>'+esc(rows.map(t=>t.label).join(' · '))+'</small>',k)
function districts(keys){
 const buttons=keys.filter(k=>principal(k)).map(k=>groupButton(k,defenses(k))).join('')
 return buttons?'<div class="defenseList">'+buttons+'</div>':''
}
function formationLinks(key){
 const k=frontKeys[key]
 if(k&&principal(k))return section('防区与兵力组成',districts([k]))
 const e=engine.forceAt(key,state.date)
 if(!e)return ''
 const children=availableForces().filter(x=>x.key!==key&&x.parent===e.name)
 const zones=currentAreas().filter(t=>t.side===e.side&&matchesRegion(e,t))
 return section('已收录下属部队',children.map(t=>forceButton(t,true)).join(''))+section('有关分区',zoneButtons(zones))
}
function commandLinks(n){
 const keys=Object.keys(frontNames).filter(k=>defenses(k).some(t=>t.command?.split('、').includes(n)))
 return keys.length?section('指挥关系与防区',districts(keys)):''
}
function districtPanel(k){
 const rank=t=>t.id===head().sector?0:/卫立煌|傅作义集团·平津|太原|徐州剿总/.test(t.label)?1:2
 const rows=defenses(k).sort((a,b)=>rank(a)-rank(b))
 const title=heading(cn(state.date)+' · 国民党军',districtName(k))
 if(!rows.length)return title+'<p class="note">当前日期没有这组防区的记录。</p>'+B('powers','选择其他分期','','jump')
 const leader=unique(rows.flatMap(t=>t.command.split('、')))
 const fkey=Object.keys(frontKeys).find(id=>frontKeys[id]===k),org=engine.forceAt(fkey,state.date)
 const frame=db.briefings[k]?.find(t=>active(t))
 return title+(frame?'<div class="note frontBrief">'+esc(frame.text)+' '+refs(frame.src)+'</div>':'')+
 (org?forceButton(org,true):'')+B('districtView','查看全部防区 '+ic('MapPin'),k,'jump')+
 section('部署与组成',rows.map(t=>'<div class="commandCard"><div class="between"><b>'+esc(t.label)+'</b>'+B('landFocus','看位置',t.id,'link')+'</div><small>'+cn(t.start)+' — '+cn(t.end)+'</small>'+
 (t.command?'<p>指挥　'+(t.id==='def-hb-sj2'?esc(t.command):prose(t.command))+'</p>':'')+components(t.units)+
 '<p>'+prose(t.note,'刘英')+'</p>'+refs(t.src)+'</div>').join(''))+
 section('所涉人物',peopleRow(leader.filter(n=>P[n])))+
 '<p class="note">色面表示驻防或被围部队活动的大致地域。主官姓名说明指挥关系，个人位置另查人物档案。</p>'
}
function components(names=[]){return names.length?'<div class="composition">'+unique(names).map(x=>'<span>'+(U[x]&&inBattle()?B('unit',esc(x),x,'link'):esc(x))+'</span>').join('')+'</div>':''}
function zoneButtons(rows){return rows.map(t=>B('territory',esc(t.label),t.id,'tag')).join('')}
function coalitionPanel(s){
 const title=sideTitle(s),b=activeOp(),rows=currentAreas().filter(t=>t.side===s),all=availableForces().filter(t=>t.side===s)
 const sections=unique(all.map(t=>t.parent||'机关与部队'))
 const acts=b?phaseOf(b).actions.filter(a=>a.side===s):[]
 const orgs=sections.map(n=>'<div class="note">'+esc(n)+'</div>'+all.filter(t=>(t.parent||'机关与部队')===n).map(t=>forceButton(t,true)).join('')).join('')
 const states=s==='国民政府'?districts([...(b&&opFront[b.id]?[b.id]:[]),...Object.keys(frontNames).filter(k=>k!==b?.id||!opFront[b.id])]):''
 const byKind=Object.keys(warTitles).map(kind=>{
  const group=rows.filter(t=>!t.frontKey&&t.kind===kind)
  return group.length?'<p class="note">'+warTitles[kind]+'</p>'+zoneButtons(group):''
 }).join('')
 const intro=b?b.title+' · '+phaseOf(b).title:activePeriod()?.note||stageAt(state.date)[3]
 const comps=acts.map(a=>B('maneuverInfo','<b>'+esc(a.name)+'</b> · '+warKinds[a.type]+'<small>'+opPath(a).map(esc).join(' → ')+'</small>',phaseOf(b).actions.indexOf(a),'warAction')).join('')
 return heading(cn(state.date)+' · 势力详情',sideChip(s)+esc(title),esc(intro))+
 section('本阶段参战部队',comps+(acts.length?refs(b.src):''))+
 section('主要防区与组成',states)+section('组织与部队组成',orgs)+
 section('部署与分区',byKind)+(!states&&!orgs&&!comps&&!byKind?'<p class="note">这一天未收录相关编成。</p>':'')+
 '<p class="note">按当日记录列出。地方各系或不同战区分别指挥，分区可以交错。</p>'
}
const regionTitle=id=>engine.resolve(id)?.label.split('·')[0]||'分区'
function regionalPanel(id){
 const t=engine.resolve(id),name=regionTitle(id)
 const zones=currentAreas().filter(x=>x.side===t.side&&(x.label.split('·')[0]===name||x.mapGroup&&x.mapGroup===t.mapGroup))
 const orgs=availableForces().filter(e=>e.side===t.side&&zones.some(x=>matchesRegion(e,x)||e.name.includes(name)||e.parent?.includes(name)))
 return heading(cn(state.date)+' · 势力详情',esc(name),t.side)+
 (zones.length?'':'<p class="note">当日未收录该组防区。</p>')+
 section('相关机关与部队',orgs.map(e=>forceButton(e,true)).join(''))+
 section('分区组成',zones.map(x=>'<div class="commandCard"><b>'+esc(x.label)+'</b><p>'+prose(x.note)+'</p>'+B('landFocus','查看范围',x.id,'link')+refs(x.src)+'</div>').join(''))+
 B('side','查看'+sideTitle(t.side)+'其他编成',t.side,'jump')
}
function routeComposition(n){
 const period=db.marchComposition.find(t=>t.name===n&&active(t))
 if(!period)return ''
 return section('当期主要编成',components(period.parts)+refs(period.src))
}
// Date positions on the global axis and first civil war axis share the slider's scale.
// Labels may use a second lane. Anchor marks never move to solve a collision.
function alignPeriods(){
 const row=$('#ticksText')
 const dated=state.wide&&state.history&&!activeOp()&&(!periodId||periodId==='firstwar')
 row.classList.toggle('dated',dated)
 if(!dated)return
 const [s,e]=span(),dur=delta(s,e),width=row.clientWidth
 if(width<1)return
 const px=d=>delta(s,d)/dur*width
 const ticks=$('#ticks')
 ticks.querySelectorAll('i').forEach(t=>t.remove())
 const labels=[...row.querySelectorAll('button')].map(btn=>{
  const start=px(btn.dataset.start),end=px(btn.dataset.end),march=btn.dataset.a==='trial',w=btn.offsetWidth
  return {btn,w,start,end,march,at:march?(start+end)/2:start}
 })
 const lanes=[[],[[0,82],[width-82,width]]]
 for(const {btn,w,at,march,start,end} of labels.sort((a,b)=>Number(b.march)-Number(a.march)||a.at-b.at)){
  let best
  for(let lane=0;lane<2;lane++){
   const free=lanes[lane]
   const options=[at-w/2,0,width-w,...free.flatMap(([l,r])=>[l-5-w,r+5])]
   for(let l of options){
    l=clamp(l,0,width-w)
    const cost=Math.abs(l+w/2-at)+lane*4
    if(free.some(([a,b])=>l<b+4&&l+w>a-4)||best&&cost>=best.cost)continue
    best={cost,l,lane}
   }
  }
  const {l,lane}=best||{l:clamp(at-w/2,0,width-w),lane:0}
  lanes[lane].push([l,l+w]);btn.classList.toggle('upper',!!lane)
  btn.style.left=l+'px'
  if(march)ticks.insertAdjacentHTML('beforeend','<i class="marchSpan" style="left:'+start+'px;width:'+(end-start)+'px"></i>')
  ticks.insertAdjacentHTML('beforeend','<i class="markTail'+(lane?' above':'')+'" style="left:'+at+'px"></i>')
 }
 row.scrollLeft=0
}


// Projection and screen-space labels use the same relief displacement as the terrain.
const warPalette={'日本':'#bf84b7','中共':'#f06b51','国民政府':'#70aff8','革命派':'#fb874d','清廷':'#d9b777','北洋':'#af9df2','地方势力':'#e4b75e','其他':'#66c8bf'}
const sideColor=e=>e.color||warPalette[e.side]||warPalette.其他
function visibleArea(t){
 if(!state.powers||!state.zones||state.muted.has(t.side)||state.only&&watch.length&&!selectedForces().some(k=>{const r=engine.forceAt(k,state.date);return r&&r.side===t.side&&matchesRegion(r,t)}))return false
 return !skippedLayers.has(t.kind)
}
const skippedLayers=new Set()
function landShapes(){
 if(!state.zones||!state.powers)return ''
 const list=currentAreas().filter(visibleArea)
 const coords=pts=>pts.map(q=>q.x.toFixed(1)+','+q.y.toFixed(1)).join(' ')
 const order=['influence','control','base','theater','corridor']
 const {svg,drawn}=mergedGround(list)
 let out='<defs><pattern id="occupied" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(37)"><path d="M1 0V12" stroke="#ffe3fa" stroke-width="1.35" opacity=".22"/></pattern><pattern id="bases" width="8" height="8" patternUnits="userSpaceOnUse"><circle r="1.45" cx="4" cy="4" fill="#ffdeab" opacity=".75"/></pattern></defs>'+svg
 for(const t of list.sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind))){
  if(drawn.has(t.id))continue
  const pts=t.points.map(point),c=sideColor(t),path=coords(pts)
  const attr=' data-area="'+t.id+'" stroke-linejoin="round" stroke-linecap="round"'
  if(t.kind==='corridor'){
   const rails=t.side==='日本'&&state.date>='1937-07-07',w=rails?clamp(map.getZoom()*.55,2.35,5.5):clamp(map.getZoom()*1.4-2,3,12)
   if(rails){out+='<g'+attr+' class="railLine" fill="none" opacity=".76"><polyline points="'+path+'" stroke="#47213e" stroke-width="'+w+'"/><polyline points="'+path+'" stroke="#f9d4ef" stroke-width="1.2" stroke-dasharray="2 5"/></g>';continue}
   out+='<g'+attr+' fill="none"><polyline points="'+path+'" stroke="'+c+'" stroke-width="'+w+'" opacity=".58"/><polyline points="'+path+'" stroke="'+(t.side==='日本'?'#562542':c)+'" stroke-width="2.2"/><polyline points="'+path+'" stroke="#ffedd8" stroke-width="1.6" stroke-dasharray="2 5"/></g>'
  }else{
   const theater=t.kind==='theater',base=t.kind==='base',occ=t.side==='日本'
   if(base&&state.date>='1937-09-01'&&state.date<'1945-09-03'){
    out+='<g'+attr+' class="resistanceBase"><polygon points="'+path+'" fill="#cf3f27" fill-opacity=".65" stroke="#ffaf80" stroke-width="1.2"/><polygon points="'+path+'" fill="url(#bases)"/></g>'
    continue
   }
   out+=`<polygon${attr} points="${path}" fill="${theater?'none':occ?'#af619e':c}" fill-opacity="${occ?.67:base?.46:.34}" stroke="${c}" stroke-width="${theater?1.55:1.45}" stroke-dasharray="${theater?'9 5':t.kind==='influence'?'5 3':'none'}"/>`
  }
 }
 return out+riverTrace()+holdSigns()
}
function warCaption(pin,draw,reserved,p,label,c,act,key,tip,major=false){
 const {left,right,top,bottom}=rect(),width=Math.ceil(label.length*(small()?11:12.5)+18),height=small()?22:24
 if(p.x<left-25||p.x>right+25||p.y<top-40||p.y>bottom+30)return false
 const offsets=major?[-36,36,-68,68,-98,98,-131,131]:act==='battlePlace'?[28,-28,0,52,-52]:[0,-28,28,-53,53]
 for(const dy of offsets)for(const dx of [0,width*.63,-width*.63,width,-width]){
  const x=clamp(p.x-width/2+dx,left,right-width),y=p.y+dy-height/2
  if(y<top||y+height>bottom||x<left||reserved.some(([l,t,r,b])=>x<r&&x+width>l&&y<b&&y+height>t))continue
  const tx=clamp(p.x,x,x+width),ty=clamp(p.y,y,y+height)
  if(Math.hypot(tx-p.x,ty-p.y)>7)draw(`<path d="M${p.x} ${p.y} L${tx} ${ty}" stroke="${c}" stroke-width="1.25" stroke-opacity=".95" fill="none"/><circle cx="${p.x}" cy="${p.y}" r="2.6" fill="${c}"/>`)
  pin(p,x-p.x,y-p.y,'<span style="--war:'+c+';width:'+width+'px">'+esc(label)+'</span>','warCaption '+(major?'unitMove':'landName'),act,key,tip)
  reserved.push([x-3,y-3,x+width+3,y+height+3]);return true
 }
 return false
}
function landCaptions(pin,draw,reserved){
 if(!state.powers||!state.zones)return
 const priority=e=>e.frontKey?e.frontKey===head().key?-5:/卫立煌|傅作义集团·平津|太原|徐州剿总/.test(e.label)?-4:-3:e.mapGroup&&/华北|华东|华中|平津|江南|长江|苏南|鲁中|江淮|淮海|武汉|黄淮|山东|东北|解放区·江北|沪宁|京沪/.test(e.label)?-2:/冯系·|晋军·|桂军·北上|西北军|广州大元帅府|吴佩孚|孙传芳|北伐军|桂系·武汉|南京方面·武汉|蒋系·宁沪杭|蒋军·沿江|奉系·|国民军·|新四军·苏南|八路军·晋察冀/.test(e.label)?-1:/八路军·晋察冀|新四军·苏南|日伪统治|日军·平津|日军·武汉|北伐军·武汉|国民军·|新桂系|孙传芳|第五战区|第九战区|南京政府/.test(e.label)?0:e.kind==='corridor'?4:e.kind==='theater'?2:e.kind==='base'?3:1
 const r=rect(),cap=Math.max(5,Math.min(map.getZoom()<5.15?10:18,Math.floor((r.right-r.left)*(r.bottom-r.top)/30000)))
 let total=0
 const anchors=Object.assign({},...currentFronts().map(f=>f.anchors))
 const groups=new Map(),limit=map.getZoom()<5.65?3:6
 for(const t of currentAreas().filter(visibleArea).sort((a,b)=>priority(a)-priority(b))){
  if(total>=cap)break
  if(!showAreaCaption(t))continue
  if(t.kind==='corridor'&&map.getZoom()<6.3)continue
  const group=t.frontKey||t.mapGroup
  if(group&&(groups.get(group)||0)>=(t.frontKey&&head().key===t.frontKey?8:t.frontKey?map.getZoom()<5.75?1:4:limit))continue
  if(anchors[t.id]===null)continue
  if(warCaption(pin,draw,reserved,point(anchors[t.id]||t.anchor),frontLabel(t),sideColor(t),t.frontKey?'frontPiece':'territory',t.id,warTitles[t.kind]+' · '+t.note)){total++;if(group)groups.set(group,(groups.get(group)||0)+1)}
 }
}
function territoryDetails(id){
 const t=engine.resolve(id)
 box(t.label,'<div class="results"><p class="note">'+cn(t.start)+' — '+cn(t.end)+'　'+sideChip(t.side)+t.side+'</p><h3>'+warTitles[t.kind]+'示意</h3><p class="summary">'+esc(t.note)+'</p>'+refs(t.src)+'<p class="note">分期示意，起止日为显示窗口。战区是作战责任区，根据地与占领范围可能交错，未着色处不表示无人控制。</p>'+B('landFocus','查看范围 '+ic('MapPin'),id,'jump')+'</div>')
}
function areaList(){
 const rows=currentAreas(),holds=currentHolds()
 const filters={...warTitles,...holds.length?{hold:'据点'}:{}}
 return '<div class="sideFilter">'+Object.entries(filters).map(([k,t])=>B('landLayer',t,k,!skippedLayers.has(k)&&state.zones?'picked':'')).join('')+'</div>'+mapGuide()+frontIndex()+section('分区与史料 · '+rows.length,'<div class="landList">'+rows.map(t=>B('territory','<i style="background:'+sideColor(t)+'"></i>'+t.label,t.id,'tag')).join('')+'</div>')+(holds.length?section('保留据点及例外 · '+holds.length,'<div class="landList holdItems">'+holds.map(h=>B('holdInfo',h.name,h.id,'tag')).join('')+'</div>'):'')
}
function warLegend(){
 if(!state.wide)return
 const b=activeOp(),m=$('#legend'),rows=currentAreas()
 m.hidden=!state.legend;$('#unfoldLegend').hidden=state.legend
 if(!state.legend)return
 const chip=(s,t,c)=>B('side','<i style="background:'+c+'"></i>'+esc(t),s,state.muted.has(s)||!state.powers?'off':'','查看'+t+'的详情与组成')
 let html=''
 if(b){
  html=unique(b.phases.flatMap(p=>p.actions.map(a=>a.side))).map(k=>chip(k,sideTitle(k),warPalette[k])).join('')+
    B('key','➤ 进攻　▷ 机动　┄➤ 撤退　╨ 防守','','keyInfo')
 }else if(onTrial(state.date)){
  html=oldRoutes.map(n=>B('route','<i style="background:'+routeColor(n)+'"></i>'+n,n,n===armyName()?'picked':'')).join('')
 }else{
  const sides=unique([...rows.map(t=>t.side),...availableForces().map(e=>e.side)])
  const names=state.date>='1937-07-07'&&state.date<='1945-09-02'?{'中共':'八路军 · 新四军','日本':'日军占领范围','国民政府':'国军战区'}:state.date>='1946-06-26'?{'中共':'解放军','国民政府':'国民党军'}:state.date>='1926-07-09'&&state.date<='1928-12-29'?{'国民政府':'北伐军','北洋':'北洋各系'}:{}
  if(state.date>='1924-01-01'&&state.date<'1931-01-01'){
   const groups=new Map()
   for(const t of rows){
    if(!/北伐军|蒋系·宁沪杭|冯系·|西北军|国民军·|新桂系|奉系·|晋军·|吴佩孚|孙传芳|晋系|广州大元帅府/.test(t.label))continue
    const label=t.label.replace(/·.+/,'').replace('孙传芳五省联军','孙传芳部').replace('晋军','晋系')
    if(!groups.has(label))groups.set(label,t)
   }
   html=Array.from(groups,([label,t])=>B('regionalGroup','<i style="background:'+sideColor(t)+'"></i>'+label,t.id,'legendTerritory','查看'+label+'的详情与组成')).join('')+(sides.includes('中共')?chip('中共','中共',warPalette.中共):'')
  }else html=sides.map(k=>chip(k,names[k]||k,warPalette[k])).join('')
 }
 if(!onTrial(state.date))html+=frontChips()
 setMarkup(m,html+(!b?B('powers','分区与节点','','keyInfo'):'')+B('legend',ic('X'),'','hideBar','收起图例'))
}
let opAnim=0,opTween=0
function runOp(){
 cancelAnimationFrame(opAnim)
 if(!activeOp()||reduced()){opTween=1;queue();return}
 opTween=0
 const t0=performance.now()
 function frame(t){
  if(!activeOp())return
  opTween=clamp((t-t0)/1200,0,1);queue()
  if(opTween<1)opAnim=requestAnimationFrame(frame)
 }
 opAnim=requestAnimationFrame(frame)
}
function actionArt(pin,draw,reserved,b){
 const p=phaseOf(b)
 const labels=[],destinations=new Map()
 for(const [i,a] of p.actions.entries()){
  if(!state.powers||state.muted.has(a.side))continue
  const raw=opPath(a).map(n=>point(opCoord(n))),end=raw.at(-1),c=sideColor(a),w=1.9+a.weight*2.45
  const pts=[raw[0]]
  for(let j=1;j<raw.length;j++){
   const v=raw[j].subtract(raw[j-1]),length=Math.max(1,v.distanceTo([0,0]))
   const normal=L.point(-v.y,v.x).multiplyBy(clamp(length*.115,3,38)/length*(i%2?-1:1))
   for(let k=1;k<=20;k++){
    const t=k/20,q=raw[j-1].add(v.multiplyBy(t)).add(normal.multiplyBy(4*t*(1-t)))
    pts.push(q)
    if(k%2===0||k===1)reserved.push([q.x-7,q.y-8,q.x+7,q.y+8])
   }
  }
  destinations.set(a.to,end)
  const title=a.name+' · '+warKinds[a.type]+' · '+opPath(a).join(' → ')
  draw('<g class="opAction" data-type="'+a.type+'" stroke-linecap="round" stroke-linejoin="round"><title>'+esc(title)+'</title>')
  let label=end
  if(a.type==='defend'||pts.length===1){
   const half=10+4*a.weight
   reserved.push([end.x-half-4,end.y-11,end.x+half+4,end.y+6])
   let teeth='M-'+half+' 0H'+half
   for(let q=-half+3;q<half;q+=8)teeth+='M'+q+' 0v-7'
   draw(`<g transform="translate(${end.x} ${end.y})"><path d="${teeth}" fill="none" stroke="#192020" stroke-width="6"/><path d="${teeth}" fill="none" stroke="${c}" stroke-width="3.2"/><circle r="3" fill="#ffedc2"/></g>`)
  }else{
   const dist=pts.slice(1).map((q,j)=>q.distanceTo(pts[j])),total=dist.reduce((n,x)=>n+x,0)
   const prefix=f=>{
    let left=f*total,res=[pts[0]]
    for(let j=0;j<dist.length;j++){
     if(left<=dist[j]){res.push(pts[j].add(pts[j+1].subtract(pts[j]).multiplyBy(left/(dist[j]||1))));break}
     res.push(pts[j+1]);left-=dist[j]
    }
    return res
   }
   const path=v=>v.map((q,j)=>(j?'L':'M')+q.x.toFixed(1)+' '+q.y.toFixed(1)).join(' ')
   const defend=p.actions.some(d=>d.type==='defend'&&d.to===a.to)
   const now=prefix((.06+.94*opTween)*(defend?Math.max(.56,1-20/Math.max(1,total)):1)),tip=now.at(-1),tail=now.at(-2)||pts[0],angle=Math.atan2(tip.y-tail.y,tip.x-tail.x)*180/Math.PI
   const size=clamp(total*.22,6,8+w),d=path(now)
   draw(`<path d="${path(pts)}" stroke="${c}" stroke-width="1.8" stroke-dasharray="4 5" fill="none" opacity=".7"/><path d="${d}" stroke="#172222" stroke-opacity=".77" stroke-width="${w+2.6}" fill="none"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${a.type==='retreat'?'7 6':'none'}" fill="none"/><path d="M3 0L-${size} -${size*.65}L-${size*.72} 0L-${size} ${size*.65}Z" transform="translate(${tip.x} ${tip.y}) rotate(${angle})" fill="${a.type==='move'?'#142623':c}" stroke="${a.type==='move'?c:'#fff2d8'}" stroke-width="1.3"/><circle cx="${pts[0].x}" cy="${pts[0].y}" r="3" fill="${c}" stroke="#192320"/>`)
   label=prefix(.29).at(-1)
  }
  draw('</g>');labels.push([label,a.name+' · '+warKinds[a.type],c,'maneuverInfo',i,title,true])
 }
 for(const [key,q] of destinations)reserved.push([q.x-8,q.y-10,q.x+8,q.y+9])
 for(const args of labels)warCaption(pin,draw,reserved,...args)
 for(const [key,q] of destinations)warCaption(pin,draw,reserved,q,key,'#ecd496','battlePlace',key,key)
 const {left,right,top,bottom}=rect()
 const all=unique([ ...p.actions.map(a=>a.from),...b.phases.flatMap(s=>s.actions.flatMap(opPath)),...Object.keys(db.opPlaces),...Object.keys(overviewCities)])
 let count=0
 for(const key of all){
  if(!state.labels||count>=(small()?5:16))break
  if(!key||destinations.has(key)||!opCoord(key)&&!overviewCities[key]||/方向|外围|以东|以南|以西|以北|两翼|外海|东侧|南侧|西侧|北侧|腹地/.test(key))continue
  const q=point(opCoord(key)||overviewCities[key]),w=key.length*14+8
  if(q.x<left||q.x>right||q.y<top||q.y>bottom)continue
  for(const [dx,dy] of [[-w/2,13],[-w/2,-30],[10,-10],[-w-10,-10]]){
   const x=q.x+dx,y=q.y+dy
   if(x<left||x+w>right||y<top||y+21>bottom||reserved.some(([l,t,r,b])=>x<r+4&&x+w>l-4&&y<b+5&&y+22>t))continue
   draw(`<circle cx="${q.x}" cy="${q.y}" r="2.8" fill="#f4dda8" stroke="#132521" stroke-width="1.4"/>`)
   pin(q,dx,dy,esc(key),'historicPlace','',key,key);reserved.push([x-5,y-4,x+w+5,y+26]);count++;break
  }
 }
}
function drawAftermath(pin,draw,reserved){
 const b=returnOp
 if(!b||!b.outcome||![add(b.start,-1),add(b.end,1),b.end].includes(state.date))return
 const f=b.outcome,before=state.date<b.start,c=warPalette[before?f.from:f.to]||'#efd593',q=point(opCoord(f.point))
 draw(`<circle class="outcomePoint" cx="${q.x}" cy="${q.y}" r="16" fill="${c}" fill-opacity=".3" stroke="#ffecab" stroke-width="1.8"/><circle cx="${q.x}" cy="${q.y}" r="6" fill="${c}" stroke="#fff"/>`)
 warCaption(pin,draw,reserved,q,f.point+' · '+(before?f.beforeLabel:f.afterLabel),c,'operation',b.id,before?f.before:f.after,true)
}

// Navigation has a strict allow-list. Page messages contain IDs, never HTML or executable actions.
let readArticle=null
const bookIndex=new Map(bookData.entries.map(e=>[e.id,e]))
let fullBookLoaded=false,loadingBook=null
// The map can use the small entry index immediately. Reading an article and validating
// a deep link's date both need the complete rows. Local files skip this step entirely.
function waitForBook(key,reading,done){
 if(fullBookLoaded||typeof bookData.loadEntries!=='function')return false
 const shell=$('#library'),frame=shell.querySelector('iframe')
 if(loadingBook&&!shell.open)loadingBook.cancel()
 const title=bookIndex.get(key)?.title||'近代史百科'
 if(loadingBook){
  // If a second link is opened while the first one loads, reuse the request.
  Object.assign(loadingBook,{reading,done})
  loadingBook.subject.textContent=title
  return true
 }
 if(!guided)pause()
 dismiss()
 const view=document.createElement('div')
 view.id='bookLoading'
 view.style.cssText='height:100%;overflow:auto;display:grid;place-items:center;background:#10292685;padding:18px;text-align:left;font:15px/1.65 "Microsoft YaHei",sans-serif'
 view.innerHTML=`<div style="width:min(370px,100%);min-width:0;background:#faf9f4;color:#233634;padding:24px;border-radius:14px;box-shadow:0 15px 60px #071d1e40">
 <div id="bookTarget" style="font-size:14px;color:#895820;overflow-wrap:anywhere"></div>
 <div role="status" aria-live="polite"><strong style="font-size:21px;display:block;margin-top:5px"></strong><p style="font:inherit;color:#465c57;margin:8px 0 10px"></p></div>
 <progress aria-label="载入百科" style="width:100%;height:6px;accent-color:#1d675e"></progress>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;justify-content:flex-end">
 <button id="cancelBookLoad" type="button" style="padding:8px 14px;border:1px solid #bacac1;border-radius:7px;background:#fffdf8;color:#25443d;min-height:44px;font-size:15px"></button>
 <button id="retryBookLoad" type="button" style="padding:8px 18px;border:0;border-radius:7px;background:#1e554f;color:white;min-height:44px;font-size:15px">重新加载</button>
 </div></div>`
 const subject=view.querySelector('#bookTarget'),status=view.querySelector('strong'),note=view.querySelector('p')
 const back=view.querySelector('#cancelBookLoad'),retry=view.querySelector('#retryBookLoad'),progress=view.querySelector('progress')
 const oldDisplay=frame.style.display,oldBackground=shell.style.backgroundColor
 const task=loadingBook={reading,done,subject,cancel}
 subject.textContent=title
 frame.style.display='none';shell.style.backgroundColor='transparent'
 shell.append(view)
 if(!shell.open)shell.showModal()
 function release(close){
  loadingBook=null
  shell.removeEventListener('cancel',escape)
  shell.removeEventListener('close',closed)
  view.remove();frame.style.display=oldDisplay;shell.style.backgroundColor=oldBackground
  if(close&&shell.open)shell.close()
 }
 function cancel(){
  if(loadingBook!==task)return
  release(true)
  task.controller?.abort()
 }
 function escape(e){e.preventDefault();cancel()}
 function closed(){if(!shell.open)cancel()}
 async function load(){
  if(loadingBook!==task||task.busy)return
  task.busy=true
  const controller=task.controller=new AbortController()
  status.textContent='正在载入百科…'
  note.textContent='正在整理正文和资料索引，完成后会自动打开。'
  retry.hidden=true;progress.hidden=false;back.textContent='取消并返回地图';back.focus()
  try{
   const entries=await bookData.loadEntries(controller.signal)
   if(task!==loadingBook||controller.signal.aborted)return
   if(!shell.open){cancel();return}
   const full=new Map(entries.map(e=>[e.id,e]))
   if(!entries.length||full.size!==bookIndex.size||entries.length!==full.size||
      entries.some(e=>!bookIndex.has(e.id)||!Array.isArray(e.rows)||!Array.isArray(e.tags)||!Array.isArray(e.src)))throw Error('Invalid encyclopedia entries')
   bookData.entries=entries
   for(const [id,e] of full)bookIndex.set(id,e)
   fullBookLoaded=true
  }catch{
   if(task!==loadingBook||controller.signal.aborted)return
   task.busy=false
   status.textContent='百科暂时没能载入'
   note.textContent='请检查网络后重试。也可以先返回地图，稍后再打开百科。'
   back.textContent='返回地图';progress.hidden=true;retry.hidden=false;retry.focus()
   return
  }
  release(!task.reading)
  task.done()
 }
 shell.addEventListener('cancel',escape)
 shell.addEventListener('close',closed)
 back.onclick=cancel;retry.onclick=load
 load()
 return true
}
function hereBook(){
 const c=head(),k=c.key
 if(c.type==='territory')return areaEntry(k)
 if(c.type==='person')return P[k]?.id
 if(c.type==='unit')return U[k]?.id
 if(c.type==='route')return A[k]?.id
 if(c.type==='force')return 'org.'+k
 if(c.type==='coalition')return 'side.'+k
 if(c.type==='event')return getEvent(k)?.id
 if(c.type==='march')return long[k]?.id
 if(c.type==='day'){
  if(!state.wide)return 'xiangjiang'
  return activeOp()?.id||db.milestones.find(m=>m.date===state.date)?.id||(!state.history?'era.march':periodId?'era.'+periodId:db.milestones.findLast(e=>e.date<=state.date)?.id)
 }
}
function openBook(v){
 const key=bookIndex.has(v)?v:hereBook()||P['李先念'].id
 if(waitForBook(key,true,()=>openBook(key)))return
 if(!guided)pause()
 dismiss()
 const shell=$('#library')
 if(!shell.open)shell.showModal()
 const frame=shell.querySelector('iframe')
 if(!readArticle)readArticle=startReader(bookData,frame.contentDocument,key,m=>{
  shell.close()
  if(m)jumpFromBook(m)
 })
 else readArticle(key)
 frame.contentWindow.focus()
}
function jumpFromBook(m){
 if(!m||!['33','34','35'].includes(m.atlas)||!bookIndex.has(m.id))return
 if(waitForBook(m.id,false,()=>jumpFromBook(m)))return
 const e=bookIndex.get(m.id),[kind,key]=e.route
 if(m.place&&!Object.hasOwn(places,m.place))return
 const date=m.date||e.start
 if(m.date&&![...e.rows,...(e.highlights||[])].some(r=>r.date===m.date))return
 const viable=date&&/^\d{4}-\d\d-\d\d$/.test(date)&&date>=db.range.historyStart&&date<=db.range.historyEnd
 if(!guided)pause()
 dismiss()
 if(m.place){navigate('place',m.place);return}
 if(kind==='person'){
  if(m.date&&viable)visitDate(date)
  navigate('person',key);return
 }
 if(kind==='operation'){switchChapter('operation',key,viable?date:e.start);runOp();return}
 if(kind==='period'){if(key==='march')enterMarch(viable?date:e.start);else switchChapter('period',key,viable?date:e.start);return}
 if(kind==='battle'){enterBattle(viable?date:first);return}
 if(kind==='event'){
  for(const d of days){const i=d.events.findIndex(r=>r.id===key);if(i!==-1){navigate('event',eventId(d,i));return}}
 }
 if(kind==='march'){navigate('march',String(long.findIndex(r=>r.id===key)));return}
 if(kind==='historic'||kind==='zone'){
  switchChapter('all','',date);initCard();state.fold=false
  const r=engine.resolve(key)
  if(kind==='historic'&&r?.place)navigate('place',r.place)
  if(kind==='zone'){
   if(r?.label)navigate('territory',r.id,r.label)
   state.zones=true;state.powers=true
   const coord=r.anchor||r.coord
   refresh();if(coord)focusTransition(coord,6.9)
  }
  return
 }
 if(kind==='unit'){enterBattle(viable&&date>=first&&date<=last?date:first,false);navigate(kind,key);return}
 if(kind==='route'||kind==='force'||kind==='coalition'){
  if(!m.date&&state.date>=e.start&&(!e.end||state.date<=e.end))navigate(kind,key)
  else{if(viable)visitDate(date);navigate(kind,key)}
 }
}
function readLink(){
 if(location.hash.startsWith('#book/')){try{openBook(decodeURIComponent(location.hash.slice(6)))}catch{};return}
 if(!location.hash.startsWith('#read/'))return
 let msg
 try{msg=JSON.parse(decodeURIComponent(location.hash.slice(6)))}catch{return}
 try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
 jumpFromBook(msg)
}
addEventListener('hashchange',readLink)
setTimeout(readLink,0)
function reportIssue(title,date){
 const dialog=document.createElement('dialog')
 dialog.id='correctionBox'
 dialog.innerHTML='<div class="between"><h2>资料勘误</h2><button type="button" aria-label="关闭勘误">关闭</button></div><p>写下建议并复制到视频评论区。只在本机编辑，不会自动发送，也请勿填写个人隐私。</p><textarea aria-label="勘误内容"></textarea><div class="between"><span role="status"></span><button type="button" id="copyNote">复制勘误</button></div>'
 document.body.append(dialog)
 const field=dialog.querySelector('textarea')
 field.value=['地图版本 '+db.release,'条目 '+title,'时间 '+(date||''),'原文或位置 ','建议修改 ','参考资料及页码 '].join('\n')
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.querySelector('#copyNote').onclick=async()=>{
  const status=dialog.querySelector('[role=status]')
  try{await navigator.clipboard.writeText(field.value);status.textContent='已复制，可粘贴到评论区'}
  catch{field.select();status.textContent='内容已选中，请手动复制'}
 }
 dialog.onclose=()=>dialog.remove()
 dialog.showModal()
}

// Test the finished paths in viewport coordinates. The map keeps all its drag/zoom events.
const landTip=document.createElement('div')
landTip.id='landTip';landTip.hidden=true;landTip.setAttribute('role','tooltip');document.body.append(landTip)
const regionEntries=new Map()
for(const e of bookData.entries.filter(e=>e.kind==='地域'))for(const r of e.rows)if(r.areaId)regionEntries.set(r.areaId,e.id)
function areaEntry(id){
 return regionEntries.get(id)||bookData.entries.find(e=>e.kind==='地域'&&e.title===(engine.resolve(id)?.label||engine.resolve(id)?.name))?.id
}
function insidePoly(p,coordinates){
 let yes=false,edge=point(coordinates.at(-1))
 for(const c of coordinates){
  const a=point(c)
  if((a.y>p.y)!==(edge.y>p.y)&&p.x<(edge.x-a.x)*(p.y-a.y)/(edge.y-a.y)+a.x)yes=!yes
  edge=a
 }
 return yes
}
function inScreenShape(node,p){
 if(!node)return false
 const g=node.getScreenCTM()
 if(!g)return false
 const loc=p.matrixTransform(g.inverse())
 if(node.tagName==='polyline')return node.isPointInStroke(loc)
 return node.isPointInFill(loc)||node.isPointInStroke(loc)
}
function mapAreasAt(x,y){
 if(!state.powers||!state.zones||state.only&&watch.length&&!selectedForces().length)return []
 const scr=new DOMPoint(x,y),bounds=$('#map').getBoundingClientRect(),pt=L.point(x-bounds.x,y-bounds.y)
 const hits=[],add=(t,priority,tag='territory')=>{
  if(!t||hits.some(h=>h.t.id===t.id))return
  hits.push({t,priority,tag})
 }
 for(const g of $$('#ink [data-area]:not(desc),#ink [data-surface],#ink [data-defense],#ink [data-zone],#ink [data-hold]')){
  const a=g.dataset
  if(a.hold){
   const t=engine.resolve(a.hold)
   if(t&&point(t.coord).distanceTo(pt)<=7)add(t,0,'holdInfo')
   continue
  }
  const node=g.matches('polygon,polyline,path')?g:g.querySelector('path,polygon,polyline')
  const rect=node?.getBoundingClientRect()
  if(!rect||x<rect.left-5||x>rect.right+5||y<rect.top-5||y>rect.bottom+5||!inScreenShape(node,scr))continue
  if(a.zone!=null){add(db.zones.areas[+a.zone],4,'envelope');continue}
  if(a.area){
   const t=engine.resolve(a.area)
   if(t&&active(t)&&visibleArea(t))add(t,({base:1,corridor:3,control:4,influence:5,theater:6})[t.kind]||4)
   continue
  }
  const group=a.surface?engine.resolve(a.surface):null
  const members=(group?group.members.map(id=>engine.resolve(id)):defenses(a.defense)).filter(t=>t&&visibleArea(t))
  const match=members.filter(t=>t.geometry?t.geometry.coordinates.some(poly=>insidePoly(pt,poly[0])&&!poly.slice(1).some(hole=>insidePoly(pt,hole))):insidePoly(pt,t.points))
  if(match.length)for(const t of match)add(t,t.frontKey?2:4,t.frontKey?'frontPiece':'territory')
  else if(group)add(group,5,'whole')
  else if(members.length)add(members[0],2,'frontPiece')
 }
 return hits.sort((a,b)=>a.priority-b.priority)
}
const areaTitle=h=>h.tag==='whole'?frontTitle[h.t.mapGroup]:h.t.label||h.t.name
const areaKind=h=>h.tag==='holdInfo'?'据点':h.tag==='envelope'?'活动区':warTitles[h.t.kind]||'分区'
const areaSide=t=>t.side||'国民政府'
const areaRange=t=>cn(t.start)+' — '+cn(t.end)
let hoverFrame=0,pointed=null,overlapKey=[],pointerBusy=false
function clearLand(){
 pointed=null;landTip.hidden=true;$('#map').classList.remove('overLand')
}
function previewLand(){
 hoverFrame=0
 if(!pointed||pointerBusy||modal.open)return clearLand()
 const [x,y,tag]=pointed
 const hits=tag?[tag]:mapAreasAt(x,y)
 if(!hits.length)return clearLand()
 const f=hits[0]
 const text=hits.slice(0,4).map(h=>'<div><i style="background:'+sideColor(h.t)+'"></i><b>'+esc(areaTitle(h))+'</b><span>'+esc(areaSide(h.t))+' · '+esc(areaKind(h))+'</span></div><small>'+areaRange(h.t)+'</small>').join('')
 landTip.innerHTML=text+'<small class="landHint">'+(hits.length>1?'点击选择 '+hits.length+' 个范围':'点击查看详情')+'</small>'
 landTip.hidden=false;$('#map').classList.add('overLand')
 const w=landTip.offsetWidth,h=landTip.offsetHeight
 landTip.style.left=Math.max(5,x+w+24>innerWidth?x-w-16:x+16)+'px'
 landTip.style.top=Math.max(8,y+h+24>innerHeight?y-h-14:y+16)+'px'
}
document.addEventListener('pointermove',ev=>{
 if(ev.buttons||pointerBusy||modal.open){clearLand();return}
 const btn=ev.target.closest('#pins [data-a=territory],#pins [data-a=frontPiece],#pins [data-a=holdInfo]')
 if(!btn&&!ev.target.closest('#map')){if(pointed)clearLand();return}
 const t=btn&&engine.resolve(btn.dataset.v)
 if(btn)btn.removeAttribute('title')
 pointed=[ev.clientX,ev.clientY,t&&{t,tag:btn.dataset.a}]
 if(!hoverFrame)hoverFrame=requestAnimationFrame(previewLand)
},{passive:true})
document.addEventListener('pointerdown',clearLand,true)
window.addEventListener('blur',clearLand)
document.documentElement.addEventListener('pointerleave',clearLand)
map.on('movestart zoomstart',()=>{pointerBusy=true;clearLand()}).on('moveend zoomend',()=>pointerBusy=false)
function inspectHit(h){
 const t=h.t
 if(h.tag==='whole')navigate('coalition',t.side,sideTitle(t.side))
 else if(h.tag==='envelope')activityZones.info('areas_'+db.zones.areas.indexOf(t))
 else click(h.tag,t.id)
}
map.on('click',ev=>{
 const {clientX:x,clientY:y}=ev.originalEvent||{}
 if(!Number.isFinite(x)||!state.wide)return
 const hits=mapAreasAt(x,y)
 if(!hits.length)return
 clearLand()
 if(hits.length===1){inspectHit(hits[0]);return}
 overlapKey=hits
 box('此处的势力与活动范围','<div class="results landChoices"><p class="note">'+cn(state.date)+' · 各种范围可能交错，作战责任区不表示实际控制。</p>'+hits.map((h,i)=>B('landChoice',sideChip(areaSide(h.t))+'<span><b>'+esc(areaTitle(h))+'</b><small>'+esc(areaSide(h.t))+' · '+esc(areaKind(h))+'　'+areaRange(h.t)+'</small></span>'+ic('ChevronRight'),i,'row')).join('')+'</div>')
})
function landPanel(id){
 const t=engine.resolve(id)
 const k=warTitles[t.kind]||'分区',here=active(t),info=t.research
 const related=(info?.people||[]).filter(n=>P[n])
 const bands=unique([...(info?.forces||[]),...db.forces.filter(f=>f.side===t.side&&f.start<=t.end&&f.end>=t.start&&matchesRegion(f,t)).map(f=>f.key)])
 const label=t.kind==='theater'?'国民政府划定的战区，表示作战责任分工，不能据此判定实际占领。':t.kind==='base'?'点纹是根据地的主要活动地带，可与日军据点或国军战区交错。':t.kind==='corridor'?'此线表示交通线及作战方向，不能当作完整的控制边界。':'这里呈现分期概况，局部驻防和控制范围会变动。'
 const prior=db.territories.filter(r=>r.id!==id&&r.side===t.side&&(r.label===t.label||t.label.includes('战区·')&&r.label.split('·')[0]===t.label.split('·')[0]))
 const links=(info?.events||[]).map(title=>db.milestones.find(r=>r.title===title)).filter(Boolean)
 return '<div class="kicker">'+sideChip(t.side)+esc(t.side)+' · '+k+'</div><h2>'+esc(t.label)+'</h2><div class="note">'+areaRange(t)+' · '+(here?'当期分区':'历史分区')+'</div>'+
 '<p class="summary">'+prose(t.note)+'</p><div class="unitrow">'+B('landFocus',ic('MapPin')+'看范围',id,'tag')+B('side','查看'+t.side,t.side,'tag')+'</div>'+
 (info?.detail?section('形成与演变','<p>'+prose(info.detail)+'</p>'):'')+
 (related.length?section('有关人物',peopleRow(related)):'')+
 (bands.length?section('相关机构与部队',bands.map(k=>B('force',ic('Flag')+esc((forceIndex.get(k)||[]).find(e=>e.start<=t.end&&e.end>=t.start)?.name||forceName(k)),k,'tag')).join(' ')):'')+
 (links.length?section('相关史事',links.map(r=>B('book',cn(r.date)+' · '+esc(r.title)+' ↗',r.id,'row')).join('')):'')+
 (prior.length?section('其他时段',prior.map(r=>B('territory',esc(r.label)+' · '+areaRange(r),r.id,'row')).join('')):'')+
 '<p class="note">'+label+'</p>'+refs(t.src)
}

// Every route, story and camera sample reads the same fractional historical day.
// Only explicit navigation offers it. Automatic playback, scrubbing and battle returns never do.
let guided=null
const canGuide=()=>state.wide&&!activeOp()&&onTrial(state.date)
const actionDays=unique(long.map(e=>e.date)).sort()
// Allocate reading time over the march to the next dated action, never on a frozen frame.
const guideLegs=actionDays.map((date,i)=>{
 const rows=long.filter(e=>e.date===date),next=actionDays[i+1]
 const days=next?delta(date,next):0
 const seconds=rows.reduce((n,e)=>n+clamp((e.title+e.text).length/8,5.6,10),0)+1.25*Math.sqrt(Math.max(0,days-1))
 return {date,rows,next,days,seconds}
})
const guideRates=[.5,1,1.5,2,3,4,6,8]
let guidePreference=2
try{
 const saved=Number(localStorage.getItem('atlas.guide.speed'))
 if(guideRates.includes(saved))guidePreference=saved
}catch{}
function setGuideRate(value){
 if(!guided||!guideRates.includes(value))return
 guided.rate=guidePreference=value
 try{localStorage.setItem('atlas.guide.speed',String(value))}catch{}
 hideRates();timeline();syncGuide()
}
function dockGuide(active){
 const el=$('#guide')
 if(active)$('main').before(el)
 else $('#dispatch').before(el)
 document.body.classList.toggle('guiding',active)
 map.invalidateSize({pan:false})
}
function hideGuide(){
 const el=$('#guide')
 el.hidden=true;el.replaceChildren();el.className=''
}
const guidePhone=()=>matchMedia('(max-width:760px), (max-height:540px) and (orientation:landscape) and (max-width:1180px)').matches
function makeGuideRoom(){
 if(guidePhone()&&!state.fold){
  state.fold=true;renderPanel(true);cancelCamera();size()
 }
}
function enterMarch(date){
 if(parentView?.guide){leaveGuideVisit(true);return}
 if(guided){dismiss();return}
 switchChapter('trial','',date)
 makeGuideRoom()
 const el=$('#guide')
 el.hidden=false;el.className='offer'
 el.innerHTML='<div><b>跟着路线看长征</b><button type="button" data-a="passGuide" class="guideClose" aria-label="关闭导览提示" title="关闭导览提示">'+ic('X')+'</button></div>'+
  '<p>各路红军同步行进，镜头兼顾多路位置。到达节点不停播，点倍速可调快慢。导览时先收起势力等图层，随时可以重新显示。</p>'+
  '<div>'+B('startGuide','开始导览','','goGuide')+B('passGuide','自行浏览')+'</div>'
 queue()
}
function startGuide(){
 if(guided||!canGuide())return
 if(state.history)switchChapter('trial','',state.date)
 pause();dismiss();cancelCamera();makeGuideRoom()
 const props=['zones','powers','context','future','concurrent','muted','only','follow','followView','cameraKey','lens','trailDays','tracks','recent','skip','speed','interactions','labels','ghosts','legend']
 guided={rate:guidePreference,saved:Object.fromEntries(props.map(k=>[k,state[k]])),skipped:[...skippedLayers],center:map.getCenter(),zoom:map.getZoom(),area:heldArea,days:[],index:-1,lastFit:null,camera:true,compact:innerWidth<=560}
 resetComposition();heldArea=false;skippedLayers.clear()
 Object.assign(state,{zones:false,powers:false,context:true,future:false,concurrent:false,muted:new Set(),only:false,follow:false,lens:'area',trailDays:180,tracks:true,recent:false,skip:false,interactions:false})
 if(guidePhone())state.legend=false
 dockGuide(true);resetDispatch();map.invalidateSize({pan:false});guideAt(true);refresh(true);click('play')
}
// A route can move on before the viewer has finished reading. Keep at most
// two recent places for a week. Never use the camera's look-ahead dates.
const marchCaptions={
 '瑞金':'瑞金出发','于都河':'夜渡于都河','何家冲':'红二十五军出发','土城':'青杠坡战斗',
 '黎平':'黎平会议','扎西':'扎西会议','娄山关':'娄山关战斗','皎平渡':'巧渡金沙江',
 '泸定桥':'飞夺泸定桥','达维':'达维会师','芦花':'芦花会议','沙窝':'沙窝会议',
 '毛儿盖':'毛儿盖会议','包座':'包座战斗','俄界会议决定整编':'俄界会议',
 '腊子口':'突破腊子口','榜罗镇':'榜罗镇会议','六盘山':'翻越六盘山',
 '吴起镇':'到达吴起镇','百丈关':'百丈关战斗','桑植':'红二、六军团出发',
 '甘孜':'甘孜会师','会宁':'会宁会师','将台堡':'将台堡会师'
}
function guideMarkers(){
 const live=dayRecords(),from=add(state.date,-7)
 const past=long.filter(e=>(e.end||e.date)<state.date&&(e.end||e.date)>=from).reverse()
 const seen=new Set(),events=[]
 for(const e of [guided.event,...live,...past]){
  if(!e||e.date>state.date||(e.end||e.date)<from||seen.has(e.place))continue
  if((e.end||e.date)<state.date&&events.length>=(guidePhone()?2:3))continue
  seen.add(e.place);events.push(e)
 }
 return events
}
function restoreGuideSettings(g){
 resetComposition()
 Object.assign(state,g.saved);heldArea=g.area
 if(state.cameraKey&&!watch.includes(state.cameraKey)){state.cameraKey='';state.follow=false;state.followView=null}
 skippedLayers.clear();for(const k of g.skipped)skippedLayers.add(k)
}
function finishGuide(restore=true){
 hideGuide()
 if(!guided)return
 const g=guided;guided=null;hideRates();dockGuide(false)
 restoreGuideSettings(g)
 if(restore){cancelCamera();map.setView(g.center,g.zoom,{animate:false})}
 resetDispatch();refresh(true)
}
// A battle has its own clock and camera. Keep the parent guide and its original
// pre-guide settings intact until the reader returns or selects another period.
function suspendGuide(){
 const g=guided
 const view={...snapshotView(),fold:state.fold,phaseFocus:state.phaseFocus,lastJump:state.lastJump}
 for(const k of Object.keys(g.saved))view[k]=state[k]
 view.muted=new Set(state.muted)
 parentView={guide:g,cards:state.stack,view,playing:state.playing,watch:[...watch],liveGroup,
  skipped:[...skippedLayers],periodId,eventFilter,dayOpen:touchDayOpen||(!state.fold&&head().type==='day')}
 pause();dismiss();cancelCamera();resetComposition()
 guided=null;hideGuide();dockGuide(false)
 watch=[];liveGroup='';state.cameraKey='';state.only=false
}
function leaveGuideVisit(resume,after){
 const parent=parentView
 if(!parent?.guide)return false
 parentView=null
 pause();dismiss();cancelCamera();endComposition();resetDispatch()
 watch=parent.watch;liveGroup=parent.liveGroup
 if(!resume){restoreGuideSettings(parent.guide);return true}
 const {view,guide:g}=parent
 periodId=parent.periodId;opId='';returnOp=null;eventFilter=parent.eventFilter
 touchDayOpen=parent.dayOpen;heldArea=false
 skippedLayers.clear();for(const k of parent.skipped)skippedLayers.add(k)
 state.stack=parent.cards
 if(after){
  view.date=after;view.phase=0
  if(head().type==='march'){state.stack.length=1;view.unit=view.person=''}
 }
 guided=g;dockGuide(true)
 restoreView(view)
 g.lastFit=null;guideAt(true)
 if(regionalFollow()&&after&&!restoreTracking())focusGroup(true)
 if(parent.playing)click('play')
 return true
}
function guideAt(force=false){
 const g=guided
 if(!g)return
 const leg=guideLegs.findLast(l=>l.date<=state.date)||guideLegs[0]
 const frac=leg.days?(delta(leg.date,state.date)+state.phase)/leg.days:0
 const at=Math.min(leg.rows.length-1,Math.max(0,Math.floor(frac*leg.rows.length)))
 const changed=g.event!==leg.rows[at]
 Object.assign(g,{leg,days:leg.rows,index:at,event:leg.rows[at]})
 if(force||changed)renderGuideCard()
 if(force||g.sample!==state.date){g.sample=state.date;guideFocus()}
}
// Convert real seconds into days and carry any surplus across a change in pace.
// All formations draw from state.date + state.phase; a headline never resets either.
function advanceGuide(dt){
 const g=guided
 let remaining=dt*g.rate,days=state.phase
 let leg=g.leg
 while(leg?.days&&remaining>0){
  // At 8x even the largest permitted frame must still show every dated node.
  const fast=leg.days>1&&leg.seconds/leg.days<1.5
  const firstDay=fast&&days<delta(state.date,leg.date)+1
  const until=firstDay?delta(state.date,leg.date)+1-days:delta(state.date,leg.next)-days
  const scale=firstDay?1/1.5:fast?(leg.days-1)/(leg.seconds-1.5):leg.days/leg.seconds
  if(remaining*scale<until){days+=remaining*scale;break}
  remaining-=until/scale;days+=until
  if(firstDay)days=delta(state.date,leg.date)+1
  else leg=guideLegs.find(l=>l.date===leg.next)
 }
 return days
}
function renderGuideCard(){
 const el=$('#guide')
 if(!el.classList.contains('live')){
  el.hidden=false;el.className='live'
  el.innerHTML=B('guideDetails','<b></b><span></span>'+ic('ChevronRight'),'','guideSubject','查看当前导览详情')+
   '<div class="guideTools">'+B('guidePowers','显示势力')+B('guideCamera','手动镜头')+B('layers','图层 '+ic('Layers3'))+'</div>'+
   B('foldGuide','收起','','guideFold')+B('stopGuide','<span>退出导览</span>'+ic('X'),'','guideExit','退出导览')
 }
 syncGuide()
 if(head().type==='day'&&!state.fold)renderPanel()
 queue()
}
function syncGuide(){
 if(!guided)return
 const el=$('#guide'),g=guided,e=g.event
 if(!el.classList.contains('live'))return
 // The full account belongs to the details sheet. Only show a short cue above the map.
 const count=e&&g.days.length>1?' '+(g.index+1)+'/'+g.days.length:''
 const subject=el.querySelector('.guideSubject')
 subject.dataset.id=e?.id||''
 subject.querySelector('b').textContent=e?e.unit+count:'长征导览'
 const stamp=e&&state.date>(e.end||e.date)?(e.date.slice(0,4)===state.date.slice(0,4)?md(e.date):cn(e.date))+' · ':''
 el.querySelector('.guideSubject span').textContent=e?(state.fold||head().type!=='day'?stamp+eventName(e):e.place):'行军途中'
 el.classList.toggle('compact',g.compact)
 el.querySelector('[data-a=foldGuide]').textContent=g.compact?'选项':'收起'
 el.querySelector('[data-a=foldGuide]').setAttribute('aria-expanded',String(!g.compact))
 el.querySelector('[data-a=guidePowers]').textContent=state.zones&&state.powers?'隐藏势力':'显示势力'
 el.querySelector('[data-a=guideCamera]').textContent=guideCameraActive()?'手动镜头':'恢复自动镜头'

}
// Tracking owns the regional camera while the guide continues to drive time.
const guideCameraActive=()=>guided?.camera&&!state.follow&&state.lens!=='all'
function restoreGuideCamera(){
 resetComposition();cancelCamera()
 state.follow=false;state.lens='area';state.lastJump='';heldArea=false
 guided.camera=true;guided.lastFit=null
 refresh(true);guideFocus()
}
function stopFollowing(){
 if(!guided||state.lens==='all'){manual();return}
 restoreGuideCamera()
}
function freeGuideCamera(){
 if(!guided||!guided.camera)return
 guided.camera=false;cancelCamera();syncGuide()
}
function guideFocus(){
 const g=guided
 if(!guideCameraActive()||g.lastFit&&changingZoom)return
 // Look ahead without rendering any future label. Include past points briefly
 // after a rendezvous so that a completed route does not cause a snap zoom.
 // A fast jump through a month can last under two real seconds. Reserve space
 // for a new departure early enough for the whole camera transition to finish.
 const ahead=Math.max(11,Math.ceil(advanceGuide(2.35)))
 const coords=[],live=[]
 for(const n of oldRoutes){
  const now=routePoint(n)
  if(now.coord&&!now.period)live.push(now.coord)
  for(const offset of [-5,5,ahead]){
   const d=add(state.date,offset)
   if(d<wideStart||d>wideEnd)continue
   const r=engine.position(n,d)
   if(r.coord&&!r.period)coords.push(r.coord)
  }
  for(const p of routeData[n]){
   const diff=delta(state.date,p.date)
   if(diff>=-5&&diff<=ahead)coords.push(p.coord)
  }
 }
 coords.push(...live)
 if(!coords.length)return
 const {left,right,top,bottom,w,h}=rect(),dx=right-left,dy=bottom-top
 const safe=(c,m)=>{
  const p=point(c)
  return p.x>=left+m*dx&&p.x<=right-m*dx&&p.y>=top+m*dy&&p.y<=bottom-m*dy
 }
 const bounds=L.latLngBounds(coords.map(([x,y])=>[y,x]))
 const z=clamp(map.getBoundsZoom(bounds,false,[w-Math.max(96,dx*.64),h-Math.max(68,dy*.60)]),map.getMinZoom(),guidePhone()?6.55:7.35)
 const current=map.getZoom(),urgent=live.some(c=>!safe(c,.08))
 const elapsed=performance.now()-(g.lastFit?.time??0)
 const drift=coords.some(c=>!safe(c,.09))
 const outside=coords.some(c=>!safe(c,0))
 if(g.lastFit&&!urgent&&((elapsed<1250&&!outside)||(!drift&&z<current+.8)))return
 const target=g.lastFit&&z>current&&z<current+.8?current:z
 const mid=map.unproject(map.project(bounds.getNorthEast(),target).add(map.project(bounds.getSouthWest(),target)).divideBy(2),target)
 g.lastFit={time:performance.now()}
 focusTransition([mid.lng,mid.lat],target,true)
}
function guideBlocked(){
 return !!guided&&(document.hidden||modal.open||$('#library').open||$('#correctionBox')?.open||!$('#options').hidden||!$('#rates').hidden)
}
function setGuidePowers(enabled){
 state.powers=state.zones=enabled
 if(enabled){state.muted.clear();skippedLayers.clear()}
 syncGuide()
}
function guideControl(a,v){
 if(a==='startGuide'){startGuide();return true}
 if(a==='passGuide'){hideGuide();queue();return true}
 if(a==='stopGuide'){pause();dismiss();finishGuide();return true}
 if(a==='rate'&&guided){setGuideRate(+v);return true}
 if(a==='guideDetails'&&guided){
  dismiss();initCard();touchDayOpen=true;state.fold=false;refresh();size()
  return true
 }
 if(a==='foldGuide'&&guided){guided.compact=!guided.compact;syncGuide();queue();return true}
 if(a==='guidePowers'&&guided){setGuidePowers(!(state.powers&&state.zones));refresh(true);return true}
 if(a==='guideCamera'&&guided){
  if(guideCameraActive())freeGuideCamera()
  else restoreGuideCamera()
  return true
 }
 const toStart=(['go','tick','at','epoch','dispatchJump'].includes(a)&&v===wideStart)||
  (a==='apply'&&$('#datePick')?.value===wideStart)||
  (a==='historic'&&engine.resolve(v)?.date===wideStart)||
  (a==='march'&&long[+v]?.date===wideStart)
 if(a==='trial'||!guided&&toStart){
  enterMarch(toStart?wideStart:undefined)
  if(a==='march'){navigate('march',v);makeGuideRoom()}
  return true
 }
 if(!guided){if(!$('#guide').hidden){hideGuide();queue()}return false}
 if(a==='toggle'&&v==='zones'){setGuidePowers(!(state.zones&&state.powers));layers();refresh(true);return true}
 if(a==='powerFilter'){
  if(v==='none'){setGuidePowers(false);state.muted.clear();powersPanel();refresh(true);return true}
  state.zones=true
 }
 if(guidePhone()&&['open','person','force','territory','side','route','place','unit','district'].includes(a)){
  guided.compact=true;syncGuide()
 }
 if(['plus','minus'].includes(a)&&!trackingView())freeGuideCamera()
 return false
}
// The month-scale overview has about two weeks per pixel. Click the period's
// starting tick to enter the daily view. A drag across it is always a plain seek.
let marchPress=null
const marchRange=$('#range')
marchRange.addEventListener('pointerdown',e=>{
 const anchor=$('#ticks .marchSpan')
 marchPress=null
 if(!e.isPrimary||e.button!==0||(!anchor&&state.history)||!state.wide)return
 const edge=(anchor||$('#track')).getBoundingClientRect().left
 if(Math.abs(e.clientX-edge)<=4)marchPress={id:e.pointerId,x:e.clientX,y:e.clientY}
})
window.addEventListener('pointermove',e=>{
 if(marchPress?.id===e.pointerId&&Math.hypot(e.clientX-marchPress.x,e.clientY-marchPress.y)>4)marchPress=null
},true)
window.addEventListener('pointercancel',()=>{marchPress=null},true)
marchRange.addEventListener('click',e=>{
 if(!guided&&marchPress&&Math.hypot(e.clientX-marchPress.x,e.clientY-marchPress.y)<=4)enterMarch(wideStart)
 marchPress=null
})
document.addEventListener('pointerdown',e=>{
 if(!guided&&!$('#guide').hidden&&!e.target.closest('#guide')){hideGuide();queue()}
},true)
for(const type of ['wheel','dblclick','touchstart'])$('#map').addEventListener(type,e=>{
 if(!trackingView()&&(type!=='touchstart'||e.touches.length>1))freeGuideCamera()
},{passive:true})
function cityList(){
 const rows=db.milestones.filter(e=>e.city)
 box('城市解放与接管','<div class="results"><p class="note">按日期查阅起义、解放、入城及接管记录。点击日期可在地图上查看。</p><input id="cityQuery" placeholder="地名或今名 · 支持拼音和首字母" aria-label="检索城市" spellcheck="false"><div id="cityResults"></div></div>')
 const q=$('#cityQuery')
 q.oninput=()=>{const search=atlasQuery(q.value),names=e=>[e.city.name,e.city.now,e.place]
 const which=rows.filter(e=>[...names(e),e.city.title,e.title,e.date].some(search.has)).sort(search.order(names))
 $('#cityResults').innerHTML=which.map(e=>B('historic',cn(e.date)+'　'+esc(e.city.title)+(e.date===state.date?'　· 当前':''),e.id,'row')).join('')||'<p>未找到该城市的记录。</p>'}
 q.oninput();q.focus()
}

// Playback shortcuts only apply to the map. Persist preferences on this device.
const keyRates=[.5,1,2,4,8,32,128]
const mapKeyDefaults={play:'Space',earlier:'ArrowLeft',later:'ArrowRight',slower:'ArrowDown',faster:'ArrowUp'}
const keyLabels={play:'播放或暂停',earlier:'快退',later:'快进',slower:'降低一档速度',faster:'提高一档速度'}
const keyName=c=>({Space:'空格',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'}[c]||c.replace(/^Key/,''))
let mapKeys={...mapKeyDefaults},jumpDays=7,keyCapture=''
const keyAllowed=code=>/^(?:Space|Arrow(?:Left|Right|Up|Down)|Key[A-Z])$/.test(code)
try{
 const cfg=JSON.parse(localStorage.getItem('atlas.playback.shortcuts')||'null')
 if(cfg&&[1,3,7,15,30].includes(cfg.days))jumpDays=cfg.days
 const actions=Object.keys(mapKeys)
 if(cfg?.keys&&actions.every(a=>keyAllowed(cfg.keys[a]))&&new Set(actions.map(a=>cfg.keys[a])).size===actions.length)
  for(const a of actions)mapKeys[a]=cfg.keys[a]
}catch{}
function rememberKeys(){
 try{localStorage.setItem('atlas.playback.shortcuts',JSON.stringify({keys:mapKeys,days:jumpDays}))}catch{}
 $('#play').title='播放 / 暂停（'+keyName(mapKeys.play)+'）'
}
function openKeys(msg=''){
 const list=Object.entries(keyLabels).map(([k,l])=>B('editKey','<span>'+l+'</span><kbd>'+(keyCapture===k?'请按新键':keyName(mapKeys[k]))+'</kbd>',k,'keyRow'+(keyCapture===k?' waiting':''),'修改'+l+'的按键')).join('')
 box('播放快捷键','<div class="results keySettings"><p class="note">点一行，再按字母键、方向键或空格。设置保存在当前设备。</p>'+list+
 '<h3>每次快进、快退</h3><div class="keyDays">'+[1,3,7,15,30].map(n=>B('keyDays',n+' 天',n,n===jumpDays?'picked':'')).join('')+
 '</div><p class="note">按住 Shift 再快进或快退可逐日移动。进入单场战役后默认每次一天。在导览中调速会同时改变行进和停留时长。手动跳转日期会退出导览。</p><p class="keyMsg" role="status">'+esc(msg)+'</p>'+B('defaultKeys','恢复默认设置','','link')+'</div>','keySettings')
}
function handleMapKey(e){
 if(e.defaultPrevented||e.isComposing||e.metaKey||e.altKey||e.ctrlKey)return
 if(modal.open){
  if(mode!=='keySettings'||!keyCapture)return
  if(e.key==='Escape'){e.preventDefault();keyCapture='';openKeys();return}
  if(e.key==='Tab')return
  e.preventDefault()
  if(!keyAllowed(e.code)){openKeys('请选择字母键、方向键或空格。');return}
  const conflict=Object.keys(mapKeys).find(a=>a!==keyCapture&&mapKeys[a]===e.code)
  if(conflict){openKeys('该按键已用于“'+keyLabels[conflict]+'”，请换一个按键。');return}
  mapKeys[keyCapture]=e.code;keyCapture='';rememberKeys();openKeys('已保存');return
 }
 if(e.target.isContentEditable||e.target.closest('input:not([type=range]),select,textarea,[role=textbox],[contenteditable=true]'))return
 const a=Object.keys(mapKeys).find(a=>mapKeys[a]===e.code)
 if(!a)return
 e.preventDefault()
 if(a==='play'){if(!e.repeat)click('play');return}
 if(a==='earlier'||a==='later'){
  const before=state.playing,dir=a==='later'?1:-1,n=(e.shiftKey||!state.wide||activeOp())?1:jumpDays
  dismiss()
  const [lo,hi]=span(),d=add(state.date,n*dir),to=d<lo?lo:d>hi?hi:d
  if(to!==state.date)changeDate(to)
  if(to===hi)pause()
  else if(before&&!state.playing)click('play')
  if(state.playing)lastFrame=0
  notice(cn(state.date)+(to===lo?' · 本段起点':to===hi?' · 本段终点':''))
  return
 }
 if(e.repeat)return
 if(guided){
  const i=clamp(guideRates.indexOf(guided.rate)+(a==='faster'?1:-1),0,guideRates.length-1)
  setGuideRate(guideRates[i]);return
 }
 const playing=state.playing
 const speed=keyRates[clamp(keyRates.indexOf(state.speed)+(a==='faster'?1:-1),0,keyRates.length-1)]
 click('rate',String(speed))
 if(playing&&!state.playing&&state.date<span()[1])click('play')
 notice('播放速度　'+speed+'×')
}

const modal=$('#modal')
let mode='',group='全部',timer,marksKey=''
function dismiss(){hideRates();if(modal.open)modal.close();$('#options').hidden=true}
function box(title,body,kind=''){
 mode=kind
 $('#box').innerHTML=`<div class="dialogHead"><h2>${title}</h2>${B('close',ic('X'),'','close','关闭')}</div>${body}`
 if(!modal.open)modal.showModal()
}
function sourceList(ids){
 const urls=new Set()
 return ids.map(k=>{const v=sources[k];if(!v||urls.has(v[1]))return ''
 urls.add(v[1]);return `<a class="source" href="${esc(v[1])}" target="_blank" rel="noopener noreferrer"><b>${esc(v[0])}</b><small>${new URL(v[1]).hostname}</small>${ic('ExternalLink')}</a>`}).join('')
}
function showSources(list){
 box('史料依据','<div class="results"><p class="note">点击查阅原文，外部史料需要联网。</p>'+sourceList(list.split(','))+'</div>')
}
function about(){
 box('史料与读图说明',`<div class="results prose">
 <h3>读图与纠错</h3><p>版本、时间、地名或人名可以帮助复核。请附原文链接或书名和页码，勿提交个人隐私。${B('correction','填写勘误','','link')}</p><h3>时间与范围</h3><p>全景地图 ${db.release} · ${db.milestones.length} 条主轴史事 · ${db.people.length} 人。全国显示中国本土，区域按所选对象未来 90 天的境内记录取景，最多到本层时间轴末尾。图层中可改为 30 或 180 天。点地图、名录或搜索项替换当前内容。详情中点链接可沿侧边标签返回。</p><p>实录优先，再看部队、上级及活动区。七天内前后同地才作短时推定。虚线椭圆和“范围”表示该阶段提到的多个地区，全国视野下取概略范围中心。其大小用于阅读，不能据此判定任何一处的精确驻地或控制边界。灰标表示当前无法定位，上次记录带日期，仅作参考。紫色为日军主要占领区，红色点纹为敌后根据地。长江战线前后的朱红色为解放区，蓝色为国民党军主要防区，单列据点仅给出位置。分区与节点中可选择前后日期对照。虚线填色为活动区示意，交战箭头不代表实际推进距离或辖界。任职分期中的月初、月末和年界是检索边界。势力标记为选取的驻地或活动区，名称随年代变化。底图采用现代地貌与水系，仅供历史事件定位。</p><p>主时间轴涵盖 1911 至 1951 年。1951 年以西藏和平解放及随后进驻为收束。颜色为分期示意，城市解放、起义与入城分别记日。下方先选时期，再点战役和阶段。战役末尾可返回上层，交替点击战前、战后对比同一幅图。图例中点阵营色块可筛选，北洋与地方军系可点具体名称查分区。高速播放时播报按实际阅读时间停留，回看保留跨过的主要节点。长征时期为密集样段。点选看档案，定位把对象留在地图上，跟随使镜头随目标移动。浏览资料、全国视角和拖图不暂停播放，拖图只解除镜头跟随。图层可以筛选显示、收起部队栏和设置行迹保留时间。资料空档保留名单，播放可跳过无记录日期。</p><p>湘江战役专题涵盖 1934 年 11 月 25 日至 12 月 3 日，含战前部署和战后转移。11 月 27 日至 12 月 1 日为五天战斗。地图以长征时期为试点。同期各地可查看留守、游击、先遣等活动。资料分期的起止日用于检索，跨月记录只反映该阶段的主要活动范围，不能推断人物每天都在图标所示地点。</p>
 <h3>全程与战役</h3><p>总轴下设多个时期，进入后可选战役。战役页下方按阶段推进，返回上层可比较战前、战后。图形表示阶段主要行动，资料未覆盖的地方不推定归属。点“长征时期”或 1934 年 10 月 10 日起点进入长征时间轴，可选自动导览或自行浏览。播放经过时不会自动打断。导览期间可切换势力等图层、收起说明或手动调整镜头。点“湘江战役”进入战役。战役右下角可返回长征。全程按相邻有据节点的间隔和参考路线长度分配行进速度，停留期暂停。不代表掌握个人逐日驻地或精确行军速度。单击部队可看对应时期的建制及主官。虚线圈代表活动区域，圆圈大小不表示实际范围。出发前和改编后也可查看相关记录，部队序列按沿革归类。</p>
 <h3>怎样看攻防</h3><p>各方颜色见当日图例。湘江专题中红色为红军，蓝色为国民党军。尖头表示进攻或行军的方向，短横与齿标表示防守。箭头粗细分为局部行动、师级重点行动和主力行动，综合参战规模与任务主次判断。箭头终点表示方向或目标，不能据此认定占领。重演为当日行动示意，动作先后以战况文字为准。</p>
 <p>姓名后为年龄，仅知生年时标约数。多人时逐步简化标牌，悬停或点击查看完整信息。虚线圈和椭圆表示部队或活动范围的参考位置。境外有坐标时，点边缘箭头可移到当地。档案里的“移到眼前”只移动一次。重开跟随可回到拖图前的目标。每人保留独立姓名，双击标牌将镜头移到该人。相关人物包括筹划者与指挥者，关联本身不能证明本人到场。史料无法定位时在图边显示灰色标牌。会议人物只在有同场记录时临时出现，不会加入定位名单。多选可组合人物与部队，拖图暂停跟随，名单保留。← → 切换日期，空格播放或暂停，Esc 返回。行军连线不代表实测轨迹。</p>
 <h3>地图与图像</h3><p>位置取近似值。参考 <a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames（CC BY 4.0）</a> 地名数据，地名经过选取和校订，位置取近似值。<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">地名许可</a>。地形数据参考 <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Mapzen / Tilezen</a>，含 NOAA、USGS 等来源。<a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">OSM 数据许可</a>。界首等四个渡口按相应江段标注。河道为现代参考，来自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 贡献者（ODbL）</a>，经 Geofabrik 提取。历史行政界及现代行政界均未绘制。</p>
 <p><a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Mapzen Terrain Tiles</a> 高程及 <a href="https://www.naturalearthdata.com/downloads/10m-physical-vectors/" target="_blank" rel="noopener">Natural Earth 陆地和水系</a>。深色图由高程网格按固定视角投影，地形起伏经夸张，路线为示意。肖像为人物资料照，未必摄于事件当年。单字为暂无照片的人物。</p>
 <p>金色实线姓名打开人物档案，青色虚线地名移到地图，蓝色部队链接打开部队资料。历史年表右侧的百科可查看完整条目与出处。</p>
 <details><summary>肖像出处</summary>${Object.entries(images).map(([n,v])=>`<a class="source" href="${esc(v.url)}" target="_blank" rel="noopener">${n} · ${esc(v.credit)}</a>`).join('')}</details>
 <details><summary>地图、字体及图标许可</summary><pre>${esc(db.licenses)}</pre></details>
 <details><summary>本专题与全程资料索引</summary>${sourceList(Object.keys(sources))}</details></div>`)
}
function library(k,initial=''){
 const title={people:'人物名录',units:'部队序列',events:'历史年表',search:'搜索地图'}[k]
 group='全部'
 const groups={people:unique(['全部','革命派','北洋','红军将领','红军干部','中共中央','军事顾问','国民党军','元帅','大将','上将','中将',...db.people.map(p=>p.group).filter(Boolean)]),units:['全部','红军','国民党军'],events:['全部','湘江战役','长征全程','同期各地'],search:[]}[k]
 box(title,`<label class="field">${ic('Search')}<input placeholder="中文、拼音或首字母 · 人物、地点、部队、史事" id="query" autocomplete="off" spellcheck="false"></label>
 <div class="filters">${groups.map(v=>B('filter',v,v)).join('')}</div>
 <div id="results" class="results"></div>`,k)
 $('#query').value=initial;results();if(k==='search'||!touchAtlas())$('#query').focus()
}
function results(){
 const search=atlasQuery($('#query').value),{q,has,score}=search
 $$('.filters button').forEach(b=>b.classList.toggle('picked',b.dataset.v===group))
 const all=mode==='search',blocks=[]
 const addResult=(label,content,weight=0)=>{if(content)blocks.push({html:label?section(label,content):content,weight})}
 const ranked=(label,rows,name,render)=>{
  if(!rows.length)return
  if(q)rows.sort(search.order(name))
  addResult(label,rows.map(render).join(''),q?score(name(rows[0])):0)
 }
 if(all||mode==='people'){
  const matches=people.filter(p=>{
   if(group!=='全部'&&p.group!==group&&p.rank!==group)return false
   if(search.nameHit)return search.personMatches(p)
   return !q||[p.name,p.alias,p.group,p.rank,...p.roles.map(r=>r.title),...engine.periods(p.id).flatMap(r=>[r.unit,r.title,r.place,r.area]),...db.overseas.filter(e=>e.person===p.name).flatMap(e=>[e.country,e.place,e.title])].some(has)
  }).sort(search.order(p=>[p.name,p.alias]))
  addResult('人物 · '+matches.length,matches.length?`<div class="gridPeople">${matches.map(p=>B('person',avatar(p.name)+'<b>'+(p.name==='李达'?'李达（学者）':p.name)+'</b><small>'+esc(fallen(p)?cn(p.death)+' 已故':listedRole(p)||p.group)+'</small>',p.name,'profile')).join('')}</div>`:'',matches.length?score([matches[0].name,matches[0].alias]):0)
 }
 if(all||mode==='units'){
  if(group==='全部'){
   if(!q)addResult('历年势力与部队',forcesIndexHtml(has,all))
   else{
    const forces=[...forceIndex.values()].map(rows=>rows.filter(e=>[e.name,e.parent,e.area,e.title,e.side,e.place].some(has)).sort(search.order(e=>e.name))[0]).filter(Boolean)
    ranked('历年势力与部队',forces,e=>e.name,e=>forceButton(e,true))
   }
  }
 const branchRow=u=>{
   const sub=units.filter(c=>c.parent===u.name).map(branchRow).join('')
   return (((group==='全部'||u.side===group)&&[u.name,...u.leaders].some(has))||sub)?`<div class="branch" style="--depth:${branch(u.name).length-1}">${unitButton(u)}</div>${sub}`:''
  }
  if(group!=='国民党军')for(const [name,rows] of [['四路红军',oldRoutes],['同期各地',regional]])ranked(name,rows.filter(n=>[n,...A[n].terms.flatMap(t=>[t.label,...t.leaders.flat()])].some(has)),n=>n,journeyRow)
  if(q)ranked('湘江战役 · 战时编制',units.filter(u=>(group==='全部'||u.side===group)&&[u.name,...u.leaders].some(has)),u=>u.name,u=>unitButton(u))
  else if(!state.wide||group==='国民党军')addResult('湘江战役 · 战时编制',units.filter(u=>!u.parent).map(branchRow).join(''))
  else if(!all)addResult('',B('battle','从时间轴进入湘江战役，查看战时编制'+ic('ArrowRight'),inBattle()?state.date:'1934-11-27','jump'))
 }
 if(all)ranked('地点',locations.filter(has),n=>n,n=>B('place',ic('MapPin')+esc(n),n,'tag'))
 if(all||mode==='events'){
  if(q&&group==='全部'){
   const periods=[...db.periods.map(p=>[p.title,'period',p.id]),['长征时期','trial',''],['湘江战役','battle',first]]
   ranked('时期与专题',periods.filter(a=>has(a[0])),a=>a[0],a=>B(a[1],esc(a[0])+ic('ChevronRight'),a[2],'row'))
  }
  if((!state.wide||group==='湘江战役'||q)&&!['长征全程','同期各地'].includes(group))addResult('湘江战役 · 逐日战况',days.map(d=>{
   const ev=d.events.map((e,i)=>[e.title,e.text,e.place,e.time,...e.people,...e.units].some(has)?B('event','<small>'+e.time+' · '+e.place+'</small>'+e.title+ic('ChevronRight'),eventId(d,i),'row'):'' ).join('')
   if(!ev&&![d.date,d.text,d.place,d.title].some(has))return ''
   return B('battle',cn(d.date)+'　'+d.title,d.date,'eventdate')+ev
  }).join(''))
  if(group==='全部')ranked('战役推演',db.operations.filter(b=>[b.title,b.start,b.intro,...b.phases.flatMap(p=>[p.title,p.text])].some(has)),b=>b.title,b=>B('operation','<small>'+cn(b.start)+'</small>'+b.title,b.id,'row'))
  if(group==='全部')ranked('近代史 · 逐年选录',db.milestones.filter(e=>[e.title,e.place,e.city?.name,e.city?.now,e.city?.title,e.date,...e.people].some(has)),e=>e.title,e=>B('historic','<small>'+cn(e.date)+' · '+e.place+'</small>'+esc(e.title),e.id,'row'))
  if(['全部','同期各地'].includes(group))ranked('同期各地',db.activities.filter(e=>[e.start,e.unit,e.area,e.place,e.title,e.text,...e.present].some(has)).sort((a,b)=>a.start.localeCompare(b.start)),e=>e.title,activityRow)
  if(['全部','长征全程'].includes(group))ranked('长征全程 · 史事',long.map((e,i)=>({e,i})).filter(({e})=>[e.title,e.name,e.area,e.unit,e.date,...Object.keys(e.present)].some(has)),({e})=>[e.name,e.title],({e,i})=>B('march','<small>'+cn(e.date)+' · '+e.place+'</small>'+longTitle(e)+ic('ChevronRight'),i,'row'))
 }
 const html=blocks.sort((a,b)=>b.weight-a.weight).map(b=>b.html).join('')
 $('#results').innerHTML=html||'<p class="note">没有匹配的记录，试试其他关键词。</p>';$('#results').scrollTop=0
}
function layers(){
 const opts=$('#options')
 const sw=(k,label,enabled)=>B('toggle',label+ic(enabled?'Eye':'EyeOff'),k,'switch '+(enabled?'':'muted'))
 opts.innerHTML=`<div class="between"><strong>显示图层</strong>${B('close',ic('X'),'','close','关闭')}</div>
 ${guided?B('stopGuide','退出长征导览','','switch'):canGuide()?B('startGuide','长征路线导览','','switch'):''}${state.wide?sw('concurrent','同期各地活动',state.concurrent):'<div class="note">编制层级 · 点击部队可逐层查看</div><div class="levels">'+['自动',...levels].map((s,i)=>B('level',s,i-1,state.level===i-1?'picked':'')).join('')+'</div>'+sw('allied','红军',state.allied)+sw('enemy','国民党军',state.enemy)+sw('tracks','部队行动方向',state.tracks)}
 ${state.wide?sw('legend','时期图例',state.legend)+sw('only','只看所选',state.only)+sw('context','史事标记',state.context)+sw('zones','势力活动区、交战与互动',state.zones)+sw('interactions','同场人物',state.interactions)+sw('recent','近期史事',state.recent)+sw('ghosts','显示上次记录日期',state.ghosts)+sw('skip','播放跳过资料空档',state.skip)+timeTools()+'<div class="trails"><b>区域取景时长</b><div>'+[30,90,180].map(n=>B('areaDays',n+' 天',n,n===areaDays?'picked':'')).join('')+'</div></div>':''}
 ${sw('labels','地名与人物',state.labels)}${sw('future','显示后续经历与路线',state.future)}
 ${state.wide?'':B('units',ic('Flag')+' 单独选择或隐藏部队','','jump')}
 ${B('openKeys','播放快捷键','','switch')}${B('reset','重置图层','','link')}`
 opts.hidden=false
}
function calendar(){
 box('选择日期',`<div class="results"><p>1911 至 1951 年 · 选择任意日期，也可按历史阶段切换。</p><input type="date" min="${db.range.historyStart}" max="${db.range.historyEnd}" value="${state.date}" id="datePick">${B('apply','前往日期','','primary')}<div class="part">${state.wide?(isExtended()?eraTicks:wideTicks).map(([d,t])=>jump(d,t)).join(''):days.map(d=>jump(d.date,d.title)).join('')}</div></div>`)
}
const bands=[
 [0,1,'西进部署'],[2,2,'抢占渡口'],[3,5,'新圩阻击'],[4,6,'脚山铺、光华铺阻击'],[6,6,'主力抢渡'],[7,8,'战后转移']
]
const wideTicks=[['1934-10-10','瑞金出发'],['1934-11-27','湘江战役','1934-12-01'],['1935-01-15','遵义会议','1935-01-17'],['1935-03-21','四渡赤水','1935-03-22'],['1935-06-26','两河口会议'],['1935-10-19','抵达吴起','1935-10-21'],['1936-03-30','盘县会议'],['1936-07-01','甘孜会师','1936-07-02'],['1936-10-22','将台堡会师']]
function timeline(){
 const [s,e]=span(),d=delta(s,state.date),max=Math.max(1,delta(s,e)),bar=$('#range'),b=activeOp(),root=state.wide&&state.history&&!periodId&&!b
 bar.max=max;bar.value=d;bar.setAttribute('aria-valuetext',cn(state.date))
 $('#timeline').style.setProperty('--progress',Math.min(max,d+state.phase)/max*100+'%')
 $('#date').innerHTML=cn(state.date)+ic('ChevronDown')
 $('#scope').textContent=chapterName()
 $('#scope').title='查看所有时期与战役'
 $('#speed').textContent=(guided?guided.rate:state.speed)+'× ▾'
 $('#speed').title=guided?'调节各路红军的同步行进速度':'选择播放速度'
 $('#play').innerHTML=ic(state.playing?'Pause':'Play');$('#play').setAttribute('aria-label',state.playing?'暂停':'播放')
 $('#timeline').classList.toggle('playing',state.playing)
 const dest=touchAtlas()&&!root?'返回上层':root?'战争时期':!state.wide||b?.march?'返回长征':b?'返回'+activePeriod().title:!state.history?'返回内战时期':'返回全程'
 $('#expand').innerHTML=ic(root?'CalendarRange':'ArrowLeft')+'<span>'+dest+'</span>'
 $('#expand').title=dest
 $('#endPrompt').hidden=state.date!==e||(!b&&state.wide)||head().type!=='day'
 if(!$('#endPrompt').hidden)setMarkup($('#endPrompt'),B(b?'afterBattle':'continue',b?'看战后态势':'接着看长征')+B(b?'operation':'restart','重看战役',b?.id||''))
 $('#timeline').classList.toggle('wide',state.wide)
 $('#timeline').classList.toggle('era',isExtended());$('#timeline').classList.toggle('inPeriod',!root);$('#timeline').classList.toggle('inOp',!!b)
 const identity=[state.wide,state.history,periodId,opId].join('/')
 if(marksKey!==identity){
  marksKey=identity
  const marks=chapterMarks()
  $('#ticksText').innerHTML=marks.map(([v,t,a,k,end])=>`<button data-a="${a}" data-v="${esc(k)}" data-start="${v}" data-end="${end}" title="${cn(v)}${end===v?'':' — '+cn(end)} · ${esc(t)}">${esc(t)}</button>`).join('')
  $('#ticks').innerHTML=marks.map(([v])=>`<b style="left:${delta(s,v)/max*100}%"></b>`).join('')
  $('#bands').innerHTML=state.wide?'<span>'+cn(s)+'</span><span>'+cn(e)+'</span>':bands.map(([a,b,t],i)=>`<button style="left:${Math.max(0,(a-.4)*12.5)}%;right:${Math.max(0,(8-b-.4)*12.5)}%;bottom:${i===3?25:0}px" data-a="tick" data-v="${days[a].date}">${t}</button>`).join('')
  $('#ticksText').scrollLeft=0
  alignPeriods()
 }
 $$('#bands button').forEach((b,i)=>b.classList.toggle('current',d>=bands[i][0]&&d<=bands[i][1]))
 const row=$('#ticksText')
 $$('#ticksText button').forEach(btn=>{
  const on=state.date>=btn.dataset.start&&state.date<=btn.dataset.end
  if(!row.classList.contains("dated")&&on&&!btn.classList.contains('current')&&(btn.offsetLeft<row.scrollLeft||btn.offsetLeft+btn.offsetWidth>row.scrollLeft+row.clientWidth))row.scrollLeft=Math.max(0,btn.offsetLeft-row.clientWidth*.33)
  btn.classList.toggle('current',on);btn.setAttribute('aria-current',String(on))
 })
}
function hideRates(){$('#rates').hidden=true;$('#speed').setAttribute('aria-expanded','false')}
function rates(){
 const r=$('#rates')
 if(!r.hidden){hideRates();return}
 const list=guided?guideRates:keyRates,current=guided?guided.rate:state.speed
 r.classList.toggle('guideRates',!!guided)
 r.innerHTML=(guided?'<b>导览速度</b>':'')+list.map(v=>B('rate',v+'×',v,v===current?'picked':'')).join('')+B('openKeys','快捷键','','settings35')
 r.hidden=false;$('#speed').setAttribute('aria-expanded','true')
}
function refresh(keep=false){renderPanel(keep);timeline();redrawControls();if(guided)syncGuide();queue()}
let lastFrame=0
function pause(){if(state.playing)cancelAnimationFrame(replayId);cancelAnimationFrame(timer);state.playing=false;clearTimeout(newsTimer);lastFrame=0;timeline()}
function schedule(){
 cancelAnimationFrame(timer)
 if(!state.playing)return
 timer=requestAnimationFrame(playFrame)
}
function playFrame(t){
 if(!state.playing)return
 const dt=lastFrame?Math.min(.18,(t-lastFrame)/1000):0;lastFrame=t
 const [start,end]=span()
 if(guideBlocked()){schedule();return}
 if(guided&&state.date===end){pause();finishGuide(false);return}
 state.phase=guided?advanceGuide(dt):state.phase+dt*state.speed/(activeOp()?2.8:state.wide?(selectedPeople().some(n=>episodeKind(n)==='乘机')?4.2:.65):4.6)
 if(state.phase>=1){
  const num=Math.min(Math.floor(state.phase),delta(state.date,end))
  const target=add(state.date,num)
  state.phase=target===end?0:state.phase-num
  changeDate(advanceDate(target),true)
  if(!state.playing)return
  if(state.date===end&&!guided){state.phase=0;pause();if(!state.wide)replay();return}
 }else if(guided&&guided.days.length>1)guideAt()
 if(!guided||regionalFollow())smoothFollow(dt)
 $('#timeline').style.setProperty('--progress',(delta(start,state.date)+state.phase)/delta(start,end)*100+'%')
 if(!state.wide)animProgress=reduced()?1:Math.min(1,state.phase/.73)
 paintFrame()
 schedule()
}
function changeDate(d,playing=false){
 const oldDate=state.date;state.lastJump=""
 if(guided&&!onTrial(d))finishGuide()
 else if(!guided&&!$('#guide').hidden)hideGuide()
 let [s,e]=span();state.date=d<s?s:d>e?e:d
 if(!playing){state.phase=0;cancelCamera()}
 updateNews(oldDate,state.date,playing)
 const b=activeOp();if(b&&(!playing||phaseOf(b).date>oldDate)){
  runOp()
  if(playing&&state.phaseFocus&&!state.follow&&!heldArea&&state.lens==='area')framePhase(b)
 }
 if(state.wide&&liveGroup&&groupNow(liveGroup)?.covered){watch=groupKeys(liveGroup);if(!watch.includes(state.cameraKey))state.cameraKey=''}
 if(['event','march','tactic'].includes(head().type)&&!(guided&&head().type==='march'&&playing)){
  const prior=state.stack.at(-2)
  if(head().type==='march'&&prior?.type==='route'){
   state.stack.pop();state.unit=state.person=''
  }else initCard()
  if(!state.wide&&state.follow&&!watch.length)fitMap(false,playing)
 }
 if(head().type==='day')head().title=state.wide?(state.history?'近代史全程':'长征时期'):'湘江战役'
 if(guided)guideAt(!playing)
 refresh(playing&&head().type!=='day')
 if(state.follow&&!playing)locate(false)
 if(heldArea&&!playing)futureFrame(false)
 else if(activeOp()&&state.phaseFocus&&!playing&&state.lens==='area'&&!state.follow)framePhase(activeOp())
 else if(!playing&&!state.follow&&state.lens!=='all'&&head().type==='day'&&!watch.length&&onTrial(oldDate)!==onTrial(state.date))fitMap()
 if(!state.wide&&!playing){animProgress=reduced()?1:0;paintFrame();replay()}
}
function setScope(wide,d=state.date){
 pause();dismiss();cancelCamera();state.wide=wide;state.date=d;state.phase=0;state.fold=false;state.follow=!wide;state.only=false;liveGroup=''
 if(!wide&&!inBattle())state.date='1934-11-30'
 state.hidden.clear();state.enemy=state.allied=true;state.level=-1;watch=[]
 initCard();refresh();fitMap()
}
function step(dir){pause();changeDate(add(state.date,dir))}
function visitDate(date){
 dismiss()
 if(parentView?.guide&&(date<span()[0]||date>span()[1]))leaveGuideVisit(true)
 if(!state.wide&&(date<first||date>last)){
  if(['person','place'].includes(head().type)){
   state.wide=true;state.date=date;fitMap(true)
  }else returnToMarch(false)
 }
 if(state.wide&&(date<span()[0]||date>span()[1])){
  if(guided){pause();finishGuide()}
  periodId=opId='';returnOp=null;state.history=true;state.lens='all';heldArea=false;fitMap(true)
 }
 changeDate(date)
}
function switchFollow(){
 state.lastJump='';heldArea=false
 if(state.follow){stopFollowing();return}
 if(guided&&!watch.length&&!detailKey()){openWatch();return}
 if(!watch.length&&detailKey())watch=[detailKey()]
 resetComposition();cancelCamera();if(!watch.includes(state.cameraKey))state.cameraKey=watch.length===1&&!liveGroup?watch[0]:''
 state.follow=true
 if(state.wide)state.lens='area'
 refresh(true)
 if(cameraGoal().length)locate(true)
}
function eye(n){
 if(state.hidden.has(n)||!onMap(U[n])){
  for(const v of branch(n))state.hidden.delete(v)
  state[red(U[n])?'allied':'enemy']=true
 }else state.hidden.add(n)
 if(mode==='units'&&modal.open)results()
 refresh(true)
}
function click(a,v){
 if(guideControl(a,v))return
 if(['at','go','historic','episode','tick','restart','continue','evidence','histGo','epoch','trial','adjacent','covered','activity','dispatchJump'].includes(a)||!guided&&['calendar','battle'].includes(a))pause()
 if(!['layers','level','toggle','reset','trails'].includes(a))$('#options').hidden=true
 if(!['speed','rate'].includes(a))hideRates()
 switch(a){
  case 'openKeys':keyCapture='';openKeys();break
  case 'keyDays':jumpDays=+v;keyCapture='';rememberKeys();openKeys('已保存');break
  case 'editKey':keyCapture=v;openKeys('按 Esc 取消本次修改');break
  case 'defaultKeys':mapKeys={...mapKeyDefaults};jumpDays=7;keyCapture='';rememberKeys();openKeys('已恢复默认设置');break
  case 'areaDays':areaDays=+v;if(heldArea)futureFrame();layers();lensBar();break
  case 'cities':if(!guided)pause();cityList();break
  case 'correction':reportIssue(head().key||'地图',state.date);break
  case 'book':openBook(v);break
  case 'period':switchChapter('period',v);break
  case 'operation':switchChapter('operation',v);runOp();break
  case 'phase':pause();heldArea=false;initCard();state.fold=false;changeDate(v);if(!state.phaseFocus)framePhase(activeOp());break
  case 'opFrame':manual();state.lens='area';fitPoints(opPoints(activeOp()),true,11.8);lensBar();break
  case 'afterBattle':upChapter(true);break
  case 'allYears':switchChapter('all');break
  case 'compareDay':pause();initCard();changeDate(v);break
  case 'maneuverInfo':phaseDetails(+v);break
  case 'battlePlace':manual();focusTransition(opCoord(v),Math.max(8.1,map.getZoom()));break
  case 'side':navigate('coalition',v,sideTitle(v));break
  case 'district':navigate('district',v,frontNames[v]);break
  case 'frontPiece':{
   const k=engine.resolve(v).frontKey
   navigate('district',k,frontNames[k]);head().sector=v;renderPanel();break
  }
  case 'districtView':inspectFront(v);break
  case 'regionalGroup':navigate('regionalGroup',v,regionTitle(v));break
  case 'key':box('作战标记','<div class="results"><p>实心箭头为进攻，空心为机动，断线为撤退，带齿横线为防御。粗细表示行动主次，不能换算为兵力。点部队标签读本阶段的战况和出处。</p></div>');break
  case 'showFront':visitFront(v);break
  case 'holdInfo':holdInfo(v);break
  case 'seeHold':dismiss();manual();state.lens='area';focusTransition(engine.resolve(v).coord,7.35);redrawControls();break
  case 'landLayer':if(!state.powers){state.powers=true;state.muted.clear()}if(!state.zones){state.zones=true;skippedLayers.clear()}else if(skippedLayers.has(v))skippedLayers.delete(v);else skippedLayers.add(v);powersPanel();refresh(true);break
  case 'territory':navigate('territory',v,engine.resolve(v).label);break
  case 'landChoice':dismiss();if(overlapKey[+v])inspectHit(overlapKey[+v]);break
  case 'landFocus':{
   const t=engine.resolve(v)
   dismiss();manual();state.lens='area';state.powers=state.zones=true;state.muted.delete(t.side);skippedLayers.delete(t.kind)
   if(!active(t))visitDate(t.start)
   fitPoints(t.points,true);redrawControls();queue();break
  }
  case 'compare':dismiss();watch=unique([...v.split(',').map(k=>'f:'+k),...watch]);liveGroup='';initCard();refresh();break
  case 'recap':if(!guided)pause();showBriefs();break
  case 'dispatchJump':dismiss();visitDate(v);break
  case 'briefFold':briefSmall=!briefSmall;redrawControls();queue();break
  case 'applyCamera':setWatch(true);break
  case 'edgeList':edgeList();break
  case 'encounter':showEncounter(+v.split('@')[0]);break
  case 'eventType':eventFilter=v;refresh(true);break
  case 'overview':initCard();state.fold=false;refresh();break
  case 'lens':setLens(v);break
  case 'epochs':openEpochs();break
  case 'epoch':switchChapter('all','',v);break
  case 'powers':powersPanel();break
  case 'powerIndex':box('历年势力与部队','<div class="results">'+forcesIndexHtml(()=>true)+'</div>');break
  case 'powerFilter':if(v==='all'){skippedLayers.clear();state.zones=true}if(v==='all'||v==='none'){state.powers=v==='all';state.muted=v==='none'?new Set(Object.keys(palette)):new Set()}else{
    if(!state.powers)state.muted=new Set(Object.keys(palette));state.powers=true
    if(state.muted.has(v))state.muted.delete(v);else state.muted.add(v)
   }powersPanel();refresh(true);break
  case 'force':navigate('force',v);break
  case 'bring':bringTo(v);break
  case 'overseas':bringTo('p:'+v);break
  case 'legend':state.legend=!state.legend;redrawControls();queue();break
  case 'trails':state.trailDays=Number(v);layers();queue();break
  case 'objectFollow':followObject(v);break
  case 'locate':locateObject();break
  case 'restoreAll':state.only=false;state.concurrent=true;state.context=true;refresh(true);break
  case 'historic':case 'episode':historyJump(v);break
  case 'stopWatch':resetWatch();break
  case 'pickFilter':pickFilter(v);break
  case 'pickGroup':draftGroup=v;draft=groupKeys(v);paintWatch(true);break
  case 'covered':dismiss();visitDate(db.groups.find(g=>g.id===v).terms[0].start);openWatch();pickFilter(v);break
  case 'located':onlyLocated=!onlyLocated;paintWatch(true);break
  case 'historyDraft':browseHistory(personKeys(draft));break
  case 'historyList':browseHistory(selectedPeople());break
  case 'historyOne':browseHistory([v]);break
  case 'histGo':openHistoricDay(v);break
  case 'activity':{
   const e=engine.resolve(v)
   if(!state.wide)returnToMarch(false)
   if(e.start<span()[0]||e.start>span()[1])switchChapter("trial","",e.start)
   navigate('route',e.unit)
   if(!active(e))changeDate(e.start)
   state.fold=false;refresh();break
  }
  case 'concurrent':state.concurrent=!state.concurrent;refresh();break
  case 'missing':missingDetails();break
  case 'evidence':jumpEvidence(v);break
  case 'multi':openWatch();break
  case 'watch':draftGroup='';draft=draft.includes(v)?draft.filter(n=>n!==v):[v,...draft];paintWatch(true);break
  case 'clearWatch':draftGroup='';draft=[];pickFilter('all');break
  case 'searchEverywhere':filterKey='all';onlyLocated=false;paintWatch(true);break
  case 'applyWatch':setWatch();break
  case 'tactic':navigate('tactic',v);break
  case 'tactics':box('当日攻防与行军','<div class="results"><p class="note">尖头表示前进方向，带齿横线表示防守。粗细表示参战部队规模和主次，不对应精确人数。红色为红军，蓝色为国民党军。</p>'+tacticList().map((t,i)=>B('tactic',t.unit+' · '+t.kind+'　'+t.label,i,'row')).join('')+'</div>');break
  case 'future':head().future=!head().future;renderPanel(true);break
  case 'replay':replay();break
  case 'closeTab':closeTab(+v);break
  case 'parent':chapterIndex();break
  case 'continue':returnToMarch(true);break
  case 'restart':enterBattle(first);break
  case 'home':initCard();state.fold=false;refresh();break
  case 'menu':box('导航',`<div class="results">${['行迹地图','部队序列','人物名录','历史年表','百科','史料说明'].map((t,i)=>B(['home','units','people','events','book','about'][i],t,'','row')).join('')}</div>`);break
  case 'search':case 'units':case 'people':case 'events':library(a);break
  case 'about':about();break
  case 'filter':group=v;results();break
  case 'refs':showSources(v);break
  case 'close':dismiss();break
  case 'pop':popCard(+v);break
  case 'at':visitDate(v);break
  case 'who':$('#sheet .who')?.parentElement.scrollIntoView({block:'start'});break
  case 'adjacent':{
   const e=getEvent(v)
   state.date=e.date
   Object.assign(head(),{key:v,title:e.title})
   refresh();if(state.follow)locate(false);replay()
   break
  }
  case 'collapse':case 'open':state.fold=a==='collapse';renderPanel();if(small()||guided)size();queue();break
  case 'unit':case 'person':case 'place':case 'event':case 'march':case 'route':navigate(a,v);break
  case 'stackunit':box('同一区域的部队','<div class="results">'+v.split(',').map(n=>unitButton(U[n])).join('')+'</div>');break
  case 'eye':eye(v);break
  case 'light':case 'dark':state.dark=a==='dark';theme();redrawControls();queue();break
  case 'level':state.level=+v;layers();redrawControls();queue();break
  case 'reset':areaDays=90;skippedLayers.clear();eventFilter='全部';state.hidden.clear();Object.assign(state,{level:-1,enemy:true,allied:true,tracks:true,labels:true,future:false,concurrent:true,only:false,legend:true,context:true,trailDays:-1,skip:false,zones:true,interactions:true,recent:true,ghosts:true,powers:true,muted:new Set()});layers();refresh();break
  case 'toggle':if(v==='only'&&!activeWatch().length){notice('先选择需要保留的人物或部队');break}state[v]=!state[v];layers();refresh(true);break
  case 'layers':if($('#options').hidden)layers();else dismiss();break
  case 'plus':case 'minus':{
   heldArea=false;state.phaseFocus=false
   const tracking=regionalFollow()
   if(tracking){composeView();retainView()}
   map.setZoom(map.getZoom()+(a==='plus'?.68:-.68))
   if(tracking){
    state.followView={...state.followView,zoom:map.getZoom()}
    endComposition();restoreTracking()
   }else if(state.follow&&head().type!=='day')locate()
   break
  }
  case 'follow':switchFollow();break
  case 'range':upChapter(!parentView?.guide&&state.date===span()[1]);break
  case 'go':visitDate(v);break
  case 'battle':enterBattle(v);replay();break
  case 'tick':eventFilter='全部';if(!state.follow&&!watch.length){initCard();state.fold=false}changeDate(v);break
  case 'calendar':calendar();break
  case 'apply':{pause();let date=$('#datePick').value;if(!date||date<db.range.historyStart||date>db.range.historyEnd){$('#datePick').reportValidity();return}


   visitDate(date);break}
  case 'speed':rates();break
  case 'rate':state.speed=+v;hideRates();timeline();break
  case 'play':if(state.playing){pause();break}
   if(state.date>=span()[1]&&!guided)changeDate(span()[0])
   state.playing=true;startDispatch();lastFrame=0;timeline();cancelAnimationFrame(replayId);schedule();break
 }
}
let singlePin=0
document.addEventListener('dblclick',e=>{
 const btn=e.target.closest('#pins .watchPin[data-key]')
 if(btn){e.preventDefault();clearTimeout(singlePin);bringTo(btn.dataset.key,true)}
})
document.addEventListener('click',e=>{
 if(!e.target.closest('#speed,#rates'))hideRates()
 const btn=e.target.closest('#pins .watchPin[data-key]')
 if(btn&&e.detail>0&&btn.dataset.a!=='overseas'){
  clearTimeout(singlePin)
  if(e.detail===1)singlePin=setTimeout(()=>click(btn.dataset.a,btn.dataset.v),275)
  return
 }
 const b=e.target.closest('[data-a]');if(b){fromDetail=!!b.closest('#sheet .content');try{click(b.dataset.a,b.dataset.v)}finally{fromDetail=false}return}
 if(e.target===modal)dismiss()
 if(!e.target.closest('#options'))$('#options').hidden=true
})
document.addEventListener('input',e=>{if(e.target.id==='watchQ')paintWatch(true);if(e.target.id==='query')results();if(e.target.id==='range'){let n=+e.target.value;pause();changeDate(add(span()[0],n))}})
document.addEventListener('keydown',e=>{
 if($('#library').open||$('#correctionBox')?.open)return
 if(modal.open&&mode==='keySettings'){handleMapKey(e);return}
 if(!modal.open&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();library('search');return}
 if(modal.open){if(e.key==='Enter'&&e.target.id==='query'){e.preventDefault();$('#results [data-a]')?.click()}return}
 if(e.key==='Escape'){
  if(!$('#rates').hidden){hideRates();return}
  if(!$('#options').hidden)dismiss()
  else if(guided&&state.stack.length>1)popCard(state.stack.length-2)
  else if(!$('#guide').hidden)click(guided?(guided.compact?'stopGuide':'foldGuide'):'passGuide')
  else if(state.fold)click('open')
  else if(state.stack.length>1)popCard(state.stack.length-2)
  else click('collapse')
 }
 handleMapKey(e)
})
function size(){
 alignPeriods()
 map.invalidateSize({pan:false})
 const {x:w,y:h}=map.getSize();map.setMinZoom(Math.max(Math.log2(w/8192),Math.log2(h/3328))+5)
 if(guided)syncGuide()
 if(guideCameraActive()){guided.lastFit=null;guideFocus()}
 else if(regionalFollow()&&map.getZoom()){
  if(!composing&&!changingZoom&&!restoreTracking()&&cameraGoal().length){
   const c=L.bounds(cameraGoal().map(point)).getCenter(),pos=map.containerPointToLatLng(c)
   centerOn([pos.lng,pos.lat],map.getZoom())
  }
 }
 else if(guided&&state.lens!=='all'){/* preserve the manual guide framing */}
 else if(map.getZoom()&&state.lastJump&&watchSpot(state.lastJump).coord)centerOn(watchSpot(state.lastJump).coord,map.getZoom())
 else if(map.getZoom()&&heldArea)futureFrame(false)
 else if(activeOp()&&state.lens!=='all'){if(state.phaseFocus)framePhase(activeOp());else fitPoints(opPoints(activeOp()),false,11.8)}
 else if(!map.getZoom()||state.wide&&state.lens==='all'||head().type==='day'&&!watch.length)fitMap()
 renderPanel(true);queue()
}
let heldControl=false
document.addEventListener('pointerdown',e=>{
 if(state.playing&&e.target.closest('#sheet,#pins,#legend,#focus,#rail,#toptools,header')){
  heldControl=true;cancelAnimationFrame(timer)
 }
},true)
function releaseControls(){
 if(!heldControl)return
 heldControl=false;lastFrame=0
 if(state.playing)schedule()
}
window.addEventListener('pointerup',releaseControls,true)
window.addEventListener('pointercancel',releaseControls,true)
window.addEventListener('blur',releaseControls)
initCard();theme();refresh();size();fitMap()
$('#play').title='播放 / 暂停（'+keyName(mapKeys.play)+'）'
window.addEventListener('resize',size)

// Map-first small screen controls. Reuse the desktop actions to keep the same history.
;(()=>{
 const body=document.body,opts=$('#options'),ticks=$('#ticksText')
 let former=null
 function layout(){
  const next=touchAtlas()?(innerHeight>=innerWidth?'portrait':'landscape'):'desktop'
  if(next===former)return
  if(former==='desktop'||!former)touchDayOpen=false
  if(next!=='desktop')body.dataset.mapLayout=next
  else delete body.dataset.mapLayout
  if(head().type==='day')state.fold=next!=='desktop'&&!touchDayOpen
  if(next==='desktop'||former==='desktop'||!former)state.legend=next==='desktop'
  former=next
  if(next==='desktop')opts.querySelector('.touchThemes')?.remove()
  renderPanel(true);size();redrawControls();alignPeriods();queue()
 }
 // Native date and search fields keep enough room above the software keyboard.
 function keyboardHeight(){
  const viewport=window.visualViewport
  if(!viewport||!touchAtlas())return
  const covered=Math.max(0,innerHeight-viewport.height-viewport.offsetTop)
  body.style.setProperty('--touch-height',viewport.height+'px')
  body.style.setProperty('--keyboard-bottom',covered+'px')
 }
 function tools(){
  if(!touchAtlas()||opts.hidden||opts.querySelector('.touchThemes'))return
  opts.querySelector('.between')?.insertAdjacentHTML('afterend','<div class="touchThemes">'+B('light','经典地图','',state.dark?'':'picked')+B('dark','深色地形','',state.dark?'picked':'')+'</div>')
 }
 document.addEventListener('click',e=>{
  if(!touchAtlas())return
  const a=e.target.closest('[data-a]')?.dataset.a
  if(['open','home','overview'].includes(a))touchDayOpen=true
  if(['historic','dispatchJump','episode'].includes(a)){touchDayOpen=true;state.fold=false}
  if(['collapse','period','trial','operation','allYears','battle','range','startGuide','go','apply','person','force','territory','unit','route'].includes(a))touchDayOpen=false
 },true)
 new MutationObserver(tools).observe(opts,{attributes:true,attributeFilter:['hidden'],childList:true})
 // The chapter row scrolls horizontally without changing positions of time ticks.
 let visibleKey='',dragging=false
 ticks.addEventListener('pointerdown',()=>{dragging=true})
 for(const ev of ['pointerup','pointercancel'])window.addEventListener(ev,()=>{dragging=false})
 new MutationObserver(()=>{
  if(!touchAtlas()||dragging)return
  const current=ticks.querySelector('.current[data-a=trial]')||ticks.querySelector('.current')
  if(!current)return
  const key=current.dataset.a+' '+current.dataset.start
  if(key===visibleKey)return
  visibleKey=key
  if(current.offsetLeft<ticks.scrollLeft||current.offsetLeft+current.offsetWidth>ticks.scrollLeft+ticks.clientWidth)
   ticks.scrollLeft=Math.max(0,current.offsetLeft-(ticks.clientWidth-current.offsetWidth)/2)
 }).observe(ticks,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-current']})
 window.visualViewport?.addEventListener('resize',keyboardHeight)
 window.addEventListener('resize',layout)
 if(touchAtlas()){layout();keyboardHeight()}else former='desktop'
})()

})();