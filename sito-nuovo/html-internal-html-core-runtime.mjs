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
  this.r4s_1 = node;
}
protoOf(DomNodeWrapper).h44 = function () {
  return this.r4s_1;
};
protoOf(DomNodeWrapper).s4s = function (index, nodeWrapper) {
  var length = this.h44().childNodes.length;
  if (index < length) {
    var tmp = this.h44();
    var tmp_0 = nodeWrapper.h44();
    // Inline function 'org.w3c.dom.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.h44().childNodes[index];
    tmp.insertBefore(tmp_0, ensureNotNull(tmp$ret$0));
  } else {
    this.h44().appendChild(nodeWrapper.h44());
  }
};
protoOf(DomNodeWrapper).i2q = function (index, count) {
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < count)
    do {
      var index_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = this.h44();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = this.h44().childNodes[index];
      tmp.removeChild(ensureNotNull(tmp$ret$2));
    }
     while (inductionVariable < count);
};
protoOf(DomNodeWrapper).j2q = function (from, to, count) {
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
      var tmp = this.h44();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = this.h44().childNodes[fromIndex];
      var child = tmp.removeChild(ensureNotNull(tmp$ret$0));
      var tmp_0 = this.h44();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = this.h44().childNodes[toIndex];
      tmp_0.insertBefore(child, ensureNotNull(tmp$ret$2));
    }
     while (inductionVariable < count);
};
function DomApplier(root) {
  AbstractApplier.call(this, root);
}
protoOf(DomApplier).w4s = function (index, instance) {
};
protoOf(DomApplier).g2q = function (index, instance) {
  return this.w4s(index, instance instanceof DomNodeWrapper ? instance : THROW_CCE());
};
protoOf(DomApplier).x4s = function (index, instance) {
  this.b2q().s4s(index, instance);
};
protoOf(DomApplier).h2q = function (index, instance) {
  return this.x4s(index, instance instanceof DomNodeWrapper ? instance : THROW_CCE());
};
protoOf(DomApplier).i2q = function (index, count) {
  this.b2q().i2q(index, count);
};
protoOf(DomApplier).j2q = function (from, to, count) {
  this.b2q().j2q(from, to, count);
};
var org_jetbrains_compose_web_internal_runtime_GlobalSnapshotManager$stable;
function synchronize($this) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = $this.d4t_1.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    element();
  }
  $this.d4t_1.b2();
  $this.e4t_1 = false;
}
function schedule($this, block) {
  $this.d4t_1.h(block);
  if (!$this.e4t_1) {
    $this.e4t_1 = true;
    launch($this.b4t_1, VOID, VOID, GlobalSnapshotManager$schedule$slambda_0(null));
  }
}
function GlobalSnapshotManager$globalWriteObserver$lambda(it) {
  if (!GlobalSnapshotManager_getInstance().z4s_1) {
    GlobalSnapshotManager_getInstance().z4s_1 = true;
    var tmp = GlobalSnapshotManager_getInstance();
    schedule(tmp, GlobalSnapshotManager$globalWriteObserver$lambda$lambda);
  }
  return Unit_instance;
}
function GlobalSnapshotManager$globalWriteObserver$lambda$lambda() {
  GlobalSnapshotManager_getInstance().z4s_1 = false;
  Companion_instance.a3n();
  return Unit_instance;
}
function GlobalSnapshotManager$schedule$slambda(resultContinuation) {
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(GlobalSnapshotManager$schedule$slambda).r3n = function ($this$launch, $completion) {
  var tmp = this.s3n($this$launch, $completion);
  tmp.k8_1 = Unit_instance;
  tmp.l8_1 = null;
  return tmp.q8();
};
protoOf(GlobalSnapshotManager$schedule$slambda).d9 = function (p1, $completion) {
  return this.r3n((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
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
protoOf(GlobalSnapshotManager$schedule$slambda).s3n = function ($this$launch, completion) {
  var i = new GlobalSnapshotManager$schedule$slambda(completion);
  i.n4t_1 = $this$launch;
  return i;
};
function GlobalSnapshotManager$schedule$slambda_0(resultContinuation) {
  var i = new GlobalSnapshotManager$schedule$slambda(resultContinuation);
  return constructCallableReference(function ($this$launch, $completion) {
    return i.r3n($this$launch, $completion);
  }, 1);
}
function GlobalSnapshotManager() {
  GlobalSnapshotManager_instance = this;
  this.y4s_1 = false;
  this.z4s_1 = false;
  this.a4t_1 = null;
  this.b4t_1 = CoroutineScope_0((new JsMicrotasksDispatcher()).eg(SupervisorJob()));
  var tmp = this;
  tmp.c4t_1 = GlobalSnapshotManager$globalWriteObserver$lambda;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_0.d4t_1 = ArrayList_init_$Create$();
  this.e4t_1 = false;
}
protoOf(GlobalSnapshotManager).o4t = function () {
  if (!this.y4s_1) {
    this.y4s_1 = true;
    this.a4t_1 = Companion_instance.x4e(this.c4t_1);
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
    $block.u2i();
    return Unit_instance;
  };
}
function JsMicrotasksDispatcher() {
  CoroutineDispatcher.call(this);
}
protoOf(JsMicrotasksDispatcher).q2j = function (context, block) {
  var tmp = Promise.resolve(Unit_instance);
  tmp.then(JsMicrotasksDispatcher$dispatch$lambda(block));
};
function renderComposable(rootElementId, content) {
  return renderComposable_0(ensureNotNull(document.getElementById(rootElementId)), VOID, content);
}
function renderComposable_0(root, monotonicFrameClock, content) {
  monotonicFrameClock = monotonicFrameClock === VOID ? get_DefaultMonotonicFrameClock() : monotonicFrameClock;
  GlobalSnapshotManager_getInstance().o4t();
  var context = monotonicFrameClock.eg(new JsMicrotasksDispatcher());
  var recomposer = new Recomposer(context);
  var tmp = CoroutineScope_0(context);
  var tmp_0 = CoroutineStart_UNDISPATCHED_getInstance();
  launch(tmp, VOID, tmp_0, renderComposable$slambda_0(recomposer, null));
  var composition = ControlledComposition(new DomApplier(new DomNodeWrapper(root)), recomposer);
  var scope = new renderComposable$scope$1(root);
  composition.k30(ComposableLambda$invoke$ref(composableLambdaInstance(-844806999, true, renderComposable$lambda(content, scope))));
  return composition;
}
function renderComposable$slambda($recomposer, resultContinuation) {
  this.y4t_1 = $recomposer;
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(renderComposable$slambda).r3n = function ($this$launch, $completion) {
  var tmp = this.s3n($this$launch, $completion);
  tmp.k8_1 = Unit_instance;
  tmp.l8_1 = null;
  return tmp.q8();
};
protoOf(renderComposable$slambda).d9 = function (p1, $completion) {
  return this.r3n((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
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
          suspendResult = this.y4t_1.o3q(this);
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
protoOf(renderComposable$slambda).s3n = function ($this$launch, completion) {
  var i = new renderComposable$slambda(this.y4t_1, completion);
  i.z4t_1 = $this$launch;
  return i;
};
function renderComposable$slambda_0($recomposer, resultContinuation) {
  var i = new renderComposable$slambda($recomposer, resultContinuation);
  return constructCallableReference(function ($this$launch, $completion) {
    return i.r3n($this$launch, $completion);
  }, 1);
}
function renderComposable$scope$1($root) {
  this.a4u_1 = $root;
}
function ComposableLambda$invoke$ref(p0) {
  return constructCallableReference(function (p0_0, p1) {
    p0.d4e(p0_0, p1);
    return Unit_instance;
  }, 2, 0, 57, VOID, [p0]);
}
function renderComposable$lambda($content, $scope) {
  return function ($composer, $changed) {
    var $composer_0 = $composer;
    sourceInformation($composer_0, 'C60@2343L14:renderComposable.kt#gialxy');
    var tmp;
    if ($composer_0.d2t(!(($changed & 3) === 2), $changed & 1)) {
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
      $composer_0.p2s();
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
