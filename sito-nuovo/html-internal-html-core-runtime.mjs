import {
  protoOf180f3jzyo7rfj as protoOf,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  Unit_instance3kz1zqli6gr1r as Unit_instance,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  VOID3gxj6tk5isa35 as VOID,
  CoroutineImpl2sn3kjnwmfr10 as CoroutineImpl,
  isInterface3d6p8outrmvmk as isInterface,
  initMetadataForLambda3af3he42mmnh as initMetadataForLambda,
  constructCallableReference23y65rf941mch as constructCallableReference,
  ArrayList_init_$Create$2xrifdqz5xirg as ArrayList_init_$Create$,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  get_COROUTINE_SUSPENDED3ujt3p13qm4iy as get_COROUTINE_SUSPENDED,
} from './kotlin-kotlin-stdlib.mjs';
import {
  AbstractApplier6w52ib7nbxo1 as AbstractApplier,
  Companion_instance4f2m47fbxgau as Companion_instance,
  get_DefaultMonotonicFrameClock3362wgz51q4ng as get_DefaultMonotonicFrameClock,
  Recomposerz8i9k4kgomr5 as Recomposer,
  ControlledComposition2rt120qt2dy0k as ControlledComposition,
  composableLambdaInstance3tvqar9a11755 as composableLambdaInstance,
  sourceInformation1t72i3r4izs0r as sourceInformation,
  traceEventStartfmdsyhzp354o as traceEventStart,
  isTraceInProgress1ftm30trozocv as isTraceInProgress,
  traceEventEnduz7wonxv2xy0 as traceEventEnd,
} from './androidx-compose-runtime-runtime.mjs';
import {
  launch1c91vkjzdi9sd as launch,
  CoroutineScopefcb5f5dwqcas as CoroutineScope,
  SupervisorJobythnfxkr3jxc as SupervisorJob,
  CoroutineScopelux7s7zphw7e as CoroutineScope_0,
  CoroutineDispatcherizb7p9bijexj as CoroutineDispatcher,
  CoroutineStart_UNDISPATCHED_getInstance36t7e2kqqnuqp as CoroutineStart_UNDISPATCHED_getInstance,
} from './kotlinx-coroutines-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
initMetadataForClass(DomNodeWrapper, 'DomNodeWrapper');
initMetadataForClass(DomApplier, 'DomApplier', VOID, AbstractApplier);
initMetadataForLambda(GlobalSnapshotManager$schedule$slambda, CoroutineImpl, VOID, [1]);
initMetadataForObject(GlobalSnapshotManager, 'GlobalSnapshotManager');
initMetadataForClass(JsMicrotasksDispatcher, 'JsMicrotasksDispatcher', JsMicrotasksDispatcher, CoroutineDispatcher);
initMetadataForLambda(renderComposable$slambda, CoroutineImpl, VOID, [1]);
initMetadataForClass(renderComposable$scope$1);
//endregion
function DomNodeWrapper(node) {
  this.b4r_1 = node;
}
protoOf(DomNodeWrapper).o43 = function () {
  return this.b4r_1;
};
protoOf(DomNodeWrapper).c4r = function (index, nodeWrapper) {
  var length = this.o43().childNodes.length;
  if (index < length) {
    var tmp = this.o43();
    var tmp_0 = nodeWrapper.o43();
    // Inline function 'org.w3c.dom.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.o43().childNodes[index];
    tmp.insertBefore(tmp_0, ensureNotNull(tmp$ret$0));
  } else {
    this.o43().appendChild(nodeWrapper.o43());
  }
};
protoOf(DomNodeWrapper).p2p = function (index, count) {
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < count)
    do {
      var index_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = this.o43();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = this.o43().childNodes[index];
      tmp.removeChild(ensureNotNull(tmp$ret$2));
    }
     while (inductionVariable < count);
};
protoOf(DomNodeWrapper).q2p = function (from, to, count) {
  if (from === to) {
    return Unit_instance;
  }
  var inductionVariable = 0;
  if (inductionVariable < count)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var fromIndex = from > to ? from + i | 0 : from;
      var toIndex = from > to ? to + i | 0 : (to + count | 0) - 2 | 0;
      var tmp = this.o43();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = this.o43().childNodes[fromIndex];
      var child = tmp.removeChild(ensureNotNull(tmp$ret$0));
      var tmp_0 = this.o43();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = this.o43().childNodes[toIndex];
      tmp_0.insertBefore(child, ensureNotNull(tmp$ret$2));
    }
     while (inductionVariable < count);
};
function DomApplier(root) {
  AbstractApplier.call(this, root);
}
protoOf(DomApplier).g4r = function (index, instance) {
};
protoOf(DomApplier).n2p = function (index, instance) {
  return this.g4r(index, instance instanceof DomNodeWrapper ? instance : THROW_CCE());
};
protoOf(DomApplier).h4r = function (index, instance) {
  this.i2p().c4r(index, instance);
};
protoOf(DomApplier).o2p = function (index, instance) {
  return this.h4r(index, instance instanceof DomNodeWrapper ? instance : THROW_CCE());
};
protoOf(DomApplier).p2p = function (index, count) {
  this.i2p().p2p(index, count);
};
protoOf(DomApplier).q2p = function (from, to, count) {
  this.i2p().q2p(from, to, count);
};
var org_jetbrains_compose_web_internal_runtime_GlobalSnapshotManager$stable;
function synchronize($this) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = $this.n4r_1.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    element();
  }
  $this.n4r_1.b2();
  $this.o4r_1 = false;
}
function schedule($this, block) {
  $this.n4r_1.h(block);
  if (!$this.o4r_1) {
    $this.o4r_1 = true;
    launch($this.l4r_1, VOID, VOID, GlobalSnapshotManager$schedule$slambda_0(null));
  }
}
function GlobalSnapshotManager$globalWriteObserver$lambda(it) {
  if (!GlobalSnapshotManager_getInstance().j4r_1) {
    GlobalSnapshotManager_getInstance().j4r_1 = true;
    var tmp = GlobalSnapshotManager_getInstance();
    schedule(tmp, GlobalSnapshotManager$globalWriteObserver$lambda$lambda);
  }
  return Unit_instance;
}
function GlobalSnapshotManager$globalWriteObserver$lambda$lambda() {
  GlobalSnapshotManager_getInstance().j4r_1 = false;
  Companion_instance.h3m();
  return Unit_instance;
}
function GlobalSnapshotManager$schedule$slambda(resultContinuation) {
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(GlobalSnapshotManager$schedule$slambda).y3m = function ($this$launch, $completion) {
  var tmp = this.z3m($this$launch, $completion);
  tmp.k8_1 = Unit_instance;
  tmp.l8_1 = null;
  return tmp.q8();
};
protoOf(GlobalSnapshotManager$schedule$slambda).d9 = function (p1, $completion) {
  return this.y3m((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
};
protoOf(GlobalSnapshotManager$schedule$slambda).q8 = function () {
  var suspendResult = this.k8_1;
  $sm: do
    try {
      var tmp = this.i8_1;
      if (tmp === 0) {
        this.j8_1 = 1;
        synchronize(GlobalSnapshotManager_getInstance());
        return Unit_instance;
      } else if (tmp === 1) {
        throw this.l8_1;
      }
    } catch ($p) {
      var e = $p;
      throw e;
    }
   while (true);
};
protoOf(GlobalSnapshotManager$schedule$slambda).z3m = function ($this$launch, completion) {
  var i = new GlobalSnapshotManager$schedule$slambda(completion);
  i.x4r_1 = $this$launch;
  return i;
};
function GlobalSnapshotManager$schedule$slambda_0(resultContinuation) {
  var i = new GlobalSnapshotManager$schedule$slambda(resultContinuation);
  return constructCallableReference(function ($this$launch, $completion) {
    return i.y3m($this$launch, $completion);
  }, 1);
}
function GlobalSnapshotManager() {
  GlobalSnapshotManager_instance = this;
  this.i4r_1 = false;
  this.j4r_1 = false;
  this.k4r_1 = null;
  this.l4r_1 = CoroutineScope_0((new JsMicrotasksDispatcher()).eg(SupervisorJob()));
  var tmp = this;
  tmp.m4r_1 = GlobalSnapshotManager$globalWriteObserver$lambda;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_0.n4r_1 = ArrayList_init_$Create$();
  this.o4r_1 = false;
}
protoOf(GlobalSnapshotManager).y4r = function () {
  if (!this.i4r_1) {
    this.i4r_1 = true;
    this.k4r_1 = Companion_instance.e4e(this.m4r_1);
  }
};
var GlobalSnapshotManager_instance;
function GlobalSnapshotManager_getInstance() {
  if (GlobalSnapshotManager_instance == null)
    new GlobalSnapshotManager();
  return GlobalSnapshotManager_instance;
}
var org_jetbrains_compose_web_internal_runtime_JsMicrotasksDispatcher$stable;
function JsMicrotasksDispatcher$dispatch$lambda($block) {
  return function (it) {
    $block.b2i();
    return Unit_instance;
  };
}
function JsMicrotasksDispatcher() {
  CoroutineDispatcher.call(this);
}
protoOf(JsMicrotasksDispatcher).x2i = function (context, block) {
  var tmp = Promise.resolve(Unit_instance);
  tmp.then(JsMicrotasksDispatcher$dispatch$lambda(block));
};
function renderComposable(rootElementId, content) {
  return renderComposable_0(ensureNotNull(document.getElementById(rootElementId)), VOID, content);
}
function renderComposable_0(root, monotonicFrameClock, content) {
  monotonicFrameClock = monotonicFrameClock === VOID ? get_DefaultMonotonicFrameClock() : monotonicFrameClock;
  GlobalSnapshotManager_getInstance().y4r();
  var context = monotonicFrameClock.eg(new JsMicrotasksDispatcher());
  var recomposer = new Recomposer(context);
  var tmp = CoroutineScope_0(context);
  var tmp_0 = CoroutineStart_UNDISPATCHED_getInstance();
  launch(tmp, VOID, tmp_0, renderComposable$slambda_0(recomposer, null));
  var composition = ControlledComposition(new DomApplier(new DomNodeWrapper(root)), recomposer);
  var scope = new renderComposable$scope$1(root);
  composition.p2z(ComposableLambda$invoke$ref(composableLambdaInstance(-844806999, true, renderComposable$lambda(content, scope))));
  return composition;
}
function renderComposable$slambda($recomposer, resultContinuation) {
  this.i4s_1 = $recomposer;
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(renderComposable$slambda).y3m = function ($this$launch, $completion) {
  var tmp = this.z3m($this$launch, $completion);
  tmp.k8_1 = Unit_instance;
  tmp.l8_1 = null;
  return tmp.q8();
};
protoOf(renderComposable$slambda).d9 = function (p1, $completion) {
  return this.y3m((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
};
protoOf(renderComposable$slambda).q8 = function () {
  var suspendResult = this.k8_1;
  $sm: do
    try {
      var tmp = this.i8_1;
      switch (tmp) {
        case 0:
          this.j8_1 = 2;
          this.i8_1 = 1;
          suspendResult = this.i4s_1.v3p(this);
          if (suspendResult === get_COROUTINE_SUSPENDED()) {
            return suspendResult;
          }

          continue $sm;
        case 1:
          return Unit_instance;
        case 2:
          throw this.l8_1;
      }
    } catch ($p) {
      var e = $p;
      if (this.j8_1 === 2) {
        throw e;
      } else {
        this.i8_1 = this.j8_1;
        this.l8_1 = e;
      }
    }
   while (true);
};
protoOf(renderComposable$slambda).z3m = function ($this$launch, completion) {
  var i = new renderComposable$slambda(this.i4s_1, completion);
  i.j4s_1 = $this$launch;
  return i;
};
function renderComposable$slambda_0($recomposer, resultContinuation) {
  var i = new renderComposable$slambda($recomposer, resultContinuation);
  return constructCallableReference(function ($this$launch, $completion) {
    return i.y3m($this$launch, $completion);
  }, 1);
}
function renderComposable$scope$1($root) {
  this.k4s_1 = $root;
}
function ComposableLambda$invoke$ref(p0) {
  return constructCallableReference(function (p0_0, p1) {
    p0.k4d(p0_0, p1);
    return Unit_instance;
  }, 2, 0, 57, VOID, [p0]);
}
function renderComposable$lambda($content, $scope) {
  return function ($composer, $changed) {
    var $composer_0 = $composer;
    sourceInformation($composer_0, 'C60@2343L14:renderComposable.kt#gialxy');
    var tmp;
    if ($composer_0.i2s(!(($changed & 3) === 2), $changed & 1)) {
      if (isTraceInProgress()) {
        traceEventStart(-844806999, $changed, -1, 'org.jetbrains.compose.web.renderComposable.<anonymous> (renderComposable.kt:60)');
      }
      $content($scope, $composer_0, 0);
      var tmp_0;
      if (isTraceInProgress()) {
        traceEventEnd();
        tmp_0 = Unit_instance;
      }
      tmp = tmp_0;
    } else {
      $composer_0.u2r();
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
//region block: init
org_jetbrains_compose_web_internal_runtime_GlobalSnapshotManager$stable = 0;
org_jetbrains_compose_web_internal_runtime_JsMicrotasksDispatcher$stable = 8;
//endregion
//region block: exports
export {
  DomApplier as DomApplier8pkjetou0yhe,
  DomNodeWrapper as DomNodeWrapper2bvqas8nlzljh,
  renderComposable as renderComposable1ayzyj8vnzzkv,
};
//endregion

//# sourceMappingURL=html-internal-html-core-runtime.mjs.map
