import {
  VOID3gxj6tk5isa35 as VOID,
  LinkedHashMap_init_$Create$s27yccuovnls as LinkedHashMap_init_$Create$,
  ArrayList_init_$Create$2xrifdqz5xirg as ArrayList_init_$Create$,
  protoOf180f3jzyo7rfj as protoOf,
  Unit_instance3kz1zqli6gr1r as Unit_instance,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  isInterface3d6p8outrmvmk as isInterface,
  Collection1k04j3hzsbod0 as Collection,
  toString1pkumu07cwy4m as toString,
  emptyList1g2z5xcrvp2zy as emptyList,
  copyToArray2j022khrow2yi as copyToArray,
  constructCallableReference23y65rf941mch as constructCallableReference,
  throwUninitializedPropertyAccessException14fok093f3k3t as throwUninitializedPropertyAccessException,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  KProperty1ca4yb4wlo496 as KProperty1,
  getPropertyCallableRef3hckxc0xueiaj as getPropertyCallableRef,
  lazy2hsh8ze7j6ikd as lazy,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
} from './kotlin-kotlin-stdlib.mjs';
import {
  sourceInformation1t72i3r4izs0r as sourceInformation,
  traceEventStartfmdsyhzp354o as traceEventStart,
  isTraceInProgress1ftm30trozocv as isTraceInProgress,
  traceEventEnduz7wonxv2xy0 as traceEventEnd,
  sourceInformationMarkerStart1lc7mi8evepam as sourceInformationMarkerStart,
  Companion_getInstance39y69tuavg3ao as Companion_getInstance,
  sourceInformationMarkerEnd1lxrocn0rhkcg as sourceInformationMarkerEnd,
  _SkippableUpdater___init__impl__4ft0t91o0qgelbrdxz8 as _SkippableUpdater___init__impl__4ft0t9,
  _SkippableUpdater___get_composer__impl__6t7yne22cbtg3j9gvfj as _SkippableUpdater___get_composer__impl__6t7yne,
  _Updater___init__impl__rbfxm83aqrf70pzdam9 as _Updater___init__impl__rbfxm8,
  Updater__set_impl_v7kwss3tfw7ia0uxkws as Updater__set_impl_v7kwss,
  DisposableEffect23vkjo4ftehz4 as DisposableEffect,
  updateChangedFlags1i0wwq2uua6rt as updateChangedFlags,
  invalidApplier1kbctyhnsutyp as invalidApplier,
} from './androidx-compose-runtime-runtime.mjs';
import {
  DomNodeWrapper2bvqas8nlzljh as DomNodeWrapper,
  DomApplier8pkjetou0yhe as DomApplier,
} from './html-internal-html-core-runtime.mjs';
//region block: imports
//endregion
//region block: pre-declaration
function onClick(listener) {
  this.i6b(new MouseEventListener('click', listener));
}
function addEventListener(eventName, listener) {
  this.i6b(new SyntheticEventListener(eventName, listener));
}
initMetadataForInterface(EventsListenerScope, 'EventsListenerScope');
initMetadataForClass(AttrsScopeBuilder, 'AttrsScopeBuilder', AttrsScopeBuilder, VOID, [EventsListenerScope]);
initMetadataForClass(EventsListenerScopeBuilder, 'EventsListenerScopeBuilder', EventsListenerScopeBuilder, VOID, [EventsListenerScope]);
initMetadataForClass(SyntheticEventListener, 'SyntheticEventListener');
initMetadataForClass(MouseEventListener, 'MouseEventListener', VOID, SyntheticEventListener);
initMetadataForInterface(StyleHolder, 'StyleHolder');
initMetadataForClass(StyleScopeBuilder, 'StyleScopeBuilder', StyleScopeBuilder, VOID, [StyleHolder]);
initMetadataForClass(DomElementWrapper, 'DomElementWrapper', VOID, DomNodeWrapper);
function DisposableRefEffect(effect, $composer, $changed) {
  var $composer_0 = $composer;
  $composer_0.m32(-720765972);
  sourceInformation($composer_0, 'C(DisposableRefEffect)58@2620L33:ElementScope.kt#97hrze');
  if (isTraceInProgress()) {
    traceEventStart(-720765972, $changed, -1, 'org.jetbrains.compose.web.dom.ElementScope.DisposableRefEffect (ElementScope.kt:57)');
  }
  this.p6c(null, effect, $composer_0, 6 | 112 & $changed << 3 | 896 & $changed << 3);
  if (isTraceInProgress()) {
    traceEventEnd();
  }
  $composer_0.n32();
}
initMetadataForInterface(ElementScope, 'ElementScope');
initMetadataForClass(ElementScopeBase, 'ElementScopeBase', VOID, VOID, [ElementScope]);
initMetadataForClass(ElementScopeImpl, 'ElementScopeImpl', ElementScopeImpl, ElementScopeBase);
initMetadataForCompanion(Companion);
initMetadataForClass(ElementBuilderImplementation, 'ElementBuilderImplementation');
initMetadataForClass(SyntheticEvent, 'SyntheticEvent');
initMetadataForClass(SyntheticMouseEvent, 'SyntheticMouseEvent', VOID, SyntheticEvent);
//endregion
function AttrsScopeBuilder(eventsListenerScopeBuilder) {
  eventsListenerScopeBuilder = eventsListenerScopeBuilder === VOID ? new EventsListenerScopeBuilder() : eventsListenerScopeBuilder;
  this.z6a_1 = eventsListenerScopeBuilder;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp.a6b_1 = LinkedHashMap_init_$Create$();
  this.b6b_1 = new StyleScopeBuilder();
  var tmp_0 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_0.c6b_1 = ArrayList_init_$Create$();
  this.d6b_1 = null;
  var tmp_1 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_1.e6b_1 = ArrayList_init_$Create$();
}
protoOf(AttrsScopeBuilder).f6b = function (effect) {
  this.d6b_1 = effect;
};
protoOf(AttrsScopeBuilder).g6b = function (attr, value) {
  // Inline function 'kotlin.collections.set' call
  this.a6b_1.g2(attr, value);
  return this;
};
protoOf(AttrsScopeBuilder).h6b = function () {
  return this.a6b_1;
};
protoOf(AttrsScopeBuilder).i6b = function (listener) {
  this.z6a_1.i6b(listener);
};
protoOf(AttrsScopeBuilder).k6b = function (listener) {
  this.z6a_1.k6b(listener);
};
protoOf(AttrsScopeBuilder).l6b = function (eventName, listener) {
  this.z6a_1.l6b(eventName, listener);
};
var org_jetbrains_compose_web_attributes_EventsListenerScopeBuilder$stable;
function EventsListenerScope() {
}
function EventsListenerScopeBuilder() {
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.j6b_1 = ArrayList_init_$Create$();
}
protoOf(EventsListenerScopeBuilder).i6b = function (listener) {
  this.j6b_1.h(listener);
};
protoOf(EventsListenerScopeBuilder).m6b = function () {
  return this.j6b_1;
};
var org_jetbrains_compose_web_attributes_InputType_Button$stable;
var org_jetbrains_compose_web_attributes_InputType_Checkbox$stable;
var org_jetbrains_compose_web_attributes_InputType_Color$stable;
var org_jetbrains_compose_web_attributes_InputType_Date$stable;
var org_jetbrains_compose_web_attributes_InputType_DateTimeLocal$stable;
var org_jetbrains_compose_web_attributes_InputType_Email$stable;
var org_jetbrains_compose_web_attributes_InputType_File$stable;
var org_jetbrains_compose_web_attributes_InputType_Hidden$stable;
var org_jetbrains_compose_web_attributes_InputType_Month$stable;
var org_jetbrains_compose_web_attributes_InputType_Number$stable;
var org_jetbrains_compose_web_attributes_InputType_Password$stable;
var org_jetbrains_compose_web_attributes_InputType_Radio$stable;
var org_jetbrains_compose_web_attributes_InputType_Range$stable;
var org_jetbrains_compose_web_attributes_InputType_Search$stable;
var org_jetbrains_compose_web_attributes_InputType_Submit$stable;
var org_jetbrains_compose_web_attributes_InputType_Tel$stable;
var org_jetbrains_compose_web_attributes_InputType_Text$stable;
var org_jetbrains_compose_web_attributes_InputType_Time$stable;
var org_jetbrains_compose_web_attributes_InputType_Url$stable;
var org_jetbrains_compose_web_attributes_InputType_Week$stable;
var org_jetbrains_compose_web_attributes_InputType_InputTypeWithStringValue$stable;
var org_jetbrains_compose_web_attributes_InputType_InputTypeWithUnitValue$stable;
var org_jetbrains_compose_web_attributes_InputType_InputTypeCheckedValue$stable;
var org_jetbrains_compose_web_attributes_InputType_InputTypeNumberValue$stable;
var org_jetbrains_compose_web_attributes_InputType$stable;
var org_jetbrains_compose_web_attributes_DirType_Ltr$stable;
var org_jetbrains_compose_web_attributes_DirType_Rtl$stable;
var org_jetbrains_compose_web_attributes_DirType_Auto$stable;
var org_jetbrains_compose_web_attributes_DirType$stable;
var org_jetbrains_compose_web_attributes_ATarget_Blank$stable;
var org_jetbrains_compose_web_attributes_ATarget_Parent$stable;
var org_jetbrains_compose_web_attributes_ATarget_Self$stable;
var org_jetbrains_compose_web_attributes_ATarget_Top$stable;
var org_jetbrains_compose_web_attributes_ATarget$stable;
var org_jetbrains_compose_web_attributes_ARel_Alternate$stable;
var org_jetbrains_compose_web_attributes_ARel_Author$stable;
var org_jetbrains_compose_web_attributes_ARel_Bookmark$stable;
var org_jetbrains_compose_web_attributes_ARel_External$stable;
var org_jetbrains_compose_web_attributes_ARel_Help$stable;
var org_jetbrains_compose_web_attributes_ARel_License$stable;
var org_jetbrains_compose_web_attributes_ARel_Next$stable;
var org_jetbrains_compose_web_attributes_ARel_First$stable;
var org_jetbrains_compose_web_attributes_ARel_Prev$stable;
var org_jetbrains_compose_web_attributes_ARel_Last$stable;
var org_jetbrains_compose_web_attributes_ARel_NoFollow$stable;
var org_jetbrains_compose_web_attributes_ARel_NoOpener$stable;
var org_jetbrains_compose_web_attributes_ARel_NoReferrer$stable;
var org_jetbrains_compose_web_attributes_ARel_Opener$stable;
var org_jetbrains_compose_web_attributes_ARel_Search$stable;
var org_jetbrains_compose_web_attributes_ARel_Tag$stable;
var org_jetbrains_compose_web_attributes_ARel_CustomARel$stable;
var org_jetbrains_compose_web_attributes_ARel$stable;
var org_jetbrains_compose_web_attributes_ButtonFormTarget_Blank$stable;
var org_jetbrains_compose_web_attributes_ButtonFormTarget_Parent$stable;
var org_jetbrains_compose_web_attributes_ButtonFormTarget_Self$stable;
var org_jetbrains_compose_web_attributes_ButtonFormTarget_Top$stable;
var org_jetbrains_compose_web_attributes_ButtonFormTarget$stable;
var org_jetbrains_compose_web_attributes_FormTarget_Blank$stable;
var org_jetbrains_compose_web_attributes_FormTarget_Parent$stable;
var org_jetbrains_compose_web_attributes_FormTarget_Self$stable;
var org_jetbrains_compose_web_attributes_FormTarget_Top$stable;
var org_jetbrains_compose_web_attributes_FormTarget$stable;
var org_jetbrains_compose_web_attributes_InputFormTarget_Blank$stable;
var org_jetbrains_compose_web_attributes_InputFormTarget_Parent$stable;
var org_jetbrains_compose_web_attributes_InputFormTarget_Self$stable;
var org_jetbrains_compose_web_attributes_InputFormTarget_Top$stable;
var org_jetbrains_compose_web_attributes_InputFormTarget$stable;
var org_jetbrains_compose_web_attributes_SyntheticEventListener$stable;
var org_jetbrains_compose_web_attributes_AnimationEventListener$stable;
var org_jetbrains_compose_web_attributes_MouseEventListener$stable;
var org_jetbrains_compose_web_attributes_MouseWheelEventListener$stable;
var org_jetbrains_compose_web_attributes_KeyboardEventListener$stable;
var org_jetbrains_compose_web_attributes_FocusEventListener$stable;
var org_jetbrains_compose_web_attributes_TouchEventListener$stable;
var org_jetbrains_compose_web_attributes_DragEventListener$stable;
var org_jetbrains_compose_web_attributes_ClipboardEventListener$stable;
var org_jetbrains_compose_web_attributes_InputEventListener$stable;
var org_jetbrains_compose_web_attributes_ChangeEventListener$stable;
var org_jetbrains_compose_web_attributes_SelectEventListener$stable;
function SyntheticEventListener(event, listener) {
  this.n6b_1 = event;
  this.o6b_1 = listener;
  this.p6b_1 = this.n6b_1;
}
protoOf(SyntheticEventListener).j1j = function () {
  return this.p6b_1;
};
protoOf(SyntheticEventListener).q6b = function (event) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = new SyntheticEvent(event);
  this.o6b_1(tmp$ret$0);
};
protoOf(SyntheticEventListener).handleEvent = function (event) {
  return this.q6b(event);
};
function MouseEventListener(event, listener) {
  SyntheticEventListener.call(this, event, listener);
}
protoOf(MouseEventListener).q6b = function (event) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  this.o6b_1(new SyntheticMouseEvent(event));
};
protoOf(MouseEventListener).handleEvent = function (event) {
  return this.q6b(event);
};
var org_jetbrains_compose_web_attributes_builders_InputAttrsScope$stable;
var androidx_compose_web_attributes_SelectAttrsScope$stable;
var org_jetbrains_compose_web_attributes_builders_TextAreaAttrsScope$stable;
var org_jetbrains_compose_web_css_CSSKeyframesRule$stable;
var org_jetbrains_compose_web_css_CSSBuilderImpl$stable;
var org_jetbrains_compose_web_css_GridAutoFlow$stable;
var org_jetbrains_compose_web_css_CSSKeyframesRuleDeclaration$stable;
var org_jetbrains_compose_web_css_CSSKeyframe_From$stable;
var org_jetbrains_compose_web_css_CSSKeyframe_To$stable;
var org_jetbrains_compose_web_css_CSSKeyframe_Percentage$stable;
var org_jetbrains_compose_web_css_CSSKeyframe_Combine$stable;
var org_jetbrains_compose_web_css_CSSKeyframe$stable;
var org_jetbrains_compose_web_css_CSSKeyframeRuleDeclaration$stable;
var org_jetbrains_compose_web_css_CSSKeyframesBuilder$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_Raw$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_MediaType$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_MediaFeature$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_NotFeature$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_And$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_Not$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_Combine$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_Only$stable;
var org_jetbrains_compose_web_css_CSSMediaQuery_Or$stable;
var org_jetbrains_compose_web_css_CSSMediaRuleDeclaration$stable;
var org_jetbrains_compose_web_css_CSSCalcValue$stable;
var org_jetbrains_compose_web_css_CSSRuleBuilderImpl$stable;
var org_jetbrains_compose_web_css_CSSStyleRuleDeclaration$stable;
var org_jetbrains_compose_web_css_CSSUnitValueTyped$stable;
var org_jetbrains_compose_web_css_Color_RGB$stable;
var org_jetbrains_compose_web_css_Color_RGBA$stable;
var org_jetbrains_compose_web_css_Color_HSL$stable;
var org_jetbrains_compose_web_css_Color_HSLA$stable;
var org_jetbrains_compose_web_css_Color$stable;
var org_jetbrains_compose_web_css_CSSStyleVariable$stable;
var org_jetbrains_compose_web_css_StyleScopeBuilder$stable;
var org_jetbrains_compose_web_css_StylePropertyDeclaration$stable;
function StyleScopeBuilder() {
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.u6b_1 = ArrayList_init_$Create$();
  var tmp_0 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_0.v6b_1 = ArrayList_init_$Create$();
}
protoOf(StyleScopeBuilder).w6b = function () {
  return this.u6b_1;
};
protoOf(StyleScopeBuilder).x6b = function () {
  return this.v6b_1;
};
protoOf(StyleScopeBuilder).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, StyleHolder) : false) {
    tmp = (nativeEquals(this.w6b(), other.w6b()) && nativeEquals(this.x6b(), other.x6b()));
  } else {
    tmp = false;
  }
  return tmp;
};
function StyleHolder() {
}
function nativeEquals(_this__u8e3s4, properties) {
  if (!(_this__u8e3s4.l() === properties.l()))
    return false;
  var index = 0;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.r();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var otherProp = properties.m(_unary__edvuaz);
      if (!(element.y6b_1 === otherProp.y6b_1 && element.a6c_1 === otherProp.a6c_1 && toString(element.z6b_1) === toString(otherProp.z6b_1))) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
var org_jetbrains_compose_web_css_CSSRulesHolderState$stable;
var org_jetbrains_compose_web_css_StyleSheet_CSSSelfSelector$stable;
var org_jetbrains_compose_web_css_StyleSheet$stable;
var org_jetbrains_compose_web_css_CSSAnimation$stable;
var org_jetbrains_compose_web_css_CSSBorder$stable;
var org_jetbrains_compose_web_css_Transition$stable;
var org_jetbrains_compose_web_css_Transitions$stable;
function TagElement(tagName, applyAttrs, content, $composer, $changed) {
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-543869357);
  sourceInformation($composer_0, 'C(TagElement)P(2):Base.kt#97hrze');
  var $dirty = $changed;
  if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.e33(tagName) ? 4 : 2);
  if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(applyAttrs) ? 32 : 16);
  if (($changed & 384) === 0)
    $dirty = $dirty | ($composer_0.i33(content) ? 256 : 128);
  if ($composer_0.k33(!(($dirty & 147) === 146), $dirty & 1)) {
    if (isTraceInProgress()) {
      traceEventStart(-543869357, $dirty, -1, 'org.jetbrains.compose.web.dom.TagElement (Base.kt:164)');
    }
    $composer_0.o32(1327563980, tagName);
    sourceInformation($composer_0, '166@5319L156');
    TagElement_0(Companion_getInstance_0().c6c(tagName), applyAttrs, content, $composer_0, 112 & $dirty | 896 & $dirty);
    $composer_0.p32();
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(TagElement$lambda(tagName, applyAttrs, content, $changed));
  }
}
function TagElement_0(elementBuilder, applyAttrs, content, $composer, $changed) {
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-410614847);
  sourceInformation($composer_0, 'C(TagElement)P(2)111@3506L42,114@3642L1030:Base.kt#97hrze');
  var $dirty = $changed;
  if (($changed & 6) === 0)
    $dirty = $dirty | ((($changed & 8) === 0 ? $composer_0.e33(elementBuilder) : $composer_0.i33(elementBuilder)) ? 4 : 2);
  if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(applyAttrs) ? 32 : 16);
  if (($changed & 384) === 0)
    $dirty = $dirty | ($composer_0.i33(content) ? 256 : 128);
  if ($composer_0.k33(!(($dirty & 147) === 146), $dirty & 1)) {
    if (isTraceInProgress()) {
      traceEventStart(-410614847, $dirty, -1, 'org.jetbrains.compose.web.dom.TagElement (Base.kt:110)');
    }
    sourceInformationMarkerStart($composer_0, 536130251, 'CC(remember):Base.kt#9igjgp');
    // Inline function 'androidx.compose.runtime.cache' call
    var this_0 = $composer_0;
    // Inline function 'kotlin.let' call
    var it = this_0.c33();
    var tmp;
    if (false || it === Companion_getInstance().g32_1) {
      var value = new ElementScopeImpl();
      this_0.d33(value);
      tmp = value;
    } else {
      tmp = it;
    }
    var tmp0_group = tmp;
    sourceInformationMarkerEnd($composer_0);
    var scope = tmp0_group;
    var refEffect = null;
    // Inline function 'org.jetbrains.compose.web.dom.ComposeDomNode' call
    var $composer_1 = $composer_0;
    sourceInformationMarkerStart($composer_1, 1356037561, 'CC(ComposeDomNode)P(3,2)32@1123L41,35@1232L20:Base.kt#97hrze');
    $composer_1.x32();
    if ($composer_1.i32()) {
      var tmp_0 = $composer_1;
      tmp_0.y32(TagElement$lambda_0(elementBuilder, scope));
    } else {
      $composer_1.z32();
    }
    var tmp0 = _SkippableUpdater___init__impl__4ft0t9($composer_1);
    var $composer_2 = $composer_1;
    sourceInformationMarkerStart($composer_2, -123012359, 'C:Base.kt#97hrze');
    var attrsScope = new AttrsScopeBuilder();
    if (applyAttrs == null)
      null;
    else
      applyAttrs(attrsScope);
    refEffect = attrsScope.d6b_1;
    $composer_2.m32(-1389436843);
    sourceInformation($composer_2, '*127@4091L32,128@4168L42,129@4254L30,132@4405L39,134@4511L35');
    // Inline function 'androidx.compose.runtime.SkippableUpdater.update' call
    _SkippableUpdater___get_composer__impl__6t7yne(tmp0).k32(509942095);
    var $this$update = _Updater___init__impl__rbfxm8(_SkippableUpdater___get_composer__impl__6t7yne(tmp0));
    sourceInformationMarkerStart($composer_2, 1723456829, 'CC(remember):Base.kt#9igjgp');
    // Inline function 'androidx.compose.runtime.cache' call
    // Inline function 'kotlin.let' call
    var it_0 = $composer_2.c33();
    var tmp_1;
    if (false || it_0 === Companion_getInstance().g32_1) {
      var value_0 = DomElementWrapper$updateClasses$ref();
      $composer_2.d33(value_0);
      tmp_1 = value_0;
    } else {
      tmp_1 = it_0;
    }
    var tmp0_group_0 = tmp_1;
    sourceInformationMarkerEnd($composer_2);
    Updater__set_impl_v7kwss($this$update, attrsScope.e6b_1, tmp0_group_0);
    sourceInformationMarkerStart($composer_2, 1723459303, 'CC(remember):Base.kt#9igjgp');
    // Inline function 'androidx.compose.runtime.cache' call
    // Inline function 'kotlin.let' call
    var it_1 = $composer_2.c33();
    var tmp_2;
    if (false || it_1 === Companion_getInstance().g32_1) {
      var value_1 = DomElementWrapper$updateStyleDeclarations$ref();
      $composer_2.d33(value_1);
      tmp_2 = value_1;
    } else {
      tmp_2 = it_1;
    }
    var tmp1_group = tmp_2;
    sourceInformationMarkerEnd($composer_2);
    Updater__set_impl_v7kwss($this$update, attrsScope.b6b_1, tmp1_group);
    var tmp_3 = attrsScope.h6b();
    sourceInformationMarkerStart($composer_2, 1723462043, 'CC(remember):Base.kt#9igjgp');
    // Inline function 'androidx.compose.runtime.cache' call
    // Inline function 'kotlin.let' call
    var it_2 = $composer_2.c33();
    var tmp_4;
    if (false || it_2 === Companion_getInstance().g32_1) {
      var value_2 = DomElementWrapper$updateAttrs$ref();
      $composer_2.d33(value_2);
      tmp_4 = value_2;
    } else {
      tmp_4 = it_2;
    }
    var tmp2_group = tmp_4;
    sourceInformationMarkerEnd($composer_2);
    Updater__set_impl_v7kwss($this$update, tmp_3, tmp2_group);
    var tmp_5 = attrsScope.z6a_1.m6b();
    sourceInformationMarkerStart($composer_2, 1723466884, 'CC(remember):Base.kt#9igjgp');
    // Inline function 'androidx.compose.runtime.cache' call
    // Inline function 'kotlin.let' call
    var it_3 = $composer_2.c33();
    var tmp_6;
    if (false || it_3 === Companion_getInstance().g32_1) {
      var value_3 = DomElementWrapper$updateEventListeners$ref();
      $composer_2.d33(value_3);
      tmp_6 = value_3;
    } else {
      tmp_6 = it_3;
    }
    var tmp3_group = tmp_6;
    sourceInformationMarkerEnd($composer_2);
    Updater__set_impl_v7kwss($this$update, tmp_5, tmp3_group);
    sourceInformationMarkerStart($composer_2, 1723470272, 'CC(remember):Base.kt#9igjgp');
    // Inline function 'androidx.compose.runtime.cache' call
    // Inline function 'kotlin.let' call
    var it_4 = $composer_2.c33();
    var tmp_7;
    if (false || it_4 === Companion_getInstance().g32_1) {
      var value_4 = DomElementWrapper$updateProperties$ref();
      $composer_2.d33(value_4);
      tmp_7 = value_4;
    } else {
      tmp_7 = it_4;
    }
    var tmp4_group = tmp_7;
    sourceInformationMarkerEnd($composer_2);
    Updater__set_impl_v7kwss($this$update, attrsScope.c6b_1, tmp4_group);
    _SkippableUpdater___get_composer__impl__6t7yne(tmp0).l32();
    $composer_2.n32();
    sourceInformationMarkerEnd($composer_2);
    $composer_1.k32(2058660585);
    var $changed_0 = 8 & 0 >> 3 | 14 & 0 >> 3 | 112 & 0 >> 6;
    var $composer_3 = $composer_1;
    sourceInformationMarkerStart($composer_3, -247057115, 'C:Base.kt#97hrze');
    if (content == null) {
      $composer_3.m32(-247048468);
      $composer_3.n32();
    } else {
      $composer_3.m32(-1670537291);
      sourceInformation($composer_3, '139@4644L12');
      content(scope, $composer_3, 14 & $changed_0 | 112 & $dirty >> 3);
      $composer_3.n32();
    }
    sourceInformationMarkerEnd($composer_3);
    $composer_1.l32();
    $composer_1.a33();
    sourceInformationMarkerEnd($composer_1);
    var tmp0_safe_receiver = refEffect;
    if (tmp0_safe_receiver == null) {
      $composer_0.m32(-558655727);
      $composer_0.n32();
    } else {
      $composer_0.m32(-558655726);
      sourceInformation($composer_0, '*144@4736L58,144@4713L81');
      // Inline function 'kotlin.let' call
      sourceInformationMarkerStart($composer_0, 263239824, 'CC(remember):Base.kt#9igjgp');
      var tmp0_0 = $composer_0;
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = !!($composer_0.e33(tmp0_safe_receiver) | $composer_0.i33(scope));
      // Inline function 'kotlin.let' call
      var it_5 = tmp0_0.c33();
      var tmp_8;
      if (invalid || it_5 === Companion_getInstance().g32_1) {
        var value_5 = TagElement$lambda_1(tmp0_safe_receiver, scope);
        tmp0_0.d33(value_5);
        tmp_8 = value_5;
      } else {
        tmp_8 = it_5;
      }
      var tmp0_group_1 = tmp_8;
      sourceInformationMarkerEnd($composer_0);
      DisposableEffect(null, tmp0_group_1, $composer_0, 6);
      $composer_0.n32();
    }
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp1_safe_receiver = $composer_0.r32();
  if (tmp1_safe_receiver == null)
    null;
  else {
    tmp1_safe_receiver.z3v(TagElement$lambda_2(elementBuilder, applyAttrs, content, $changed));
  }
}
function DomElementWrapper(node) {
  DomNodeWrapper.call(this, node);
  this.e6c_1 = node;
  this.f6c_1 = emptyList();
}
protoOf(DomElementWrapper).v4e = function () {
  return this.e6c_1;
};
protoOf(DomElementWrapper).g6c = function (list) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = this.f6c_1.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    this.e6c_1.removeEventListener(element.j1j(), element);
  }
  this.f6c_1 = list;
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = this.f6c_1.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    this.e6c_1.addEventListener(element_0.j1j(), element_0);
  }
};
protoOf(DomElementWrapper).h6c = function (applicators) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = applicators.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var applicator = element.ue();
    var item = element.ve();
    applicator(this.e6c_1, item);
  }
};
protoOf(DomElementWrapper).i6c = function (styleApplier) {
  var tmp0_subject = this.e6c_1;
  var tmp;
  if (tmp0_subject instanceof HTMLElement) {
    tmp = true;
  } else {
    tmp = tmp0_subject instanceof SVGElement;
  }
  if (tmp) {
    this.e6c_1.removeAttribute('style');
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var style = this.e6c_1.style;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = styleApplier.w6b().i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var name = element.ue();
      var value = element.ve();
      var important = element.gk();
      style.setProperty(name, toString(value), important ? 'important' : '');
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = styleApplier.x6b().i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      var name_0 = element_0.ue();
      var value_0 = element_0.ve();
      style.setProperty(name_0, toString(value_0));
    }
  }
};
protoOf(DomElementWrapper).j6c = function (attrs) {
  // Inline function 'kotlin.collections.forEach' call
  var indexedObject = this.e6c_1.getAttributeNames();
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    switch (element) {
      case 'style':
      case 'class':
        break;
      default:
        this.e6c_1.removeAttribute(element);
        break;
    }
  }
  // Inline function 'kotlin.collections.forEach' call
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = attrs.w().i();
  while (_iterator__ex2g4s.j()) {
    var element_0 = _iterator__ex2g4s.k();
    this.e6c_1.setAttribute(element_0.x(), element_0.y());
  }
};
protoOf(DomElementWrapper).k6c = function (classes) {
  this.e6c_1.removeAttribute('class');
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!classes.r()) {
    var tmp = this.e6c_1.classList;
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$1 = copyToArray(classes);
    (function () {
      var $externalVarargReceiverTmp = tmp;
      return $externalVarargReceiverTmp.add.apply($externalVarargReceiverTmp, [].slice.call(tmp$ret$1.slice()));
    }.call(this));
  }
};
function TagElement$lambda($tagName, $applyAttrs, $content, $$changed) {
  return function ($composer, $force) {
    TagElement($tagName, $applyAttrs, $content, $composer, updateChangedFlags($$changed | 1));
    return Unit_instance;
  };
}
function TagElement$lambda_0($elementBuilder, $scope) {
  return function () {
    var node = $elementBuilder.h41();
    $scope.n6c(node);
    return new DomElementWrapper(node);
  };
}
function DomElementWrapper$updateClasses$ref() {
  return constructCallableReference(function (p0, p1) {
    p0.k6c(p1);
    return Unit_instance;
  }, 2, 0, 84, 'updateClasses');
}
function DomElementWrapper$updateStyleDeclarations$ref() {
  return constructCallableReference(function (p0, p1) {
    p0.i6c(p1);
    return Unit_instance;
  }, 2, 0, 85, 'updateStyleDeclarations');
}
function DomElementWrapper$updateAttrs$ref() {
  return constructCallableReference(function (p0, p1) {
    p0.j6c(p1);
    return Unit_instance;
  }, 2, 0, 86, 'updateAttrs');
}
function DomElementWrapper$updateEventListeners$ref() {
  return constructCallableReference(function (p0, p1) {
    p0.g6c(p1);
    return Unit_instance;
  }, 2, 0, 87, 'updateEventListeners');
}
function DomElementWrapper$updateProperties$ref() {
  return constructCallableReference(function (p0, p1) {
    p0.h6c(p1);
    return Unit_instance;
  }, 2, 0, 88, 'updateProperties');
}
function TagElement$lambda_1($effect, $scope) {
  return function ($this$DisposableEffect) {
    return $effect($this$DisposableEffect, $scope.o6c());
  };
}
function TagElement$lambda_2($elementBuilder, $applyAttrs, $content, $$changed) {
  return function ($composer, $force) {
    TagElement_0($elementBuilder, $applyAttrs, $content, $composer, updateChangedFlags($$changed | 1));
    return Unit_instance;
  };
}
var org_jetbrains_compose_web_dom_ElementScopeBase$stable;
var org_jetbrains_compose_web_dom_ElementScopeImpl$stable;
function ElementScope() {
}
function ElementScopeImpl() {
  ElementScopeBase.call(this);
}
protoOf(ElementScopeImpl).n6c = function (_set____db54di) {
  this.m6c_1 = _set____db54di;
};
protoOf(ElementScopeImpl).o6c = function () {
  var tmp = this.m6c_1;
  if (!(tmp == null))
    return tmp;
  else {
    throwUninitializedPropertyAccessException('element');
  }
};
function ElementScopeBase$DisposableRefEffect$lambda($effect, this$0) {
  return function ($this$DisposableEffect) {
    return $effect($this$DisposableEffect, this$0.o6c());
  };
}
function ElementScopeBase() {
  this.r6c_1 = 0;
}
protoOf(ElementScopeBase).p6c = function (key, effect, $composer, $changed) {
  var $composer_0 = $composer;
  $composer_0.m32(-838444997);
  sourceInformation($composer_0, 'C(DisposableRefEffect)P(1)95@4454L19,95@4432L41:ElementScope.kt#97hrze');
  if (isTraceInProgress()) {
    traceEventStart(-838444997, $changed, -1, 'org.jetbrains.compose.web.dom.ElementScopeBase.DisposableRefEffect (ElementScope.kt:94)');
  }
  sourceInformationMarkerStart($composer_0, 1708214574, 'CC(remember):ElementScope.kt#9igjgp');
  // Inline function 'androidx.compose.runtime.cache' call
  var invalid = !!((($changed & 112 ^ 48) > 32 && $composer_0.e33(effect) || ($changed & 48) === 32) | $composer_0.i33(this));
  // Inline function 'kotlin.let' call
  var it = $composer_0.c33();
  var tmp;
  if (invalid || it === Companion_getInstance().g32_1) {
    var value = ElementScopeBase$DisposableRefEffect$lambda(effect, this);
    $composer_0.d33(value);
    tmp = value;
  } else {
    tmp = it;
  }
  var tmp0_group = tmp;
  sourceInformationMarkerEnd($composer_0);
  DisposableEffect(key, tmp0_group, $composer_0, 14 & $changed);
  if (isTraceInProgress()) {
    traceEventEnd();
  }
  $composer_0.n32();
};
var Address;
var Article;
var Aside;
function get_Header() {
  _init_properties_Elements_kt__eyv5nt();
  return Header;
}
var Header;
var Area;
var Audio;
var Map;
var Track;
var Video;
var Datalist;
var Fieldset;
var Legend;
var Meter;
var Output;
var Progress;
var Embed;
var Iframe;
var Object_0;
var Param;
var Picture;
var Source;
var Canvas;
var DList;
var DTerm;
var DDescription;
function get_Div() {
  _init_properties_Elements_kt__eyv5nt();
  return Div;
}
var Div;
var A;
var Input;
function get_Button() {
  _init_properties_Elements_kt__eyv5nt();
  return Button;
}
var Button;
function get_H1() {
  _init_properties_Elements_kt__eyv5nt();
  return H1;
}
var H1;
function get_H2() {
  _init_properties_Elements_kt__eyv5nt();
  return H2;
}
var H2;
function get_H3() {
  _init_properties_Elements_kt__eyv5nt();
  return H3;
}
var H3;
var H4;
var H5;
var H6;
function get_P() {
  _init_properties_Elements_kt__eyv5nt();
  return P;
}
var P;
var Em;
function get_I() {
  _init_properties_Elements_kt__eyv5nt();
  return I;
}
var I;
function get_B() {
  _init_properties_Elements_kt__eyv5nt();
  return B;
}
var B;
var Small;
var Sup;
var Sub;
var Blockquote;
function get_Span() {
  _init_properties_Elements_kt__eyv5nt();
  return Span;
}
var Span;
var Br;
function get_Ul() {
  _init_properties_Elements_kt__eyv5nt();
  return Ul;
}
var Ul;
var Ol;
function get_Li() {
  _init_properties_Elements_kt__eyv5nt();
  return Li;
}
var Li;
var Img;
var Form;
var Select;
var Option;
var OptGroup;
function get_Section() {
  _init_properties_Elements_kt__eyv5nt();
  return Section;
}
var Section;
var TextArea;
function get_Nav() {
  _init_properties_Elements_kt__eyv5nt();
  return Nav;
}
var Nav;
var Pre;
var Code;
function get_Main() {
  _init_properties_Elements_kt__eyv5nt();
  return Main;
}
var Main;
var Footer;
var Hr;
var Label;
var Table;
var Caption;
var Col;
var Colgroup;
var Tr;
var Thead;
var Th;
var Td;
var Tbody;
var Tfoot;
var Style;
function Companion() {
  Companion_instance = this;
  var tmp = this;
  // Inline function 'kotlin.collections.mutableMapOf' call
  tmp.b6c_1 = LinkedHashMap_init_$Create$();
}
protoOf(Companion).c6c = function (tagName) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tagLowercase = tagName.toLowerCase();
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.b6c_1;
  var value = this_0.x1(tagLowercase);
  var tmp;
  if (value == null) {
    var answer = new ElementBuilderImplementation(tagLowercase);
    this_0.g2(tagLowercase, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return tmp;
};
var Companion_instance;
function Companion_getInstance_0() {
  if (Companion_instance == null)
    new Companion();
  return Companion_instance;
}
function _get_el__ndc0ck($this) {
  var tmp0 = $this.t6c_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('el', 1, tmp, ElementBuilderImplementation$_get_el_$ref_ff87uu(), null);
  return tmp0.y();
}
function ElementBuilderImplementation$el$delegate$lambda(this$0) {
  return function () {
    return document.createElement(this$0.s6c_1);
  };
}
function ElementBuilderImplementation$_get_el_$ref_ff87uu() {
  return constructCallableReference(function (p0) {
    return _get_el__ndc0ck(p0);
  }, 1, 0, 89);
}
function ElementBuilderImplementation(tagName) {
  this.s6c_1 = tagName;
  var tmp = this;
  tmp.t6c_1 = lazy(ElementBuilderImplementation$el$delegate$lambda(this));
}
protoOf(ElementBuilderImplementation).h41 = function () {
  var tmp = _get_el__ndc0ck(this).cloneNode();
  return tmp instanceof Element ? tmp : THROW_CCE();
};
function Main_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(1720209199);
  sourceInformation($composer_0, 'C(Main)823@25956L102:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(1720209199, $dirty, -1, 'org.jetbrains.compose.web.dom.Main (Elements.kt:822)');
    }
    TagElement_0(get_Main(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Main$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Header_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-329916029);
  sourceInformation($composer_0, 'C(Header)221@10968L104:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-329916029, $dirty, -1, 'org.jetbrains.compose.web.dom.Header (Elements.kt:220)');
    }
    TagElement_0(get_Header(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Header$lambda(attrs_0, content_0, $changed, $default));
  }
}
function H1_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(1206885823);
  sourceInformation($composer_0, 'C(H1)533@17670L70:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(1206885823, $dirty, -1, 'org.jetbrains.compose.web.dom.H1 (Elements.kt:533)');
    }
    TagElement_0(get_H1(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(H1$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Text_0(value, $composer, $changed) {
  _init_properties_Elements_kt__eyv5nt();
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-1813500779);
  sourceInformation($composer_0, 'C(Text)484@16497L47,483@16438L207:Elements.kt#97hrze');
  var $dirty = $changed;
  if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.e33(value) ? 4 : 2);
  if ($composer_0.k33(!(($dirty & 3) === 2), $dirty & 1)) {
    if (isTraceInProgress()) {
      traceEventStart(-1813500779, $dirty, -1, 'org.jetbrains.compose.web.dom.Text (Elements.kt:482)');
    }
    sourceInformationMarkerStart($composer_0, 982476452, 'CC(remember):Elements.kt#9igjgp');
    // Inline function 'androidx.compose.runtime.cache' call
    var this_0 = $composer_0;
    // Inline function 'kotlin.let' call
    var it = this_0.c33();
    var tmp;
    if (false || it === Companion_getInstance().g32_1) {
      var value_0 = Text$lambda;
      this_0.d33(value_0);
      tmp = value_0;
    } else {
      tmp = it;
    }
    var tmp0_group = tmp;
    sourceInformationMarkerEnd($composer_0);
    // Inline function 'androidx.compose.runtime.ComposeNode' call
    var $composer_1 = $composer_0;
    var tmp_0 = $composer_1.h32();
    if (!(tmp_0 instanceof DomApplier)) {
      invalidApplier();
    }
    $composer_1.x32();
    if ($composer_1.i32()) {
      $composer_1.y32(tmp0_group);
    } else {
      $composer_1.z32();
    }
    var $this$ComposeNode = _Updater___init__impl__rbfxm8($composer_1);
    Updater__set_impl_v7kwss($this$ComposeNode, value, Text$lambda_0);
    $composer_1.a33();
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp1_safe_receiver = $composer_0.r32();
  if (tmp1_safe_receiver == null)
    null;
  else {
    tmp1_safe_receiver.z3v(Text$lambda_1(value, $changed));
  }
}
function Nav_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-1921726723);
  sourceInformation($composer_0, 'C(Nav)788@25260L85:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-1921726723, $dirty, -1, 'org.jetbrains.compose.web.dom.Nav (Elements.kt:788)');
    }
    TagElement_0(get_Nav(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Nav$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Span_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(1254704640);
  sourceInformation($composer_0, 'C(Span)617@20546L72:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(1254704640, $dirty, -1, 'org.jetbrains.compose.web.dom.Span (Elements.kt:617)');
    }
    TagElement_0(get_Span(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Span$lambda(attrs_0, content_0, $changed, $default));
  }
}
function H2_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-1233735936);
  sourceInformation($composer_0, 'C(H2)539@17881L70:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-1233735936, $dirty, -1, 'org.jetbrains.compose.web.dom.H2 (Elements.kt:539)');
    }
    TagElement_0(get_H2(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(H2$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Section_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-2128013761);
  sourceInformation($composer_0, 'C(Section)725@23207L89:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-2128013761, $dirty, -1, 'org.jetbrains.compose.web.dom.Section (Elements.kt:725)');
    }
    TagElement_0(get_Section(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Section$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Button_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(686179432);
  sourceInformation($composer_0, 'C(Button)527@17455L74:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(686179432, $dirty, -1, 'org.jetbrains.compose.web.dom.Button (Elements.kt:527)');
    }
    TagElement_0(get_Button(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Button$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Li_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-18366605);
  sourceInformation($composer_0, 'C(Li)639@21307L70:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-18366605, $dirty, -1, 'org.jetbrains.compose.web.dom.Li (Elements.kt:639)');
    }
    TagElement_0(get_Li(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Li$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Div_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-2046833685);
  sourceInformation($composer_0, 'C(Div)496@16785L101:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-2046833685, $dirty, -1, 'org.jetbrains.compose.web.dom.Div (Elements.kt:495)');
    }
    TagElement_0(get_Div(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Div$lambda(attrs_0, content_0, $changed, $default));
  }
}
function P_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-1218237686);
  sourceInformation($composer_0, 'C(P)569@18939L69:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-1218237686, $dirty, -1, 'org.jetbrains.compose.web.dom.P (Elements.kt:569)');
    }
    TagElement_0(get_P(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(P$lambda(attrs_0, content_0, $changed, $default));
  }
}
function H3_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(620609601);
  sourceInformation($composer_0, 'C(H3)545@18092L70:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(620609601, $dirty, -1, 'org.jetbrains.compose.web.dom.H3 (Elements.kt:545)');
    }
    TagElement_0(get_H3(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(H3$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Ul_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-1078935283);
  sourceInformation($composer_0, 'C(Ul)627@20899L70:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-1078935283, $dirty, -1, 'org.jetbrains.compose.web.dom.Ul (Elements.kt:627)');
    }
    TagElement_0(get_Ul(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(Ul$lambda(attrs_0, content_0, $changed, $default));
  }
}
function I_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-1313754557);
  sourceInformation($composer_0, 'C(I)581@19331L69:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-1313754557, $dirty, -1, 'org.jetbrains.compose.web.dom.I (Elements.kt:581)');
    }
    TagElement_0(get_I(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(I$lambda(attrs_0, content_0, $changed, $default));
  }
}
function B_0(attrs, content, $composer, $changed, $default) {
  _init_properties_Elements_kt__eyv5nt();
  var attrs_0 = {_v: attrs};
  var content_0 = {_v: content};
  var $composer_0 = $composer;
  $composer_0 = $composer_0.q32(-1409271428);
  sourceInformation($composer_0, 'C(B)587@19526L69:Elements.kt#97hrze');
  var $dirty = $changed;
  if (!(($default & 1) === 0))
    $dirty = $dirty | 6;
  else if (($changed & 6) === 0)
    $dirty = $dirty | ($composer_0.i33(attrs_0._v) ? 4 : 2);
  if (!(($default & 2) === 0))
    $dirty = $dirty | 48;
  else if (($changed & 48) === 0)
    $dirty = $dirty | ($composer_0.i33(content_0._v) ? 32 : 16);
  if ($composer_0.k33(!(($dirty & 19) === 18), $dirty & 1)) {
    if (!(($default & 1) === 0)) {
      attrs_0._v = null;
    }
    if (!(($default & 2) === 0)) {
      content_0._v = null;
    }
    if (isTraceInProgress()) {
      traceEventStart(-1409271428, $dirty, -1, 'org.jetbrains.compose.web.dom.B (Elements.kt:587)');
    }
    TagElement_0(get_B(), attrs_0._v, content_0._v, $composer_0, 112 & $dirty << 3 | 896 & $dirty << 3);
    if (isTraceInProgress()) {
      traceEventEnd();
    }
  } else {
    $composer_0.w32();
  }
  var tmp0_safe_receiver = $composer_0.r32();
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.z3v(B$lambda(attrs_0, content_0, $changed, $default));
  }
}
function Main$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Main_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Header$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Header_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function H1$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    H1_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Text$lambda() {
  _init_properties_Elements_kt__eyv5nt();
  return new DomNodeWrapper(document.createTextNode(''));
}
function Text$lambda_0($this$set, value) {
  _init_properties_Elements_kt__eyv5nt();
  var tmp = $this$set.v4e();
  (tmp instanceof Text ? tmp : THROW_CCE()).data = value;
  return Unit_instance;
}
function Text$lambda_1($value, $$changed) {
  return function ($composer, $force) {
    Text_0($value, $composer, updateChangedFlags($$changed | 1));
    return Unit_instance;
  };
}
function Nav$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Nav_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Span$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Span_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function H2$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    H2_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Section$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Section_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Button$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Button_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Li$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Li_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Div$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Div_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function P$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    P_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function H3$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    H3_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function Ul$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    Ul_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function I$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    I_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
function B$lambda($attrs, $content, $$changed, $$default) {
  return function ($composer, $force) {
    B_0($attrs._v, $content._v, $composer, updateChangedFlags($$changed | 1), $$default);
    return Unit_instance;
  };
}
var properties_initialized_Elements_kt_gtqiqv;
function _init_properties_Elements_kt__eyv5nt() {
  if (!properties_initialized_Elements_kt_gtqiqv) {
    properties_initialized_Elements_kt_gtqiqv = true;
    Address = new ElementBuilderImplementation('address');
    Article = new ElementBuilderImplementation('article');
    Aside = new ElementBuilderImplementation('aside');
    Header = new ElementBuilderImplementation('header');
    Area = new ElementBuilderImplementation('area');
    Audio = new ElementBuilderImplementation('audio');
    Map = new ElementBuilderImplementation('map');
    Track = new ElementBuilderImplementation('track');
    Video = new ElementBuilderImplementation('video');
    Datalist = new ElementBuilderImplementation('datalist');
    Fieldset = new ElementBuilderImplementation('fieldset');
    Legend = new ElementBuilderImplementation('legend');
    Meter = new ElementBuilderImplementation('meter');
    Output = new ElementBuilderImplementation('output');
    Progress = new ElementBuilderImplementation('progress');
    Embed = new ElementBuilderImplementation('embed');
    Iframe = new ElementBuilderImplementation('iframe');
    Object_0 = new ElementBuilderImplementation('object');
    Param = new ElementBuilderImplementation('param');
    Picture = new ElementBuilderImplementation('picture');
    Source = new ElementBuilderImplementation('source');
    Canvas = new ElementBuilderImplementation('canvas');
    DList = new ElementBuilderImplementation('dl');
    DTerm = new ElementBuilderImplementation('dt');
    DDescription = new ElementBuilderImplementation('dd');
    Div = new ElementBuilderImplementation('div');
    A = new ElementBuilderImplementation('a');
    Input = new ElementBuilderImplementation('input');
    Button = new ElementBuilderImplementation('button');
    H1 = new ElementBuilderImplementation('h1');
    H2 = new ElementBuilderImplementation('h2');
    H3 = new ElementBuilderImplementation('h3');
    H4 = new ElementBuilderImplementation('h4');
    H5 = new ElementBuilderImplementation('h5');
    H6 = new ElementBuilderImplementation('h6');
    P = new ElementBuilderImplementation('p');
    Em = new ElementBuilderImplementation('em');
    I = new ElementBuilderImplementation('i');
    B = new ElementBuilderImplementation('b');
    Small = new ElementBuilderImplementation('small');
    Sup = new ElementBuilderImplementation('sup');
    Sub = new ElementBuilderImplementation('sub');
    Blockquote = new ElementBuilderImplementation('blockquote');
    Span = new ElementBuilderImplementation('span');
    Br = new ElementBuilderImplementation('br');
    Ul = new ElementBuilderImplementation('ul');
    Ol = new ElementBuilderImplementation('ol');
    Li = new ElementBuilderImplementation('li');
    Img = new ElementBuilderImplementation('img');
    Form = new ElementBuilderImplementation('form');
    Select = new ElementBuilderImplementation('select');
    Option = new ElementBuilderImplementation('option');
    OptGroup = new ElementBuilderImplementation('optgroup');
    Section = new ElementBuilderImplementation('section');
    TextArea = new ElementBuilderImplementation('textarea');
    Nav = new ElementBuilderImplementation('nav');
    Pre = new ElementBuilderImplementation('pre');
    Code = new ElementBuilderImplementation('code');
    Main = new ElementBuilderImplementation('main');
    Footer = new ElementBuilderImplementation('footer');
    Hr = new ElementBuilderImplementation('hr');
    Label = new ElementBuilderImplementation('label');
    Table = new ElementBuilderImplementation('table');
    Caption = new ElementBuilderImplementation('caption');
    Col = new ElementBuilderImplementation('col');
    Colgroup = new ElementBuilderImplementation('colgroup');
    Tr = new ElementBuilderImplementation('tr');
    Thead = new ElementBuilderImplementation('thead');
    Th = new ElementBuilderImplementation('th');
    Td = new ElementBuilderImplementation('td');
    Tbody = new ElementBuilderImplementation('tbody');
    Tfoot = new ElementBuilderImplementation('tfoot');
    Style = new ElementBuilderImplementation('style');
  }
}
var org_jetbrains_compose_web_events_SyntheticAnimationEvent$stable;
var org_jetbrains_compose_web_events_SyntheticChangeEvent$stable;
var org_jetbrains_compose_web_events_SyntheticClipboardEvent$stable;
var androidx_compose_web_events_SyntheticEvent$stable;
function SyntheticEvent(nativeEvent) {
  this.u6c_1 = nativeEvent;
  var tmp = this;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.v6c_1 = this.u6c_1.target;
  this.w6c_1 = this.u6c_1.bubbles;
  this.x6c_1 = this.u6c_1.cancelable;
  this.y6c_1 = this.u6c_1.composed;
  this.z6c_1 = this.u6c_1.currentTarget;
  this.a6d_1 = this.u6c_1.eventPhase;
  this.b6d_1 = this.u6c_1.defaultPrevented;
  this.c6d_1 = this.u6c_1.timeStamp;
  this.d6d_1 = this.u6c_1.type;
  this.e6d_1 = this.u6c_1.isTrusted;
}
protoOf(SyntheticEvent).f6d = function () {
  return this.u6c_1.preventDefault();
};
var org_jetbrains_compose_web_events_SyntheticFocusEvent$stable;
var org_jetbrains_compose_web_events_SyntheticInputEvent$stable;
var androidx_compose_web_events_SyntheticMouseEvent$stable;
var androidx_compose_web_events_SyntheticWheelEvent$stable;
var androidx_compose_web_events_SyntheticDragEvent$stable;
function SyntheticMouseEvent(nativeEvent) {
  SyntheticEvent.call(this, nativeEvent);
  this.r6d_1 = nativeEvent;
  this.s6d_1 = nativeEvent.altKey;
  this.t6d_1 = nativeEvent.button;
  this.u6d_1 = nativeEvent.buttons;
  this.v6d_1 = nativeEvent.clientX;
  this.w6d_1 = nativeEvent.clientY;
  this.x6d_1 = nativeEvent.ctrlKey;
  this.y6d_1 = nativeEvent.metaKey;
  var tmp = this;
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_0 = nativeEvent.movementX;
  var tmp0_elvis_lhs = (!(tmp_0 == null) ? typeof tmp_0 === 'number' : false) ? tmp_0 : null;
  tmp.z6d_1 = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
  var tmp_1 = this;
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_2 = nativeEvent.movementY;
  var tmp0_elvis_lhs_0 = (!(tmp_2 == null) ? typeof tmp_2 === 'number' : false) ? tmp_2 : null;
  tmp_1.a6e_1 = tmp0_elvis_lhs_0 == null ? 0 : tmp0_elvis_lhs_0;
  this.b6e_1 = nativeEvent.offsetX;
  this.c6e_1 = nativeEvent.offsetY;
  this.d6e_1 = nativeEvent.pageX;
  this.e6e_1 = nativeEvent.pageY;
  this.f6e_1 = nativeEvent.region;
  this.g6e_1 = nativeEvent.relatedTarget;
  this.h6e_1 = nativeEvent.screenX;
  this.i6e_1 = nativeEvent.screenY;
  this.j6e_1 = nativeEvent.shiftKey;
  this.k6e_1 = nativeEvent.x;
  this.l6e_1 = nativeEvent.y;
}
var org_jetbrains_compose_web_events_SyntheticSelectEvent$stable;
var org_jetbrains_compose_web_events_SyntheticSubmitEvent$stable;
var org_jetbrains_compose_web_events_SyntheticTouchEvent$stable;
//region block: post-declaration
protoOf(EventsListenerScopeBuilder).k6b = onClick;
protoOf(EventsListenerScopeBuilder).l6b = addEventListener;
protoOf(ElementScopeBase).q6c = DisposableRefEffect;
//endregion
//region block: init
org_jetbrains_compose_web_attributes_EventsListenerScopeBuilder$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Button$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Checkbox$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Color$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Date$stable = 0;
org_jetbrains_compose_web_attributes_InputType_DateTimeLocal$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Email$stable = 0;
org_jetbrains_compose_web_attributes_InputType_File$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Hidden$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Month$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Number$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Password$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Radio$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Range$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Search$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Submit$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Tel$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Text$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Time$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Url$stable = 0;
org_jetbrains_compose_web_attributes_InputType_Week$stable = 0;
org_jetbrains_compose_web_attributes_InputType_InputTypeWithStringValue$stable = 8;
org_jetbrains_compose_web_attributes_InputType_InputTypeWithUnitValue$stable = 8;
org_jetbrains_compose_web_attributes_InputType_InputTypeCheckedValue$stable = 8;
org_jetbrains_compose_web_attributes_InputType_InputTypeNumberValue$stable = 8;
org_jetbrains_compose_web_attributes_InputType$stable = 8;
org_jetbrains_compose_web_attributes_DirType_Ltr$stable = 0;
org_jetbrains_compose_web_attributes_DirType_Rtl$stable = 0;
org_jetbrains_compose_web_attributes_DirType_Auto$stable = 0;
org_jetbrains_compose_web_attributes_DirType$stable = 8;
org_jetbrains_compose_web_attributes_ATarget_Blank$stable = 0;
org_jetbrains_compose_web_attributes_ATarget_Parent$stable = 0;
org_jetbrains_compose_web_attributes_ATarget_Self$stable = 0;
org_jetbrains_compose_web_attributes_ATarget_Top$stable = 0;
org_jetbrains_compose_web_attributes_ATarget$stable = 8;
org_jetbrains_compose_web_attributes_ARel_Alternate$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Author$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Bookmark$stable = 0;
org_jetbrains_compose_web_attributes_ARel_External$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Help$stable = 0;
org_jetbrains_compose_web_attributes_ARel_License$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Next$stable = 0;
org_jetbrains_compose_web_attributes_ARel_First$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Prev$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Last$stable = 0;
org_jetbrains_compose_web_attributes_ARel_NoFollow$stable = 0;
org_jetbrains_compose_web_attributes_ARel_NoOpener$stable = 0;
org_jetbrains_compose_web_attributes_ARel_NoReferrer$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Opener$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Search$stable = 0;
org_jetbrains_compose_web_attributes_ARel_Tag$stable = 0;
org_jetbrains_compose_web_attributes_ARel_CustomARel$stable = 0;
org_jetbrains_compose_web_attributes_ARel$stable = 8;
org_jetbrains_compose_web_attributes_ButtonFormTarget_Blank$stable = 0;
org_jetbrains_compose_web_attributes_ButtonFormTarget_Parent$stable = 0;
org_jetbrains_compose_web_attributes_ButtonFormTarget_Self$stable = 0;
org_jetbrains_compose_web_attributes_ButtonFormTarget_Top$stable = 0;
org_jetbrains_compose_web_attributes_ButtonFormTarget$stable = 8;
org_jetbrains_compose_web_attributes_FormTarget_Blank$stable = 0;
org_jetbrains_compose_web_attributes_FormTarget_Parent$stable = 0;
org_jetbrains_compose_web_attributes_FormTarget_Self$stable = 0;
org_jetbrains_compose_web_attributes_FormTarget_Top$stable = 0;
org_jetbrains_compose_web_attributes_FormTarget$stable = 8;
org_jetbrains_compose_web_attributes_InputFormTarget_Blank$stable = 0;
org_jetbrains_compose_web_attributes_InputFormTarget_Parent$stable = 0;
org_jetbrains_compose_web_attributes_InputFormTarget_Self$stable = 0;
org_jetbrains_compose_web_attributes_InputFormTarget_Top$stable = 0;
org_jetbrains_compose_web_attributes_InputFormTarget$stable = 8;
org_jetbrains_compose_web_attributes_SyntheticEventListener$stable = 8;
org_jetbrains_compose_web_attributes_AnimationEventListener$stable = 0;
org_jetbrains_compose_web_attributes_MouseEventListener$stable = 0;
org_jetbrains_compose_web_attributes_MouseWheelEventListener$stable = 0;
org_jetbrains_compose_web_attributes_KeyboardEventListener$stable = 0;
org_jetbrains_compose_web_attributes_FocusEventListener$stable = 0;
org_jetbrains_compose_web_attributes_TouchEventListener$stable = 0;
org_jetbrains_compose_web_attributes_DragEventListener$stable = 0;
org_jetbrains_compose_web_attributes_ClipboardEventListener$stable = 0;
org_jetbrains_compose_web_attributes_InputEventListener$stable = 8;
org_jetbrains_compose_web_attributes_ChangeEventListener$stable = 8;
org_jetbrains_compose_web_attributes_SelectEventListener$stable = 0;
org_jetbrains_compose_web_attributes_builders_InputAttrsScope$stable = 0;
androidx_compose_web_attributes_SelectAttrsScope$stable = 8;
org_jetbrains_compose_web_attributes_builders_TextAreaAttrsScope$stable = 8;
org_jetbrains_compose_web_css_CSSKeyframesRule$stable = 8;
org_jetbrains_compose_web_css_CSSBuilderImpl$stable = 0;
org_jetbrains_compose_web_css_GridAutoFlow$stable = 0;
org_jetbrains_compose_web_css_CSSKeyframesRuleDeclaration$stable = 8;
org_jetbrains_compose_web_css_CSSKeyframe_From$stable = 0;
org_jetbrains_compose_web_css_CSSKeyframe_To$stable = 0;
org_jetbrains_compose_web_css_CSSKeyframe_Percentage$stable = 8;
org_jetbrains_compose_web_css_CSSKeyframe_Combine$stable = 8;
org_jetbrains_compose_web_css_CSSKeyframe$stable = 8;
org_jetbrains_compose_web_css_CSSKeyframeRuleDeclaration$stable = 0;
org_jetbrains_compose_web_css_CSSKeyframesBuilder$stable = 8;
org_jetbrains_compose_web_css_CSSMediaQuery_Raw$stable = 0;
org_jetbrains_compose_web_css_CSSMediaQuery_MediaType$stable = 0;
org_jetbrains_compose_web_css_CSSMediaQuery_MediaFeature$stable = 8;
org_jetbrains_compose_web_css_CSSMediaQuery_NotFeature$stable = 8;
org_jetbrains_compose_web_css_CSSMediaQuery_And$stable = 8;
org_jetbrains_compose_web_css_CSSMediaQuery_Not$stable = 8;
org_jetbrains_compose_web_css_CSSMediaQuery_Combine$stable = 8;
org_jetbrains_compose_web_css_CSSMediaQuery_Only$stable = 8;
org_jetbrains_compose_web_css_CSSMediaQuery_Or$stable = 8;
org_jetbrains_compose_web_css_CSSMediaRuleDeclaration$stable = 0;
org_jetbrains_compose_web_css_CSSCalcValue$stable = 8;
org_jetbrains_compose_web_css_CSSRuleBuilderImpl$stable = 0;
org_jetbrains_compose_web_css_CSSStyleRuleDeclaration$stable = 0;
org_jetbrains_compose_web_css_CSSUnitValueTyped$stable = 0;
org_jetbrains_compose_web_css_Color_RGB$stable = 8;
org_jetbrains_compose_web_css_Color_RGBA$stable = 8;
org_jetbrains_compose_web_css_Color_HSL$stable = 8;
org_jetbrains_compose_web_css_Color_HSLA$stable = 8;
org_jetbrains_compose_web_css_Color$stable = 0;
org_jetbrains_compose_web_css_CSSStyleVariable$stable = 0;
org_jetbrains_compose_web_css_StyleScopeBuilder$stable = 0;
org_jetbrains_compose_web_css_StylePropertyDeclaration$stable = 8;
org_jetbrains_compose_web_css_CSSRulesHolderState$stable = 0;
org_jetbrains_compose_web_css_StyleSheet_CSSSelfSelector$stable = 8;
org_jetbrains_compose_web_css_StyleSheet$stable = 0;
org_jetbrains_compose_web_css_CSSAnimation$stable = 8;
org_jetbrains_compose_web_css_CSSBorder$stable = 8;
org_jetbrains_compose_web_css_Transition$stable = 8;
org_jetbrains_compose_web_css_Transitions$stable = 8;
org_jetbrains_compose_web_dom_ElementScopeBase$stable = 8;
org_jetbrains_compose_web_dom_ElementScopeImpl$stable = 8;
org_jetbrains_compose_web_events_SyntheticAnimationEvent$stable = 8;
org_jetbrains_compose_web_events_SyntheticChangeEvent$stable = 8;
org_jetbrains_compose_web_events_SyntheticClipboardEvent$stable = 8;
androidx_compose_web_events_SyntheticEvent$stable = 8;
org_jetbrains_compose_web_events_SyntheticFocusEvent$stable = 8;
org_jetbrains_compose_web_events_SyntheticInputEvent$stable = 8;
androidx_compose_web_events_SyntheticMouseEvent$stable = 8;
androidx_compose_web_events_SyntheticWheelEvent$stable = 8;
androidx_compose_web_events_SyntheticDragEvent$stable = 8;
org_jetbrains_compose_web_events_SyntheticSelectEvent$stable = 8;
org_jetbrains_compose_web_events_SyntheticSubmitEvent$stable = 8;
org_jetbrains_compose_web_events_SyntheticTouchEvent$stable = 8;
//endregion
//region block: exports
export {
  Button_0 as Button2ntksok2g1szj,
  B_0 as B126fxpbt64u5c,
  Div_0 as Div17dlltzx40nb1,
  H1_0 as H12aze7en8a3al,
  H2_0 as H23i6syeba2u3ka,
  H3_0 as H312gw4nwx7l300,
  Header_0 as Headeri6effu7kqdm2,
  I_0 as I3u8pqg5vwkjf3,
  Li_0 as Li3ci6s1wjqahvi,
  Main_0 as Main1hs8i0l8cuyy1,
  Nav_0 as Nav3ma7mmdvbh27w,
  P_0 as P27i1rtfopytf2,
  Section_0 as Section2t0061vzd67yc,
  Span_0 as Spanknbxqd0bqj4g,
  TagElement as TagElement3q9bjilxh7kvo,
  Text_0 as Text1k4972m2sevr7,
  Ul_0 as Ul2zqxkka0t1y63,
};
//endregion

//# sourceMappingURL=html-html-core.mjs.map
