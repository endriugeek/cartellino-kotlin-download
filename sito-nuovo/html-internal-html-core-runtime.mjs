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
  this.p69_1 = node;
}
protoOf(DomNodeWrapper).v4e = function () {
  return this.p69_1;
};
protoOf(DomNodeWrapper).q69 = function (index, nodeWrapper) {
  var length = this.v4e().childNodes.length;
  if (index < length) {
    var tmp = this.v4e();
    var tmp_0 = nodeWrapper.v4e();
    // Inline function 'org.w3c.dom.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.v4e().childNodes[index];
    tmp.insertBefore(tmp_0, ensureNotNull(tmp$ret$0));
  } else {
    this.v4e().appendChild(nodeWrapper.v4e());
  }
};
protoOf(DomNodeWrapper).p30 = function (index, count) {
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < count)
    do {
      var index_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = this.v4e();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = this.v4e().childNodes[index];
      tmp.removeChild(ensureNotNull(tmp$ret$2));
    }
     while (inductionVariable < count);
};
protoOf(DomNodeWrapper).q30 = function (from, to, count) {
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
      var tmp = this.v4e();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = this.v4e().childNodes[fromIndex];
      var child = tmp.removeChild(ensureNotNull(tmp$ret$0));
      var tmp_0 = this.v4e();
      // Inline function 'org.w3c.dom.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = this.v4e().childNodes[toIndex];
      tmp_0.insertBefore(child, ensureNotNull(tmp$ret$2));
    }
     while (inductionVariable < count);
};
function DomApplier(root) {
  AbstractApplier.call(this, root);
}
protoOf(DomApplier).u69 = function (index, instance) {
};
protoOf(DomApplier).n30 = function (index, instance) {
  return this.u69(index, instance instanceof DomNodeWrapper ? instance : THROW_CCE());
};
protoOf(DomApplier).v69 = function (index, instance) {
  this.i30().q69(index, instance);
};
protoOf(DomApplier).o30 = function (index, instance) {
  return this.v69(index, instance instanceof DomNodeWrapper ? instance : THROW_CCE());
};
protoOf(DomApplier).p30 = function (index, count) {
  this.i30().p30(index, count);
};
protoOf(DomApplier).q30 = function (from, to, count) {
  this.i30().q30(from, to, count);
};
var org_jetbrains_compose_web_internal_runtime_GlobalSnapshotManager$stable;
function synchronize($this) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = $this.b6a_1.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    element();
  }
  $this.b6a_1.c2();
  $this.c6a_1 = false;
}
function schedule($this, block) {
  $this.b6a_1.h(block);
  if (!$this.c6a_1) {
    $this.c6a_1 = true;
    launch($this.z69_1, VOID, VOID, GlobalSnapshotManager$schedule$slambda_0(null));
  }
}
function GlobalSnapshotManager$globalWriteObserver$lambda(it) {
  if (!GlobalSnapshotManager_getInstance().x69_1) {
    GlobalSnapshotManager_getInstance().x69_1 = true;
    var tmp = GlobalSnapshotManager_getInstance();
    schedule(tmp, GlobalSnapshotManager$globalWriteObserver$lambda$lambda);
  }
  return Unit_instance;
}
function GlobalSnapshotManager$globalWriteObserver$lambda$lambda() {
  GlobalSnapshotManager_getInstance().x69_1 = false;
  Companion_instance.g3x();
  return Unit_instance;
}
function GlobalSnapshotManager$schedule$slambda(resultContinuation) {
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(GlobalSnapshotManager$schedule$slambda).x3x = function ($this$launch, $completion) {
  var tmp = this.y3x($this$launch, $completion);
  tmp.p8_1 = Unit_instance;
  tmp.q8_1 = null;
  return tmp.v8();
};
protoOf(GlobalSnapshotManager$schedule$slambda).i9 = function (p1, $completion) {
  return this.x3x((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
};
protoOf(GlobalSnapshotManager$schedule$slambda).v8 = function () {
  var suspendResult = this.p8_1;
  $sm: do
    try {
      var tmp = this.n8_1;
      if (tmp === 0) {
        this.o8_1 = 1;
        synchronize(GlobalSnapshotManager_getInstance());
        return Unit_instance;
      } else if (tmp === 1) {
        throw this.q8_1;
      }
    } catch ($p) {
      var e = $p;
      throw e;
    }
   while (true);
};
protoOf(GlobalSnapshotManager$schedule$slambda).y3x = function ($this$launch, completion) {
  var i = new GlobalSnapshotManager$schedule$slambda(completion);
  i.l6a_1 = $this$launch;
  return i;
};
function GlobalSnapshotManager$schedule$slambda_0(resultContinuation) {
  var i = new GlobalSnapshotManager$schedule$slambda(resultContinuation);
  return constructCallableReference(function ($this$launch, $completion) {
    return i.x3x($this$launch, $completion);
  }, 1);
}
function GlobalSnapshotManager() {
  GlobalSnapshotManager_instance = this;
  this.w69_1 = false;
  this.x69_1 = false;
  this.y69_1 = null;
  this.z69_1 = CoroutineScope_0((new JsMicrotasksDispatcher()).jg(SupervisorJob()));
  var tmp = this;
  tmp.a6a_1 = GlobalSnapshotManager$globalWriteObserver$lambda;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_0.b6a_1 = ArrayList_init_$Create$();
  this.c6a_1 = false;
}
protoOf(GlobalSnapshotManager).m6a = function () {
  if (!this.w69_1) {
    this.w69_1 = true;
    this.y69_1 = Companion_instance.l4r(this.a6a_1);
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
    $block.w2q();
    return Unit_instance;
  };
}
function JsMicrotasksDispatcher() {
  CoroutineDispatcher.call(this);
}
protoOf(JsMicrotasksDispatcher).g2r = function (context, block) {
  var tmp = Promise.resolve(Unit_instance);
  tmp.then(JsMicrotasksDispatcher$dispatch$lambda(block));
};
function renderComposable(rootElementId, content) {
  return renderComposable_0(ensureNotNull(document.getElementById(rootElementId)), VOID, content);
}
function renderComposable_0(root, monotonicFrameClock, content) {
  monotonicFrameClock = monotonicFrameClock === VOID ? get_DefaultMonotonicFrameClock() : monotonicFrameClock;
  GlobalSnapshotManager_getInstance().m6a();
  var context = monotonicFrameClock.jg(new JsMicrotasksDispatcher());
  var recomposer = new Recomposer(context);
  var tmp = CoroutineScope_0(context);
  var tmp_0 = CoroutineStart_UNDISPATCHED_getInstance();
  launch(tmp, VOID, tmp_0, renderComposable$slambda_0(recomposer, null));
  var composition = ControlledComposition(new DomApplier(new DomNodeWrapper(root)), recomposer);
  var scope = new renderComposable$scope$1(root);
  composition.q3a(ComposableLambda$invoke$ref(composableLambdaInstance(-844806999, true, renderComposable$lambda(content, scope))));
  return composition;
}
function renderComposable$slambda($recomposer, resultContinuation) {
  this.w6a_1 = $recomposer;
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(renderComposable$slambda).x3x = function ($this$launch, $completion) {
  var tmp = this.y3x($this$launch, $completion);
  tmp.p8_1 = Unit_instance;
  tmp.q8_1 = null;
  return tmp.v8();
};
protoOf(renderComposable$slambda).i9 = function (p1, $completion) {
  return this.x3x((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
};
protoOf(renderComposable$slambda).v8 = function () {
  var suspendResult = this.p8_1;
  $sm: do
    try {
      var tmp = this.n8_1;
      switch (tmp) {
        case 0:
          this.o8_1 = 2;
          this.n8_1 = 1;
          suspendResult = this.w6a_1.u40(this);
          if (suspendResult === get_COROUTINE_SUSPENDED()) {
            return suspendResult;
          }

          continue $sm;
        case 1:
          return Unit_instance;
        case 2:
          throw this.q8_1;
      }
    } catch ($p) {
      var e = $p;
      if (this.o8_1 === 2) {
        throw e;
      } else {
        this.n8_1 = this.o8_1;
        this.q8_1 = e;
      }
    }
   while (true);
};
protoOf(renderComposable$slambda).y3x = function ($this$launch, completion) {
  var i = new renderComposable$slambda(this.w6a_1, completion);
  i.x6a_1 = $this$launch;
  return i;
};
function renderComposable$slambda_0($recomposer, resultContinuation) {
  var i = new renderComposable$slambda($recomposer, resultContinuation);
  return constructCallableReference(function ($this$launch, $completion) {
    return i.x3x($this$launch, $completion);
  }, 1);
}
function renderComposable$scope$1($root) {
  this.y6a_1 = $root;
}
function ComposableLambda$invoke$ref(p0) {
  return constructCallableReference(function (p0_0, p1) {
    p0.r4q(p0_0, p1);
    return Unit_instance;
  }, 2, 0, 59, VOID, [p0]);
}
function renderComposable$lambda($content, $scope) {
  return function ($composer, $changed) {
    var $composer_0 = $composer;
    sourceInformation($composer_0, 'C60@2343L14:renderComposable.kt#gialxy');
    var tmp;
    if ($composer_0.k33(!(($changed & 3) === 2), $changed & 1)) {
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
      $composer_0.w32();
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
