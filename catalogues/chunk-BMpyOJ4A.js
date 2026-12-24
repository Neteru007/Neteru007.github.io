import{Ar as vg,Bn as kD,Br as zI,C as Du,Ct as Rp,Dt as Se$1,E as Et,Et as SI,Fn as ih,Gn as lD,H as J,Ir as xI,Jt as XP,Kt as Wm,L as Hn,Ln as jc,Lr as xp,Mn as iI,Mr as wl,N as Gh,Nn as ie,Nr as wr,O as FI,Pr as x$1,Pt as Up,Qt as ZI,Rt as Vn,S as Dl,Tn as ft$1,Tr as tn$1,U as JI,Un as kp,Ut as WI,V as Iu,W as JP,Xn as lg,Xt as YI,_ as Cp,ar as og,at as Mr,br as sg,cn as av,dn as bp,dr as pe,dt as Oi$1,en as Zp,et as M,f as Bc,ft as Op,g as Cm,gn as ci$1,gr as rh,gt as Pe,h as Ce$1,ht as Pc,i as $p,in as aF,ir as oF,j as GI,k as Fc,kt as T,lt as Nv,m as CI,mn as cI,mr as rI,n as $a$1,nn as _p,r as $e$1,rr as nh,s as AI,st as NI,u as Ap,un as bh,w as Eg,wr as th,wt as Ru,x as Di$1,xt as Qp,yr as sF,yt as Ql,z as ID,zr as z,zt as Vp}from"./chunk-D-EVqgHc.js";import"./chunk-Bw6HFECK.js";import"./main-3ULEZGQN.js";import{C as l,D as pe$1,O as ps,R as zi$1,a as Gt,b as fe$1,c as Kt,j as st,l as Ns,m as Yt$1,r as Et$1,t as A,u as P,w as me}from"./chunk-CIz9poH2.js";import{g as en$1,h as ce,s as O,y as on}from"./chunk-C46E8ifu.js";import{a as _e$1,c as ht,d as rt,f as we$1,i as Se$2,l as ie$1,n as Ji,p as xt,r as Ne,s as er,u as ot}from"./chunk-CIF8grwE.js";import{a as xn,n as Nt,o as yn,t as Gt$1}from"./chunk-Cyy8CC3x.js";import{_ as ga$1,b as ma$1,c as Qn,d as Zi$1,f as _n,g as fa$1,h as ci$2,i as Kr,m as ca$1,n as Ie$1,o as Oa$1,p as at,r as Ki$1,s as Pe$1,t as $e$2,v as ii$1,x as qn,y as lr}from"./chunk-DG2kByp1.js";import{a as Ue$1,i as St,n as Ke$1,r as Qe$1,t as At}from"./chunk-qqF009Wt.js";import{c as r1,i as a1,n as P2,o as d2}from"./chunk-DOGFnY2M.js";var za=new x$1(`MAT_CARD_CONFIG`);var be=(()=>{class a{appearance;constructor(){let t=T(za,{optional:!0});this.appearance=t?.appearance||`raised`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){return rI({type:a,selectors:[[`mat-card`]],hostAttrs:[1,`mat-mdc-card`,`mdc-card`],hostVars:8,hostBindings:function(i,r){i&2&&Zp(`mat-mdc-card-outlined`,r.appearance===`outlined`)(`mdc-card--outlined`,r.appearance===`outlined`)(`mat-mdc-card-filled`,r.appearance===`filled`)(`mdc-card--filled`,r.appearance===`filled`)},inputs:{appearance:`appearance`},exportAs:[`matCard`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,r){i&1&&(GI(),zI(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})})()}return a})();var he=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵdir=cI({type:a,selectors:[[`mat-card-content`]],hostAttrs:[1,`mat-mdc-card-content`]})}return a})();var ge=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=iI({type:a});static ɵinj=Ql({imports:[Ns]})}return a})();var Va=new x$1(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var fe=(()=>{class a{_elementRef=T(Mr);_ngZone=T(Se$1);_changeDetectorRef=T(oF);_renderer=T($a$1);_cleanupTransitionEnd;constructor(){let t=Gt(),e=T(Va,{optional:!0});this._isNoopAnimation=t===`di-disabled`,t===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),e&&(e.color&&(this.color=this._defaultColor=e.color),this.mode=e.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;_defaultColor=`primary`;get value(){return this._value}set value(t){this._value=sa(t||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(t){this._bufferValue=sa(t||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new $e$1;get mode(){return this._mode}set mode(t){this._mode=t,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=t=>{this.animationEnd.observers.length===0||!t.target||!t.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){function t(e,i){e&1&&kp(0,`div`,2)}return rI({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(i,r){i&2&&(Ap(`aria-valuenow`,r._isIndeterminate()?null:r.value)(`mode`,r.mode),lD(`mat-`+r.color),Zp(`_mat-animation-noopable`,r._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!r._isNoopAnimation)(`mdc-linear-progress--indeterminate`,r._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,aF],bufferValue:[2,`bufferValue`,`bufferValue`,aF],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(i,r){i&1&&(Fc(0,`div`,0),kp(1,`div`,1),CI(2,t,1,0,`div`,2),jc(),Fc(3,`div`,3),kp(4,`span`,4),jc(),Fc(5,`div`,5),kp(6,`span`,4),jc()),i&2&&(Nv(),Qp(`flex-basis`,r._getBufferBarFlexBasis()),Nv(),NI(r.mode===`buffer`?2:-1),Nv(),Qp(`transform`,r._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --%NS%mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --%NS%mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--%NS%mat-progress-bar-track-height, 4px), var(--%NS%mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--%NS%mat-progress-bar-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--%NS%mat-progress-bar-track-height, 4px);
  border-radius: var(--%NS%mat-progress-bar-track-shape, var(--%NS%mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant)) calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--%NS%mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2})})()}return a})();function sa(a,n=0,t=100){return Math.max(n,Math.min(t,a))}var _e=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=iI({type:a});static ɵinj=Ql({imports:[Ns]})}return a})();var Ha=new x$1(`MatTabContent`);var qe=(()=>{class a{template=T(wr);static ɵfac=function(e){return new(e||a)};static ɵdir=cI({type:a,selectors:[[``,`matTabContent`,``]],features:[kD([{provide:Ha,useExisting:a}])]})}return a})();var ja=new x$1(`MatTabLabel`);var ua=new x$1(`MAT_TAB`);var $a=(()=>{class a extends Kr{_closestTab=T(ua,{optional:!0});static ɵfac=(()=>{let t;return function(i){return(t||(t=Wm(a)))(i||a)}})();static ɵdir=cI({type:a,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[kD([{provide:ja,useExisting:a}]),bp]})}return a})();var pa=new x$1(`MAT_TAB_GROUP`);var Ke=(()=>{class a{_viewContainerRef=T(Oi$1);_closestTabGroup=T(pa,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new J;position=null;origin=null;isActive=!1;constructor(){T(P).load(Nt)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new Ie$1(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`*`];function e(i,r){i&1&&zI(0)}return rI({type:a,selectors:[[`mat-tab`]],contentQueries:function(r,c,f){if(r&1&&$p(f,$a,5)(f,qe,7,wr),r&2){let m;ZI(m=YI())&&(c.templateLabel=m.first),ZI(m=YI())&&(c._explicitContent=m.first)}},viewQuery:function(r,c){if(r&1&&Up(wr,7),r&2){let f;ZI(f=YI())&&(c._implicitContent=f.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(r,c){r&2&&Ap(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,sF],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[kD([{provide:ua,useExisting:a}]),Cm],ngContentSelectors:t,decls:1,vars:0,template:function(r,c){r&1&&(GI(),_p(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return a})();var $e=`mdc-tab-indicator--active`;var da=`mdc-tab-indicator--no-transition`;var Ge=class{_items;_currentItem;constructor(n){this._items=n}hide(){this._items.forEach(n=>n.deactivateInkBar()),this._currentItem=void 0}alignToElement(n){let t=this._items.find(i=>i.elementRef.nativeElement===n),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let i=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(i),this._currentItem=t}}};var Wa=(()=>{class a{_elementRef=T(Mr);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add($e);return}let i=e.getBoundingClientRect(),r=t.width/i.width,c=t.left-i.left;e.classList.add(da),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${c}px) scaleX(${r})`),e.getBoundingClientRect(),e.classList.remove(da),e.classList.add($e),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove($e)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),i=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,i.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||a)};static ɵdir=cI({type:a,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,sF]}})}return a})();var ba=(()=>{class a extends Wa{elementRef=T(Mr);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(i){return(t||(t=Wm(a)))(i||a)}})();static ɵdir=cI({type:a,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,i){e&2&&(Ap(`aria-disabled`,!!i.disabled),Zp(`mat-mdc-tab-disabled`,i.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,sF]},features:[bp]})}return a})();var ca={passive:!0};var Ga=650;var Xa=100;function We(a){let n=a+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(n)?`${a}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(n)?n:``}var Qa=(()=>{class a{_elementRef=T(Mr);_changeDetectorRef=T(oF);_viewportRuler=T($e$2);_dir=T(Yt$1,{optional:!0});_ngZone=T(Se$1);_platform=T(l);_sharedResizeObserver=T(ot);_injector=T(ie);_renderer=T($a$1);_animationsDisabled=ps();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new J;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new J;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new $e$1;indexFocused=new $e$1;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),ca),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),ca))}ngAfterContentInit(){let t=this._dir?this._dir.change:Gh(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(lg(32),Eg(this._destroyed)),i=this._viewportRuler.change(150).pipe(Eg(this._destroyed)),r=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new me(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),av(r,{injector:this._injector}),sg(t,i,e,this._items.changes,this._itemsResized()).pipe(Eg(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),r()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(c=>{this.indexFocused.emit(c),this._setTabFocus(c)})}_itemsResized(){return typeof ResizeObserver!=`function`?Et:this._items.changes.pipe(Dl(this._items),wl(t=>new M(e=>this._ngZone.runOutsideAngular(()=>{let i=new ResizeObserver(r=>e.next(r));return t.forEach(r=>i.observe(r.elementRef.nativeElement)),()=>{i.disconnect()}}))),vg(1),Hn(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!st(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,i=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+i)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let i=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:r,offsetWidth:c}=e.elementRef.nativeElement,f,m;this._getLayoutDirection()==`ltr`?(f=r,m=f+c):(m=this._tabListInner.nativeElement.offsetWidth-r,f=m-c);let y=this.scrollDistance,h=this.scrollDistance+i;f<y?this.scrollDistance-=y-f:m>h&&(this.scrollDistance+=Math.min(m-h,f-y))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let i=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;i||(this.scrollDistance=0),i!==this._showPaginationControls&&(this._showPaginationControls=i,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),Vn(Ga,Xa).pipe(Eg(sg(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:i,distance:r}=this._scrollHeader(t);(r===0||r>=i)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||a)};static ɵdir=cI({type:a,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,sF],selectedIndex:[2,`selectedIndex`,`selectedIndex`,aF]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return a})();var qa=(()=>{class a extends Qa{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new Ge(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(i){return(t||(t=Wm(a)))(i||a)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],i=[`tabListInner`],r=[`nextPaginator`],c=[`previousPaginator`];return rI({type:a,selectors:[[`mat-tab-header`]],contentQueries:function(y,h,u){if(y&1&&$p(u,ba,4),y&2){let p;ZI(p=YI())&&(h._items=p)}},viewQuery:function(y,h){if(y&1&&Up(t,7)(e,7)(i,7)(r,5)(c,5),y&2){let u;ZI(u=YI())&&(h._tabListContainer=u.first),ZI(u=YI())&&(h._tabList=u.first),ZI(u=YI())&&(h._tabListInner=u.first),ZI(u=YI())&&(h._nextPaginator=u.first),ZI(u=YI())&&(h._previousPaginator=u.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(y,h){y&2&&Zp(`mat-mdc-tab-header-pagination-controls-enabled`,h._showPaginationControls)(`mat-mdc-tab-header-rtl`,h._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,sF]},features:[bp],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(y,h){y&1&&(GI(),Di$1(0,`div`,5,0),Vp(`click`,function(){return h._handlePaginatorClick(`before`)})(`mousedown`,function(p){return h._handlePaginatorPress(`before`,p)})(`touchend`,function(){return h._stopInterval()}),Op(2,`div`,6),Pc(),Di$1(3,`div`,7,1),Vp(`keydown`,function(p){return h._handleKeydown(p)}),Di$1(5,`div`,8,2),Vp(`cdkObserveContent`,function(){return h._onContentChanges()}),Di$1(7,`div`,9,3),zI(9),Pc()()(),Di$1(10,`div`,10,4),Vp(`mousedown`,function(p){return h._handlePaginatorPress(`after`,p)})(`click`,function(){return h._handlePaginatorClick(`after`)})(`touchend`,function(){return h._stopInterval()}),Op(12,`div`,6),Pc()),y&2&&(Zp(`mat-mdc-tab-header-pagination-disabled`,h._disableScrollBefore),Rp(`matRippleDisabled`,h._disableScrollBefore||h.disableRipple),Nv(3),Zp(`_mat-animation-noopable`,h._animationsDisabled),Nv(2),Ap(`aria-label`,h.ariaLabel||null)(`aria-labelledby`,h.ariaLabelledby||null),Nv(5),Zp(`mat-mdc-tab-header-pagination-disabled`,h._disableScrollAfter),Rp(`matRippleDisabled`,h._disableScrollAfter||h.disableRipple))},dependencies:[Gt$1,zi$1],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);
  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--%NS%mat-tab-divider-height, 1px);
  border-top-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--%NS%mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2,changeDetection:1})})()}return a})();var Ka=new x$1(`MAT_TABS_CONFIG`);var ma=(()=>{class a extends ca$1{_host=T(Xe);_ngZone=T(Se$1);_centeringSub=z.EMPTY;_leavingSub=z.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(Dl(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(i){return(t||(t=Wm(a)))(i||a)}})();static ɵdir=cI({type:a,selectors:[[``,`matTabBodyHost`,``]],features:[bp]})}return a})();var Xe=(()=>{class a{_elementRef=T(Mr);_dir=T(Yt$1,{optional:!0});_ngZone=T(Se$1);_injector=T(ie);_renderer=T($a$1);_diAnimationsDisabled=ps();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=z.EMPTY;_position;_previousPosition;_onCentering=new $e$1;_beforeCentering=new $e$1;_afterLeavingCenter=new $e$1;_onCentered=new $e$1(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=T(oF);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),av(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),i.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),av(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`content`];function e(i,r){}return rI({type:a,selectors:[[`mat-tab-body`]],viewQuery:function(r,c){if(r&1&&Up(ma,5)(t,5),r&2){let f;ZI(f=YI())&&(c._portalHost=f.first),ZI(f=YI())&&(c._contentElement=f.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(r,c){r&2&&Ap(`inert`,c._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(r,c){r&1&&(Di$1(0,`div`,1,0),Cp(2,e,0,0,`ng-template`,2),Pc()),r&2&&Zp(`mat-tab-body-content-left`,c._position===`left`)(`mat-tab-body-content-right`,c._position===`right`)(`mat-tab-body-content-can-animate`,c._position===`center`||c._previousPosition===`center`)},dependencies:[ma,ii$1],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--%NS%mat-tab-body-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2,changeDetection:1})})()}return a})();var ha=(()=>{class a{_elementRef=T(Mr);_changeDetectorRef=T(oF);_ngZone=T(Se$1);_tabsSubscription=z.EMPTY;_tabLabelSubscription=z.EMPTY;_tabBodySubscription=z.EMPTY;_diAnimationsDisabled=ps();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new ci$1;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=We(t.body),this._headerAnimationDuration=We(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=We(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new $e$1;focusChange=new $e$1;animationDone=new $e$1;selectedTabChange=new $e$1(!0);_groupId;_isServer=!T(l).isBrowser;constructor(){let t=T(Ka,{optional:!0});this._groupId=T(pe$1).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let i=this._tabBodyWrapper.nativeElement;i.style.minHeight=i.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((i,r)=>i.isActive=r===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,i)=>{e.position=i-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),i;for(let r=0;r<e.length;r++)if(e[r].isActive){this._indexToSelect=this._selectedIndex=r,this._lastFocusedTabIndex=null,i=e[r];break}!i&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(Dl(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new Qe;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=sg(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,i){e.focusIndex=i,t.disabled||(this.selectedIndex=i)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,i)=>e._setActiveClass(i===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],i=[`*`];function r(u,p){}function c(u,p){if(u&1&&Cp(0,r,0,0,`ng-template`,12),u&2){let o=WI().$implicit;Rp(`cdkPortalOutlet`,o.templateLabel)}}function f(u,p){if(u&1&&ID(0),u&2){let o=WI().$implicit;th(o.textLabel)}}function m(u,p){if(u&1){let o=FI();Di$1(0,`div`,7,2),Vp(`click`,function(){let v=Iu(o),M=v.$implicit,R=v.$index,q=WI(),H=JI(1);return Du(q._handleClick(M,H,R))})(`cdkFocusChange`,function(v){let M=Iu(o).$index,R=WI();return Du(R._tabFocusChanged(v,M))}),Op(2,`span`,8)(3,`div`,9),Di$1(4,`span`,10)(5,`span`,11),CI(6,c,1,1,null,12)(7,f,1,1),Pc()()()}if(u&2){let o=p.$implicit,g=p.$index,v=JI(1),M=WI();lD(o.labelClass),Zp(`mdc-tab--active`,M.selectedIndex===g),Rp(`id`,M._getTabLabelId(o,g))(`disabled`,o.disabled)(`fitInkBarToContent`,M.fitInkBarToContent),Ap(`tabIndex`,M._getTabIndex(g))(`aria-posinset`,g+1)(`aria-setsize`,M._tabs.length)(`aria-controls`,M._getTabContentId(g))(`aria-selected`,M.selectedIndex===g)(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,!o.ariaLabel&&o.ariaLabelledby?o.ariaLabelledby:null),Nv(3),Rp(`matRippleTrigger`,v)(`matRippleDisabled`,o.disabled||M.disableRipple),Nv(3),NI(o.templateLabel?6:7)}}function y(u,p){u&1&&zI(0)}function h(u,p){if(u&1){let o=FI();Di$1(0,`mat-tab-body`,13),Vp(`_onCentered`,function(){Iu(o);let v=WI();return Du(v._removeTabBodyWrapperHeight())})(`_onCentering`,function(v){Iu(o);let M=WI();return Du(M._setTabBodyWrapperHeight(v))})(`_beforeCentering`,function(v){Iu(o);let M=WI();return Du(M._bodyCentered(v))}),Pc()}if(u&2){let o=p.$implicit,g=p.$index,v=WI();lD(o.bodyClass),Rp(`id`,v._getTabContentId(g))(`content`,o.content)(`position`,o.position)(`animationDuration`,v._bodyAnimationDuration)(`preserveContent`,v.preserveContent),Ap(`tabindex`,v.contentTabIndex!=null&&v.selectedIndex===g?v.contentTabIndex:null)(`aria-labelledby`,v._getTabLabelId(o,g))(`aria-hidden`,v.selectedIndex!==g)}}return rI({type:a,selectors:[[`mat-tab-group`]],contentQueries:function(p,o,g){if(p&1&&$p(g,Ke,5),p&2){let v;ZI(v=YI())&&(o._allTabs=v)}},viewQuery:function(p,o){if(p&1&&Up(t,5)(e,5)(Xe,5),p&2){let g;ZI(g=YI())&&(o._tabBodyWrapper=g.first),ZI(g=YI())&&(o._tabHeader=g.first),ZI(g=YI())&&(o._tabBodies=g)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(p,o){p&2&&(Ap(`mat-align-tabs`,o.alignTabs),lD(`mat-`+(o.color||`primary`)),Qp(`--%NS%mat-tab-body-animation-duration`,o._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,o._headerAnimationDuration),Zp(`mat-mdc-tab-group-dynamic-height`,o.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,o.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,o.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,sF],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,sF],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,sF],selectedIndex:[2,`selectedIndex`,`selectedIndex`,aF],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,aF],disablePagination:[2,`disablePagination`,`disablePagination`,sF],disableRipple:[2,`disableRipple`,`disableRipple`,sF],preserveContent:[2,`preserveContent`,`preserveContent`,sF],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[kD([{provide:pa,useExisting:a}])],ngContentSelectors:i,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(p,o){p&1&&(GI(),Di$1(0,`mat-tab-header`,3,0),Vp(`indexFocused`,function(v){return o._focusChanged(v)})(`selectFocusedIndex`,function(v){return o.selectedIndex=v}),xI(2,m,8,17,`div`,4,SI),Pc(),CI(4,y,1,0),Di$1(5,`div`,5,1),xI(7,h,1,10,`mat-tab-body`,6,SI),Pc()),p&2&&(Rp(`selectedIndex`,o.selectedIndex||0)(`disableRipple`,o.disableRipple)(`disablePagination`,o.disablePagination),xp(`aria-label`,o.ariaLabel)(`aria-labelledby`,o.ariaLabelledby),Nv(2),AI(o._tabs),Nv(2),NI(o._isServer?4:-1),Nv(),Zp(`_mat-animation-noopable`,o._bodyAnimationsDisabled()),Nv(2),AI(o._tabs))},dependencies:[qa,ba,Et$1,Gt$1,ca$1,Xe],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--%NS%mat-tab-container-height, 48px);
  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);
  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--%NS%mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2,changeDetection:1})})()}return a})();var Qe=class{index;tab};var ga=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=iI({type:a});static ɵinj=Ql({imports:[Ns]})}return a})();var{PI:dt,sin:C,cos:x,tan:Ua,asin:Ye,atan2:ke,acos:_a,sqrt:Ya,abs:Ze,round:ya,floor:Ja}=Math,I=dt/180,Ut=864e5,va=2440588,Zt=2451545;function Ce(a){return new Date((a+.5-va)*Ut)}function Je(a){return a.valueOf()/Ut-.5+va-Zt}function ti(a){let n=2e3+a/365.2425,t;return n<1920?(t=n-1900,-2.79+t*(1.494119+t*(-.0598939+t*(.0061966-t*197e-6)))):n<1941?(t=n-1920,21.2+t*(.84493+t*(-.0761+t*.0020936))):n<1961?(t=n-1950,29.07+t*(.407+t*(-1/233+t/2547))):n<1986?(t=n-1975,45.45+t*(1.067+t*(-1/260-t/718))):n<2005?(t=n-2e3,63.86+t*(.3345+t*(-.060374+t*(.0017275+t*(651814e-9+t*2373599e-11))))):n<2050?(t=n-2e3,62.92+t*(.32217+t*.005589)):(t=(n-1820)/100,-20+32*t*t-.5628*(2150-n))}function Tt(a){return a+ti(a)/86400}function ei(a,n,t){return Ye(C(n)*C(t)+x(n)*x(t)*x(a))}function Ca(a,n){return I*(280.46061837+360.98564736629*a)-n}function It(a){let n=a/36525,t=I*(280.46646+n*(36000.76983+n*3032e-7)),e=I*(357.52911+n*(35999.05029-n*1537e-7)),i=C(e),r=x(e),c=I*((1.914602-n*(.004817+n*14e-6))*i+(.019993-101e-6*n)*2*i*r+289e-6*i*(3-4*i*i)),f=I*(125.04-1934.136*n),m=t+c-I*(.00569+.00478*C(f)),y=I*(23.439291-n*(.0130042+n*(16e-8-n*504e-9)))+I*.00256*x(f);return{ra:ke(x(y)*C(m),x(m)),dec:Ye(C(y)*C(m)),lon:m}}var fa=[[-.833,`sunrise`,`sunset`],[-.3,`sunriseEnd`,`sunsetStart`],[-6,`dawn`,`dusk`],[-12,`nauticalDawn`,`nauticalDusk`],[-18,`nightEnd`,`night`],[6,`goldenHourEnd`,`goldenHour`]];var ni=9e-4;function ai(a){return-2.076*Ya(a)/60}function ii(a){return a-2*dt*ya(a/(2*dt))}function Ue(a,n){for(let t=0;t<3;t++){let e=ii(Ca(a,n)-It(Tt(a)).ra);a-=e/(2*dt)}return a}function xe(a,n,t,e,i,r,c,f,m){let y=C(a),h=e<i;if(!((e-y)*(i-y)<=0))return NaN;let u=(y-C(f)*C(m))/(x(f)*x(m)),p=u<=-1?dt:u>=1?0:_a(u),o=r+(h?-p:p)/(2*dt),g=t-n;for(;;){let v=It(Tt(o)),M=Ca(o,c)-v.ra,R=x(f)*x(v.dec),q=C(f)*C(v.dec)+R*x(M)-y;q<0===h?n=o:t=o;let H=q/(2*dt*R*C(M));if(o+H>n&&o+H<t&&Ze(H)<=Ze(g)/2){if(g=H,o+=H,Ze(H)<1e-5)return o}else if(g=(t-n)/2,o=n+g,t-n<1e-8)return o}}function xa(a,n){let t=n*6e4;return Ja((a.valueOf()+t)/Ut)*Ut-t}function ri(a,n,t){let e=t===void 0?a.valueOf():xa(a,t)+Ut/2,i=ni+n/(2*dt);return Ue(ya(Je(e)-i)+i,n)}function ka(a,n,t,e=0,i){let r=I*-t,c=I*n,f=ai(e),m=ri(a,r,i),y=It(Tt(m)).dec,h=x(c-y),u=-x(c+It(Tt(m-.5)).dec),p=-x(c+It(Tt(m+.5)).dec),o=i===void 0?m-.5:Je(xa(a,i)),g=o+1,v=o<m-.5,M=g>m+.5,R=v?Ue(m-1,r):M?Ue(m+1,r):m,q=R===m?y:It(Tt(R)).dec,H=x(c-q),rt={solarNoon:Ce(m+Zt),nadir:Ce((M&&R-.5<g?R:m)-.5+Zt)};for(let[ot,st,Rt]of fa){let N=(ot+f)*I,L=xe(N,m-.5,m,u,h,m,r,c,y),J=xe(N,m,m+.5,h,p,m,r,c,y);M&&!(L>=o)&&(L=xe(N,m+.5,R,p,H,R,r,c,q)),v&&!(J<g)&&(J=xe(N,R,m-.5,H,u,R,r,c,q)),rt[st]=L>=o&&L<g?Ce(L+Zt):null,rt[Rt]=J>=o&&J<g?Ce(J+Zt):null}if(rt.sunrise===null&&rt.sunset===null){let ot=ei(0,c,y),st=(fa[0][0]+f)*I;rt.alwaysUp=ot>st,rt.alwaysDown=ot<=st}return rt}function oi(a){let n=I*(125.04452-1934.136261*a),t=I*(280.4665+36000.7698*a),e=I*(218.3165+481267.8813*a),i=(-17.2*C(n)-1.32*C(2*t)-.23*C(2*e)+.21*C(2*n))/3600,r=(9.2*x(n)+.57*x(2*t)+.1*x(2*e)-.09*x(2*n))/3600;return{dpsi:i,eps:I*(23.439291-a*(.0130042+a*(16e-8-a*504e-9))+r)}}var Mt=new Int32Array([0,0,1,0,6288774,-20905355,2,0,-1,0,1274027,-3699111,2,0,0,0,658314,-2955968,0,0,2,0,213618,-569925,0,1,0,0,-185116,48888,0,0,0,2,-114332,-3149,2,0,-2,0,58793,246158,2,-1,-1,0,57066,-152138,2,0,1,0,53322,-170733,2,-1,0,0,45758,-204586,0,1,-1,0,-40923,-129620,1,0,0,0,-34720,108743,0,1,1,0,-30383,104755,2,0,0,-2,15327,10321,0,0,1,2,-12528,0,0,0,1,-2,10980,79661,4,0,-1,0,10675,-34782,0,0,3,0,10034,-23210,4,0,-2,0,8548,-21636,2,1,-1,0,-7888,24208,2,1,0,0,-6766,30824,1,0,-1,0,-5163,-8379,1,1,0,0,4987,-16675,2,-1,1,0,4036,-12831,2,0,2,0,3994,-10445,4,0,0,0,3861,-11650,2,0,-3,0,3665,14403,0,1,-2,0,-2689,-7003,2,0,-1,2,-2602,0,2,-1,-2,0,2390,10056,1,0,1,0,-2348,6322,2,-2,0,0,2236,-9884,0,1,2,0,-2120,5751,0,2,0,0,-2069,0,2,-2,-1,0,2048,-4950,2,0,1,-2,-1773,4130,2,0,0,2,-1595,0,4,-1,-1,0,1215,-3958,0,0,2,2,-1110,0,3,0,-1,0,-892,3258,2,1,1,0,-810,2616,4,-1,-2,0,759,-1897,0,2,-1,0,-713,-2117,2,2,-1,0,-700,2354,2,1,-2,0,691,0,2,-1,0,-2,596,0,4,0,1,0,549,-1423,0,0,4,0,537,-1117,4,-1,0,0,520,-1571,1,0,-2,0,-487,-1739,2,1,0,-2,-399,0,0,0,2,-2,-381,-4421,1,1,1,0,351,0,3,0,-2,0,-340,0,4,0,-3,0,330,0,2,-1,2,0,327,0,0,2,1,0,-323,1165,1,1,-1,0,299,0,2,0,3,0,294,0,2,0,-1,-2,0,8752]);var Ot=new Int32Array([0,0,0,1,5128122,0,0,1,1,280602,0,0,1,-1,277693,2,0,0,-1,173237,2,0,-1,1,55413,2,0,-1,-1,46271,2,0,0,1,32573,0,0,2,1,17198,2,0,1,-1,9266,0,0,2,-1,8822,2,-1,0,-1,8216,2,0,-2,-1,4324,2,0,1,1,4200,2,1,0,-1,-3359,2,-1,-1,1,2463,2,-1,0,1,2211,2,-1,-1,-1,2065,0,1,-1,-1,-1870,4,0,-1,-1,1828,0,1,0,1,-1794,0,0,0,3,-1749,0,1,-1,1,-1565,1,0,0,1,-1491,0,1,1,1,-1475,0,1,1,-1,-1410,0,1,0,-1,-1344,1,0,0,-1,-1335,0,0,3,1,1107,4,0,0,-1,1021,4,0,-1,1,833,0,0,1,-3,777,4,0,-2,1,671,2,0,0,-3,607,2,0,2,-1,596,2,-1,1,-1,491,2,0,-2,1,-451,0,0,3,-1,439,2,0,2,1,422,2,0,-3,-1,421,2,1,-1,1,-366,2,1,0,1,-351,4,0,0,1,331,2,-1,1,1,315,2,-2,0,-1,302,0,0,1,3,-283,2,1,1,-1,-229,1,1,0,-1,223,1,1,0,1,223,0,1,-2,-1,-220,2,1,-1,-1,-220,1,0,1,1,-185,2,-1,-2,-1,181,0,1,2,1,-177,4,0,-2,-1,176,4,-1,-1,-1,166,1,0,1,-1,-164,4,0,1,-1,132,1,0,-1,-1,-119,4,-1,0,-1,115,2,-2,0,1,107]);function si(a){let n=a/36525,t=218.3164477+n*(481267.88123421+n*(-.0015786+n*(1/538841-n/65194e3))),e=297.8501921+n*(445267.1114034+n*(-.0018819+n*(1/545868-n/113065e3))),i=357.5291092+n*(35999.0502909+n*(-1536e-7+n/2449e4)),r=134.9633964+n*(477198.8675055+n*(.0087414+n*(1/69699-n/14712e3))),c=93.272095+n*(483202.0175233+n*(-.0036539+n*(-1/3526e3+n/86331e4))),f=119.75+131.849*n,m=53.09+479264.29*n,y=313.45+481266.484*n,h=1-n*(.002516+n*74e-7),u=I*e,p=I*i,o=I*r,g=I*c,v=0,M=0,R=0;for(let N=0;N<Mt.length;N+=6){let L=Mt[N+1],J=Mt[N]*u+L*p+Mt[N+2]*o+Mt[N+3]*g,ee=L===1||L===-1?h:L===2||L===-2?h*h:1;v+=Mt[N+4]*ee*C(J),M+=Mt[N+5]*ee*x(J)}for(let N=0;N<Ot.length;N+=5){let L=Ot[N+1],J=Ot[N]*u+L*p+Ot[N+2]*o+Ot[N+3]*g,ee=L===1||L===-1?h:L===2||L===-2?h*h:1;R+=Ot[N+4]*ee*C(J)}let q=I*f,H=I*t;v+=3958*C(q)+1962*C(H-g)+318*C(I*m),R+=-2235*C(H)+382*C(I*y)+175*C(q-g)+175*C(q+g)+127*C(H-o)-115*C(H+o);let{dpsi:rt,eps:ot}=oi(n),st=I*(t+v/1e6+rt),Rt=I*(R/1e6);return{ra:ke(C(st)*x(ot)-Ua(Rt)*C(ot),x(st)),dec:Ye(C(Rt)*x(ot)+x(Rt)*C(ot)*C(st)),dist:385000.56+M/1e3,lon:st}}function wa(a=new Date){let n=Tt(Je(a)),t=It(n),e=si(n),i=149598e3,r=_a(C(t.dec)*C(e.dec)+x(t.dec)*x(e.dec)*x(t.ra-e.ra)),c=ke(i*C(r),e.dist-i*x(r)),f=ke(x(t.dec)*C(t.ra-e.ra),C(t.dec)*x(e.dec)-x(t.dec)*C(e.dec)*x(t.ra-e.ra)),m=((e.lon-t.lon)/(2*dt)%1+1)%1,y=m<.5;return{fraction:(1+x(c))/2,phase:m,angle:f/I,waxing:y}}var Se=[{id:`Sun`,label:`Сонце`,symbol:`☉︎`},{id:`Moon`,label:`Місяць`,symbol:`☽︎`},{id:`Mercury`,label:`Меркурій`,symbol:`☿︎`},{id:`Venus`,label:`Венера`,symbol:`♀︎`},{id:`Mars`,label:`Марс`,symbol:`♂︎`},{id:`Jupiter`,label:`Юпітер`,symbol:`♃︎`},{id:`Saturn`,label:`Сатурн`,symbol:`♄︎`},{id:`Uranus`,label:`Уран`,symbol:`♅︎`},{id:`Neptune`,label:`Нептун`,symbol:`♆︎`},{id:`Pluto`,label:`Плутон`,symbol:`♇︎`}];var Jt=`Овен Телець Близнюки Рак Лев Діва Терези Скорпіон Стрілець Козоріг Водолій Риби`.split(` `).map((a,n)=>({label:a,symbol:String.fromCharCode(9800+n)+`︎`}));var Sa=[`Saturn`,`Jupiter`,`Mars`,`Sun`,`Venus`,`Mercury`,`Moon`];var Ma=[`Sun`,`Moon`,`Mars`,`Mercury`,`Jupiter`,`Venus`,`Saturn`];var Me=a=>Se.find(n=>n.id===a);var Te=a=>(a%360+360)%360;var Ta=a=>Te(a+180)-180;var Ia=a=>(Math.floor(a*100)/100).toFixed(2)+`°`;function Bt(a,n){let t=new Intl.DateTimeFormat(`en-GB`,{timeZone:n,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`}).formatToParts(a),e=i=>t.find(r=>r.type===i).value;return{date:`${e(`year`)}-${e(`month`)}-${e(`day`)}`,time:`${e(`hour`)}:${e(`minute`)}`}}function en(a,n){let t=Bt(a,n);return`${t.date}T${t.time}`}function Yt(a,n){let t=Date.parse(a+`:00Z`);if(!Number.isFinite(t))return new Date(NaN);let e=t;for(let i=0;i<4;i++)e+=t-Date.parse(en(new Date(e),n)+`:00Z`);return new Date(e)}function we(a,n){return new Date(Date.parse(a+`T00:00:00Z`)+n*864e5).toISOString().slice(0,10)}function ft(a,n){return Te(r1(a1(a,n,!0)).elon)}function Ie(a){return Se.map(({id:t,label:e,symbol:i})=>{let r=ft(t,a),c=Ta(ft(t,new Date(a.getTime()+36e5))-ft(t,new Date(a.getTime()-36e5)));return{id:t,label:e,symbol:i,lon:r,sign:Math.floor(r/30),degree:r%30,retro:c<0}})}var di=[{label:`З’єднання`,symbol:`☌`,angle:0,orb:6},{label:`Секстиль`,symbol:`⚹`,angle:60,orb:4},{label:`Квадрат`,symbol:`□`,angle:90,orb:6},{label:`Трин`,symbol:`△`,angle:120,orb:6},{label:`Опозиція`,symbol:`☍`,angle:180,orb:6}];function De(a){let n=[];for(let t=0;t<a.length;t++)for(let e=t+1;e<a.length;e++){let i=Math.abs(Ta(a[t].lon-a[e].lon));for(let r of di){let c=Math.abs(i-r.angle);c<=r.orb&&n.push({a:a[t],b:a[e],label:r.label,symbol:r.symbol,orb:c})}}return n.sort((t,e)=>t.orb-e.orb)}function tn(a,n){let t=y=>ka(Yt(y+`T12:00`,n.tz),n.lat,n.lon),{sunrise:e,sunset:i}=t(a),r=t(we(a,1)).sunrise;if(!e||!i||!r)return null;let c=new Date(a+`T00:00:00Z`).getUTCDay(),f=Sa.indexOf(Ma[c]),m=Array.from({length:24},(y,h)=>{let u=h>=12,p=u?i.getTime():e.getTime(),o=((u?r:i).getTime()-p)/12,g=h%12;return{index:h+1,ruler:Sa[(f+h)%7],start:new Date(p+o*g),end:new Date(p+o*(g+1)),night:u}});return{ruler:Ma[c],sunrise:e,sunset:i,hours:m,end:r}}function Da(a,n){let t=Bt(a,n.tz).date,e=tn(t,n);return e?a<e.sunrise?tn(we(t,-1),n):a>=e.end?tn(we(t,1),n):e:null}var ci=[`Молодик`,`Перша чверть`,`Повня`,`Остання чверть`];var mi=[`Зростаючий серп`,`Зростаючий опуклий Місяць`,`Спадний опуклий Місяць`,`Спадний серп`];function Ea(a,n){let t=Bt(a,n).date,e=Yt(t+`T00:00`,n),i=(Yt(we(t,1)+`T00:00`,n).getTime()-e.getTime())/864e5,r=[0,90,180,270].findIndex(h=>P2(h,e,i)),c=d2(a),f=wa(a),m=P2(0,a,-40),y=r>=0?r*2:Math.floor(c/90)*2+1;return{name:r>=0?ci[r]:mi[Math.floor(c/90)],emoji:[`🌑`,`🌒`,`🌓`,`🌔`,`🌕`,`🌖`,`🌗`,`🌘`][y],lit:(f.fraction*100).toFixed(1)+`%`,age:m?((a.getTime()-m.date.getTime())/864e5).toFixed(1)+` доби`:`—`,waxing:c<180,nextFull:P2(180,a,40)?.date??null,nextNew:P2(0,a,40)?.date??null}}var te=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new J;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,t,e=!0,i){this._multiple=n,this._emitChanges=e,this.compareWith=i,t&&t.length&&(n?t.forEach(r=>this._markSelected(r)):this._markSelected(t[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let t=this._hasQueuedChanges();return n&&this._emitChangeEvent(),t}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(e=>this._markSelected(e));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_deselect(n){this._verifyValueAssignment(n),n.forEach(e=>this._unmarkSelected(e));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_setSelection(n){this._verifyValueAssignment(n);let t=this.selected,e=new Set(n.map(r=>this._getConcreteValue(r)));n.forEach(r=>this._markSelected(r)),t.filter(r=>!e.has(this._getConcreteValue(r,e))).forEach(r=>this._unmarkSelected(r));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,t){if(this.compareWith){t=t??this._selection;for(let e of t)if(this.compareWith(n,e))return e;return n}else return n}};var gi=new x$1(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let a=T(ie);return()=>Pe$1(a)}});var fi=new x$1(`MAT_SELECT_CONFIG`);var _i=new x$1(`MatSelectTrigger`);var nn=class{source;value;constructor(n,t){this.source=n,this.value=t}};var Aa=(()=>{class a{_viewportRuler=T($e$2);_changeDetectorRef=T(oF);_elementRef=T(Mr);_dir=T(Yt$1,{optional:!0});_idGenerator=T(pe$1);_renderer=T($a$1);_parentFormField=T(we$1,{optional:!0});ngControl=T(O,{self:!0,optional:!0});_liveAnnouncer=T(Kt);_defaultOptions=T(fi,{optional:!0});_animationsDisabled=ps();_popoverLocation;_initialized=new J;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(t){let e=this.options.toArray()[t];if(e){let i=this.panel.nativeElement,r=Ki$1(t,this.options,this.optionGroups),c=e._getHostElement();t===0&&r===1?i.scrollTop=0:i.scrollTop=Zi$1(c.offsetTop,c.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(t){return new nn(this,t)}_scrollStrategyFactory=T(gi);_panelOpen=!1;_compareWith=(t,e)=>t===e;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new J;_errorStateTracker;stateChanges=new J;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=Pe(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(t){this._placeholder=t,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(ce.required)??!1}set required(t){this._required=t,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(t){this._selectionModel,this._multiple=t}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(t){this._compareWith=t,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(t){this._assignValue(t)&&this._onChange(t)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(t){this._id=t||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=og(()=>{let t=this.options;return t?t.changes.pipe(Dl(t),wl(()=>sg(...t.map(e=>e.onSelectionChange)))):this._initialized.pipe(wl(()=>this.optionSelectionChanges))});openedChange=new $e$1;_openedStream=this.openedChange.pipe(Hn(t=>t),Ce$1(()=>{}));_closedStream=this.openedChange.pipe(Hn(t=>!t),Ce$1(()=>{}));selectionChange=new $e$1;valueChange=new $e$1;constructor(){let t=T(xt),e=T(en$1,{optional:!0}),i=T(on,{optional:!0}),r=T(new bh(`tabindex`),{optional:!0}),c=T(ga$1,{optional:!0}),f=T(rt,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new ie$1(t,f||this.ngControl,i,e,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=r==null?0:parseInt(r)||0,this._popoverLocation=c?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new te(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Eg(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Eg(this._destroy)).subscribe(t=>{t.added.forEach(e=>e.select()),t.removed.forEach(e=>e.deselect())}),this.options.changes.pipe(Dl(null),Eg(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let t=this._getTriggerAriaLabelledby(),e=this.ngControl;if(t!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=t,t?i.setAttribute(`aria-labelledby`,t):i.removeAttribute(`aria-labelledby`)}e&&(this._previousControl!==e.control&&(this._previousControl!==void 0&&e.disabled!==null&&e.disabled!==this.disabled&&(this.disabled=e.disabled),this._previousControl=e.control),this.updateErrorState())}ngOnChanges(t){(t.disabled||t.userAriaDescribedBy)&&this.stateChanges.next(),t.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),t.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(tn$1(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{e(),clearTimeout(i),this._cleanupDetach=void 0};let t=this.panel.nativeElement,e=this._renderer.listen(t,`animationend`,r=>{r.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);t.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(t){this._assignValue(t)}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let t=this._selectionModel.selected.map(e=>e.viewValue);return this._isRtl()&&t.reverse(),t.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(t){this.disabled||(this.panelOpen?this._handleOpenKeydown(t):this._handleClosedKeydown(t))}_handleClosedKeydown(t){let e=t.keyCode,i=e===40||e===38||e===37||e===39,r=e===13||e===32,c=this._keyManager;if(!c.isTyping()&&r&&!st(t)||(this.multiple||t.altKey)&&i)t.preventDefault(),this.open();else if(!this.multiple){let f=this.selected;c.onKeydown(t);let m=this.selected;m&&f!==m&&this._liveAnnouncer.announce(m.viewValue,1e4)}}_handleOpenKeydown(t){let e=this._keyManager,i=t.keyCode,r=i===40||i===38,c=e.isTyping();if(r&&t.altKey)t.preventDefault(),this.close();else if(!c&&(i===13||i===32)&&e.activeItem&&!st(t))t.preventDefault(),e.activeItem._selectViaInteraction();else if(!c&&this._multiple&&i===65&&t.ctrlKey){t.preventDefault();let f=this.options.some(m=>!m.disabled&&!m.selected);this.options.forEach(m=>{m.disabled||(f?m.select():m.deselect())})}else{let f=e.activeItemIndex;e.onKeydown(t),this._multiple&&r&&t.shiftKey&&e.activeItem&&e.activeItemIndex!==f&&e.activeItem._selectViaInteraction()}}_handleOverlayKeydown(t){t.keyCode===27&&!st(t)&&(t.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(t){if(this.options.forEach(e=>e.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&t)t.forEach(e=>this._selectOptionByValue(e)),this._sortValues();else{let e=this._selectOptionByValue(t);e?this._keyManager.updateActiveItem(e):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(t){let e=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,t)}catch{return!1}});return e&&this._selectionModel.select(e),e}_assignValue(t){return t!==this._value||this._multiple&&Array.isArray(t)?(this.options&&this._setSelectionByValue(t),this._value=t,!0):!1}_skipPredicate=t=>this.panelOpen?!1:t.disabled;_getOverlayWidth(t){return this.panelWidth===`auto`?(t instanceof ma$1?t.elementRef:t||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let t of this.options)t._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new fe$1(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let t=sg(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Eg(t)).subscribe(e=>{this._onSelect(e.source,e.isUserInput),e.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),sg(...this.options.map(e=>e._stateChanges)).pipe(Eg(t)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(t,e){let i=this._selectionModel.isSelected(t);!this.canSelectNullableOptions&&t.value==null&&!this._multiple?(t.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(t.value)):(i!==t.selected&&(t.selected?this._selectionModel.select(t):this._selectionModel.deselect(t)),e&&this._keyManager.setActiveItem(t),this.multiple&&(this._sortValues(),e&&this.focus())),i!==this._selectionModel.isSelected(t)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let t=this.options.toArray();this._selectionModel.sort((e,i)=>this.sortComparator?this.sortComparator(e,i,t):t.indexOf(e)-t.indexOf(i)),this.stateChanges.next()}}_propagateChanges(t){let e;this.multiple?e=this.selected.map(i=>i.value):e=this.selected?this.selected.value:t,this._value=e,this.valueChange.emit(e),this._onChange(e),this.selectionChange.emit(this._getChangeEvent(e)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let t=-1;for(let e=0;e<this.options.length;e++)if(!this.options.get(e).disabled){t=e;break}this._keyManager.setActiveItem(t)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(t){this._elementRef.nativeElement.focus(t)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||null,e=t?t+` `:``;return this.ariaLabelledby?e+this.ariaLabelledby:t}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(t+=` `+this.ariaLabelledby),t||(t=this._valueId),t}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(t){let e=this._elementRef.nativeElement;t.length?e.setAttribute(`aria-describedby`,t.join(` `)):e.removeAttribute(`aria-describedby`)}onContainerClick(t){let e=A(t);e&&(e.tagName===`MAT-OPTION`||e.classList.contains(`cdk-overlay-backdrop`)||e.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`trigger`],e=[`panel`],i=[[[`mat-select-trigger`]],`*`],r=[`mat-select-trigger`,`*`];function c(u,p){if(u&1&&(Di$1(0,`span`,4),ID(1),Pc()),u&2){let o=WI();Nv(),th(o.placeholder)}}function f(u,p){u&1&&zI(0)}function m(u,p){if(u&1&&(Di$1(0,`span`,11),ID(1),Pc()),u&2){let o=WI(2);Nv(),th(o.triggerValue)}}function y(u,p){if(u&1&&(Di$1(0,`span`,5),CI(1,f,1,0)(2,m,2,1,`span`,11),Pc()),u&2){let o=WI();Nv(),NI(o.customTrigger?1:2)}}function h(u,p){if(u&1){let o=FI();Di$1(0,`div`,12,1),Vp(`keydown`,function(v){Iu(o);let M=WI();return Du(M._handleKeydown(v))}),zI(2,1),Pc()}if(u&2){let o=WI();lD(o.panelClass),Zp(`mat-select-panel-animations-enabled`,!o._animationsDisabled)(`mat-primary`,o._parentFormField?.color===`primary`)(`mat-accent`,o._parentFormField?.color===`accent`)(`mat-warn`,o._parentFormField?.color===`warn`)(`mat-undefined`,!o._parentFormField?.color),Ap(`id`,o.id+`-panel`)(`aria-multiselectable`,o.multiple)(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,o._getPanelAriaLabelledby())}}return rI({type:a,selectors:[[`mat-select`]],contentQueries:function(p,o,g){if(p&1&&$p(g,_i,5)(g,_n,5)(g,Qn,5),p&2){let v;ZI(v=YI())&&(o.customTrigger=v.first),ZI(v=YI())&&(o.options=v),ZI(v=YI())&&(o.optionGroups=v)}},viewQuery:function(p,o){if(p&1&&Up(t,5)(e,5)(ci$2,5),p&2){let g;ZI(g=YI())&&(o.trigger=g.first),ZI(g=YI())&&(o.panel=g.first),ZI(g=YI())&&(o._overlayDir=g.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(p,o){p&1&&Vp(`keydown`,function(v){return o._handleKeydown(v)})(`focus`,function(){return o._onFocus()})(`blur`,function(){return o._onBlur()}),p&2&&(Ap(`id`,o.id)(`tabindex`,o.disabled?-1:o.tabIndex)(`aria-controls`,o.panelOpen?o.id+`-panel`:null)(`aria-expanded`,o.panelOpen)(`aria-label`,o.ariaLabel||null)(`aria-required`,o.required.toString())(`aria-disabled`,o.disabled.toString())(`aria-invalid`,o.errorState)(`aria-activedescendant`,o._getAriaActiveDescendant()),Zp(`mat-mdc-select-disabled`,o.disabled)(`mat-mdc-select-invalid`,o.errorState)(`mat-mdc-select-required`,o.required)(`mat-mdc-select-empty`,o.empty)(`mat-mdc-select-multiple`,o.multiple)(`mat-select-open`,o.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,sF],disableRipple:[2,`disableRipple`,`disableRipple`,sF],tabIndex:[2,`tabIndex`,`tabIndex`,u=>u==null?0:aF(u)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,sF],placeholder:`placeholder`,required:[2,`required`,`required`,sF],multiple:[2,`multiple`,`multiple`,sF],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,sF],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,aF],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,sF]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[kD([{provide:Se$2,useExisting:a},{provide:qn,useExisting:a}]),Cm],ngContentSelectors:r,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(p,o){if(p&1&&(GI(i),Di$1(0,`div`,2,0),Vp(`click`,function(){return o.open()}),Di$1(3,`div`,3),CI(4,c,2,1,`span`,4)(5,y,3,1,`span`,5),Pc(),Di$1(6,`div`,6)(7,`div`,7),Ru(),Di$1(8,`svg`,8),Op(9,`path`,9),Pc()()()(),Cp(10,h,3,16,`ng-template`,10),Vp(`detach`,function(){return o.close()})(`backdropClick`,function(){return o.close()})(`overlayKeydown`,function(v){return o._handleOverlayKeydown(v)})),p&2){let g=JI(1);Nv(3),Ap(`id`,o._valueId),Nv(),NI(o.empty?4:5),Nv(6),Rp(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,o._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,o._scrollStrategy)(`cdkConnectedOverlayOrigin`,o._preferredOverlayOrigin||g)(`cdkConnectedOverlayPositions`,o._positions)(`cdkConnectedOverlayWidth`,o._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,o._popoverLocation)}},dependencies:[ma$1,ci$2],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return a})();var Oa=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=iI({type:a});static ɵinj=Ql({imports:[fa$1,lr,Ns,at,Ne,lr]})}return a})();var an=a=>Te(a+180)-180;var vi=a=>a===`Moon`?2:a===`Mercury`||a===`Venus`?6:a===`Sun`?12:24;async function Ba(a,n,t,e,i){let r=n.getTime()+t*365.2425*864e5,c=vi(a)*36e5,f=n,m=performance.now();for(;f.getTime()<r;){let y=new Date(Math.min(f.getTime()+c,r));e(f,y),f=y,performance.now()-m>30&&(await new Promise(h=>setTimeout(h,0)),i?.throwIfAborted(),m=performance.now())}}function Ra(a,n,t){for(;n-a>500;){let e=(a+n)/2;t(new Date(e))?n=e:a=e}return new Date(n)}async function La(a,n,t,e,i){let r=y=>Math.floor(ft(a,y)/30),c=[],f=r(t),m=f===n?t:null;return await Ba(a,t,e,(y,h)=>{let u=r(h);if(u===f)return;let p=f,o=Ra(y.getTime(),h.getTime(),g=>r(g)!==p);p===n&&m&&(c.push({start:m,end:o,ongoing:m===t}),m=null),u===n&&(m=o),f=u},i),m&&c.push({start:m,end:null,ongoing:m===t}),c}async function Fa(a,n,t,e,i){let r=[];return await Ba(a,t,e,(c,f)=>{let m=an(ft(a,c)-n),y=an(ft(a,f)-n);m<0==y<0||Math.abs(y-m)>180||r.push(Ra(c.getTime(),f.getTime(),h=>an(ft(a,h)-n)<0!=m<0))},i),r}var Mi=(a,n)=>n.id;var Ti=(a,n)=>n.label;var Ii=(a,n)=>n.at.getTime();function Di(a,n){if(a&1&&(Di$1(0,`mat-option`,4),ID(1),Pc()),a&2){let t=n.$implicit;Rp(`value`,t.id),Nv(),nh(``,t.symbol,` `,t.label)}}function Ei(a,n){if(a&1&&(Di$1(0,`mat-option`,4),ID(1),Pc()),a&2){let t=n.$implicit,e=n.$index;Rp(`value`,e),Nv(),nh(``,t.symbol,` `,t.label)}}function Ni(a,n){a&1&&Op(0,`mat-progress-bar`,7)}function Pi(a,n){if(a&1&&(Di$1(0,`p`,0),ID(1),Pc()),a&2){let t=n.$implicit;Nv(),th(t)}}function Ai(a,n){if(a&1){let t=FI();Di$1(0,`mat-card`,9)(1,`mat-card-content`)(2,`strong`),ID(3),Pc(),Di$1(4,`p`),ID(5),Pc(),xI(6,Pi,2,1,`p`,0,SI),Di$1(8,`button`,11),Vp(`click`,function(){let i=Iu(t).$implicit,r=WI();return Du(r.open(i))}),ID(9,`Показати на цю мить`),Pc()()()}if(a&2){let t=n.$implicit;Nv(3),th(t.title),Nv(2),th(t.details),Nv(),AI(t.aspects)}}function Oi(a,n){if(a&1){let t=FI();Di$1(0,`button`,12),Vp(`click`,function(){Iu(t);let i=WI();return Du(i.limit.set(i.limit()+20))}),ID(1,`Показати ще`),Pc()}}var Ee=class a{constructor(){this.tz=XP.required();this.openMoment=JP();this.planets=Se;this.signs=Jt;this.body=Pe(`Mars`);this.sign=Pe(7);this.degree=Pe(``);this.years=Pe(3);this.busy=Pe(!1);this.status=Pe(``);this.results=Pe([]);this.limit=Pe(20);this.found=`Mars`;T(pe).onDestroy(()=>this.run?.abort())}open(n){this.openMoment.emit({at:n.at,body:this.found})}async search(){let n=this.body(),t=this.sign(),e=this.degree().trim().replace(`,`,`.`),i=e===``?null:Number(e);if(i!==null&&!(i>=0&&i<30)){this.status.set(`Градус має бути від 0 до 29,999 або поле можна залишити порожнім.`);return}this.run?.abort();let r=this.run=new AbortController;this.busy.set(!0),this.results.set([]),this.limit.set(20),this.status.set(`Шукаємо…`);let c=this.tz(),f=new Intl.DateTimeFormat(`uk-UA`,{timeZone:c,year:`numeric`,month:`long`,day:`numeric`,hour:`2-digit`,minute:`2-digit`}),m=h=>{let u=Ie(h);return{retro:u.find(p=>p.id===n).retro,aspects:De(u).filter(p=>p.a.id===n||p.b.id===n).map(p=>`${p.a.label} \xB7 ${p.label} \xB7 ${p.b.label} (\u043E\u0440\u0431\u0456\u0441 ${p.orb.toFixed(2)}\xB0)`)}},y=`${Me(n).label} \u0443 \u0437\u043D\u0430\u043A\u0443 ${Jt[t].label}`;try{let h;if(i===null?h=(await La(n,t,new Date,this.years(),r.signal)).map(p=>{let o=m(p.start);return{at:p.start,title:p.ongoing?`\u0423\u0436\u0435 \u0437\u0430\u0440\u0430\u0437: ${y}`:`Вхід: `+f.format(p.start),details:`Вихід: `+(p.end?f.format(p.end):`після кінця обраного періоду`),aspects:o.aspects}}):h=(await Fa(n,t*30+i,new Date,this.years(),r.signal)).map(p=>{let o=m(p);return{at:p,title:f.format(p),details:`${y} \xB7 ${i}\xB0 \xB7 ${o.retro?`ретроградний`:`прямий`} \u0440\u0443\u0445`,aspects:o.aspects}}),r.signal.aborted)return;this.found=n,this.results.set(h),this.status.set(h.length?`\u0417\u043D\u0430\u0439\u0434\u0435\u043D\u043E: ${h.length} \xB7 ${y} \xB7 ${c}`:`У цьому періоді збігів немає. Спробуйте довший.`)}catch{r.signal.aborted||this.status.set(`Помилка пошуку. Спробуйте ще раз.`)}finally{this.run===r&&this.busy.set(!1)}}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=rI({type:a,selectors:[[`mg-calendar-search`]],inputs:{tz:[1,`tz`]},outputs:{openMoment:`openMoment`},decls:39,vars:12,consts:[[1,`label`],[1,`fields`],[`appearance`,`outline`],[3,`selectionChange`,`value`],[3,`value`],[`matInput`,``,`inputmode`,`decimal`,3,`input`,`value`],[`matButton`,`filled`,`type`,`button`,3,`click`,`disabled`],[`mode`,`indeterminate`,`aria-label`,`Триває пошук`],[`role`,`status`],[`appearance`,`outlined`],[`matButton`,`outlined`,`type`,`button`],[`matButton`,`tonal`,`type`,`button`,3,`click`],[`matButton`,`outlined`,`type`,`button`,3,`click`]],template:function(t,e){t&1&&(Di$1(0,`p`,0),ID(1,` \u041A\u043E\u043B\u0438 \u043F\u043B\u0430\u043D\u0435\u0442\u0430 \u0431\u0443\u0434\u0435 \u0432 \u043E\u0431\u0440\u0430\u043D\u043E\u043C\u0443 \u0437\u043D\u0430\u043A\u0443. \u0417 \u0433\u0440\u0430\u0434\u0443\u0441\u043E\u043C \u0437\u043D\u0430\u0439\u0434\u0435\u043C\u043E \u0442\u043E\u0447\u043D\u0456 \u043F\u0440\u043E\u0445\u043E\u0434\u0436\u0435\u043D\u043D\u044F, \u0431\u0435\u0437 \u043D\u044C\u043E\u0433\u043E \u043F\u0435\u0440\u0456\u043E\u0434\u0438.
`),Pc(),Di$1(2,`div`,1)(3,`mat-form-field`,2)(4,`mat-label`),ID(5,`Планета`),Pc(),Di$1(6,`mat-select`,3),Vp(`selectionChange`,function(r){return e.body.set(r.value)}),xI(7,Di,2,3,`mat-option`,4,Mi),Pc()(),Di$1(9,`mat-form-field`,2)(10,`mat-label`),ID(11,`Знак`),Pc(),Di$1(12,`mat-select`,3),Vp(`selectionChange`,function(r){return e.sign.set(r.value)}),xI(13,Ei,2,3,`mat-option`,4,Ti),Pc()(),Di$1(15,`mat-form-field`,2)(16,`mat-label`),ID(17,`Градус (необов’язково)`),Pc(),Di$1(18,`input`,5),Vp(`input`,function(r){return e.degree.set(r.target.value)}),Pc()(),Di$1(19,`mat-form-field`,2)(20,`mat-label`),ID(21,`Період`),Pc(),Di$1(22,`mat-select`,3),Vp(`selectionChange`,function(r){return e.years.set(r.value)}),Di$1(23,`mat-option`,4),ID(24,`1 рік`),Pc(),Di$1(25,`mat-option`,4),ID(26,`3 роки`),Pc(),Di$1(27,`mat-option`,4),ID(28,`10 років`),Pc(),Di$1(29,`mat-option`,4),ID(30,`30 років`),Pc()()()(),Di$1(31,`button`,6),Vp(`click`,function(){return e.search()}),ID(32,`Знайти`),Pc(),CI(33,Ni,1,0,`mat-progress-bar`,7),Di$1(34,`p`,8),ID(35),Pc(),xI(36,Ai,10,2,`mat-card`,9,Ii),CI(38,Oi,2,0,`button`,10)),t&2&&(Nv(6),Rp(`value`,e.body()),Nv(),AI(e.planets),Nv(5),Rp(`value`,e.sign()),Nv(),AI(e.signs),Nv(5),Rp(`value`,e.degree()),Nv(4),Rp(`value`,e.years()),Nv(),Rp(`value`,1),Nv(2),Rp(`value`,3),Nv(2),Rp(`value`,10),Nv(2),Rp(`value`,30),Nv(2),Rp(`disabled`,e.busy()),Nv(2),NI(e.busy()?33:-1),Nv(2),th(e.status()),Nv(),AI(e.results().slice(0,e.limit())),Nv(2),NI(e.results().length>e.limit()?38:-1))},dependencies:[xn,yn,ge,be,he,Ne,ht,_e$1,er,Ji,_e,fe,Oa,Aa,_n],styles:[`[_nghost-%COMP%]{display:block;padding-top:16px}.fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0 12px}.label[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium)}mat-card[_ngcontent-%COMP%]{margin-bottom:12px}mat-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0}`]})}};var Bi=(a,n)=>n.lat+`,`+n.lon;var Ri=(a,n)=>n.title;var Li=(a,n)=>n.id;var Fi=(a,n)=>n.a.id+n.b.id;var zi=(a,n)=>n.index;function Vi(a,n){if(a&1&&(Di$1(0,`mat-option`,7),ID(1),Pc()),a&2){let t=n.$implicit;Rp(`value`,t),Nv(),th(t.label)}}function Hi(a,n){if(a&1&&(Di$1(0,`p`,11),ID(1),Pc()),a&2){let t=WI();Nv(),th(t.cityError())}}function ji(a,n){if(a&1&&(Di$1(0,`p`,29)(1,`span`,30),ID(2),Pc(),Di$1(3,`span`)(4,`span`,13),ID(5,`Година планети`),Pc(),Di$1(6,`strong`),ID(7),Pc()()(),Op(8,`mat-progress-bar`,31),Di$1(9,`p`,32)(10,`span`),ID(11),Pc(),Di$1(12,`span`),ID(13),Pc()()),a&2){let t=n,e=WI();Nv(),Ap(`data-planet`,t.ruler),Nv(),th(e.planet(t.ruler).symbol),Nv(5),th(e.planet(t.ruler).label),Nv(),Rp(`value`,e.progress()),Nv(3),nh(``,e.time(t.start),` – `,e.time(t.end)),Nv(2),Bc(`ще `,e.minutesLeft(),` хв`)}}function $i(a,n){a&1&&(Di$1(0,`p`,14),ID(1,` Тут Сонце в цей день не сходить або не заходить, тому планетарні години не визначаються. `),Pc())}function Wi(a,n){if(a&1&&(Di$1(0,`div`)(1,`dt`),ID(2,`День планети`),Pc(),Di$1(3,`dd`),ID(4),Pc()(),Di$1(5,`div`)(6,`dt`),ID(7,`Схід / захід`),Pc(),Di$1(8,`dd`),ID(9),Pc()()),a&2){let t=n,e=WI();Nv(4),nh(``,e.planet(t.ruler).symbol,` `,e.planet(t.ruler).label),Nv(5),nh(``,e.time(t.sunrise),` / `,e.time(t.sunset))}}function Gi(a,n){if(a&1&&(Di$1(0,`li`,21)(1,`span`,34),ID(2),Pc(),Di$1(3,`span`,30),ID(4),Pc(),Di$1(5,`span`,35),ID(6),Pc(),Di$1(7,`span`,36),ID(8),Pc()()),a&2){let t=n.$implicit,e=WI(3);Zp(`current`,e.current()?.index===t.index),Ap(`aria-current`,e.current()?.index===t.index?`time`:null),Nv(2),th(t.index),Nv(),Ap(`data-planet`,t.ruler),Nv(),th(e.planet(t.ruler).symbol),Nv(2),th(e.planet(t.ruler).label),Nv(2),nh(``,e.time(t.start),` – `,e.time(t.end))}}function Xi(a,n){if(a&1&&(Di$1(0,`section`)(1,`h2`),ID(2),Pc(),Di$1(3,`ol`),xI(4,Gi,9,9,`li`,33,zi),Pc()()),a&2){let t=WI().$implicit;Nv(2),th(t.title),Nv(2),AI(t.hours)}}function Qi(a,n){if(a&1&&CI(0,Xi,6,1,`section`),a&2){let t=n.$implicit;NI(t.hours.length?0:-1)}}function qi(a,n){if(a&1&&(Di$1(0,`p`,20),ID(1),Pc()),a&2){let t=n,e=WI();Nv(),ih(` `,t.symbol,` `,t.label,` у `,e.signs[t.sign].symbol,` `,e.signs[t.sign].label,` · `,e.degreeText(t.degree),` · `,t.retro?`ретроградний рух`:`прямий рух`,` `)}}function Ki(a,n){if(a&1){let t=FI();Di$1(0,`li`)(1,`button`,37),Vp(`click`,function(){let i=Iu(t).$implicit,r=WI();return Du(r.focused.set(i.id))}),Di$1(2,`span`,30),ID(3),Pc(),Di$1(4,`span`,35),ID(5),Pc(),Di$1(6,`span`,36),ID(7),Pc()()()}if(a&2){let t=n.$implicit,e=WI();Nv(),Zp(`current`,e.focused()===t.id),Ap(`aria-pressed`,e.focused()===t.id),Nv(),Ap(`data-planet`,t.id),Nv(),th(t.symbol),Nv(2),nh(``,t.label,` `,t.retro?`℞`:``),Nv(2),rh(``,e.signs[t.sign].symbol,` `,e.signs[t.sign].label,` `,e.degreeText(t.degree))}}function Zi(a,n){if(a&1&&(Di$1(0,`li`,21)(1,`span`,30),ID(2),Pc(),Di$1(3,`span`,35),ID(4),Pc(),Di$1(5,`span`,36),ID(6),Pc()()),a&2){let t=n.$implicit;Nv(2),th(t.symbol),Nv(2),rh(``,t.a.label,` · `,t.label,` · `,t.b.label),Nv(2),Bc(``,t.orb.toFixed(2),`°`)}}function Ui(a,n){a&1&&(Di$1(0,`li`),ID(1,`Немає основних аспектів.`),Pc())}function Yi(a,n){if(a&1){let t=FI();Di$1(0,`mg-calendar-search`,38),Vp(`openMoment`,function(i){Iu(t);let r=WI();return Du(r.open(i))}),Pc()}if(a&2){let t=WI();Rp(`tz`,t.location().tz)}}var rn=class a{constructor(){this.cities=T(Ke$1);this.location=Pe(Qe$1[0]);this.cityText=Pe(Qe$1[0].name);this.cityOptions=Pe([]);this.cityError=Pe(``);this.chosen=Pe(null);this.now=Pe(new Date);this.at=ft$1(()=>this.chosen()??this.now());this.focused=Pe(`Sun`);this.tab=Pe(0);this.day=ft$1(()=>Da(this.at(),this.location()));this.current=ft$1(()=>{let n=this.at();return this.day()?.hours.find(t=>n>=t.start&&n<t.end)??null});this.progress=ft$1(()=>{let n=this.current();return n?(+this.at()-+n.start)/(+n.end-+n.start)*100:0});this.minutesLeft=ft$1(()=>{let n=this.current();return n?Math.ceil((+n.end-+this.at())/6e4):0});this.groups=ft$1(()=>{let n=this.day()?.hours??[];return[{title:`Денні години`,hours:n.slice(0,12)},{title:`Нічні години`,hours:n.slice(12)}]});this.positions=ft$1(()=>Ie(this.at()));this.focus=ft$1(()=>this.positions().find(n=>n.id===this.focused()));this.aspects=ft$1(()=>De(this.positions()));this.moon=ft$1(()=>Ea(this.at(),this.location().tz));this.planet=Me;this.signs=Jt;this.degreeText=Ia;let n=setInterval(()=>this.now.set(new Date),15e3);T(pe).onDestroy(()=>{clearInterval(n),clearTimeout(this.timer),this.request?.abort()})}time(n){return Bt(n,this.location().tz).time}dateTime(n){return n?new Intl.DateTimeFormat(`uk-UA`,{timeZone:this.location().tz,day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`}).format(n):`—`}inputValue(){return en(this.at(),this.location().tz)}setMoment(n){let t=Yt(n,this.location().tz);n&&Number.isFinite(t.getTime())&&this.chosen.set(t)}setDay(n){n&&this.setMoment(n+`T12:00`)}dateValue(){return Bt(this.at(),this.location().tz).date}showNow(){this.now.set(new Date),this.chosen.set(null)}open(n){this.chosen.set(n.at),this.focused.set(n.body),this.tab.set(1)}typeCity(n){this.cityText.set(n),this.cityError.set(``),clearTimeout(this.timer),this.request?.abort(),this.cityOptions.set(n.trim()?this.cities.local(n):[]),!(n.trim().length<2)&&(this.timer=setTimeout(()=>{this.searchCity(n.trim())},300))}async searchCity(n){let t=this.request=new AbortController;try{let e=await this.cities.search(n,t.signal);if(t.signal.aborted)return;this.cityOptions.set(e),e.length||this.cityError.set(`Місто не знайдено`)}catch{t.signal.aborted||this.cityError.set(`Пошук міст недоступний. Спробуйте ще раз.`)}}pickCity(n){this.location.set(n),this.cityText.set(n.name),this.cityError.set(``)}leaveCity(){setTimeout(()=>this.cityText.set(this.location().name),200)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=rI({type:a,selectors:[[`ng-component`]],decls:95,vars:25,consts:[[`cityList`,`matAutocomplete`],[1,`calendar`],[1,`title`],[1,`controls`],[`appearance`,`outline`],[`matInput`,``,`autocomplete`,`off`,3,`input`,`focus`,`blur`,`value`,`matAutocomplete`],[`autoActiveFirstOption`,``,3,`optionSelected`],[3,`value`],[`label`,`Дата`,3,`valueChange`,`value`],[`matInput`,``,`type`,`time`,3,`change`,`value`],[`type`,`button`,3,`click`,`matButton`],[`role`,`alert`,1,`error`],[`appearance`,`filled`,1,`hero`],[1,`label`],[`role`,`status`],[1,`facts`],[`mat-stretch-tabs`,`false`,`mat-align-tabs`,`start`,`animationDuration`,`150ms`,3,`selectedIndexChange`,`selectedIndex`],[`label`,`Години`],[1,`columns`],[`label`,`Планети`],[1,`focus`],[1,`hour`],[`label`,`Місяць`],[`appearance`,`outlined`,1,`moon`],[`aria-hidden`,`true`,1,`emoji`],[`label`,`Фаза на дату`,3,`valueChange`,`value`],[`label`,`Пошук`],[`matTabContent`,``],[1,`label`,`note`],[1,`ruler`],[1,`glyph`],[`mode`,`determinate`,`aria-label`,`Скільки минуло від планетарної години`,3,`value`],[1,`range`],[1,`hour`,3,`current`],[1,`number`],[1,`name`],[1,`when`],[`type`,`button`,1,`row`,3,`click`],[3,`openMoment`,`tz`]],template:function(t,e){if(t&1&&(Di$1(0,`div`,1)(1,`header`,2)(2,`h1`),ID(3,`Планетарні години`),Pc()(),Di$1(4,`div`,3)(5,`mat-form-field`,4)(6,`mat-label`),ID(7,`Місто`),Pc(),Di$1(8,`input`,5),Vp(`input`,function(r){return e.typeCity(r.target.value)})(`focus`,function(r){return r.target.select()})(`blur`,function(){return e.leaveCity()}),Pc(),Di$1(9,`mat-autocomplete`,6,0),Vp(`optionSelected`,function(r){return e.pickCity(r.option.value)}),xI(11,Vi,2,2,`mat-option`,7,Bi),Pc()(),Di$1(13,`mg-date-field`,8),Vp(`valueChange`,function(r){return e.setMoment(r+`T`+e.inputValue().slice(11))}),Pc(),Di$1(14,`mat-form-field`,4)(15,`mat-label`),ID(16,`Час`),Pc(),Di$1(17,`input`,9),Vp(`change`,function(r){return e.setMoment(e.inputValue().slice(0,10)+`T`+r.target.value)}),Pc()(),Di$1(18,`button`,10),Vp(`click`,function(){return e.showNow()}),ID(19,` Зараз `),Pc()(),CI(20,Hi,2,1,`p`,11),Di$1(21,`mat-card`,12)(22,`mat-card-content`)(23,`p`,13),ID(24),Pc(),CI(25,ji,14,7)(26,$i,2,0,`p`,14),Pc()(),Di$1(27,`dl`,15),CI(28,Wi,10,4),Di$1(29,`div`)(30,`dt`),ID(31,`Місяць`),Pc(),Di$1(32,`dd`),ID(33),Pc()(),Di$1(34,`div`)(35,`dt`),ID(36,`Сонце`),Pc(),Di$1(37,`dd`),ID(38),Pc()()(),Di$1(39,`mat-tab-group`,16),Vp(`selectedIndexChange`,function(r){return e.tab.set(r)}),Di$1(40,`mat-tab`,17)(41,`div`,18),xI(42,Qi,1,1,null,null,Ri),Pc()(),Di$1(44,`mat-tab`,19),CI(45,qi,2,6,`p`,20),Di$1(46,`div`,18)(47,`section`)(48,`h2`),ID(49,`Положення`),Pc(),Di$1(50,`ul`),xI(51,Ki,8,10,`li`,null,Li),Pc()(),Di$1(53,`section`)(54,`h2`),ID(55,`Аспекти`),Pc(),Di$1(56,`p`,13),ID(57,`Орбіс ±6°, для секстиля ±4°.`),Pc(),Di$1(58,`ul`),xI(59,Zi,7,5,`li`,21,Fi,!1,Ui,2,0,`li`),Pc()()()(),Di$1(62,`mat-tab`,22)(63,`mat-card`,23)(64,`mat-card-content`)(65,`span`,24),ID(66),Pc(),Di$1(67,`h2`),ID(68),Pc(),Di$1(69,`dl`)(70,`dt`),ID(71,`Освітленість`),Pc(),Di$1(72,`dd`),ID(73),Pc(),Di$1(74,`dt`),ID(75,`Вік`),Pc(),Di$1(76,`dd`),ID(77),Pc(),Di$1(78,`dt`),ID(79,`Рух`),Pc(),Di$1(80,`dd`),ID(81),Pc(),Di$1(82,`dt`),ID(83,`Наступна повня`),Pc(),Di$1(84,`dd`),ID(85),Pc(),Di$1(86,`dt`),ID(87,`Наступний молодик`),Pc(),Di$1(88,`dd`),ID(89),Pc()(),Di$1(90,`mg-date-field`,25),Vp(`valueChange`,function(r){return e.setDay(r)}),Pc()()()(),Di$1(91,`mat-tab`,26),Cp(92,Yi,1,1,`ng-template`,27),Pc()(),Di$1(93,`p`,28),ID(94,` Тропічний зодіак, геоцентричні положення. Астрономічні розрахунки: Astronomy Engine і SunCalc. Астрологічні трактування є езотеричною традицією, а не науково підтвердженими впливами. `),Pc()()),t&2){let i,r,c,f=JI(10);Nv(8),Rp(`value`,e.cityText())(`matAutocomplete`,f),Nv(3),AI(e.cityOptions()),Nv(2),Rp(`value`,e.inputValue().slice(0,10)),Nv(4),Rp(`value`,e.inputValue().slice(11)),Nv(),Rp(`matButton`,e.chosen()?`filled`:`tonal`),Nv(2),NI(e.cityError()?20:-1),Nv(4),nh(` `,e.location().name,` · `,e.chosen()?e.dateTime(e.at()):`зараз `+e.time(e.at()),` `),Nv(),NI((i=e.current())?25:26,i),Nv(3),NI((r=e.day())?28:-1,r),Nv(5),nh(``,e.moon().emoji,` `,e.moon().name),Nv(5),nh(``,e.signs[e.positions()[0].sign].symbol,` `,e.signs[e.positions()[0].sign].label),Nv(),Rp(`selectedIndex`,e.tab()),Nv(3),AI(e.groups()),Nv(3),NI((c=e.focus())?45:-1,c),Nv(6),AI(e.positions()),Nv(8),AI(e.aspects()),Nv(7),th(e.moon().emoji),Nv(2),th(e.moon().name),Nv(5),th(e.moon().lit),Nv(4),th(e.moon().age),Nv(4),th(e.moon().waxing?`зростає`:`спадає`),Nv(4),th(e.dateTime(e.moon().nextFull)),Nv(4),th(e.dateTime(e.moon().nextNew)),Nv(),Rp(`value`,e.dateValue())}},dependencies:[Oa$1,St,At,_n,Ue$1,xn,yn,ge,be,he,Ne,ht,_e$1,er,Ji,_e,fe,ga,qe,Ke,ha,Ee],styles:[`[_nghost-%COMP%]{display:block;font:var(--%NS%mat-sys-body-large)}.calendar[_ngcontent-%COMP%]{max-width:880px;margin:auto}.title[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-headline-medium);margin:0}h2[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);margin:20px 0 8px}.controls[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr auto;gap:0 12px;align-items:start}.controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:8px}.label[_ngcontent-%COMP%], dt[_ngcontent-%COMP%], .number[_ngcontent-%COMP%], .when[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium)}.error[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);margin-top:0}.hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0 0 8px}.ruler[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px}.ruler[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]:last-child{display:grid}.ruler[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-display-small)}.ruler[_ngcontent-%COMP%]   .glyph[_ngcontent-%COMP%]{font-size:56px;width:64px;line-height:1}.range[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding-top:8px}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:12px 0}.facts[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:12px;padding:8px 12px}dd[_ngcontent-%COMP%]{margin:0}.columns[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:0 24px;align-items:start}ol[_ngcontent-%COMP%], ul[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}.hour[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]{display:grid;align-items:center;gap:10px;padding:10px 8px;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.hour[_ngcontent-%COMP%]{grid-template-columns:auto 28px 1fr auto}ul[_ngcontent-%COMP%]   .hour[_ngcontent-%COMP%]{grid-template-columns:28px 1fr auto}.row[_ngcontent-%COMP%]{grid-template-columns:28px 1fr auto;width:100%;background:none;border-width:0 0 1px;text-align:left}.hour.current[_ngcontent-%COMP%], .row.current[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-primary-container);color:var(--%NS%mat-sys-on-primary-container);border-radius:12px}.current[_ngcontent-%COMP%]   .number[_ngcontent-%COMP%], .current[_ngcontent-%COMP%]   .when[_ngcontent-%COMP%]{color:inherit}.number[_ngcontent-%COMP%]{min-width:2ch}.glyph[_ngcontent-%COMP%]{font-size:22px;text-align:center}.glyph[data-planet=Sun][_ngcontent-%COMP%]{color:light-dark(#8a5a00,#ffc94d)}.glyph[data-planet=Moon][_ngcontent-%COMP%]{color:light-dark(#4f6275,#cfe0f5)}.glyph[data-planet=Mars][_ngcontent-%COMP%]{color:light-dark(#b3261e,#ff8a80)}.glyph[data-planet=Mercury][_ngcontent-%COMP%]{color:light-dark(#00696b,#6fd8d9)}.glyph[data-planet=Jupiter][_ngcontent-%COMP%]{color:light-dark(#1a5cc2,#9ec1ff)}.glyph[data-planet=Venus][_ngcontent-%COMP%]{color:light-dark(#2e6b30,#9ad69c)}.glyph[data-planet=Saturn][_ngcontent-%COMP%]{color:light-dark(#5c5750,#d0c5b4)}.focus[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.moon[_ngcontent-%COMP%]{margin-top:16px}.emoji[_ngcontent-%COMP%]{font-size:72px;line-height:1.2}.moon[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr;gap:8px 16px}.note[_ngcontent-%COMP%]{margin-top:24px}@media(max-width:600px){.controls[_ngcontent-%COMP%]{grid-template-columns:1fr}.controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin:0 0 16px}}`]})}};export{rn as default};