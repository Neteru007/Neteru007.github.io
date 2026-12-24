import{n as s,t as r}from"./chunk-CC-0UoeF.js";import{$ as Kh,An as jP,Bn as lI,Bt as VP,C as EI,Cr as wc,Dn as hp,Dr as xE,Dt as RE,Er as wr$1,Et as R,F as GI,Fn as jo,Fr as yr,Ft as Tp,G as Ic,Gn as me,In as jp,Jt as Xh,K as J,Kn as mo$1,Lr as z,M as Fo,N as Fp,Nr as ye$1,Nt as Te,Or as xP,Pr as yp,Q as Kc,Qt as Yl,R as He,Rn as ky,Rt as Uh,S as Dp,Sr as wI,T as Ep,Tn as gp,Un as mI,Ut as Vp,V as Ho,Vn as lp,Vt as Vh,X as Jt,Xn as nI,Xt as Yc,Y as Jh,Zn as nh,_ as Cn$1,a as AP,an as ae$1,at as Me,b as DI,bn as eg,br as vt,c as Ap,ct as N,dn as bm,er as oI,et as LE,fn as br$1,fr as th,g as Ch,gn as de,gt as PP,in as aD,ir as pp,it as M$1,j as Fn$1,jr as xp,jt as TI,k as Fh,kr as xa,lr as sp,m as Bp,mn as cp,n as $h,on as au,ot as Mi$1,p as Bo,pr as ti,q as JE,qn as mp,sr as rI,t as $g,tn as Zl,tr as om,tt as LI,u as BP,un as bl,ut as Ni$1,v as Cp,vr as vI,w as Ec,wn as gi$1,x as Dc,xn as ev,y as DD,yn as eI,yr as vr$1,yt as Pn$1,z as Hh}from"./chunk-LxDEXhzF.js";import{i as Me$1}from"./chunk-nl4zHcqb.js";import"./main-XQEKXZ5I.js";import{g as en,h as ce,i as H,s as O,y as on}from"./chunk-DZIk_S4s.js";import{c as r1,i as a1,n as P2,o as d2}from"./chunk-DOGFnY2M.js";import{A as vn$1,D as rt,E as re$1,M as y,S as oe$1,T as qe,_ as et,a as Fn$2,c as Je,f as Xe$1,h as dt,i as C$1,j as wn$1,k as v,l as L,m as bn$1,o as Gn,p as ae$2,s as H$1,t as $e,u as Ln$1,v as gn$1,w as pt,x as mi$1,y as ht}from"./chunk-CeNPpaOy.js";import{a as yn$1,i as xn$1,n as _t,r as wt,t as Zt}from"./chunk-Cf29o9B7.js";import{a as bt,c as ot,d as we,i as _e$1,l as rt$1,n as Ne$1,o as er$1,r as Se,s as ie$1,t as Ji$1,u as ut}from"./chunk-buW-_ihE.js";var ci=(()=>{class a{_animationsDisabled=Fn$2();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(e){return new(e||a)};static ɵcmp=xE({type:a,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(e,i){e&2&&Ap(`mat-pseudo-checkbox-indeterminate`,i.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,i.state===`checked`)(`mat-pseudo-checkbox-disabled`,i.disabled)(`mat-pseudo-checkbox-minimal`,i.appearance===`minimal`)(`mat-pseudo-checkbox-full`,i.appearance===`full`)(`_mat-animation-noopable`,i._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(e,i){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return a})();var Pe=new R(`MAT_OPTION_PARENT_COMPONENT`);var Re=new R(`MatOptgroup`);var Ie=class{source;isUserInput;constructor(n,t=!1){this.source=n,this.isUserInput=t}};var Bt=(()=>{class a{_element=N(br$1);_changeDetectorRef=N(PP);_parent=N(Pe,{optional:!0});group=N(Re,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=N(ae$2).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=jo(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new He;_text;_stateChanges=new J;constructor(){let t=N(Je);t.load(_t),t.load(et),this._signalDisableRipple=!!this._parent&&Ho(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,e){let i=this._getHostElement();typeof i.focus==`function`&&i.focus(e)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!$e(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new Ie(this,t))}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`text`],e=[[[`mat-icon`]],`*`],i=[`mat-icon`,`*`];function r(s,b){if(s&1&&mp(0,`mat-pseudo-checkbox`,1),s&2){let c=mI();gp(`disabled`,c.disabled)(`state`,c.selected?`checked`:`unchecked`)}}function o(s,b){if(s&1&&mp(0,`mat-pseudo-checkbox`,3),s&2){let c=mI();gp(`disabled`,c.disabled)}}function d(s,b){if(s&1&&(gi$1(0,`span`,4),GI(1),Ec()),s&2){let c=mI();ev(),wc(`(`,c.group.label,`)`)}}return xE({type:a,selectors:[[`mat-option`]],viewQuery:function(b,c){if(b&1&&Cp(t,7),b&2){let p;DI(p=wI())&&(c._text=p.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(b,c){b&1&&Dp(`click`,function(){return c._selectViaInteraction()})(`keydown`,function(g){return c._handleKeydown(g)}),b&2&&(Ep(`id`,c.id),hp(`aria-selected`,c.selected)(`aria-disabled`,c.disabled.toString()),Ap(`mdc-list-item--selected`,c.selected)(`mat-mdc-option-multiple`,c.multiple)(`mat-mdc-option-active`,c.active)(`mdc-list-item--disabled`,c.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,jP]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:i,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(b,c){b&1&&(vI(e),JE(0,r,1,2,`mat-pseudo-checkbox`,1),EI(1),gi$1(2,`span`,2,0),EI(4,1),Ec(),JE(5,o,1,1,`mat-pseudo-checkbox`,3),JE(6,d,2,1,`span`,4),mp(7,`div`,5)),b&2&&(eI(c.multiple?0:-1),ev(5),eI(!c.multiple&&c.selected&&!c.hideSingleSelectionIndicator?5:-1),ev(),eI(c.group&&c.group._inert?6:-1),ev(),gp(`matRippleTrigger`,c._getHostElement())(`matRippleDisabled`,c.disabled||c.disableRipple))},dependencies:[ci,Zt],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return a})();function dn(a,n,t){if(t.length){let e=n.toArray(),i=t.toArray(),r=0;for(let o=0;o<a+1;o++)e[o].group&&e[o].group===i[r]&&r++;return r}return 0}function mn(a,n,t,e){return a<t?a:a+n>t+e?Math.max(0,a-e+n):t}var hr=20;var pn=(()=>{class a{_ngZone=N(Me);_platform=N(C$1);_renderer=N(vr$1).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new J;_scrolledCount=0;scrollContainers=new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let e=this.scrollContainers.get(t);e&&(e.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=hr){return this._platform.isBrowser?new M$1(e=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let i=t>0?this._scrolled.pipe(Hh(t)).subscribe(e):this._scrolled.subscribe(e);return this._scrolledCount++,()=>{i.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Ch()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,e)=>this.deregister(e)),this._scrolled.complete()}ancestorScrolled(t,e){let i=this.getAncestorScrollContainers(t);return this.scrolled(e).pipe(Fn$1(r=>!r||i.indexOf(r)>-1))}getAncestorScrollContainers(t){let e=[];return this.scrollContainers.forEach((i,r)=>{this._targetContainsElement(r,t)&&e.push(r)}),e}_targetContainsElement(t,e){let i=v(e),r=t.getElementRef().nativeElement;do if(i==r)return!0;while(i=i.parentElement);return!1}static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var di=(()=>{class a{elementRef=N(br$1);scrollDispatcher=N(pn);ngZone=N(Me);dir=N(pt,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new J;_renderer=N(xa);_cleanupScroll;_elementScrolled=new J;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let e=this.elementRef.nativeElement,i=this.dir&&this.dir.value==`rtl`;t.left??=i?t.end:t.start,t.right??=i?t.start:t.end,t.bottom!=null&&(t.top=e.scrollHeight-e.clientHeight-t.bottom),i&&bn$1()!=L.NORMAL?(t.left!=null&&(t.right=e.scrollWidth-e.clientWidth-t.left),bn$1()==L.INVERTED?t.left=t.right:bn$1()==L.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=e.scrollWidth-e.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let e=this.elementRef.nativeElement;gn$1()?e.scrollTo(t):(t.top!=null&&(e.scrollTop=t.top),t.left!=null&&(e.scrollLeft=t.left))}measureScrollOffset(t){let e=`left`,i=`right`,r=this.elementRef.nativeElement;if(t==`top`)return r.scrollTop;if(t==`bottom`)return r.scrollHeight-r.clientHeight-r.scrollTop;let o=this.dir&&this.dir.value==`rtl`;return t==`start`?t=o?i:e:t==`end`&&(t=o?e:i),o&&bn$1()==L.INVERTED?t==e?r.scrollWidth-r.clientWidth-r.scrollLeft:r.scrollLeft:o&&bn$1()==L.NEGATED?t==e?r.scrollLeft+r.scrollWidth-r.clientWidth:-r.scrollLeft:t==e?r.scrollLeft:r.scrollWidth-r.clientWidth-r.scrollLeft}static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return a})();var br=20;var Ot=(()=>{class a{_platform=N(C$1);_listeners;_viewportSize=null;_change=new J;_document=N(Fo);constructor(){let t=N(Me),e=N(vr$1).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let i=r=>this._change.next(r);this._listeners=[e.listen(`window`,`resize`,i),e.listen(`window`,`orientationchange`,i)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:e,height:i}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+i,right:t.left+e,height:i,width:e}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,e=this._getWindow(),i=t.documentElement,r=i.getBoundingClientRect();return{top:-r.top||t.body?.scrollTop||e.scrollY||i.scrollTop||0,left:-r.left||t.body?.scrollLeft||e.scrollX||i.scrollLeft||0}}change(t=br){return t>0?this._change.pipe(Hh(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var fe=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({})}return a})();var Kn=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[Gn,fe,Gn,fe]})}return a})();var Ae=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}};var qn=class extends Ae{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,t,e,i,r,o){super(),this.component=n,this.viewContainerRef=t,this.injector=e,this.projectableNodes=i,this.bindings=r||null,this.directives=o||null}};var Ft=class extends Ae{templateRef;viewContainerRef;context;injector;constructor(n,t,e,i){super(),this.templateRef=n,this.viewContainerRef=t,this.context=e,this.injector=i}get origin(){return this.templateRef.elementRef}attach(n,t=this.context){return this.context=t,super.attach(n)}detach(){return this.context=void 0,super.detach()}};var Qn=class extends Ae{element;constructor(n){super(),this.element=n instanceof br$1?n.nativeElement:n}};var un=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof qn)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof Ft)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof Qn)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var hn=class extends un{outletElement;_appRef;_defaultInjector;constructor(n,t,e){super(),this.outletElement=n,this._appRef=t,this._defaultInjector=e}attachComponentPortal(n){let t;if(n.viewContainerRef){let e=n.injector||n.viewContainerRef.injector,i=e.get(Cn$1,null,{optional:!0})||void 0;t=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:e,ngModuleRef:i,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let e=this._appRef,i=n.injector||this._defaultInjector||ae$1.NULL,r=i.get(me,e.injector);t=BP(n.component,{elementInjector:i,environmentInjector:r,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),e.attachView(t.hostView),this.setDisposeFn(()=>{e.viewCount>0&&e.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=n,t}attachTemplatePortal(n){let t=n.viewContainerRef,e=t.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return e.rootNodes.forEach(i=>this.outletElement.appendChild(i)),e.detectChanges(),this.setDisposeFn(()=>{let i=t.indexOf(e);i!==-1&&t.remove(i)}),this._attachedPortal=n,e}attachDomPortal=n=>{let t=n.element;t.parentNode;let e=this.outletElement.ownerDocument.createComment(`dom-portal`);t.parentNode.insertBefore(e,t),this.outletElement.appendChild(t),this._attachedPortal=n,super.setDisposeFn(()=>{e.parentNode&&e.parentNode.replaceChild(t,e)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var mi=(()=>{class a extends Ft{constructor(){let t=N(yr),e=N(Ni$1);super(t,e)}static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,selectors:[[``,`cdkPortal`,``]],exportAs:[`cdkPortal`],features:[sp]})}return a})();var Un=(()=>{class a extends un{_moduleRef=N(Cn$1,{optional:!0});_document=N(Fo);_viewContainerRef=N(Ni$1);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new He;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let e=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,i=e.createComponent(t.component,{index:e.length,injector:t.injector||e.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0});return e!==this._viewContainerRef&&this._getRootNode().appendChild(i.hostView.rootNodes[0]),super.setDisposeFn(()=>i.destroy()),this._attachedPortal=t,this._attachedRef=i,this.attached.emit(i),i}attachTemplatePortal(t){t.setAttachedHost(this);let e=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=e,this.attached.emit(e),e}attachDomPortal=t=>{let e=t.element;e.parentNode;let i=this._document.createComment(`dom-portal`);t.setAttachedHost(this),e.parentNode.insertBefore(i,e),this._getRootNode().appendChild(e),this._attachedPortal=t,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(e,i)})};_getRootNode(){let t=this._viewContainerRef.element.nativeElement;return t.nodeType===t.ELEMENT_NODE?t:t.parentNode}static ɵfac=(()=>{let t;return function(i){return(t||(t=bm(a)))(i||a)}})();static ɵdir=LE({type:a,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[sp]})}return a})();var pi=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({})}return a})();var ui=gn$1();function yi(a){return new bn(a.get(Ot),a.get(Fo))}var bn=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,t){this._viewportRuler=n,this._document=t}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||``,this._previousHTMLStyles.top=n.style.top||``,n.style.left=Ln$1(-this._previousScrollPosition.left),n.style.top=Ln$1(-this._previousScrollPosition.top),n.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,t=this._document.body,e=n.style,i=t.style,r=e.scrollBehavior||``,o=i.scrollBehavior||``;this._isEnabled=!1,e.left=this._previousHTMLStyles.left,e.top=this._previousHTMLStyles.top,n.classList.remove(`cdk-global-scrollblock`),ui&&(e.scrollBehavior=i.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),ui&&(e.scrollBehavior=r,i.scrollBehavior=o)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let t=this._document.documentElement,e=this._viewportRuler.getViewportSize();return t.scrollHeight>e.height||t.scrollWidth>e.width}};function Ci(a,n){return new gn(a.get(pn),a.get(Me),a.get(Ot),n)}var gn=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,t,e,i){this._scrollDispatcher=n,this._ngZone=t,this._viewportRuler=e,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(Fn$1(t=>!t||!this._overlayRef.overlayElement.contains(t.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let t=this._viewportRuler.getViewportScrollPosition().top;Math.abs(t-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var Ne=class{enable(){}disable(){}attach(){}};function Jn(a,n){return n.some(t=>{let e=a.bottom<t.top,i=a.top>t.bottom,r=a.right<t.left,o=a.left>t.right;return e||i||r||o})}function hi(a,n){return n.some(t=>{let e=a.top<t.top,i=a.bottom>t.bottom,r=a.left<t.left,o=a.right>t.right;return e||i||r||o})}function re(a,n){return new fn(a.get(pn),a.get(Ot),a.get(Me),n)}var fn=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,t,e,i){this._scrollDispatcher=n,this._viewportRuler=t,this._ngZone=e,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:e,height:i}=this._viewportRuler.getViewportSize();Jn(t,[{width:e,height:i,bottom:i,right:e,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var xi=(()=>{class a{_injector=N(ae$1);noop=()=>new Ne;close=t=>Ci(this._injector,t);block=()=>yi(this._injector);reposition=t=>re(this._injector,t);static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var ie=class{positionStrategy;scrollStrategy=new Ne;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let t=Object.keys(n);for(let e of t)n[e]!==void 0&&(this[e]=n[e])}}};var _n=class{connectionPair;scrollableViewProperties;constructor(n,t){this.connectionPair=n,this.scrollableViewProperties=t}};var ki=(()=>{class a{_attachedOverlays=[];_document=N(Fo);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let e=this._attachedOverlays.indexOf(t);e>-1&&this._attachedOverlays.splice(e,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,e,i){return i.observers.length<1?!1:t.eventPredicate?t.eventPredicate(e):!0}static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var wi=(()=>{class a extends ki{_ngZone=N(Me);_renderer=N(vr$1).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let e=this._attachedOverlays;for(let i=e.length-1;i>-1;i--){let r=e[i];if(this.canReceiveEvent(r,t,r._keydownEvents)){this._ngZone.run(()=>r._keydownEvents.next(t));break}}};static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var Si=(()=>{class a extends ki{_platform=N(C$1);_ngZone=N(Me);_renderer=N(vr$1).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let e=this._document.body,i={capture:!0},r=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[r.listen(e,`pointerdown`,this._pointerDownListener,i),r.listen(e,`click`,this._clickListener,i),r.listen(e,`auxclick`,this._clickListener,i),r.listen(e,`contextmenu`,this._clickListener,i)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=e.style.cursor,e.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=y(t)};_clickListener=t=>{let e=y(t),i=t.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:e;this._pointerDownEventTarget=null;let r=this._attachedOverlays.slice();for(let o=r.length-1;o>-1;o--){let d=r[o],s=d._outsidePointerEvents;if(!(!d.hasAttached()||!this.canReceiveEvent(d,t,s))){if(bi(d.overlayElement,e)||bi(d.overlayElement,i))break;this._ngZone?this._ngZone.run(()=>s.next(t)):s.next(t)}}};static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();function bi(a,n){let t=typeof ShadowRoot<`u`&&ShadowRoot,e=n;for(;e;){if(e===a)return!0;e=t&&e instanceof ShadowRoot?e.host:e.parentNode}return!1}var Mi=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵcmp=xE({type:a,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(e,i){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return a})();var Oi=(()=>{class a{_platform=N(C$1);_containerElement;_document=N(Fo);_styleLoader=N(Je);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t=`cdk-overlay-container`;if(this._platform.isBrowser||vn$1()){let i=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let r=0;r<i.length;r++)i[r].remove()}let e=this._document.createElement(`div`);e.classList.add(t),vn$1()?e.setAttribute(`platform`,`test`):this._platform.isBrowser||e.setAttribute(`platform`,`server`),this._document.body.appendChild(e),this._containerElement=e}_loadStyles(){this._styleLoader.load(Mi)}static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var ta=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,t,e,i){this._renderer=t,this._ngZone=e,this.element=n.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=t.listen(this.element,`click`,i)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents=`none`,n.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function ea(a){return a&&a.nodeType===1}var Zn=jo([]);var vn=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new J;_attachments=new J;_detachments=new J;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new J;_outsidePointerEvents=new J;_afterNextRenderRef;constructor(n,t,e,i,r,o,d,s,b,c=!1,p,g){this._portalOutlet=n,this._host=t,this._pane=e,this._config=i,this._ngZone=r,this._keyboardDispatcher=o,this._document=d,this._location=s,this._outsideClickDispatcher=b,this._animationsDisabled=c,this._injector=p,this._renderer=g,i.scrollStrategy&&(this._scrollStrategy=i.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=i.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(n);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),th(()=>{Zn.update(e=>e.includes(this)?e:[...e,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=ky(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation===`pop-state`){let e=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>e.unsubscribe()}else this._config.disposeOnNavigation===`url-change`&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof t?.onDestroy==`function`&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),th(()=>{Zn.update(t=>t.filter(e=>e!==this))}),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,th(()=>{Zn.update(t=>t.filter(e=>e!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=r(r({},this._config),n),this._updateElementSize()}setDirection(n){this._config=s(r({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n==`string`?n:n.value:`ltr`}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=Ln$1(this._config.width),n.height=Ln$1(this._config.height),n.minWidth=Ln$1(this._config.minWidth),n.minHeight=Ln$1(this._config.minHeight),n.maxWidth=Ln$1(this._config.maxWidth),n.maxHeight=Ln$1(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?``:`none`}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;ea(n)?n.after(this._host):n?.type===`parent`?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let n=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new ta(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,t,e){let i=H$1(t||[]).filter(r=>!!r);i.length&&(e?n.classList.add(...i):n.classList.remove(...i))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=ky(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(t){if(n)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}};var gi=`cdk-overlay-connected-position-bounding-box`;var gr=/([A-Za-z%]+)$/;function Fe(a,n){return new yn(n,a.get(Ot),a.get(Fo),a.get(C$1),a.get(Oi))}var yn=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new J;_resizeSubscription=z.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation=`global`;positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,t,e,i,r){this._viewportRuler=t,this._document=e,this._platform=i,this._overlayContainer=r,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(gi),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,t=this._overlayRect,e=this._viewportRect,i=this._containerRect,r=[],o;for(let d of this._preferredPositions){let s=this._getOriginPoint(n,i,d),b=this._getOverlayPoint(s,t,d),c=this._getOverlayFit(b,t,e,d);if(c.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(d,s);return}if(this._canFitWithFlexibleDimensions(c,b,e)){r.push({position:d,origin:s,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(s,d)});continue}(!o||o.overlayFit.visibleArea<c.visibleArea)&&(o={overlayFit:c,overlayPoint:b,originPoint:s,position:d,overlayRect:t})}if(r.length){let d=null,s=-1;for(let b of r){let c=b.boundingBoxRect.width*b.boundingBoxRect.height*(b.position.weight||1);c>s&&(s=c,d=b)}this._isPushed=!1,this._applyPosition(d.position,d.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(o.position,o.originPoint);return}this._applyPosition(o.position,o.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&ae(this._boundingBox.style,{top:``,left:``,right:``,bottom:``,height:``,width:``,alignItems:``,justifyContent:``}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(gi),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation===`global`?null:this._popoverLocation!==`inline`?this._popoverLocation:this._origin instanceof br$1?this._origin.nativeElement:ea(this._origin)?this._origin:null}_getOriginPoint(n,t,e){let i;if(e.originX==`center`)i=n.left+n.width/2;else{let o=this._isRtl()?n.right:n.left,d=this._isRtl()?n.left:n.right;i=e.originX==`start`?o:d}t.left<0&&(i-=t.left);let r;return e.originY==`center`?r=n.top+n.height/2:r=e.originY==`top`?n.top:n.bottom,t.top<0&&(r-=t.top),{x:i,y:r}}_getOverlayPoint(n,t,e){let i;e.overlayX==`center`?i=-t.width/2:e.overlayX===`start`?i=this._isRtl()?-t.width:0:i=this._isRtl()?0:-t.width;let r;return e.overlayY==`center`?r=-t.height/2:r=e.overlayY==`top`?0:-t.height,{x:n.x+i,y:n.y+r}}_getOverlayFit(n,t,e,i){let r=_i(t),{x:o,y:d}=n,s=this._getOffset(i,`x`),b=this._getOffset(i,`y`);s&&(o+=s),b&&(d+=b);let c=0-o,p=o+r.width-e.width,g=0-d,l=d+r.height-e.height,_=this._subtractOverflows(r.width,c,p),y=this._subtractOverflows(r.height,g,l),D=_*y;return{visibleArea:D,isCompletelyWithinViewport:r.width*r.height===D,fitsInViewportVertically:y===r.height,fitsInViewportHorizontally:_==r.width}}_canFitWithFlexibleDimensions(n,t,e){if(this._hasFlexibleDimensions){let i=e.bottom-t.y,r=e.right-t.x,o=fi(this._overlayRef.getConfig().minHeight),d=fi(this._overlayRef.getConfig().minWidth),s=n.fitsInViewportVertically||o!=null&&o<=i,b=n.fitsInViewportHorizontally||d!=null&&d<=r;return s&&b}return!1}_pushOverlayOnScreen(n,t,e){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let i=_i(t),r=this._viewportRect,o=Math.max(n.x+i.width-r.width,0),d=Math.max(n.y+i.height-r.height,0),s=Math.max(r.top-e.top-n.y,0),b=Math.max(r.left-e.left-n.x,0),c=0,p=0;return i.width<=r.width?c=b||-o:c=n.x<this._getViewportMarginStart()?r.left-e.left-n.x:0,i.height<=r.height?p=s||-d:p=n.y<this._getViewportMarginTop()?r.top-e.top-n.y:0,this._previousPushAmount={x:c,y:p},{x:n.x+c,y:n.y+p}}_applyPosition(n,t){if(this._setTransformOrigin(n),this._setOverlayElementStyles(t,n),this._setBoundingBoxStyles(t,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let e=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!fr(this._lastScrollVisibility,e)){let i=new _n(n,e);this._positionChanges.next(i)}this._lastScrollVisibility=e}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),e,i=n.overlayY;n.overlayX===`center`?e=`center`:this._isRtl()?e=n.overlayX===`start`?`right`:`left`:e=n.overlayX===`start`?`left`:`right`;for(let r=0;r<t.length;r++)t[r].style.transformOrigin=`${e} ${i}`}_calculateBoundingBoxRect(n,t){let e=this._viewportRect,i=this._isRtl(),r,o,d;if(t.overlayY===`top`)o=n.y,r=e.height-o+this._getViewportMarginBottom();else if(t.overlayY===`bottom`)d=e.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),r=e.height-d+this._getViewportMarginTop();else{let l=Math.min(e.bottom-n.y+e.top,n.y),_=this._lastBoundingBoxSize.height;r=l*2,o=n.y-l,r>_&&!this._isInitialRender&&!this._growAfterOpen&&(o=n.y-_/2)}let s=t.overlayX===`start`&&!i||t.overlayX===`end`&&i,b=t.overlayX===`end`&&!i||t.overlayX===`start`&&i,c,p,g;if(b)g=e.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),c=n.x-this._getViewportMarginStart();else if(s)p=n.x,c=e.right-n.x-this._getViewportMarginEnd();else{let l=Math.min(e.right-n.x+e.left,n.x),_=this._lastBoundingBoxSize.width;c=l*2,p=n.x-l,c>_&&!this._isInitialRender&&!this._growAfterOpen&&(p=n.x-_/2)}return{top:o,left:p,bottom:d,right:g,width:c,height:r}}_setBoundingBoxStyles(n,t){let e=this._calculateBoundingBoxRect(n,t);!this._isInitialRender&&!this._growAfterOpen&&(e.height=Math.min(e.height,this._lastBoundingBoxSize.height),e.width=Math.min(e.width,this._lastBoundingBoxSize.width));let i={};if(this._hasExactPosition())i.top=i.left=`0`,i.bottom=i.right=`auto`,i.maxHeight=i.maxWidth=``,i.width=i.height=`100%`;else{let r=this._overlayRef.getConfig().maxHeight,o=this._overlayRef.getConfig().maxWidth;i.width=Ln$1(e.width),i.height=Ln$1(e.height),i.top=Ln$1(e.top)||`auto`,i.bottom=Ln$1(e.bottom)||`auto`,i.left=Ln$1(e.left)||`auto`,i.right=Ln$1(e.right)||`auto`,t.overlayX===`center`?i.alignItems=`center`:i.alignItems=t.overlayX===`end`?`flex-end`:`flex-start`,t.overlayY===`center`?i.justifyContent=`center`:i.justifyContent=t.overlayY===`bottom`?`flex-end`:`flex-start`,r&&(i.maxHeight=Ln$1(r)),o&&(i.maxWidth=Ln$1(o))}this._lastBoundingBoxSize=e,ae(this._boundingBox.style,i)}_resetBoundingBoxStyles(){ae(this._boundingBox.style,{top:`0`,left:`0`,right:`0`,bottom:`0`,height:``,width:``,alignItems:``,justifyContent:``})}_resetOverlayElementStyles(){ae(this._pane.style,{top:``,left:``,bottom:``,right:``,position:``,transform:``})}_setOverlayElementStyles(n,t){let e={},i=this._hasExactPosition(),r=this._hasFlexibleDimensions,o=this._overlayRef.getConfig();if(i){let c=this._viewportRuler.getViewportScrollPosition();ae(e,this._getExactOverlayY(t,n,c)),ae(e,this._getExactOverlayX(t,n,c))}else e.position=`static`;let d=``,s=this._getOffset(t,`x`),b=this._getOffset(t,`y`);s&&(d+=`translateX(${s}px) `),b&&(d+=`translateY(${b}px)`),e.transform=d.trim(),o.maxHeight&&(i?e.maxHeight=Ln$1(o.maxHeight):r&&(e.maxHeight=``)),o.maxWidth&&(i?e.maxWidth=Ln$1(o.maxWidth):r&&(e.maxWidth=``)),ae(this._pane.style,e)}_getExactOverlayY(n,t,e){let i={top:``,bottom:``},r=this._getOverlayPoint(t,this._overlayRect,n);if(this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,e)),n.overlayY===`bottom`)i.bottom=`${this._document.documentElement.clientHeight-(r.y+this._overlayRect.height)}px`;else i.top=Ln$1(r.y);return i}_getExactOverlayX(n,t,e){let i={left:``,right:``},r=this._getOverlayPoint(t,this._overlayRect,n);this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,e));let o;if(this._isRtl()?o=n.overlayX===`end`?`left`:`right`:o=n.overlayX===`end`?`right`:`left`,o===`right`)i.right=`${this._document.documentElement.clientWidth-(r.x+this._overlayRect.width)}px`;else i.left=Ln$1(r.x);return i}_getScrollVisibility(){let n=this._getOriginRect(),t=this._pane.getBoundingClientRect(),e=this._scrollables.map(i=>i.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:hi(n,e),isOriginOutsideView:Jn(n,e),isOverlayClipped:hi(t,e),isOverlayOutsideView:Jn(t,e)}}_subtractOverflows(n,...t){return t.reduce((e,i)=>e-Math.max(i,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,e=this._viewportRuler.getViewportScrollPosition();return{top:e.top+this._getViewportMarginTop(),left:e.left+this._getViewportMarginStart(),right:e.left+n-this._getViewportMarginEnd(),bottom:e.top+t-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()===`rtl`}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,t){return t===`x`?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&H$1(n).forEach(t=>{t!==``&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof br$1)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let t=n.width||0,e=n.height||0;return{top:n.y,bottom:n.y+e,left:n.x,right:n.x+t,height:e,width:t}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!==`global`,t=this._overlayContainer.getContainerElement();n&&(t.style.display=`block`);let e=t.getBoundingClientRect();return n&&(t.style.display=``),e}};function ae(a,n){for(let t in n)Object.hasOwn(n,t)&&(a[t]=n[t]);return a}function fi(a){if(typeof a!=`number`&&a!=null){let[n,t]=a.split(gr);return!t||t===`px`?parseFloat(n):null}return a||null}function _i(a){return{top:Math.floor(a.top),right:Math.floor(a.right),bottom:Math.floor(a.bottom),left:Math.floor(a.left),width:Math.floor(a.width),height:Math.floor(a.height)}}function fr(a,n){return a===n?!0:a.isOriginClipped===n.isOriginClipped&&a.isOriginOutsideView===n.isOriginOutsideView&&a.isOverlayClipped===n.isOverlayClipped&&a.isOverlayOutsideView===n.isOverlayOutsideView}var vi=`cdk-global-overlay-wrapper`;function Di(a){return new Cn}var Cn=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(n){let t=n.getConfig();this._overlayRef=n,this._width&&!t.width&&n.updateSize({width:this._width}),this._height&&!t.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(vi),this._isDisposed=!1}top(n=``){return this._bottomOffset=``,this._topOffset=n,this._alignItems=`flex-start`,this}left(n=``){return this._xOffset=n,this._xPosition=`left`,this}bottom(n=``){return this._topOffset=``,this._bottomOffset=n,this._alignItems=`flex-end`,this}right(n=``){return this._xOffset=n,this._xPosition=`right`,this}start(n=``){return this._xOffset=n,this._xPosition=`start`,this}end(n=``){return this._xOffset=n,this._xPosition=`end`,this}width(n=``){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=``){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=``){return this.left(n),this._xPosition=`center`,this}centerVertically(n=``){return this.top(n),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,{width:i,height:r,maxWidth:o,maxHeight:d}=this._overlayRef.getConfig(),s=(i===`100%`||i===`100vw`)&&(!o||o===`100%`||o===`100vw`),b=(r===`100%`||r===`100vh`)&&(!d||d===`100%`||d===`100vh`),c=this._xPosition,p=this._xOffset,g=this._overlayRef.getConfig().direction===`rtl`,l=``,_=``,y=``;s?y=`flex-start`:c===`center`?(y=`center`,g?_=p:l=p):g?c===`left`||c===`end`?(y=`flex-end`,l=p):(c===`right`||c===`start`)&&(y=`flex-start`,_=p):c===`left`||c===`start`?(y=`flex-start`,l=p):(c===`right`||c===`end`)&&(y=`flex-end`,_=p),n.position=this._cssPosition,n.marginLeft=s?`0`:l,n.marginTop=b?`0`:this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=s?`0`:_,t.justifyContent=y,t.alignItems=b?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,e=t.style;t.classList.remove(vi),e.justifyContent=e.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position=``,this._overlayRef=null,this._isDisposed=!0}};var Ti=(()=>{class a{_injector=N(ae$1);global(){return Di()}flexibleConnectedTo(t){return Fe(this._injector,t)}static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var Le=new R(`OVERLAY_DEFAULT_CONFIG`);function Ve(a,n){a.get(Je).load(Mi);let t=a.get(Oi),e=a.get(Fo),i=a.get(ae$2),r=a.get(Mi$1),o=a.get(pt),d=a.get(xa,null,{optional:!0})||a.get(vr$1).createRenderer(null,null),s=new ie(n),b=a.get(Le,null,{optional:!0})?.usePopover??!0;s.direction=s.direction||o.value,!e.body||!(`showPopover`in e.body)?s.usePopover=!1:s.usePopover=n?.usePopover??b;let c=e.createElement(`div`),p=e.createElement(`div`);c.id=i.getId(`cdk-overlay-`),c.classList.add(`cdk-overlay-pane`),p.appendChild(c),s.usePopover&&(p.setAttribute(`popover`,`manual`),p.classList.add(`cdk-overlay-popover`));let g=s.usePopover?s.positionStrategy?.getPopoverInsertionPoint?.():null;return ea(g)?g.after(p):g?.type===`parent`?g.element.appendChild(p):t.getContainerElement().appendChild(p),new vn(new hn(c,r,a),p,c,s,a.get(Me),a.get(wi),e,a.get(Me$1),a.get(Si),n?.disableAnimations??a.get($g,null,{optional:!0})===`NoopAnimations`,a.get(me),d)}var Ei=(()=>{class a{scrollStrategies=N(xi);_positionBuilder=N(Ti);_injector=N(ae$1);create(t){return Ve(this._injector,t)}position(){return this._positionBuilder}static ɵfac=function(e){return new(e||a)};static ɵprov=wr$1({token:a,factory:a.ɵfac})}return a})();var _r=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}];var vr=new R(`cdk-connected-overlay-scroll-strategy`,{providedIn:`root`,factory:()=>{let a=N(ae$1);return()=>re(a)}});var _e=(()=>{class a{elementRef=N(br$1);static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,selectors:[[``,`cdk-overlay-origin`,``],[``,`overlay-origin`,``],[``,`cdkOverlayOrigin`,``]],exportAs:[`cdkOverlayOrigin`]})}return a})();var Ii=new R(`cdk-connected-overlay-default-config`);var xn=(()=>{class a{_dir=N(pt,{optional:!0});_injector=N(ae$1);_overlayRef;_templatePortal;_backdropSubscription=z.EMPTY;_attachSubscription=z.EMPTY;_detachSubscription=z.EMPTY;_positionSubscription=z.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=N(vr);_ngZone=N(Me);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!=`string`&&this._assignConfig(t)}backdropClick=new He;positionChange=new He;attach=new He;detach=new He;overlayKeydown=new He;overlayOutsideClick=new He;constructor(){let t=N(yr),e=N(Ni$1),i=N(Ii,{optional:!0}),r=N(Le,{optional:!0});this.usePopover=r?.usePopover===!1?null:`global`,this._templatePortal=new Ft(t,e),this.scrollStrategy=this._scrollStrategyFactory(),i&&this._assignConfig(i)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:`ltr`}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=_r);let t=this._overlayRef=Ve(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(e=>{this.overlayKeydown.next(e),e.keyCode===27&&!this.disableClose&&!$e(e)&&(e.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(e=>{let i=this._getOriginElement(),r=y(e);(!i||i!==r&&!i.contains(r))&&this.overlayOutsideClick.next(e)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),e=new ie({direction:this._dir||`ltr`,positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(e.height=this.height),(this.minWidth||this.minWidth===0)&&(e.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(e.minHeight=this.minHeight),this.backdropClass&&(e.backdropClass=this.backdropClass),this.panelClass&&(e.panelClass=this.panelClass),e}_updatePositionStrategy(t){let e=this.positions.map(i=>({originX:i.originX,originY:i.originY,overlayX:i.overlayX,overlayY:i.overlayY,offsetX:i.offsetX||this.offsetX,offsetY:i.offsetY||this.offsetY,panelClass:i.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(e).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?`global`:this.usePopover)}_createPositionStrategy(){let t=Fe(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof _e?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof _e?this.origin.elementRef.nativeElement:this.origin instanceof br$1?this.origin.nativeElement:typeof Element<`u`&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(e=>this.backdropClick.emit(e)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(Xh(()=>this.positionChange.observers.length>0)).subscribe(e=>{this._ngZone.run(()=>this.positionChange.emit(e)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,selectors:[[``,`cdk-connected-overlay`,``],[``,`connected-overlay`,``],[``,`cdkConnectedOverlay`,``]],inputs:{origin:[0,`cdkConnectedOverlayOrigin`,`origin`],positions:[0,`cdkConnectedOverlayPositions`,`positions`],positionStrategy:[0,`cdkConnectedOverlayPositionStrategy`,`positionStrategy`],offsetX:[0,`cdkConnectedOverlayOffsetX`,`offsetX`],offsetY:[0,`cdkConnectedOverlayOffsetY`,`offsetY`],width:[0,`cdkConnectedOverlayWidth`,`width`],height:[0,`cdkConnectedOverlayHeight`,`height`],minWidth:[0,`cdkConnectedOverlayMinWidth`,`minWidth`],minHeight:[0,`cdkConnectedOverlayMinHeight`,`minHeight`],backdropClass:[0,`cdkConnectedOverlayBackdropClass`,`backdropClass`],panelClass:[0,`cdkConnectedOverlayPanelClass`,`panelClass`],viewportMargin:[0,`cdkConnectedOverlayViewportMargin`,`viewportMargin`],scrollStrategy:[0,`cdkConnectedOverlayScrollStrategy`,`scrollStrategy`],open:[0,`cdkConnectedOverlayOpen`,`open`],disableClose:[0,`cdkConnectedOverlayDisableClose`,`disableClose`],transformOriginSelector:[0,`cdkConnectedOverlayTransformOriginOn`,`transformOriginSelector`],hasBackdrop:[2,`cdkConnectedOverlayHasBackdrop`,`hasBackdrop`,jP],lockPosition:[2,`cdkConnectedOverlayLockPosition`,`lockPosition`,jP],flexibleDimensions:[2,`cdkConnectedOverlayFlexibleDimensions`,`flexibleDimensions`,jP],growAfterOpen:[2,`cdkConnectedOverlayGrowAfterOpen`,`growAfterOpen`,jP],push:[2,`cdkConnectedOverlayPush`,`push`,jP],disposeOnNavigation:[2,`cdkConnectedOverlayDisposeOnNavigation`,`disposeOnNavigation`,t=>t===`url-change`||t===`pop-state`?t:jP(t)],usePopover:[0,`cdkConnectedOverlayUsePopover`,`usePopover`],matchWidth:[2,`cdkConnectedOverlayMatchWidth`,`matchWidth`,jP],_config:[0,`cdkConnectedOverlay`,`_config`]},outputs:{backdropClick:`backdropClick`,positionChange:`positionChange`,attach:`attach`,detach:`detach`,overlayKeydown:`overlayKeydown`,overlayOutsideClick:`overlayOutsideClick`},exportAs:[`cdkConnectedOverlay`],features:[om]})}return a})();var ze=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({providers:[Ei],imports:[Gn,pi,Kn,Kn]})}return a})();var Pi=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[Gn]})}return a})();var ve=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[wt,Pi,Bt,Gn]})}return a})();var na=class{source;option;constructor(n,t){this.source=n,this.option=t}};var Ri=new R(`mat-autocomplete-default-options`,{providedIn:`root`,factory:()=>({autoActiveFirstOption:!1,autoSelectActiveOption:!1,hideSingleSelectionIndicator:!1,requireSelection:!1,hasBackdrop:!1})});var Ai=(()=>{class a{_changeDetectorRef=N(PP);_elementRef=N(br$1);_defaults=N(Ri);_animationsDisabled=Fn$2();_activeOptionChanges=z.EMPTY;_keyManager;showPanel=!1;get isOpen(){return this._isOpen&&this.showPanel}_isOpen=!1;_latestOpeningTrigger;_setColor(t){this._color=t,this._changeDetectorRef.markForCheck()}_color;template;panel;options;optionGroups;ariaLabel;ariaLabelledby;displayWith=null;autoActiveFirstOption;autoSelectActiveOption;requireSelection;panelWidth;disableRipple=!1;optionSelected=new He;opened=new He;closed=new He;optionActivated=new He;set classList(t){this._classList=t,this._elementRef.nativeElement.className=``}_classList;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncParentProperties()}_hideSingleSelectionIndicator;_syncParentProperties(){if(this.options)for(let t of this.options)t._changeDetectorRef.markForCheck()}id=N(ae$2).getId(`mat-autocomplete-`);inertGroups;constructor(){let t=N(C$1);this.inertGroups=t?.SAFARI||!1,this.autoActiveFirstOption=!!this._defaults.autoActiveFirstOption,this.autoSelectActiveOption=!!this._defaults.autoSelectActiveOption,this.requireSelection=!!this._defaults.requireSelection,this._hideSingleSelectionIndicator=this._defaults.hideSingleSelectionIndicator??!1}ngAfterContentInit(){this._keyManager=new re$1(this.options).withWrap().skipPredicate(this._skipPredicate),this._activeOptionChanges=this._keyManager.change.subscribe(t=>{this.isOpen&&this.optionActivated.emit({source:this,option:this.options.toArray()[t]||null})}),this._setVisibility()}ngOnDestroy(){this._keyManager?.destroy(),this._activeOptionChanges.unsubscribe()}_setScrollTop(t){this.panel&&(this.panel.nativeElement.scrollTop=t)}_getScrollTop(){return this.panel?this.panel.nativeElement.scrollTop:0}_setVisibility(){this.showPanel=!!this.options?.length,this._changeDetectorRef.markForCheck()}_emitSelectEvent(t){let e=new na(this,t);this.optionSelected.emit(e)}_getPanelAriaLabelledby(t){if(this.ariaLabel)return null;let e=t?t+` `:``;return this.ariaLabelledby?e+this.ariaLabelledby:t}_skipPredicate(){return!1}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`panel`],e=[`*`];function i(r,o){if(r&1&&(Ic(0,`div`,1,0),EI(2),Dc()),r&2){let d=o.id,s=mI();LI(s._classList),Ap(`mat-mdc-autocomplete-visible`,s.showPanel)(`mat-mdc-autocomplete-hidden`,!s.showPanel)(`mat-autocomplete-panel-animations-enabled`,!s._animationsDisabled)(`mat-primary`,s._color===`primary`)(`mat-accent`,s._color===`accent`)(`mat-warn`,s._color===`warn`),Ep(`id`,s.id),hp(`aria-label`,s.ariaLabel||null)(`aria-labelledby`,s._getPanelAriaLabelledby(d))}}return xE({type:a,selectors:[[`mat-autocomplete`]],contentQueries:function(o,d,s){if(o&1&&Tp(s,Bt,5)(s,Re,5),o&2){let b;DI(b=wI())&&(d.options=b),DI(b=wI())&&(d.optionGroups=b)}},viewQuery:function(o,d){if(o&1&&Cp(yr,7)(t,5),o&2){let s;DI(s=wI())&&(d.template=s.first),DI(s=wI())&&(d.panel=s.first)}},hostAttrs:[1,`mat-mdc-autocomplete`],inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],displayWith:`displayWith`,autoActiveFirstOption:[2,`autoActiveFirstOption`,`autoActiveFirstOption`,jP],autoSelectActiveOption:[2,`autoSelectActiveOption`,`autoSelectActiveOption`,jP],requireSelection:[2,`requireSelection`,`requireSelection`,jP],panelWidth:`panelWidth`,disableRipple:[2,`disableRipple`,`disableRipple`,jP],classList:[0,`class`,`classList`],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,jP]},outputs:{optionSelected:`optionSelected`,opened:`opened`,closed:`closed`,optionActivated:`optionActivated`},exportAs:[`matAutocomplete`],features:[aD([{provide:Pe,useExisting:a}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`panel`,``],[`role`,`listbox`,1,`mat-mdc-autocomplete-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`id`]],template:function(o,d){o&1&&(vI(),lp(0,i,3,17,`ng-template`))},styles:[`div.mat-mdc-autocomplete-panel {
  width: 100%;
  max-height: 256px;
  visibility: hidden;
  transform-origin: center top;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  position: relative;
  border-radius: var(--%NS%mat-autocomplete-container-shape, var(--%NS%mat-sys-corner-extra-small));
  box-shadow: var(--%NS%mat-autocomplete-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  background-color: var(--%NS%mat-autocomplete-background-color, var(--%NS%mat-sys-surface-container));
}
@media (forced-colors: active) {
  div.mat-mdc-autocomplete-panel {
    outline: solid 1px;
  }
}
.cdk-overlay-pane:not(.mat-mdc-autocomplete-panel-above) div.mat-mdc-autocomplete-panel {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.mat-mdc-autocomplete-panel-above div.mat-mdc-autocomplete-panel {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  transform-origin: center bottom;
}
div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-visible {
  visibility: visible;
}

div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-hidden,
.cdk-overlay-pane:has(> .mat-mdc-autocomplete-hidden) {
  visibility: hidden;
  pointer-events: none;
}

@keyframes _mat-autocomplete-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.mat-autocomplete-panel-animations-enabled {
  animation: _mat-autocomplete-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}

mat-autocomplete {
  display: none;
}
`],encapsulation:2})})()}return a})();var Cr={provide:H,useExisting:mo$1(()=>aa),multi:!0};var xr=new R(`mat-autocomplete-scroll-strategy`,{providedIn:`root`,factory:()=>{let a=N(ae$1);return()=>re(a)}});var aa=(()=>{class a{_environmentInjector=N(me);_element=N(br$1);_injector=N(ae$1);_viewContainerRef=N(Ni$1);_zone=N(Me);_changeDetectorRef=N(PP);_dir=N(pt,{optional:!0});_formField=N(we,{optional:!0,host:!0});_viewportRuler=N(Ot);_scrollStrategy=N(xr);_renderer=N(xa);_animationsDisabled=Fn$2();_defaults=N(Ri,{optional:!0});_overlayRef=null;_portal;_componentDestroyed=!1;_initialized=new J;_keydownSubscription;_outsideClickSubscription;_cleanupWindowBlur;_previousValue=null;_valueOnAttach=null;_valueOnLastKeydown=null;_positionStrategy;_manuallyFloatingLabel=!1;_closingActionsSubscription;_viewportSubscription=z.EMPTY;_breakpointObserver=N(rt);_handsetLandscapeSubscription=z.EMPTY;_canOpenOnNextFocus=!0;_valueBeforeAutoSelection;_pendingAutoselectedOption=null;_closeKeyEventStream=new J;_overlayPanelClass=H$1(this._defaults?.overlayPanelClass||[]);_windowBlurHandler=()=>{this._canOpenOnNextFocus=this.panelOpen||!this._hasFocus()};_onChange=()=>{};_onTouched=()=>{};autocomplete;position=`auto`;connectedTo;autocompleteAttribute=`off`;autocompleteDisabled=!1;_aboveClass=`mat-mdc-autocomplete-panel-above`;ngAfterViewInit(){this._initialized.next(),this._initialized.complete(),this._cleanupWindowBlur=this._renderer.listen(`window`,`blur`,this._windowBlurHandler)}ngOnChanges(t){t.position&&this._positionStrategy&&(this._setStrategyPositions(this._positionStrategy),this.panelOpen&&this._overlayRef.updatePosition())}ngOnDestroy(){this._cleanupWindowBlur?.(),this._handsetLandscapeSubscription.unsubscribe(),this._viewportSubscription.unsubscribe(),this._componentDestroyed=!0,this._destroyPanel(),this._closeKeyEventStream.complete()}get panelOpen(){return this._overlayAttached&&this.autocomplete.showPanel}_overlayAttached=!1;openPanel(){this._openPanelInternal()}closePanel(){this._resetLabel(),this._overlayAttached&&(this.panelOpen&&this._zone.run(()=>{this.autocomplete.closed.emit()}),this.autocomplete._latestOpeningTrigger===this&&(this.autocomplete._isOpen=!1,this.autocomplete._latestOpeningTrigger=null),this._overlayAttached=!1,this._pendingAutoselectedOption=null,this._overlayRef&&this._overlayRef.hasAttached()&&(this._overlayRef.detach(),this._closingActionsSubscription.unsubscribe()),this._updatePanelState(),this._componentDestroyed||this._changeDetectorRef.detectChanges())}updatePosition(){this._overlayAttached&&this._overlayRef.updatePosition()}get panelClosingActions(){return Vh(this.optionSelections,this.autocomplete._keyManager.tabOut.pipe(Fn$1(()=>this._overlayAttached)),this._closeKeyEventStream,this._getOutsideClickStream(),this._overlayRef?this._overlayRef.detachments().pipe(Fn$1(()=>this._overlayAttached)):Ch()).pipe(Te(t=>t instanceof Ie?t:null))}optionSelections=Fh(()=>{let t=this.autocomplete?this.autocomplete.options:null;return t?t.changes.pipe(Yc(t),Kc(()=>Vh(...t.map(e=>e.onSelectionChange)))):this._initialized.pipe(Kc(()=>this.optionSelections))});get activeOption(){return this.autocomplete&&this.autocomplete._keyManager?this.autocomplete._keyManager.activeItem:null}_getOutsideClickStream(){return new M$1(t=>{let e=r=>{let o=y(r),d=this._formField?this._formField.getConnectedOverlayOrigin().nativeElement:null,s=this.connectedTo?this.connectedTo.elementRef.nativeElement:null;this._overlayAttached&&o!==this._element.nativeElement&&!this._hasFocus()&&(!d||!d.contains(o))&&(!s||!s.contains(o))&&this._overlayRef&&!this._overlayRef.overlayElement.contains(o)&&t.next(r)},i=[this._renderer.listen(`document`,`click`,e),this._renderer.listen(`document`,`auxclick`,e),this._renderer.listen(`document`,`touchend`,e)];return()=>{i.forEach(r=>r())}})}writeValue(t){Promise.resolve(null).then(()=>this._assignOptionValue(t))}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this._element.nativeElement.disabled=t}_handleKeydown(t){let e=t,i=e.keyCode,r=$e(e);if(i===27&&!r&&e.preventDefault(),this._valueOnLastKeydown=this._element.nativeElement.value,this.activeOption&&i===13&&this.panelOpen&&!r)this.activeOption._selectViaInteraction(),this._resetActiveItem(),e.preventDefault();else if(this.autocomplete){let o=this.autocomplete._keyManager.activeItem,d=i===38||i===40;i===9||d&&!r&&this.panelOpen?this.autocomplete._keyManager.onKeydown(e):d&&this._canOpen()&&this._openPanelInternal(this._valueOnLastKeydown),(d||this.autocomplete._keyManager.activeItem!==o)&&(this._scrollToOption(this.autocomplete._keyManager.activeItemIndex||0),this.autocomplete.autoSelectActiveOption&&this.activeOption&&(this._pendingAutoselectedOption||(this._valueBeforeAutoSelection=this._valueOnLastKeydown),this._pendingAutoselectedOption=this.activeOption,this._assignOptionValue(this.activeOption.value)))}}_handleInput(t){let e=t.target,i=e.value;if(e.type===`number`&&(i=i==``?null:parseFloat(i)),this._previousValue!==i){if(this._previousValue=i,this._pendingAutoselectedOption=null,(!this.autocomplete||!this.autocomplete.requireSelection)&&this._onChange(i),!i)this._clearPreviousSelectedOption(null,!1);else if(this.panelOpen&&!this.autocomplete.requireSelection){let r=this.autocomplete.options?.find(o=>o.selected);if(r){let o=this._getDisplayValue(r.value);i!==o&&r.deselect(!1)}}if(this._canOpen()&&this._hasFocus()){let r=this._valueOnLastKeydown??this._element.nativeElement.value;this._valueOnLastKeydown=null,this._openPanelInternal(r)}}}_handleFocus(){this._canOpenOnNextFocus?this._canOpen()&&(this._previousValue=this._element.nativeElement.value,this._attachOverlay(this._previousValue),this._floatLabel(!0)):this._canOpenOnNextFocus=!0}_handleClick(){this._canOpen()&&!this.panelOpen&&this._openPanelInternal()}_hasFocus(){return Xe$1()===this._element.nativeElement}_floatLabel(t=!1){this._formField&&this._formField.floatLabel===`auto`&&(t?this._formField._animateAndLockLabel():this._formField.floatLabel=`always`,this._manuallyFloatingLabel=!0)}_resetLabel(){this._manuallyFloatingLabel&&(this._formField&&(this._formField.floatLabel=`auto`),this._manuallyFloatingLabel=!1)}_subscribeToClosingActions(){let t=new M$1(i=>{ky(()=>{i.next()},{injector:this._environmentInjector})}),e=this.autocomplete.options?.changes.pipe(eg(()=>this._positionStrategy.reapplyLastPosition()),Uh(0))??Ch();return Vh(t,e).pipe(Kc(()=>this._zone.run(()=>{let i=this.panelOpen;return this._resetActiveItem(),this._updatePanelState(),this._changeDetectorRef.detectChanges(),this.panelOpen&&this._overlayRef.updatePosition(),i!==this.panelOpen&&(this.panelOpen?this._emitOpened():this.autocomplete.closed.emit()),this.panelClosingActions})),Jt(1)).subscribe(i=>this._setValueAndClose(i))}_emitOpened(){this.autocomplete.opened.emit()}_destroyPanel(){this._overlayRef&&(this.closePanel(),this._overlayRef.dispose(),this._overlayRef=null)}_getDisplayValue(t){let e=this.autocomplete;return e&&e.displayWith?e.displayWith(t):t}_assignOptionValue(t){let e=this._getDisplayValue(t);t??this._clearPreviousSelectedOption(null,!1),this._updateNativeInputValue(e??``)}_updateNativeInputValue(t){let e=this._formField?._control;e?Bo(e.value)?e.value.set(t):e.value=t:this._element.nativeElement.value=t,this._previousValue=t}_setValueAndClose(t){let e=this.autocomplete,i=t?t.source:this._pendingAutoselectedOption;i?(this._clearPreviousSelectedOption(i),this._assignOptionValue(i.value),this._onChange(i.value),e._emitSelectEvent(i),this._element.nativeElement.focus()):e.requireSelection&&this._element.nativeElement.value!==this._valueOnAttach&&(this._clearPreviousSelectedOption(null),this._assignOptionValue(null),this._onChange(null)),this.closePanel()}_clearPreviousSelectedOption(t,e){this.autocomplete?.options?.forEach(i=>{i!==t&&i.selected&&i.deselect(e)})}_openPanelInternal(t=this._element.nativeElement.value){this._attachOverlay(t),this._floatLabel()}_attachOverlay(t){if(!this.autocomplete)return;let e=this._overlayRef;e?(this._positionStrategy.setOrigin(this._getConnectedElement()),e.updateSize({width:this._getPanelWidth()})):(this._portal=new Ft(this.autocomplete.template,this._viewContainerRef,{id:this._formField?.getLabelId()}),e=Ve(this._injector,this._getOverlayConfig()),this._overlayRef=e,this._viewportSubscription=this._viewportRuler.change().subscribe(()=>{this.panelOpen&&e&&e.updateSize({width:this._getPanelWidth()})}),this._handsetLandscapeSubscription=this._breakpointObserver.observe(wn$1.HandsetLandscape).subscribe(r=>{r.matches?this._positionStrategy.withFlexibleDimensions(!0).withGrowAfterOpen(!0).withViewportMargin(8):this._positionStrategy.withFlexibleDimensions(!1).withGrowAfterOpen(!1).withViewportMargin(0)})),e&&!e.hasAttached()&&(e.attach(this._portal),this._valueOnAttach=t,this._valueOnLastKeydown=null,this._closingActionsSubscription=this._subscribeToClosingActions());let i=this.panelOpen;this.autocomplete._isOpen=this._overlayAttached=!0,this.autocomplete._latestOpeningTrigger=this,this.autocomplete._setColor(this._formField?.color),this._updatePanelState(),this.panelOpen&&i!==this.panelOpen&&this._emitOpened()}_handlePanelKeydown=t=>{(t.keyCode===27&&!$e(t)||t.keyCode===38&&$e(t,`altKey`))&&(this._pendingAutoselectedOption&&(this._updateNativeInputValue(this._valueBeforeAutoSelection??``),this._pendingAutoselectedOption=null),this._closeKeyEventStream.next(),this._resetActiveItem(),t.stopPropagation(),t.preventDefault())};_updatePanelState(){if(this.autocomplete._setVisibility(),this.panelOpen){let t=this._overlayRef;this._keydownSubscription||(this._keydownSubscription=t.keydownEvents().subscribe(this._handlePanelKeydown)),this._outsideClickSubscription||(this._outsideClickSubscription=t.outsidePointerEvents().subscribe())}else this._keydownSubscription?.unsubscribe(),this._outsideClickSubscription?.unsubscribe(),this._keydownSubscription=this._outsideClickSubscription=void 0}_getOverlayConfig(){return new ie({positionStrategy:this._getOverlayPosition(),scrollStrategy:this._scrollStrategy(),width:this._getPanelWidth(),direction:this._dir??void 0,hasBackdrop:this._defaults?.hasBackdrop,backdropClass:this._defaults?.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:this._overlayPanelClass,disableAnimations:this._animationsDisabled})}_getOverlayPosition(){let t=Fe(this._injector,this._getConnectedElement()).withFlexibleDimensions(!1).withPush(!1).withPopoverLocation(`inline`);return this._setStrategyPositions(t),this._positionStrategy=t,t}_setStrategyPositions(t){let e=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}],i=this._aboveClass,r=[{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:i},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:i}],o;this.position===`above`?o=r:this.position===`below`?o=e:o=[...e,...r],t.withPositions(o)}_getConnectedElement(){return this.connectedTo?this.connectedTo.elementRef:this._formField?this._formField.getConnectedOverlayOrigin():this._element}_getPanelWidth(){return this.autocomplete.panelWidth||this._getHostWidth()}_getHostWidth(){return this._getConnectedElement().nativeElement.getBoundingClientRect().width}_resetActiveItem(){let t=this.autocomplete;if(t.autoActiveFirstOption){let e=-1;for(let i=0;i<t.options.length;i++)if(!t.options.get(i).disabled){e=i;break}t._keyManager.setActiveItem(e)}else t._keyManager.setActiveItem(-1)}_canOpen(){let t=this._element.nativeElement;return!t.readOnly&&!t.disabled&&!this.autocompleteDisabled}_scrollToOption(t){let e=this.autocomplete,i=dn(t,e.options,e.optionGroups);if(t===0&&i===1)e._setScrollTop(0);else if(e.panel){let r=e.options.toArray()[t];if(r){let o=r._getHostElement(),d=mn(o.offsetTop,o.offsetHeight,e._getScrollTop(),e.panel.nativeElement.offsetHeight);e._setScrollTop(d)}}}static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,selectors:[[`input`,`matAutocomplete`,``],[`textarea`,`matAutocomplete`,``]],hostAttrs:[1,`mat-mdc-autocomplete-trigger`],hostVars:7,hostBindings:function(e,i){e&1&&Dp(`focusin`,function(){return i._handleFocus()})(`blur`,function(){return i._onTouched()})(`input`,function(o){return i._handleInput(o)})(`keydown`,function(o){return i._handleKeydown(o)})(`click`,function(){return i._handleClick()}),e&2&&hp(`autocomplete`,i.autocompleteAttribute)(`role`,i.autocompleteDisabled?null:`combobox`)(`aria-autocomplete`,i.autocompleteDisabled?null:`list`)(`aria-activedescendant`,i.panelOpen&&i.activeOption?i.activeOption.id:null)(`aria-expanded`,i.autocompleteDisabled?null:i.panelOpen.toString())(`aria-controls`,i.autocompleteDisabled||!i.panelOpen?null:i.autocomplete?.id)(`aria-haspopup`,i.autocompleteDisabled?null:`listbox`)},inputs:{autocomplete:[0,`matAutocomplete`,`autocomplete`],position:[0,`matAutocompletePosition`,`position`],connectedTo:[0,`matAutocompleteConnectedTo`,`connectedTo`],autocompleteAttribute:[0,`autocomplete`,`autocompleteAttribute`],autocompleteDisabled:[2,`matAutocompleteDisabled`,`autocompleteDisabled`,jP]},exportAs:[`matAutocompleteTrigger`],features:[aD([Cr]),om]})}return a})();var Ni=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[ze,ve,fe,ve,Gn]})}return a})();var wr=new R(`MAT_CARD_CONFIG`);var wn=(()=>{class a{appearance;constructor(){let t=N(wr,{optional:!0});this.appearance=t?.appearance||`raised`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){return xE({type:a,selectors:[[`mat-card`]],hostAttrs:[1,`mat-mdc-card`,`mdc-card`],hostVars:8,hostBindings:function(i,r){i&2&&Ap(`mat-mdc-card-outlined`,r.appearance===`outlined`)(`mdc-card--outlined`,r.appearance===`outlined`)(`mat-mdc-card-filled`,r.appearance===`filled`)(`mdc-card--filled`,r.appearance===`filled`)},inputs:{appearance:`appearance`},exportAs:[`matCard`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,r){i&1&&(vI(),EI(0))},styles:[`.mat-mdc-card {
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
`],encapsulation:2})})()}return a})();var Sn=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,selectors:[[`mat-card-content`]],hostAttrs:[1,`mat-mdc-card-content`]})}return a})();var Mn=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[Gn]})}return a})();var Sr=new R(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var On=(()=>{class a{_elementRef=N(br$1);_ngZone=N(Me);_changeDetectorRef=N(PP);_renderer=N(xa);_cleanupTransitionEnd;constructor(){let t=ht(),e=N(Sr,{optional:!0});this._isNoopAnimation=t===`di-disabled`,t===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),e&&(e.color&&(this.color=this._defaultColor=e.color),this.mode=e.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;_defaultColor=`primary`;get value(){return this._value}set value(t){this._value=Fi(t||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(t){this._bufferValue=Fi(t||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new He;get mode(){return this._mode}set mode(t){this._mode=t,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=t=>{this.animationEnd.observers.length===0||!t.target||!t.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){function t(e,i){e&1&&yp(0,`div`,2)}return xE({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(i,r){i&2&&(hp(`aria-valuenow`,r._isIndeterminate()?null:r.value)(`mode`,r.mode),LI(`mat-`+r.color),Ap(`_mat-animation-noopable`,r._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!r._isNoopAnimation)(`mdc-linear-progress--indeterminate`,r._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,VP],bufferValue:[2,`bufferValue`,`bufferValue`,VP],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(i,r){i&1&&(Ic(0,`div`,0),yp(1,`div`,1),JE(2,t,1,0,`div`,2),Dc(),Ic(3,`div`,3),yp(4,`span`,4),Dc(),Ic(5,`div`,5),yp(6,`span`,4),Dc()),i&2&&(ev(),xp(`flex-basis`,r._getBufferBarFlexBasis()),ev(),eI(r.mode===`buffer`?2:-1),ev(),xp(`transform`,r._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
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
`],encapsulation:2})})()}return a})();function Fi(a,n=0,t=100){return Math.max(n,Math.min(t,a))}var Dn=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[Gn]})}return a})();var Mr=new R(`MatTabContent`);var ca=(()=>{class a{template=N(yr);static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,selectors:[[``,`matTabContent`,``]],features:[aD([{provide:Mr,useExisting:a}])]})}return a})();var Or=new R(`MatTabLabel`);var Wi=new R(`MAT_TAB`);var Dr=(()=>{class a extends mi{_closestTab=N(Wi,{optional:!0});static ɵfac=(()=>{let t;return function(i){return(t||(t=bm(a)))(i||a)}})();static ɵdir=LE({type:a,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[aD([{provide:Or,useExisting:a}]),sp]})}return a})();var ji=new R(`MAT_TAB_GROUP`);var da=(()=>{class a{_viewContainerRef=N(Ni$1);_closestTabGroup=N(ji,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new J;position=null;origin=null;isActive=!1;constructor(){N(Je).load(_t)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new Ft(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`*`];function e(i,r){i&1&&EI(0)}return xE({type:a,selectors:[[`mat-tab`]],contentQueries:function(r,o,d){if(r&1&&Tp(d,Dr,5)(d,ca,7,yr),r&2){let s;DI(s=wI())&&(o.templateLabel=s.first),DI(s=wI())&&(o._explicitContent=s.first)}},viewQuery:function(r,o){if(r&1&&Cp(yr,7),r&2){let d;DI(d=wI())&&(o._implicitContent=d.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(r,o){r&2&&hp(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,jP],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[aD([{provide:Wi,useExisting:a}]),om],ngContentSelectors:t,decls:1,vars:0,template:function(r,o){r&1&&(vI(),lp(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return a})();var ia=`mdc-tab-indicator--active`;var Vi=`mdc-tab-indicator--no-transition`;var oa=class{_items;_currentItem;constructor(n){this._items=n}hide(){this._items.forEach(n=>n.deactivateInkBar()),this._currentItem=void 0}alignToElement(n){let t=this._items.find(i=>i.elementRef.nativeElement===n),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let i=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(i),this._currentItem=t}}};var Tr=(()=>{class a{_elementRef=N(br$1);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(ia);return}let i=e.getBoundingClientRect(),r=t.width/i.width,o=t.left-i.left;e.classList.add(Vi),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${o}px) scaleX(${r})`),e.getBoundingClientRect(),e.classList.remove(Vi),e.classList.add(ia),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(ia)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),i=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,i.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,jP]}})}return a})();var Xi=(()=>{class a extends Tr{elementRef=N(br$1);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(i){return(t||(t=bm(a)))(i||a)}})();static ɵdir=LE({type:a,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,i){e&2&&(hp(`aria-disabled`,!!i.disabled),Ap(`mat-mdc-tab-disabled`,i.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,jP]},features:[sp]})}return a})();var zi={passive:!0};var Er=650;var Ir=100;function ra(a){let n=a+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(n)?`${a}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(n)?n:``}var Pr=(()=>{class a{_elementRef=N(br$1);_changeDetectorRef=N(PP);_viewportRuler=N(Ot);_dir=N(pt,{optional:!0});_ngZone=N(Me);_platform=N(C$1);_sharedResizeObserver=N(ot);_injector=N(ae$1);_renderer=N(xa);_animationsDisabled=Fn$2();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new J;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new J;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new He;indexFocused=new He;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),zi),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),zi))}ngAfterContentInit(){let t=this._dir?this._dir.change:Ch(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe($h(32),Jh(this._destroyed)),i=this._viewportRuler.change(150).pipe(Jh(this._destroyed)),r=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new oe$1(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),ky(r,{injector:this._injector}),Vh(t,i,e,this._items.changes,this._itemsResized()).pipe(Jh(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),r()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(o=>{this.indexFocused.emit(o),this._setTabFocus(o)})}_itemsResized(){return typeof ResizeObserver!=`function`?vt:this._items.changes.pipe(Yc(this._items),Kc(t=>new M$1(e=>this._ngZone.runOutsideAngular(()=>{let i=new ResizeObserver(r=>e.next(r));return t.forEach(r=>i.observe(r.elementRef.nativeElement)),()=>{i.disconnect()}}))),Kh(1),Fn$1(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!$e(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,i=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+i)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let i=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:r,offsetWidth:o}=e.elementRef.nativeElement,d,s;this._getLayoutDirection()==`ltr`?(d=r,s=d+o):(s=this._tabListInner.nativeElement.offsetWidth-r,d=s-o);let b=this.scrollDistance,c=this.scrollDistance+i;d<b?this.scrollDistance-=b-d:s>c&&(this.scrollDistance+=Math.min(s-c,d-b))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let i=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;i||(this.scrollDistance=0),i!==this._showPaginationControls&&(this._showPaginationControls=i,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),Pn$1(Er,Ir).pipe(Jh(Vh(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:i,distance:r}=this._scrollHeader(t);(r===0||r>=i)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||a)};static ɵdir=LE({type:a,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,jP],selectedIndex:[2,`selectedIndex`,`selectedIndex`,VP]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return a})();var Rr=(()=>{class a extends Pr{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new oa(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(i){return(t||(t=bm(a)))(i||a)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],i=[`tabListInner`],r=[`nextPaginator`],o=[`previousPaginator`];return xE({type:a,selectors:[[`mat-tab-header`]],contentQueries:function(b,c,p){if(b&1&&Tp(p,Xi,4),b&2){let g;DI(g=wI())&&(c._items=g)}},viewQuery:function(b,c){if(b&1&&Cp(t,7)(e,7)(i,7)(r,5)(o,5),b&2){let p;DI(p=wI())&&(c._tabListContainer=p.first),DI(p=wI())&&(c._tabList=p.first),DI(p=wI())&&(c._tabListInner=p.first),DI(p=wI())&&(c._nextPaginator=p.first),DI(p=wI())&&(c._previousPaginator=p.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(b,c){b&2&&Ap(`mat-mdc-tab-header-pagination-controls-enabled`,c._showPaginationControls)(`mat-mdc-tab-header-rtl`,c._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,jP]},features:[sp],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(b,c){b&1&&(vI(),gi$1(0,`div`,5,0),Dp(`click`,function(){return c._handlePaginatorClick(`before`)})(`mousedown`,function(g){return c._handlePaginatorPress(`before`,g)})(`touchend`,function(){return c._stopInterval()}),mp(2,`div`,6),Ec(),gi$1(3,`div`,7,1),Dp(`keydown`,function(g){return c._handleKeydown(g)}),gi$1(5,`div`,8,2),Dp(`cdkObserveContent`,function(){return c._onContentChanges()}),gi$1(7,`div`,9,3),EI(9),Ec()()(),gi$1(10,`div`,10,4),Dp(`mousedown`,function(g){return c._handlePaginatorPress(`after`,g)})(`click`,function(){return c._handlePaginatorClick(`after`)})(`touchend`,function(){return c._stopInterval()}),mp(12,`div`,6),Ec()),b&2&&(Ap(`mat-mdc-tab-header-pagination-disabled`,c._disableScrollBefore),gp(`matRippleDisabled`,c._disableScrollBefore||c.disableRipple),ev(3),Ap(`_mat-animation-noopable`,c._animationsDisabled),ev(2),hp(`aria-label`,c.ariaLabel||null)(`aria-labelledby`,c.ariaLabelledby||null),ev(5),Ap(`mat-mdc-tab-header-pagination-disabled`,c._disableScrollAfter),gp(`matRippleDisabled`,c._disableScrollAfter||c.disableRipple))},dependencies:[Zt,mi$1],styles:[`.mat-mdc-tab-header {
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
`],encapsulation:2,changeDetection:1})})()}return a})();var Ar=new R(`MAT_TABS_CONFIG`);var Hi=(()=>{class a extends Un{_host=N(sa);_ngZone=N(Me);_centeringSub=z.EMPTY;_leavingSub=z.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(Yc(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(i){return(t||(t=bm(a)))(i||a)}})();static ɵdir=LE({type:a,selectors:[[``,`matTabBodyHost`,``]],features:[sp]})}return a})();var sa=(()=>{class a{_elementRef=N(br$1);_dir=N(pt,{optional:!0});_ngZone=N(Me);_injector=N(ae$1);_renderer=N(xa);_diAnimationsDisabled=Fn$2();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=z.EMPTY;_position;_previousPosition;_onCentering=new He;_beforeCentering=new He;_afterLeavingCenter=new He;_onCentered=new He(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=N(PP);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),ky(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),i.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),ky(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`content`];function e(i,r){}return xE({type:a,selectors:[[`mat-tab-body`]],viewQuery:function(r,o){if(r&1&&Cp(Hi,5)(t,5),r&2){let d;DI(d=wI())&&(o._portalHost=d.first),DI(d=wI())&&(o._contentElement=d.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(r,o){r&2&&hp(`inert`,o._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(r,o){r&1&&(gi$1(0,`div`,1,0),cp(2,e,0,0,`ng-template`,2),Ec()),r&2&&Ap(`mat-tab-body-content-left`,o._position===`left`)(`mat-tab-body-content-right`,o._position===`right`)(`mat-tab-body-content-can-animate`,o._position===`center`||o._previousPosition===`center`)},dependencies:[Hi,di],styles:[`.mat-mdc-tab-body {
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
`],encapsulation:2,changeDetection:1})})()}return a})();var Yi=(()=>{class a{_elementRef=N(br$1);_changeDetectorRef=N(PP);_ngZone=N(Me);_tabsSubscription=z.EMPTY;_tabLabelSubscription=z.EMPTY;_tabBodySubscription=z.EMPTY;_diAnimationsDisabled=Fn$2();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new ti;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=ra(t.body),this._headerAnimationDuration=ra(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=ra(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new He;focusChange=new He;animationDone=new He;selectedTabChange=new He(!0);_groupId;_isServer=!N(C$1).isBrowser;constructor(){let t=N(Ar,{optional:!0});this._groupId=N(ae$2).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let i=this._tabBodyWrapper.nativeElement;i.style.minHeight=i.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((i,r)=>i.isActive=r===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,i)=>{e.position=i-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),i;for(let r=0;r<e.length;r++)if(e[r].isActive){this._indexToSelect=this._selectedIndex=r,this._lastFocusedTabIndex=null,i=e[r];break}!i&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(Yc(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new la;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=Vh(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,i){e.focusIndex=i,t.disabled||(this.selectedIndex=i)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,i)=>e._setActiveClass(i===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],i=[`*`];function r(p,g){}function o(p,g){if(p&1&&cp(0,r,0,0,`ng-template`,12),p&2){let l=mI().$implicit;gp(`cdkPortalOutlet`,l.templateLabel)}}function d(p,g){if(p&1&&GI(0),p&2){let l=mI().$implicit;Fp(l.textLabel)}}function s(p,g){if(p&1){let l=lI();gi$1(0,`div`,7,2),Dp(`click`,function(){let y=Zl(l),D=y.$implicit,K=y.$index,mt=mI(),J=TI(1);return Yl(mt._handleClick(D,J,K))})(`cdkFocusChange`,function(y){let D=Zl(l).$index,K=mI();return Yl(K._tabFocusChanged(y,D))}),mp(2,`span`,8)(3,`div`,9),gi$1(4,`span`,10)(5,`span`,11),JE(6,o,1,1,null,12)(7,d,1,1),Ec()()()}if(p&2){let l=g.$implicit,_=g.$index,y=TI(1),D=mI();LI(l.labelClass),Ap(`mdc-tab--active`,D.selectedIndex===_),gp(`id`,D._getTabLabelId(l,_))(`disabled`,l.disabled)(`fitInkBarToContent`,D.fitInkBarToContent),hp(`tabIndex`,D._getTabIndex(_))(`aria-posinset`,_+1)(`aria-setsize`,D._tabs.length)(`aria-controls`,D._getTabContentId(_))(`aria-selected`,D.selectedIndex===_)(`aria-label`,l.ariaLabel||null)(`aria-labelledby`,!l.ariaLabel&&l.ariaLabelledby?l.ariaLabelledby:null),ev(3),gp(`matRippleTrigger`,y)(`matRippleDisabled`,l.disabled||D.disableRipple),ev(3),eI(l.templateLabel?6:7)}}function b(p,g){p&1&&EI(0)}function c(p,g){if(p&1){let l=lI();gi$1(0,`mat-tab-body`,13),Dp(`_onCentered`,function(){Zl(l);let y=mI();return Yl(y._removeTabBodyWrapperHeight())})(`_onCentering`,function(y){Zl(l);let D=mI();return Yl(D._setTabBodyWrapperHeight(y))})(`_beforeCentering`,function(y){Zl(l);let D=mI();return Yl(D._bodyCentered(y))}),Ec()}if(p&2){let l=g.$implicit,_=g.$index,y=mI();LI(l.bodyClass),gp(`id`,y._getTabContentId(_))(`content`,l.content)(`position`,l.position)(`animationDuration`,y._bodyAnimationDuration)(`preserveContent`,y.preserveContent),hp(`tabindex`,y.contentTabIndex!=null&&y.selectedIndex===_?y.contentTabIndex:null)(`aria-labelledby`,y._getTabLabelId(l,_))(`aria-hidden`,y.selectedIndex!==_)}}return xE({type:a,selectors:[[`mat-tab-group`]],contentQueries:function(g,l,_){if(g&1&&Tp(_,da,5),g&2){let y;DI(y=wI())&&(l._allTabs=y)}},viewQuery:function(g,l){if(g&1&&Cp(t,5)(e,5)(sa,5),g&2){let _;DI(_=wI())&&(l._tabBodyWrapper=_.first),DI(_=wI())&&(l._tabHeader=_.first),DI(_=wI())&&(l._tabBodies=_)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(g,l){g&2&&(hp(`mat-align-tabs`,l.alignTabs),LI(`mat-`+(l.color||`primary`)),xp(`--%NS%mat-tab-body-animation-duration`,l._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,l._headerAnimationDuration),Ap(`mat-mdc-tab-group-dynamic-height`,l.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,l.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,l.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,jP],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,jP],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,jP],selectedIndex:[2,`selectedIndex`,`selectedIndex`,VP],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,VP],disablePagination:[2,`disablePagination`,`disablePagination`,jP],disableRipple:[2,`disableRipple`,`disableRipple`,jP],preserveContent:[2,`preserveContent`,`preserveContent`,jP],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[aD([{provide:ji,useExisting:a}])],ngContentSelectors:i,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(g,l){g&1&&(vI(),gi$1(0,`mat-tab-header`,3,0),Dp(`indexFocused`,function(y){return l._focusChanged(y)})(`selectFocusedIndex`,function(y){return l.selectedIndex=y}),rI(2,s,8,17,`div`,4,nI),Ec(),JE(4,b,1,0),gi$1(5,`div`,5,1),rI(7,c,1,10,`mat-tab-body`,6,nI),Ec()),g&2&&(gp(`selectedIndex`,l.selectedIndex||0)(`disableRipple`,l.disableRipple)(`disablePagination`,l.disablePagination),pp(`aria-label`,l.ariaLabel)(`aria-labelledby`,l.ariaLabelledby),ev(2),oI(l._tabs),ev(2),eI(l._isServer?4:-1),ev(),Ap(`_mat-animation-noopable`,l._bodyAnimationsDisabled()),ev(2),oI(l._tabs))},dependencies:[Rr,Xi,qe,Zt,Un,sa],styles:[`.mdc-tab {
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
`],encapsulation:2,changeDetection:1})})()}return a})();var la=class{index;tab};var Gi=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[Gn]})}return a})();var En=[{name:`Київ`,lat:50.4501,lon:30.5234,tz:`Europe/Kyiv`},{name:`Львів`,lat:49.8397,lon:24.0297,tz:`Europe/Kyiv`},{name:`Варшава`,lat:52.2297,lon:21.0122,tz:`Europe/Warsaw`},{name:`Лондон`,lat:51.5074,lon:-.1278,tz:`Europe/London`},{name:`Нью-Йорк`,lat:40.7128,lon:-74.006,tz:`America/New_York`}];var Tn=class a{local(n){let t=n.trim().toLocaleLowerCase(`uk`);return En.filter(e=>e.name.toLocaleLowerCase(`uk`).includes(t)).map(e=>s(r({},e),{label:e.name}))}async search(n,t){let e=new URL(`https://geocoding-api.open-meteo.com/v1/search`);e.search=new URLSearchParams({name:n,count:`8`,language:`uk`,format:`json`}).toString();let i=await fetch(e,{signal:t});if(!i.ok)throw new Error(`Пошук міст недоступний`);let r=await i.json(),o=this.local(n),d=(r.results??[]).filter(s=>s.timezone).map(s=>({name:s.name,label:[s.name,s.admin1,s.country].filter(Boolean).join(`, `),lat:s.latitude,lon:s.longitude,tz:s.timezone})).filter(s=>!o.some(b=>b.name===s.name&&Math.abs(b.lat-s.lat)<.05));return[...o,...d].slice(0,9)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵprov=de({token:a,factory:a.ɵfac,providedIn:`root`})}};var{PI:Yt,sin:C,cos:M,tan:Br,asin:ua,atan2:Rn,acos:Ki,sqrt:Fr,abs:ma,round:qi,floor:Lr}=Math,A=Yt/180,je=864e5,Qi=2440588,We=2451545;function In(a){return new Date((a+.5-Qi)*je)}function ha(a){return a.valueOf()/je-.5+Qi-We}function Vr(a){let n=2e3+a/365.2425,t;return n<1920?(t=n-1900,-2.79+t*(1.494119+t*(-.0598939+t*(.0061966-t*197e-6)))):n<1941?(t=n-1920,21.2+t*(.84493+t*(-.0761+t*.0020936))):n<1961?(t=n-1950,29.07+t*(.407+t*(-1/233+t/2547))):n<1986?(t=n-1975,45.45+t*(1.067+t*(-1/260-t/718))):n<2005?(t=n-2e3,63.86+t*(.3345+t*(-.060374+t*(.0017275+t*(651814e-9+t*2373599e-11))))):n<2050?(t=n-2e3,62.92+t*(.32217+t*.005589)):(t=(n-1820)/100,-20+32*t*t-.5628*(2150-n))}function se(a){return a+Vr(a)/86400}function zr(a,n,t){return ua(C(n)*C(t)+M(n)*M(t)*M(a))}function Ui(a,n){return A*(280.46061837+360.98564736629*a)-n}function le(a){let n=a/36525,t=A*(280.46646+n*(36000.76983+n*3032e-7)),e=A*(357.52911+n*(35999.05029-n*1537e-7)),i=C(e),r=M(e),o=A*((1.914602-n*(.004817+n*14e-6))*i+(.019993-101e-6*n)*2*i*r+289e-6*i*(3-4*i*i)),d=A*(125.04-1934.136*n),s=t+o-A*(.00569+.00478*C(d)),b=A*(23.439291-n*(.0130042+n*(16e-8-n*504e-9)))+A*.00256*M(d);return{ra:Rn(M(b)*C(s),M(s)),dec:ua(C(b)*C(s)),lon:s}}var $i=[[-.833,`sunrise`,`sunset`],[-.3,`sunriseEnd`,`sunsetStart`],[-6,`dawn`,`dusk`],[-12,`nauticalDawn`,`nauticalDusk`],[-18,`nightEnd`,`night`],[6,`goldenHourEnd`,`goldenHour`]];var Hr=9e-4;function Wr(a){return-2.076*Fr(a)/60}function jr(a){return a-2*Yt*qi(a/(2*Yt))}function pa(a,n){for(let t=0;t<3;t++){let e=jr(Ui(a,n)-le(se(a)).ra);a-=e/(2*Yt)}return a}function Pn(a,n,t,e,i,r,o,d,s){let b=C(a),c=e<i;if(!((e-b)*(i-b)<=0))return NaN;let p=(b-C(d)*C(s))/(M(d)*M(s)),g=p<=-1?Yt:p>=1?0:Ki(p),l=r+(c?-g:g)/(2*Yt),_=t-n;for(;;){let y=le(se(l)),D=Ui(l,o)-y.ra,K=M(d)*M(y.dec),mt=C(d)*C(y.dec)+K*M(D)-b;mt<0===c?n=l:t=l;let J=mt/(2*Yt*K*C(D));if(l+J>n&&l+J<t&&ma(J)<=ma(_)/2){if(_=J,l+=J,ma(J)<1e-5)return l}else if(_=(t-n)/2,l=n+_,t-n<1e-8)return l}}function Zi(a,n){let t=n*6e4;return Lr((a.valueOf()+t)/je)*je-t}function Xr(a,n,t){let e=t===void 0?a.valueOf():Zi(a,t)+je/2,i=Hr+n/(2*Yt);return pa(qi(ha(e)-i)+i,n)}function Ji(a,n,t,e=0,i){let r=A*-t,o=A*n,d=Wr(e),s=Xr(a,r,i),b=le(se(s)).dec,c=M(o-b),p=-M(o+le(se(s-.5)).dec),g=-M(o+le(se(s+.5)).dec),l=i===void 0?s-.5:ha(Zi(a,i)),_=l+1,y=l<s-.5,D=_>s+.5,K=y?pa(s-1,r):D?pa(s+1,r):s,mt=K===s?b:le(se(K)).dec,J=M(o-mt),Lt={solarNoon:In(s+We),nadir:In((D&&K-.5<_?K:s)-.5+We)};for(let[Vt,zt,xe]of $i){let z=(Vt+d)*A,U=Pn(z,s-.5,s,p,c,s,r,o,b),Dt=Pn(z,s,s+.5,c,g,s,r,o,b);D&&!(U>=l)&&(U=Pn(z,s+.5,K,g,J,K,r,o,mt)),y&&!(Dt<_)&&(Dt=Pn(z,K,s-.5,J,p,K,r,o,mt)),Lt[zt]=U>=l&&U<_?In(U+We):null,Lt[xe]=Dt>=l&&Dt<_?In(Dt+We):null}if(Lt.sunrise===null&&Lt.sunset===null){let Vt=zr(0,o,b),zt=($i[0][0]+d)*A;Lt.alwaysUp=Vt>zt,Lt.alwaysDown=Vt<=zt}return Lt}function Yr(a){let n=A*(125.04452-1934.136261*a),t=A*(280.4665+36000.7698*a),e=A*(218.3165+481267.8813*a),i=(-17.2*C(n)-1.32*C(2*t)-.23*C(2*e)+.21*C(2*n))/3600,r=(9.2*M(n)+.57*M(2*t)+.1*M(2*e)-.09*M(2*n))/3600;return{dpsi:i,eps:A*(23.439291-a*(.0130042+a*(16e-8-a*504e-9))+r)}}var oe=new Int32Array([0,0,1,0,6288774,-20905355,2,0,-1,0,1274027,-3699111,2,0,0,0,658314,-2955968,0,0,2,0,213618,-569925,0,1,0,0,-185116,48888,0,0,0,2,-114332,-3149,2,0,-2,0,58793,246158,2,-1,-1,0,57066,-152138,2,0,1,0,53322,-170733,2,-1,0,0,45758,-204586,0,1,-1,0,-40923,-129620,1,0,0,0,-34720,108743,0,1,1,0,-30383,104755,2,0,0,-2,15327,10321,0,0,1,2,-12528,0,0,0,1,-2,10980,79661,4,0,-1,0,10675,-34782,0,0,3,0,10034,-23210,4,0,-2,0,8548,-21636,2,1,-1,0,-7888,24208,2,1,0,0,-6766,30824,1,0,-1,0,-5163,-8379,1,1,0,0,4987,-16675,2,-1,1,0,4036,-12831,2,0,2,0,3994,-10445,4,0,0,0,3861,-11650,2,0,-3,0,3665,14403,0,1,-2,0,-2689,-7003,2,0,-1,2,-2602,0,2,-1,-2,0,2390,10056,1,0,1,0,-2348,6322,2,-2,0,0,2236,-9884,0,1,2,0,-2120,5751,0,2,0,0,-2069,0,2,-2,-1,0,2048,-4950,2,0,1,-2,-1773,4130,2,0,0,2,-1595,0,4,-1,-1,0,1215,-3958,0,0,2,2,-1110,0,3,0,-1,0,-892,3258,2,1,1,0,-810,2616,4,-1,-2,0,759,-1897,0,2,-1,0,-713,-2117,2,2,-1,0,-700,2354,2,1,-2,0,691,0,2,-1,0,-2,596,0,4,0,1,0,549,-1423,0,0,4,0,537,-1117,4,-1,0,0,520,-1571,1,0,-2,0,-487,-1739,2,1,0,-2,-399,0,0,0,2,-2,-381,-4421,1,1,1,0,351,0,3,0,-2,0,-340,0,4,0,-3,0,330,0,2,-1,2,0,327,0,0,2,1,0,-323,1165,1,1,-1,0,299,0,2,0,3,0,294,0,2,0,-1,-2,0,8752]);var ye=new Int32Array([0,0,0,1,5128122,0,0,1,1,280602,0,0,1,-1,277693,2,0,0,-1,173237,2,0,-1,1,55413,2,0,-1,-1,46271,2,0,0,1,32573,0,0,2,1,17198,2,0,1,-1,9266,0,0,2,-1,8822,2,-1,0,-1,8216,2,0,-2,-1,4324,2,0,1,1,4200,2,1,0,-1,-3359,2,-1,-1,1,2463,2,-1,0,1,2211,2,-1,-1,-1,2065,0,1,-1,-1,-1870,4,0,-1,-1,1828,0,1,0,1,-1794,0,0,0,3,-1749,0,1,-1,1,-1565,1,0,0,1,-1491,0,1,1,1,-1475,0,1,1,-1,-1410,0,1,0,-1,-1344,1,0,0,-1,-1335,0,0,3,1,1107,4,0,0,-1,1021,4,0,-1,1,833,0,0,1,-3,777,4,0,-2,1,671,2,0,0,-3,607,2,0,2,-1,596,2,-1,1,-1,491,2,0,-2,1,-451,0,0,3,-1,439,2,0,2,1,422,2,0,-3,-1,421,2,1,-1,1,-366,2,1,0,1,-351,4,0,0,1,331,2,-1,1,1,315,2,-2,0,-1,302,0,0,1,3,-283,2,1,1,-1,-229,1,1,0,-1,223,1,1,0,1,223,0,1,-2,-1,-220,2,1,-1,-1,-220,1,0,1,1,-185,2,-1,-2,-1,181,0,1,2,1,-177,4,0,-2,-1,176,4,-1,-1,-1,166,1,0,1,-1,-164,4,0,1,-1,132,1,0,-1,-1,-119,4,-1,0,-1,115,2,-2,0,1,107]);function Gr(a){let n=a/36525,t=218.3164477+n*(481267.88123421+n*(-.0015786+n*(1/538841-n/65194e3))),e=297.8501921+n*(445267.1114034+n*(-.0018819+n*(1/545868-n/113065e3))),i=357.5291092+n*(35999.0502909+n*(-1536e-7+n/2449e4)),r=134.9633964+n*(477198.8675055+n*(.0087414+n*(1/69699-n/14712e3))),o=93.272095+n*(483202.0175233+n*(-.0036539+n*(-1/3526e3+n/86331e4))),d=119.75+131.849*n,s=53.09+479264.29*n,b=313.45+481266.484*n,c=1-n*(.002516+n*74e-7),p=A*e,g=A*i,l=A*r,_=A*o,y=0,D=0,K=0;for(let z=0;z<oe.length;z+=6){let U=oe[z+1],Dt=oe[z]*p+U*g+oe[z+2]*l+oe[z+3]*_,$e=U===1||U===-1?c:U===2||U===-2?c*c:1;y+=oe[z+4]*$e*C(Dt),D+=oe[z+5]*$e*M(Dt)}for(let z=0;z<ye.length;z+=5){let U=ye[z+1],Dt=ye[z]*p+U*g+ye[z+2]*l+ye[z+3]*_,$e=U===1||U===-1?c:U===2||U===-2?c*c:1;K+=ye[z+4]*$e*C(Dt)}let mt=A*d,J=A*t;y+=3958*C(mt)+1962*C(J-_)+318*C(A*s),K+=-2235*C(J)+382*C(A*b)+175*C(mt-_)+175*C(mt+_)+127*C(J-l)-115*C(J+l);let{dpsi:Lt,eps:Vt}=Yr(n),zt=A*(t+y/1e6+Lt),xe=A*(K/1e6);return{ra:Rn(C(zt)*M(Vt)-Br(xe)*C(Vt),M(zt)),dec:ua(C(xe)*M(Vt)+M(xe)*C(Vt)*C(zt)),dist:385000.56+D/1e3,lon:zt}}function tr(a=new Date){let n=se(ha(a)),t=le(n),e=Gr(n),i=149598e3,r=Ki(C(t.dec)*C(e.dec)+M(t.dec)*M(e.dec)*M(t.ra-e.ra)),o=Rn(i*C(r),e.dist-i*M(r)),d=Rn(M(t.dec)*C(t.ra-e.ra),C(t.dec)*M(e.dec)-M(t.dec)*C(e.dec)*M(t.ra-e.ra)),s=((e.lon-t.lon)/(2*Yt)%1+1)%1,b=s<.5;return{fraction:(1+M(o))/2,phase:s,angle:d/A,waxing:b}}var Nn=[{id:`Sun`,label:`Сонце`,symbol:`☉︎`},{id:`Moon`,label:`Місяць`,symbol:`☽︎`},{id:`Mercury`,label:`Меркурій`,symbol:`☿︎`},{id:`Venus`,label:`Венера`,symbol:`♀︎`},{id:`Mars`,label:`Марс`,symbol:`♂︎`},{id:`Jupiter`,label:`Юпітер`,symbol:`♃︎`},{id:`Saturn`,label:`Сатурн`,symbol:`♄︎`},{id:`Uranus`,label:`Уран`,symbol:`♅︎`},{id:`Neptune`,label:`Нептун`,symbol:`♆︎`},{id:`Pluto`,label:`Плутон`,symbol:`♇︎`}];var Ye=`Овен Телець Близнюки Рак Лев Діва Терези Скорпіон Стрілець Козоріг Водолій Риби`.split(` `).map((a,n)=>({label:a,symbol:String.fromCharCode(9800+n)+`︎`}));var er=[`Saturn`,`Jupiter`,`Mars`,`Sun`,`Venus`,`Mercury`,`Moon`];var nr=[`Sun`,`Moon`,`Mars`,`Mercury`,`Jupiter`,`Venus`,`Saturn`];var Bn=a=>Nn.find(n=>n.id===a);var Fn=a=>(a%360+360)%360;var ar=a=>Fn(a+180)-180;var ir=a=>(Math.floor(a*100)/100).toFixed(2)+`°`;function Ce(a,n){let t=new Intl.DateTimeFormat(`en-GB`,{timeZone:n,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`}).formatToParts(a),e=i=>t.find(r=>r.type===i).value;return{date:`${e(`year`)}-${e(`month`)}-${e(`day`)}`,time:`${e(`hour`)}:${e(`minute`)}`}}function ga(a,n){let t=Ce(a,n);return`${t.date}T${t.time}`}function Xe(a,n){let t=Date.parse(a+`:00Z`);if(!Number.isFinite(t))return new Date(NaN);let e=t;for(let i=0;i<4;i++)e+=t-Date.parse(ga(new Date(e),n)+`:00Z`);return new Date(e)}function An(a,n){return new Date(Date.parse(a+`T00:00:00Z`)+n*864e5).toISOString().slice(0,10)}function Qt(a,n){return Fn(r1(a1(a,n,!0)).elon)}function Ln(a){return Nn.map(({id:t,label:e,symbol:i})=>{let r=Qt(t,a),o=ar(Qt(t,new Date(a.getTime()+36e5))-Qt(t,new Date(a.getTime()-36e5)));return{id:t,label:e,symbol:i,lon:r,sign:Math.floor(r/30),degree:r%30,retro:o<0}})}var Kr=[{label:`З’єднання`,symbol:`☌`,angle:0,orb:6},{label:`Секстиль`,symbol:`⚹`,angle:60,orb:4},{label:`Квадрат`,symbol:`□`,angle:90,orb:6},{label:`Трин`,symbol:`△`,angle:120,orb:6},{label:`Опозиція`,symbol:`☍`,angle:180,orb:6}];function Vn(a){let n=[];for(let t=0;t<a.length;t++)for(let e=t+1;e<a.length;e++){let i=Math.abs(ar(a[t].lon-a[e].lon));for(let r of Kr){let o=Math.abs(i-r.angle);o<=r.orb&&n.push({a:a[t],b:a[e],label:r.label,symbol:r.symbol,orb:o})}}return n.sort((t,e)=>t.orb-e.orb)}function ba(a,n){let t=b=>Ji(Xe(b+`T12:00`,n.tz),n.lat,n.lon),{sunrise:e,sunset:i}=t(a),r=t(An(a,1)).sunrise;if(!e||!i||!r)return null;let o=new Date(a+`T00:00:00Z`).getUTCDay(),d=er.indexOf(nr[o]),s=Array.from({length:24},(b,c)=>{let p=c>=12,g=p?i.getTime():e.getTime(),l=((p?r:i).getTime()-g)/12,_=c%12;return{index:c+1,ruler:er[(d+c)%7],start:new Date(g+l*_),end:new Date(g+l*(_+1)),night:p}});return{ruler:nr[o],sunrise:e,sunset:i,hours:s,end:r}}function rr(a,n){let t=Ce(a,n.tz).date,e=ba(t,n);return e?a<e.sunrise?ba(An(t,-1),n):a>=e.end?ba(An(t,1),n):e:null}var qr=[`Молодик`,`Перша чверть`,`Повня`,`Остання чверть`];var Qr=[`Зростаючий серп`,`Зростаючий опуклий Місяць`,`Спадний опуклий Місяць`,`Спадний серп`];function or(a,n){let t=Ce(a,n).date,e=Xe(t+`T00:00`,n),i=(Xe(An(t,1)+`T00:00`,n).getTime()-e.getTime())/864e5,r=[0,90,180,270].findIndex(c=>P2(c,e,i)),o=d2(a),d=tr(a),s=P2(0,a,-40),b=r>=0?r*2:Math.floor(o/90)*2+1;return{name:r>=0?qr[r]:Qr[Math.floor(o/90)],emoji:[`🌑`,`🌒`,`🌓`,`🌔`,`🌕`,`🌖`,`🌗`,`🌘`][b],lit:(d.fraction*100).toFixed(1)+`%`,age:s?((a.getTime()-s.date.getTime())/864e5).toFixed(1)+` доби`:`—`,waxing:o<180,nextFull:P2(180,a,40)?.date??null,nextNew:P2(0,a,40)?.date??null}}var Ge=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new J;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,t,e=!0,i){this._multiple=n,this._emitChanges=e,this.compareWith=i,t&&t.length&&(n?t.forEach(r=>this._markSelected(r)):this._markSelected(t[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let t=this._hasQueuedChanges();return n&&this._emitChangeEvent(),t}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(e=>this._markSelected(e));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_deselect(n){this._verifyValueAssignment(n),n.forEach(e=>this._unmarkSelected(e));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_setSelection(n){this._verifyValueAssignment(n);let t=this.selected,e=new Set(n.map(r=>this._getConcreteValue(r)));n.forEach(r=>this._markSelected(r)),t.filter(r=>!e.has(this._getConcreteValue(r,e))).forEach(r=>this._unmarkSelected(r));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,t){if(this.compareWith){t=t??this._selection;for(let e of t)if(this.compareWith(n,e))return e;return n}else return n}};var to=new R(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let a=N(ae$1);return()=>re(a)}});var eo=new R(`MAT_SELECT_CONFIG`);var no=new R(`MatSelectTrigger`);var fa=class{source;value;constructor(n,t){this.source=n,this.value=t}};var sr=(()=>{class a{_viewportRuler=N(Ot);_changeDetectorRef=N(PP);_elementRef=N(br$1);_dir=N(pt,{optional:!0});_idGenerator=N(ae$2);_renderer=N(xa);_parentFormField=N(we,{optional:!0});ngControl=N(O,{self:!0,optional:!0});_liveAnnouncer=N(dt);_defaultOptions=N(eo,{optional:!0});_animationsDisabled=Fn$2();_popoverLocation;_initialized=new J;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(t){let e=this.options.toArray()[t];if(e){let i=this.panel.nativeElement,r=dn(t,this.options,this.optionGroups),o=e._getHostElement();t===0&&r===1?i.scrollTop=0:i.scrollTop=mn(o.offsetTop,o.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(t){return new fa(this,t)}_scrollStrategyFactory=N(to);_panelOpen=!1;_compareWith=(t,e)=>t===e;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new J;_errorStateTracker;stateChanges=new J;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=jo(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(t){this._placeholder=t,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(ce.required)??!1}set required(t){this._required=t,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(t){this._selectionModel,this._multiple=t}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(t){this._compareWith=t,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(t){this._assignValue(t)&&this._onChange(t)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(t){this._id=t||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Fh(()=>{let t=this.options;return t?t.changes.pipe(Yc(t),Kc(()=>Vh(...t.map(e=>e.onSelectionChange)))):this._initialized.pipe(Kc(()=>this.optionSelectionChanges))});openedChange=new He;_openedStream=this.openedChange.pipe(Fn$1(t=>t),Te(()=>{}));_closedStream=this.openedChange.pipe(Fn$1(t=>!t),Te(()=>{}));selectionChange=new He;valueChange=new He;constructor(){let t=N(bt),e=N(en,{optional:!0}),i=N(on,{optional:!0}),r=N(new nh(`tabindex`),{optional:!0}),o=N(Le,{optional:!0}),d=N(rt$1,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new ie$1(t,d||this.ngControl,i,e,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=r==null?0:parseInt(r)||0,this._popoverLocation=o?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new Ge(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Jh(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Jh(this._destroy)).subscribe(t=>{t.added.forEach(e=>e.select()),t.removed.forEach(e=>e.deselect())}),this.options.changes.pipe(Yc(null),Jh(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let t=this._getTriggerAriaLabelledby(),e=this.ngControl;if(t!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=t,t?i.setAttribute(`aria-labelledby`,t):i.removeAttribute(`aria-labelledby`)}e&&(this._previousControl!==e.control&&(this._previousControl!==void 0&&e.disabled!==null&&e.disabled!==this.disabled&&(this.disabled=e.disabled),this._previousControl=e.control),this.updateErrorState())}ngOnChanges(t){(t.disabled||t.userAriaDescribedBy)&&this.stateChanges.next(),t.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),t.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Jt(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{e(),clearTimeout(i),this._cleanupDetach=void 0};let t=this.panel.nativeElement,e=this._renderer.listen(t,`animationend`,r=>{r.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);t.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(t){this._assignValue(t)}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let t=this._selectionModel.selected.map(e=>e.viewValue);return this._isRtl()&&t.reverse(),t.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(t){this.disabled||(this.panelOpen?this._handleOpenKeydown(t):this._handleClosedKeydown(t))}_handleClosedKeydown(t){let e=t.keyCode,i=e===40||e===38||e===37||e===39,r=e===13||e===32,o=this._keyManager;if(!o.isTyping()&&r&&!$e(t)||(this.multiple||t.altKey)&&i)t.preventDefault(),this.open();else if(!this.multiple){let d=this.selected;o.onKeydown(t);let s=this.selected;s&&d!==s&&this._liveAnnouncer.announce(s.viewValue,1e4)}}_handleOpenKeydown(t){let e=this._keyManager,i=t.keyCode,r=i===40||i===38,o=e.isTyping();if(r&&t.altKey)t.preventDefault(),this.close();else if(!o&&(i===13||i===32)&&e.activeItem&&!$e(t))t.preventDefault(),e.activeItem._selectViaInteraction();else if(!o&&this._multiple&&i===65&&t.ctrlKey){t.preventDefault();let d=this.options.some(s=>!s.disabled&&!s.selected);this.options.forEach(s=>{s.disabled||(d?s.select():s.deselect())})}else{let d=e.activeItemIndex;e.onKeydown(t),this._multiple&&r&&t.shiftKey&&e.activeItem&&e.activeItemIndex!==d&&e.activeItem._selectViaInteraction()}}_handleOverlayKeydown(t){t.keyCode===27&&!$e(t)&&(t.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(t){if(this.options.forEach(e=>e.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&t)t.forEach(e=>this._selectOptionByValue(e)),this._sortValues();else{let e=this._selectOptionByValue(t);e?this._keyManager.updateActiveItem(e):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(t){let e=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,t)}catch{return!1}});return e&&this._selectionModel.select(e),e}_assignValue(t){return t!==this._value||this._multiple&&Array.isArray(t)?(this.options&&this._setSelectionByValue(t),this._value=t,!0):!1}_skipPredicate=t=>this.panelOpen?!1:t.disabled;_getOverlayWidth(t){return this.panelWidth===`auto`?(t instanceof _e?t.elementRef:t||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let t of this.options)t._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new re$1(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let t=Vh(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Jh(t)).subscribe(e=>{this._onSelect(e.source,e.isUserInput),e.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),Vh(...this.options.map(e=>e._stateChanges)).pipe(Jh(t)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(t,e){let i=this._selectionModel.isSelected(t);!this.canSelectNullableOptions&&t.value==null&&!this._multiple?(t.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(t.value)):(i!==t.selected&&(t.selected?this._selectionModel.select(t):this._selectionModel.deselect(t)),e&&this._keyManager.setActiveItem(t),this.multiple&&(this._sortValues(),e&&this.focus())),i!==this._selectionModel.isSelected(t)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let t=this.options.toArray();this._selectionModel.sort((e,i)=>this.sortComparator?this.sortComparator(e,i,t):t.indexOf(e)-t.indexOf(i)),this.stateChanges.next()}}_propagateChanges(t){let e;this.multiple?e=this.selected.map(i=>i.value):e=this.selected?this.selected.value:t,this._value=e,this.valueChange.emit(e),this._onChange(e),this.selectionChange.emit(this._getChangeEvent(e)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let t=-1;for(let e=0;e<this.options.length;e++)if(!this.options.get(e).disabled){t=e;break}this._keyManager.setActiveItem(t)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(t){this._elementRef.nativeElement.focus(t)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||null,e=t?t+` `:``;return this.ariaLabelledby?e+this.ariaLabelledby:t}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(t+=` `+this.ariaLabelledby),t||(t=this._valueId),t}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(t){let e=this._elementRef.nativeElement;t.length?e.setAttribute(`aria-describedby`,t.join(` `)):e.removeAttribute(`aria-describedby`)}onContainerClick(t){let e=y(t);e&&(e.tagName===`MAT-OPTION`||e.classList.contains(`cdk-overlay-backdrop`)||e.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`trigger`],e=[`panel`],i=[[[`mat-select-trigger`]],`*`],r=[`mat-select-trigger`,`*`];function o(p,g){if(p&1&&(gi$1(0,`span`,4),GI(1),Ec()),p&2){let l=mI();ev(),Fp(l.placeholder)}}function d(p,g){p&1&&EI(0)}function s(p,g){if(p&1&&(gi$1(0,`span`,11),GI(1),Ec()),p&2){let l=mI(2);ev(),Fp(l.triggerValue)}}function b(p,g){if(p&1&&(gi$1(0,`span`,5),JE(1,d,1,0)(2,s,2,1,`span`,11),Ec()),p&2){let l=mI();ev(),eI(l.customTrigger?1:2)}}function c(p,g){if(p&1){let l=lI();gi$1(0,`div`,12,1),Dp(`keydown`,function(y){Zl(l);let D=mI();return Yl(D._handleKeydown(y))}),EI(2,1),Ec()}if(p&2){let l=mI();LI(l.panelClass),Ap(`mat-select-panel-animations-enabled`,!l._animationsDisabled)(`mat-primary`,l._parentFormField?.color===`primary`)(`mat-accent`,l._parentFormField?.color===`accent`)(`mat-warn`,l._parentFormField?.color===`warn`)(`mat-undefined`,!l._parentFormField?.color),hp(`id`,l.id+`-panel`)(`aria-multiselectable`,l.multiple)(`aria-label`,l.ariaLabel||null)(`aria-labelledby`,l._getPanelAriaLabelledby())}}return xE({type:a,selectors:[[`mat-select`]],contentQueries:function(g,l,_){if(g&1&&Tp(_,no,5)(_,Bt,5)(_,Re,5),g&2){let y;DI(y=wI())&&(l.customTrigger=y.first),DI(y=wI())&&(l.options=y),DI(y=wI())&&(l.optionGroups=y)}},viewQuery:function(g,l){if(g&1&&Cp(t,5)(e,5)(xn,5),g&2){let _;DI(_=wI())&&(l.trigger=_.first),DI(_=wI())&&(l.panel=_.first),DI(_=wI())&&(l._overlayDir=_.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(g,l){g&1&&Dp(`keydown`,function(y){return l._handleKeydown(y)})(`focus`,function(){return l._onFocus()})(`blur`,function(){return l._onBlur()}),g&2&&(hp(`id`,l.id)(`tabindex`,l.disabled?-1:l.tabIndex)(`aria-controls`,l.panelOpen?l.id+`-panel`:null)(`aria-expanded`,l.panelOpen)(`aria-label`,l.ariaLabel||null)(`aria-required`,l.required.toString())(`aria-disabled`,l.disabled.toString())(`aria-invalid`,l.errorState)(`aria-activedescendant`,l._getAriaActiveDescendant()),Ap(`mat-mdc-select-disabled`,l.disabled)(`mat-mdc-select-invalid`,l.errorState)(`mat-mdc-select-required`,l.required)(`mat-mdc-select-empty`,l.empty)(`mat-mdc-select-multiple`,l.multiple)(`mat-select-open`,l.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,jP],disableRipple:[2,`disableRipple`,`disableRipple`,jP],tabIndex:[2,`tabIndex`,`tabIndex`,p=>p==null?0:VP(p)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,jP],placeholder:`placeholder`,required:[2,`required`,`required`,jP],multiple:[2,`multiple`,`multiple`,jP],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,jP],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,VP],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,jP]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[aD([{provide:Se,useExisting:a},{provide:Pe,useExisting:a}]),om],ngContentSelectors:r,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(g,l){if(g&1&&(vI(i),gi$1(0,`div`,2,0),Dp(`click`,function(){return l.open()}),gi$1(3,`div`,3),JE(4,o,2,1,`span`,4)(5,b,3,1,`span`,5),Ec(),gi$1(6,`div`,6)(7,`div`,7),au(),gi$1(8,`svg`,8),mp(9,`path`,9),Ec()()()(),cp(10,c,3,16,`ng-template`,10),Dp(`detach`,function(){return l.close()})(`backdropClick`,function(){return l.close()})(`overlayKeydown`,function(y){return l._handleOverlayKeydown(y)})),g&2){let _=TI(1);ev(3),hp(`id`,l._valueId),ev(),eI(l.empty?4:5),ev(6),gp(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,l._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,l._scrollStrategy)(`cdkConnectedOverlayOrigin`,l._preferredOverlayOrigin||_)(`cdkConnectedOverlayPositions`,l._positions)(`cdkConnectedOverlayWidth`,l._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,l._popoverLocation)}},dependencies:[_e,xn],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return a})();var lr=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=RE({type:a});static ɵinj=bl({imports:[ze,ve,Gn,fe,Ne$1,ve]})}return a})();var _a=a=>Fn(a+180)-180;var ao=a=>a===`Moon`?2:a===`Mercury`||a===`Venus`?6:a===`Sun`?12:24;async function dr(a,n,t,e,i){let r=n.getTime()+t*365.2425*864e5,o=ao(a)*36e5,d=n,s=performance.now();for(;d.getTime()<r;){let b=new Date(Math.min(d.getTime()+o,r));e(d,b),d=b,performance.now()-s>30&&(await new Promise(c=>setTimeout(c,0)),i?.throwIfAborted(),s=performance.now())}}function mr(a,n,t){for(;n-a>500;){let e=(a+n)/2;t(new Date(e))?n=e:a=e}return new Date(n)}async function pr(a,n,t,e,i){let r=b=>Math.floor(Qt(a,b)/30),o=[],d=r(t),s=d===n?t:null;return await dr(a,t,e,(b,c)=>{let p=r(c);if(p===d)return;let g=d,l=mr(b.getTime(),c.getTime(),_=>r(_)!==g);g===n&&s&&(o.push({start:s,end:l,ongoing:s===t}),s=null),p===n&&(s=l),d=p},i),s&&o.push({start:s,end:null,ongoing:s===t}),o}async function ur(a,n,t,e,i){let r=[];return await dr(a,t,e,(o,d)=>{let s=_a(Qt(a,o)-n),b=_a(Qt(a,d)-n);s<0==b<0||Math.abs(b-s)>180||r.push(mr(o.getTime(),d.getTime(),c=>_a(Qt(a,c)-n)<0!=s<0))},i),r}var lo=(a,n)=>n.id;var co=(a,n)=>n.label;var mo=(a,n)=>n.at.getTime();function po(a,n){if(a&1&&(gi$1(0,`mat-option`,4),GI(1),Ec()),a&2){let t=n.$implicit;gp(`value`,t.id),ev(),jp(``,t.symbol,` `,t.label)}}function uo(a,n){if(a&1&&(gi$1(0,`mat-option`,4),GI(1),Ec()),a&2){let t=n.$implicit,e=n.$index;gp(`value`,e),ev(),jp(``,t.symbol,` `,t.label)}}function ho(a,n){a&1&&mp(0,`mat-progress-bar`,7)}function bo(a,n){if(a&1&&(gi$1(0,`p`,0),GI(1),Ec()),a&2){let t=n.$implicit;ev(),Fp(t)}}function go(a,n){if(a&1){let t=lI();gi$1(0,`mat-card`,9)(1,`mat-card-content`)(2,`strong`),GI(3),Ec(),gi$1(4,`p`),GI(5),Ec(),rI(6,bo,2,1,`p`,0,nI),gi$1(8,`button`,11),Dp(`click`,function(){let i=Zl(t).$implicit,r=mI();return Yl(r.open(i))}),GI(9,`Показати на цю мить`),Ec()()()}if(a&2){let t=n.$implicit;ev(3),Fp(t.title),ev(2),Fp(t.details),ev(),oI(t.aspects)}}function fo(a,n){if(a&1){let t=lI();gi$1(0,`button`,12),Dp(`click`,function(){Zl(t);let i=mI();return Yl(i.limit.set(i.limit()+20))}),GI(1,`Показати ще`),Ec()}}var zn=class a{constructor(){this.tz=AP.required();this.openMoment=xP();this.planets=Nn;this.signs=Ye;this.body=jo(`Mars`);this.sign=jo(7);this.degree=jo(``);this.years=jo(3);this.busy=jo(!1);this.status=jo(``);this.results=jo([]);this.limit=jo(20);this.found=`Mars`;N(ye$1).onDestroy(()=>this.run?.abort())}open(n){this.openMoment.emit({at:n.at,body:this.found})}async search(){let n=this.body(),t=this.sign(),e=this.degree().trim().replace(`,`,`.`),i=e===``?null:Number(e);if(i!==null&&!(i>=0&&i<30)){this.status.set(`Градус має бути від 0 до 29,999 або поле можна залишити порожнім.`);return}this.run?.abort();let r=this.run=new AbortController;this.busy.set(!0),this.results.set([]),this.limit.set(20),this.status.set(`Шукаємо…`);let o=this.tz(),d=new Intl.DateTimeFormat(`uk-UA`,{timeZone:o,year:`numeric`,month:`long`,day:`numeric`,hour:`2-digit`,minute:`2-digit`}),s=c=>{let p=Ln(c);return{retro:p.find(g=>g.id===n).retro,aspects:Vn(p).filter(g=>g.a.id===n||g.b.id===n).map(g=>`${g.a.label} \xB7 ${g.label} \xB7 ${g.b.label} (\u043E\u0440\u0431\u0456\u0441 ${g.orb.toFixed(2)}\xB0)`)}},b=`${Bn(n).label} \u0443 \u0437\u043D\u0430\u043A\u0443 ${Ye[t].label}`;try{let c;if(i===null?c=(await pr(n,t,new Date,this.years(),r.signal)).map(g=>{let l=s(g.start);return{at:g.start,title:g.ongoing?`\u0423\u0436\u0435 \u0437\u0430\u0440\u0430\u0437: ${b}`:`Вхід: `+d.format(g.start),details:`Вихід: `+(g.end?d.format(g.end):`після кінця обраного періоду`),aspects:l.aspects}}):c=(await ur(n,t*30+i,new Date,this.years(),r.signal)).map(g=>{let l=s(g);return{at:g,title:d.format(g),details:`${b} \xB7 ${i}\xB0 \xB7 ${l.retro?`ретроградний`:`прямий`} \u0440\u0443\u0445`,aspects:l.aspects}}),r.signal.aborted)return;this.found=n,this.results.set(c),this.status.set(c.length?`\u0417\u043D\u0430\u0439\u0434\u0435\u043D\u043E: ${c.length} \xB7 ${b} \xB7 ${o}`:`У цьому періоді збігів немає. Спробуйте довший.`)}catch{r.signal.aborted||this.status.set(`Помилка пошуку. Спробуйте ще раз.`)}finally{this.run===r&&this.busy.set(!1)}}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=xE({type:a,selectors:[[`mg-calendar-search`]],inputs:{tz:[1,`tz`]},outputs:{openMoment:`openMoment`},decls:39,vars:12,consts:[[1,`label`],[1,`fields`],[`appearance`,`outline`],[3,`selectionChange`,`value`],[3,`value`],[`matInput`,``,`inputmode`,`decimal`,3,`input`,`value`],[`matButton`,`filled`,`type`,`button`,3,`click`,`disabled`],[`mode`,`indeterminate`,`aria-label`,`Триває пошук`],[`role`,`status`],[`appearance`,`outlined`],[`matButton`,`outlined`,`type`,`button`],[`matButton`,`tonal`,`type`,`button`,3,`click`],[`matButton`,`outlined`,`type`,`button`,3,`click`]],template:function(t,e){t&1&&(gi$1(0,`p`,0),GI(1,` \u041A\u043E\u043B\u0438 \u043F\u043B\u0430\u043D\u0435\u0442\u0430 \u0431\u0443\u0434\u0435 \u0432 \u043E\u0431\u0440\u0430\u043D\u043E\u043C\u0443 \u0437\u043D\u0430\u043A\u0443. \u0417 \u0433\u0440\u0430\u0434\u0443\u0441\u043E\u043C \u0437\u043D\u0430\u0439\u0434\u0435\u043C\u043E \u0442\u043E\u0447\u043D\u0456 \u043F\u0440\u043E\u0445\u043E\u0434\u0436\u0435\u043D\u043D\u044F, \u0431\u0435\u0437 \u043D\u044C\u043E\u0433\u043E \u043F\u0435\u0440\u0456\u043E\u0434\u0438.
`),Ec(),gi$1(2,`div`,1)(3,`mat-form-field`,2)(4,`mat-label`),GI(5,`Планета`),Ec(),gi$1(6,`mat-select`,3),Dp(`selectionChange`,function(r){return e.body.set(r.value)}),rI(7,po,2,3,`mat-option`,4,lo),Ec()(),gi$1(9,`mat-form-field`,2)(10,`mat-label`),GI(11,`Знак`),Ec(),gi$1(12,`mat-select`,3),Dp(`selectionChange`,function(r){return e.sign.set(r.value)}),rI(13,uo,2,3,`mat-option`,4,co),Ec()(),gi$1(15,`mat-form-field`,2)(16,`mat-label`),GI(17,`Градус (необов’язково)`),Ec(),gi$1(18,`input`,5),Dp(`input`,function(r){return e.degree.set(r.target.value)}),Ec()(),gi$1(19,`mat-form-field`,2)(20,`mat-label`),GI(21,`Період`),Ec(),gi$1(22,`mat-select`,3),Dp(`selectionChange`,function(r){return e.years.set(r.value)}),gi$1(23,`mat-option`,4),GI(24,`1 рік`),Ec(),gi$1(25,`mat-option`,4),GI(26,`3 роки`),Ec(),gi$1(27,`mat-option`,4),GI(28,`10 років`),Ec(),gi$1(29,`mat-option`,4),GI(30,`30 років`),Ec()()()(),gi$1(31,`button`,6),Dp(`click`,function(){return e.search()}),GI(32,`Знайти`),Ec(),JE(33,ho,1,0,`mat-progress-bar`,7),gi$1(34,`p`,8),GI(35),Ec(),rI(36,go,10,2,`mat-card`,9,mo),JE(38,fo,2,0,`button`,10)),t&2&&(ev(6),gp(`value`,e.body()),ev(),oI(e.planets),ev(5),gp(`value`,e.sign()),ev(),oI(e.signs),ev(5),gp(`value`,e.degree()),ev(4),gp(`value`,e.years()),ev(),gp(`value`,1),ev(2),gp(`value`,3),ev(2),gp(`value`,10),ev(2),gp(`value`,30),ev(2),gp(`disabled`,e.busy()),ev(2),eI(e.busy()?33:-1),ev(2),Fp(e.status()),ev(),oI(e.results().slice(0,e.limit())),ev(2),eI(e.results().length>e.limit()?38:-1))},dependencies:[xn$1,yn$1,Mn,wn,Sn,Ne$1,ut,_e$1,er$1,Ji$1,Dn,On,lr,sr,Bt],styles:[`[_nghost-%COMP%]{display:block;padding-top:16px}.fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0 12px}.label[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium)}mat-card[_ngcontent-%COMP%]{margin-bottom:12px}mat-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0}`]})}};var _o=(a,n)=>n.lat+`,`+n.lon;var vo=(a,n)=>n.title;var yo=(a,n)=>n.id;var Co=(a,n)=>n.a.id+n.b.id;var xo=(a,n)=>n.index;function ko(a,n){if(a&1&&(gi$1(0,`mat-option`,7),GI(1),Ec()),a&2){let t=n.$implicit;gp(`value`,t),ev(),Fp(t.label)}}function wo(a,n){if(a&1&&(gi$1(0,`p`,10),GI(1),Ec()),a&2){let t=mI();ev(),Fp(t.cityError())}}function So(a,n){if(a&1&&(gi$1(0,`p`,28)(1,`span`,29),GI(2),Ec(),gi$1(3,`span`)(4,`span`,12),GI(5,`Година планети`),Ec(),gi$1(6,`strong`),GI(7),Ec()()(),mp(8,`mat-progress-bar`,30),gi$1(9,`p`,31)(10,`span`),GI(11),Ec(),gi$1(12,`span`),GI(13),Ec()()),a&2){let t=n,e=mI();ev(),hp(`data-planet`,t.ruler),ev(),Fp(e.planet(t.ruler).symbol),ev(5),Fp(e.planet(t.ruler).label),ev(),gp(`value`,e.progress()),ev(3),jp(``,e.time(t.start),` – `,e.time(t.end)),ev(2),wc(`ще `,e.minutesLeft(),` хв`)}}function Mo(a,n){a&1&&(gi$1(0,`p`,13),GI(1,` Тут Сонце в цей день не сходить або не заходить, тому планетарні години не визначаються. `),Ec())}function Oo(a,n){if(a&1&&(gi$1(0,`div`)(1,`dt`),GI(2,`День планети`),Ec(),gi$1(3,`dd`),GI(4),Ec()(),gi$1(5,`div`)(6,`dt`),GI(7,`Схід / захід`),Ec(),gi$1(8,`dd`),GI(9),Ec()()),a&2){let t=n,e=mI();ev(4),jp(``,e.planet(t.ruler).symbol,` `,e.planet(t.ruler).label),ev(5),jp(``,e.time(t.sunrise),` / `,e.time(t.sunset))}}function Do(a,n){if(a&1&&(gi$1(0,`li`,20)(1,`span`,33),GI(2),Ec(),gi$1(3,`span`,29),GI(4),Ec(),gi$1(5,`span`,34),GI(6),Ec(),gi$1(7,`span`,35),GI(8),Ec()()),a&2){let t=n.$implicit,e=mI(3);Ap(`current`,e.current()?.index===t.index),hp(`aria-current`,e.current()?.index===t.index?`time`:null),ev(2),Fp(t.index),ev(),hp(`data-planet`,t.ruler),ev(),Fp(e.planet(t.ruler).symbol),ev(2),Fp(e.planet(t.ruler).label),ev(2),jp(``,e.time(t.start),` – `,e.time(t.end))}}function To(a,n){if(a&1&&(gi$1(0,`section`)(1,`h2`),GI(2),Ec(),gi$1(3,`ol`),rI(4,Do,9,9,`li`,32,xo),Ec()()),a&2){let t=mI().$implicit;ev(2),Fp(t.title),ev(2),oI(t.hours)}}function Eo(a,n){if(a&1&&JE(0,To,6,1,`section`),a&2){let t=n.$implicit;eI(t.hours.length?0:-1)}}function Io(a,n){if(a&1&&(gi$1(0,`p`,19),GI(1),Ec()),a&2){let t=n,e=mI();ev(),Bp(` `,t.symbol,` `,t.label,` у `,e.signs[t.sign].symbol,` `,e.signs[t.sign].label,` · `,e.degreeText(t.degree),` · `,t.retro?`ретроградний рух`:`прямий рух`,` `)}}function Po(a,n){if(a&1){let t=lI();gi$1(0,`li`)(1,`button`,36),Dp(`click`,function(){let i=Zl(t).$implicit,r=mI();return Yl(r.focused.set(i.id))}),gi$1(2,`span`,29),GI(3),Ec(),gi$1(4,`span`,34),GI(5),Ec(),gi$1(6,`span`,35),GI(7),Ec()()()}if(a&2){let t=n.$implicit,e=mI();ev(),Ap(`current`,e.focused()===t.id),hp(`aria-pressed`,e.focused()===t.id),ev(),hp(`data-planet`,t.id),ev(),Fp(t.symbol),ev(2),jp(``,t.label,` `,t.retro?`℞`:``),ev(2),Vp(``,e.signs[t.sign].symbol,` `,e.signs[t.sign].label,` `,e.degreeText(t.degree))}}function Ro(a,n){if(a&1&&(gi$1(0,`li`,20)(1,`span`,29),GI(2),Ec(),gi$1(3,`span`,34),GI(4),Ec(),gi$1(5,`span`,35),GI(6),Ec()()),a&2){let t=n.$implicit;ev(2),Fp(t.symbol),ev(2),Vp(``,t.a.label,` · `,t.label,` · `,t.b.label),ev(2),wc(``,t.orb.toFixed(2),`°`)}}function Ao(a,n){a&1&&(gi$1(0,`li`),GI(1,`Немає основних аспектів.`),Ec())}function No(a,n){if(a&1){let t=lI();gi$1(0,`mg-calendar-search`,37),Dp(`openMoment`,function(i){Zl(t);let r=mI();return Yl(r.open(i))}),Ec()}if(a&2){let t=mI();gp(`tz`,t.location().tz)}}var va=class a{constructor(){this.cities=N(Tn);this.location=jo(En[0]);this.cityText=jo(En[0].name);this.cityOptions=jo([]);this.cityError=jo(``);this.chosen=jo(null);this.now=jo(new Date);this.at=DD(()=>this.chosen()??this.now());this.focused=jo(`Sun`);this.tab=jo(0);this.day=DD(()=>rr(this.at(),this.location()));this.current=DD(()=>{let n=this.at();return this.day()?.hours.find(t=>n>=t.start&&n<t.end)??null});this.progress=DD(()=>{let n=this.current();return n?(+this.at()-+n.start)/(+n.end-+n.start)*100:0});this.minutesLeft=DD(()=>{let n=this.current();return n?Math.ceil((+n.end-+this.at())/6e4):0});this.groups=DD(()=>{let n=this.day()?.hours??[];return[{title:`Денні години`,hours:n.slice(0,12)},{title:`Нічні години`,hours:n.slice(12)}]});this.positions=DD(()=>Ln(this.at()));this.focus=DD(()=>this.positions().find(n=>n.id===this.focused()));this.aspects=DD(()=>Vn(this.positions()));this.moon=DD(()=>or(this.at(),this.location().tz));this.planet=Bn;this.signs=Ye;this.degreeText=ir;let n=setInterval(()=>this.now.set(new Date),15e3);N(ye$1).onDestroy(()=>{clearInterval(n),clearTimeout(this.timer),this.request?.abort()})}time(n){return Ce(n,this.location().tz).time}dateTime(n){return n?new Intl.DateTimeFormat(`uk-UA`,{timeZone:this.location().tz,day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`}).format(n):`—`}inputValue(){return ga(this.at(),this.location().tz)}setMoment(n){let t=Xe(n,this.location().tz);n&&Number.isFinite(t.getTime())&&this.chosen.set(t)}setDay(n){n&&this.setMoment(n+`T12:00`)}dateValue(){return Ce(this.at(),this.location().tz).date}showNow(){this.now.set(new Date),this.chosen.set(null)}open(n){this.chosen.set(n.at),this.focused.set(n.body),this.tab.set(1)}typeCity(n){this.cityText.set(n),this.cityError.set(``),clearTimeout(this.timer),this.request?.abort(),this.cityOptions.set(n.trim()?this.cities.local(n):[]),!(n.trim().length<2)&&(this.timer=setTimeout(()=>{this.searchCity(n.trim())},300))}async searchCity(n){let t=this.request=new AbortController;try{let e=await this.cities.search(n,t.signal);if(t.signal.aborted)return;this.cityOptions.set(e),e.length||this.cityError.set(`Місто не знайдено`)}catch{t.signal.aborted||this.cityError.set(`Пошук міст недоступний. Спробуйте ще раз.`)}}pickCity(n){this.location.set(n),this.cityText.set(n.name),this.cityError.set(``)}leaveCity(){setTimeout(()=>this.cityText.set(this.location().name),200)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=xE({type:a,selectors:[[`ng-component`]],decls:97,vars:24,consts:[[`cityList`,`matAutocomplete`],[1,`calendar`],[1,`title`],[1,`controls`],[`appearance`,`outline`],[`matInput`,``,`autocomplete`,`off`,3,`input`,`focus`,`blur`,`value`,`matAutocomplete`],[`autoActiveFirstOption`,``,3,`optionSelected`],[3,`value`],[`matInput`,``,`type`,`datetime-local`,3,`change`,`value`],[`type`,`button`,3,`click`,`matButton`],[`role`,`alert`,1,`error`],[`appearance`,`filled`,1,`hero`],[1,`label`],[`role`,`status`],[1,`facts`],[`mat-stretch-tabs`,`false`,`mat-align-tabs`,`start`,`animationDuration`,`150ms`,3,`selectedIndexChange`,`selectedIndex`],[`label`,`Години`],[1,`columns`],[`label`,`Планети`],[1,`focus`],[1,`hour`],[`label`,`Місяць`],[`appearance`,`outlined`,1,`moon`],[`aria-hidden`,`true`,1,`emoji`],[`matInput`,``,`type`,`date`,3,`change`,`value`],[`label`,`Пошук`],[`matTabContent`,``],[1,`label`,`note`],[1,`ruler`],[1,`glyph`],[`mode`,`determinate`,`aria-label`,`Скільки минуло від планетарної години`,3,`value`],[1,`range`],[1,`hour`,3,`current`],[1,`number`],[1,`name`],[1,`when`],[`type`,`button`,1,`row`,3,`click`],[3,`openMoment`,`tz`]],template:function(t,e){if(t&1&&(gi$1(0,`div`,1)(1,`header`,2)(2,`h1`),GI(3,`Планетарні години`),Ec()(),gi$1(4,`div`,3)(5,`mat-form-field`,4)(6,`mat-label`),GI(7,`Місто`),Ec(),gi$1(8,`input`,5),Dp(`input`,function(r){return e.typeCity(r.target.value)})(`focus`,function(r){return r.target.select()})(`blur`,function(){return e.leaveCity()}),Ec(),gi$1(9,`mat-autocomplete`,6,0),Dp(`optionSelected`,function(r){return e.pickCity(r.option.value)}),rI(11,ko,2,2,`mat-option`,7,_o),Ec()(),gi$1(13,`mat-form-field`,4)(14,`mat-label`),GI(15,`Дата й час`),Ec(),gi$1(16,`input`,8),Dp(`change`,function(r){return e.setMoment(r.target.value)}),Ec()(),gi$1(17,`button`,9),Dp(`click`,function(){return e.showNow()}),GI(18,` Зараз `),Ec()(),JE(19,wo,2,1,`p`,10),gi$1(20,`mat-card`,11)(21,`mat-card-content`)(22,`p`,12),GI(23),Ec(),JE(24,So,14,7)(25,Mo,2,0,`p`,13),Ec()(),gi$1(26,`dl`,14),JE(27,Oo,10,4),gi$1(28,`div`)(29,`dt`),GI(30,`Місяць`),Ec(),gi$1(31,`dd`),GI(32),Ec()(),gi$1(33,`div`)(34,`dt`),GI(35,`Сонце`),Ec(),gi$1(36,`dd`),GI(37),Ec()()(),gi$1(38,`mat-tab-group`,15),Dp(`selectedIndexChange`,function(r){return e.tab.set(r)}),gi$1(39,`mat-tab`,16)(40,`div`,17),rI(41,Eo,1,1,null,null,vo),Ec()(),gi$1(43,`mat-tab`,18),JE(44,Io,2,6,`p`,19),gi$1(45,`div`,17)(46,`section`)(47,`h2`),GI(48,`Положення`),Ec(),gi$1(49,`ul`),rI(50,Po,8,10,`li`,null,yo),Ec()(),gi$1(52,`section`)(53,`h2`),GI(54,`Аспекти`),Ec(),gi$1(55,`p`,12),GI(56,`Орбіс ±6°, для секстиля ±4°.`),Ec(),gi$1(57,`ul`),rI(58,Ro,7,5,`li`,20,Co,!1,Ao,2,0,`li`),Ec()()()(),gi$1(61,`mat-tab`,21)(62,`mat-card`,22)(63,`mat-card-content`)(64,`span`,23),GI(65),Ec(),gi$1(66,`h2`),GI(67),Ec(),gi$1(68,`dl`)(69,`dt`),GI(70,`Освітленість`),Ec(),gi$1(71,`dd`),GI(72),Ec(),gi$1(73,`dt`),GI(74,`Вік`),Ec(),gi$1(75,`dd`),GI(76),Ec(),gi$1(77,`dt`),GI(78,`Рух`),Ec(),gi$1(79,`dd`),GI(80),Ec(),gi$1(81,`dt`),GI(82,`Наступна повня`),Ec(),gi$1(83,`dd`),GI(84),Ec(),gi$1(85,`dt`),GI(86,`Наступний молодик`),Ec(),gi$1(87,`dd`),GI(88),Ec()(),gi$1(89,`mat-form-field`,4)(90,`mat-label`),GI(91,`Фаза на дату`),Ec(),gi$1(92,`input`,24),Dp(`change`,function(r){return e.setDay(r.target.value)}),Ec()()()()(),gi$1(93,`mat-tab`,25),cp(94,No,1,1,`ng-template`,26),Ec()(),gi$1(95,`p`,27),GI(96,` Тропічний зодіак, геоцентричні положення. Астрономічні розрахунки: Astronomy Engine і SunCalc. Астрологічні трактування є езотеричною традицією, а не науково підтвердженими впливами. `),Ec()()),t&2){let i,r,o,d=TI(10);ev(8),gp(`value`,e.cityText())(`matAutocomplete`,d),ev(3),oI(e.cityOptions()),ev(5),gp(`value`,e.inputValue()),ev(),gp(`matButton`,e.chosen()?`filled`:`tonal`),ev(2),eI(e.cityError()?19:-1),ev(4),jp(` `,e.location().name,` · `,e.chosen()?e.dateTime(e.at()):`зараз `+e.time(e.at()),` `),ev(),eI((i=e.current())?24:25,i),ev(3),eI((r=e.day())?27:-1,r),ev(5),jp(``,e.moon().emoji,` `,e.moon().name),ev(5),jp(``,e.signs[e.positions()[0].sign].symbol,` `,e.signs[e.positions()[0].sign].label),ev(),gp(`selectedIndex`,e.tab()),ev(3),oI(e.groups()),ev(3),eI((o=e.focus())?44:-1,o),ev(6),oI(e.positions()),ev(8),oI(e.aspects()),ev(7),Fp(e.moon().emoji),ev(2),Fp(e.moon().name),ev(5),Fp(e.moon().lit),ev(4),Fp(e.moon().age),ev(4),Fp(e.moon().waxing?`зростає`:`спадає`),ev(4),Fp(e.dateTime(e.moon().nextFull)),ev(4),Fp(e.dateTime(e.moon().nextNew)),ev(4),gp(`value`,e.dateValue())}},dependencies:[Ni,Ai,Bt,aa,xn$1,yn$1,Mn,wn,Sn,Ne$1,ut,_e$1,er$1,Ji$1,Dn,On,Gi,ca,da,Yi,zn],styles:[`[_nghost-%COMP%]{display:block;font:var(--%NS%mat-sys-body-large)}.calendar[_ngcontent-%COMP%]{max-width:880px;margin:auto}.title[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-headline-medium);margin:0}h2[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);margin:20px 0 8px}.controls[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr auto;gap:0 12px;align-items:start}.controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:8px}.label[_ngcontent-%COMP%], dt[_ngcontent-%COMP%], .number[_ngcontent-%COMP%], .when[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium)}.error[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);margin-top:0}.hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0 0 8px}.ruler[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px}.ruler[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]:last-child{display:grid}.ruler[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-display-small)}.ruler[_ngcontent-%COMP%]   .glyph[_ngcontent-%COMP%]{font-size:56px;width:64px;line-height:1}.range[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding-top:8px}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:12px 0}.facts[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:12px;padding:8px 12px}dd[_ngcontent-%COMP%]{margin:0}.columns[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:0 24px;align-items:start}ol[_ngcontent-%COMP%], ul[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}.hour[_ngcontent-%COMP%], .row[_ngcontent-%COMP%]{display:grid;align-items:center;gap:10px;padding:10px 8px;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.hour[_ngcontent-%COMP%]{grid-template-columns:auto 28px 1fr auto}ul[_ngcontent-%COMP%]   .hour[_ngcontent-%COMP%]{grid-template-columns:28px 1fr auto}.row[_ngcontent-%COMP%]{grid-template-columns:28px 1fr auto;width:100%;background:none;border-width:0 0 1px;text-align:left}.hour.current[_ngcontent-%COMP%], .row.current[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-primary-container);color:var(--%NS%mat-sys-on-primary-container);border-radius:12px}.current[_ngcontent-%COMP%]   .number[_ngcontent-%COMP%], .current[_ngcontent-%COMP%]   .when[_ngcontent-%COMP%]{color:inherit}.number[_ngcontent-%COMP%]{min-width:2ch}.glyph[_ngcontent-%COMP%]{font-size:22px;text-align:center}.glyph[data-planet=Sun][_ngcontent-%COMP%]{color:light-dark(#8a5a00,#ffc94d)}.glyph[data-planet=Moon][_ngcontent-%COMP%]{color:light-dark(#4f6275,#cfe0f5)}.glyph[data-planet=Mars][_ngcontent-%COMP%]{color:light-dark(#b3261e,#ff8a80)}.glyph[data-planet=Mercury][_ngcontent-%COMP%]{color:light-dark(#00696b,#6fd8d9)}.glyph[data-planet=Jupiter][_ngcontent-%COMP%]{color:light-dark(#1a5cc2,#9ec1ff)}.glyph[data-planet=Venus][_ngcontent-%COMP%]{color:light-dark(#2e6b30,#9ad69c)}.glyph[data-planet=Saturn][_ngcontent-%COMP%]{color:light-dark(#5c5750,#d0c5b4)}.focus[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.moon[_ngcontent-%COMP%]{margin-top:16px}.emoji[_ngcontent-%COMP%]{font-size:72px;line-height:1.2}.moon[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr;gap:8px 16px}.note[_ngcontent-%COMP%]{margin-top:24px}@media(max-width:600px){.controls[_ngcontent-%COMP%]{grid-template-columns:1fr}.controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin:0 0 16px}}`]})}};export{va as default};