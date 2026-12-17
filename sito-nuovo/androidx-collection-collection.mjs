import {
  VOID3gxj6tk5isa35 as VOID,
  Unit_instance3kz1zqli6gr1r as Unit_instance,
  protoOf180f3jzyo7rfj as protoOf,
  arrayCopytctsywo3h7gj as arrayCopy,
  copyOfgossjg6lh6js as copyOf,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  StringBuilder_init_$Create$b2348mky3co as StringBuilder_init_$Create$,
  getNumberHashCode2l4nbdcihl25f as getNumberHashCode,
  until1jbpn0z3f8lbg as until,
  longArray288a0fctlmjmj as longArray,
  Long2qws0ah9gnpki as Long,
  fillzcylmep0vxyi as fill,
  shiftLeft1ck77p6vapyra as shiftLeft,
  invert3i8k5n0dd6oib as invert,
  bitwiseAnd2g7wmsfd45l12 as bitwiseAnd,
  bitwiseOr1ita6dahwp8zb as bitwiseOr,
  shiftRightUnsigned1kzopyqvwpisb as shiftRightUnsigned,
  fromInt1lka3ktyu79a4 as fromInt,
  negate12tprdg5pyd5t as negate,
  shiftRight2cr6y79ufiihy as shiftRight,
  multiply18i3gv3wlmcjg as multiply,
  bitwiseXor10gmbxn4rolze as bitwiseXor,
  subtract16cg4lfi29fq9 as subtract,
  equalsLong28bsrfhwvd686 as equalsLong,
  countTrailingZeroBits1k55x07cygoff as countTrailingZeroBits,
  _ULong___init__impl__c78o9k1vasxel72m2l4 as _ULong___init__impl__c78o9k,
  _ULong___get_data__impl__fggpzbbo8lz7f8fnfy as _ULong___get_data__impl__fggpzb,
  ulongCompare29yg6v52hxi4l as ulongCompare,
  add85si75olwt6n as add,
  get_lastIndex1y2f6o9u8hnf7 as get_lastIndex,
  compare2uud5j30pw5xc as compare,
  _Char___init__impl__6a9atxrzocepzq3zgi as _Char___init__impl__6a9atx,
  copyOf3rutauicler23 as copyOf_0,
  hashCodeq5arwsb9dgti as hashCode,
  equals2au1ep9vhcato as equals,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  KtMutableList1beimitadwkna as KtMutableList,
  checkIndexOverflow3frtmheghr0th as checkIndexOverflow,
  fill3hcjvebk42tyx as fill_0,
  toString30pk9tzaqopn as toString,
  longArrayOf1jqne2a8v34i5 as longArrayOf,
  IndexOutOfBoundsException_init_$Create$k95f9vzk11af as IndexOutOfBoundsException_init_$Create$,
  IllegalArgumentException_init_$Create$1gox8sdqs91jy as IllegalArgumentException_init_$Create$,
  NoSuchElementException_init_$Create$2uedmacu7g3r8 as NoSuchElementException_init_$Create$,
  HashMap_init_$Create$m2z141lj3xfu as HashMap_init_$Create$,
  objectCreate1ve4bgxiu4x98 as objectCreate,
  KtMap140uvy3s5zad8 as KtMap,
  isInterface3d6p8outrmvmk as isInterface,
  KtMutableMap1kqeifoi36kpz as KtMutableMap,
  joinToString1cxrrlmo0chqs as joinToString,
  HashSet_init_$Create$2izef1i1668r1 as HashSet_init_$Create$,
  addAll1k27qatfgp3k5 as addAll,
  KtSetjrjc7fhfd6b9 as KtSet,
  MutableIterablez3x4ksk1fmrm as MutableIterable,
  Collection1k04j3hzsbod0 as Collection,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
var clz32 = Math.clz32;
//endregion
//region block: pre-declaration
initMetadataForClass(DoubleList, 'DoubleList');
initMetadataForClass(MutableDoubleList, 'MutableDoubleList', MutableDoubleList, DoubleList);
initMetadataForClass(IntIntMap, 'IntIntMap');
initMetadataForClass(MutableIntIntMap, 'MutableIntIntMap', MutableIntIntMap, IntIntMap);
initMetadataForClass(IntList, 'IntList');
initMetadataForClass(MutableIntList, 'MutableIntList', MutableIntList, IntList);
initMetadataForClass(IntObjectMap, 'IntObjectMap');
initMetadataForClass(MutableIntObjectMap, 'MutableIntObjectMap', MutableIntObjectMap, IntObjectMap);
initMetadataForClass(IntSet, 'IntSet');
initMetadataForClass(MutableIntSet, 'MutableIntSet', MutableIntSet, IntSet);
initMetadataForClass(ObjectIntMap, 'ObjectIntMap');
initMetadataForClass(MutableObjectIntMap, 'MutableObjectIntMap', MutableObjectIntMap, ObjectIntMap);
initMetadataForClass(MutableObjectListIterator, 'MutableObjectListIterator');
initMetadataForClass(ObjectListMutableList, 'ObjectListMutableList', VOID, VOID, [KtMutableList]);
initMetadataForClass(SubList, 'SubList', VOID, VOID, [KtMutableList]);
initMetadataForClass(ObjectList, 'ObjectList');
initMetadataForClass(MutableObjectList, 'MutableObjectList', MutableObjectList, ObjectList);
initMetadataForClass(ScatterMap, 'ScatterMap');
initMetadataForClass(MutableScatterMap, 'MutableScatterMap', MutableScatterMap_init_$Create$, ScatterMap);
initMetadataForClass(MutableMapWrapper, 'MutableMapWrapper', VOID, VOID, [KtMutableMap]);
initMetadataForClass(ScatterSet, 'ScatterSet');
initMetadataForClass(MutableScatterSet, 'MutableScatterSet', MutableScatterSet_init_$Create$, ScatterSet);
initMetadataForClass(MutableSetWrapper, 'MutableSetWrapper', VOID, VOID, [KtSet, MutableIterable, Collection]);
//endregion
function MutableDoubleList(initialCapacity) {
  initialCapacity = initialCapacity === VOID ? 16 : initialCapacity;
  DoubleList.call(this, initialCapacity);
}
protoOf(MutableDoubleList).q2e = function (element) {
  this.z4(this.s2e_1 + 1 | 0);
  this.r2e_1[this.s2e_1] = element;
  this.s2e_1 = this.s2e_1 + 1 | 0;
  return true;
};
protoOf(MutableDoubleList).t2e = function (index, elements) {
  if (!(0 <= index ? index <= this.s2e_1 : false)) {
    throwIndexOutOfBoundsException('');
  }
  // Inline function 'kotlin.collections.isEmpty' call
  if (elements.length === 0)
    return false;
  this.z4(this.s2e_1 + elements.length | 0);
  var content = this.r2e_1;
  if (!(index === this.s2e_1)) {
    var tmp4 = index + elements.length | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.s2e_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = content;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, content, tmp4, index, endIndex);
  }
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex_0 = elements.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_0 = elements;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  arrayCopy(tmp_0, content, index, 0, endIndex_0);
  this.s2e_1 = this.s2e_1 + elements.length | 0;
  return true;
};
protoOf(MutableDoubleList).z4 = function (capacity) {
  var oldContent = this.r2e_1;
  if (oldContent.length < capacity) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = imul(oldContent.length, 3) / 2 | 0;
    var newSize = Math.max(capacity, b);
    this.r2e_1 = copyOf(oldContent, newSize);
  }
};
function DoubleList(initialCapacity) {
  var tmp = this;
  var tmp_0;
  if (initialCapacity === 0) {
    tmp_0 = get_EmptyDoubleArray();
  } else {
    tmp_0 = new Float64Array(initialCapacity);
  }
  tmp.r2e_1 = tmp_0;
  this.s2e_1 = 0;
}
protoOf(DoubleList).u2e = function (separator, prefix, postfix, limit, truncated) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$();
  this_0.g(prefix);
  // Inline function 'kotlin.run' call
  $l$block: {
    // Inline function 'androidx.collection.DoubleList.forEachIndexed' call
    var content = this.r2e_1;
    var inductionVariable = 0;
    var last = this.s2e_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = content[i];
        if (!(i === 0)) {
          this_0.g(separator);
        }
        if (i === limit) {
          this_0.g(truncated);
          break $l$block;
        }
        this_0.kb(element);
      }
       while (inductionVariable < last);
  }
  this_0.g(postfix);
  return this_0.toString();
};
protoOf(DoubleList).v2e = function (separator, prefix, postfix, limit, truncated, $super) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  return $super === VOID ? this.u2e(separator, prefix, postfix, limit, truncated) : $super.u2e.call(this, separator, prefix, postfix, limit, truncated);
};
protoOf(DoubleList).hashCode = function () {
  var hashCode = 0;
  // Inline function 'androidx.collection.DoubleList.forEach' call
  var content = this.r2e_1;
  var inductionVariable = 0;
  var last = this.s2e_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = content[i];
      hashCode = hashCode + imul(31, getNumberHashCode(element)) | 0;
    }
     while (inductionVariable < last);
  return hashCode;
};
protoOf(DoubleList).equals = function (other) {
  var tmp;
  if (!(other instanceof DoubleList)) {
    tmp = true;
  } else {
    tmp = !(other.s2e_1 === this.s2e_1);
  }
  if (tmp) {
    return false;
  }
  var content = this.r2e_1;
  var otherContent = other.r2e_1;
  // Inline function 'androidx.collection.DoubleList.indices' call
  var progression = until(0, this.s2e_1);
  var inductionVariable = progression.b1_1;
  var last = progression.c1_1;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!(content[i] === otherContent[i])) {
        return false;
      }
    }
     while (!(i === last));
  return true;
};
protoOf(DoubleList).toString = function () {
  return this.v2e(VOID, '[', ']');
};
function get_EmptyDoubleArray() {
  _init_properties_DoubleSet_kt__4b4k9t();
  return EmptyDoubleArray;
}
var EmptyDoubleArray;
var properties_initialized_DoubleSet_kt_kcrj8h;
function _init_properties_DoubleSet_kt__4b4k9t() {
  if (!properties_initialized_DoubleSet_kt_kcrj8h) {
    properties_initialized_DoubleSet_kt_kcrj8h = true;
    EmptyDoubleArray = new Float64Array(0);
  }
}
var EmptyIntIntMap;
function initializeStorage($this, initialCapacity) {
  var tmp;
  if (initialCapacity > 0) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = normalizeCapacity(initialCapacity);
    tmp = Math.max(7, b);
  } else {
    tmp = 0;
  }
  var newCapacity = tmp;
  $this.z2e_1 = newCapacity;
  initializeMetadata($this, newCapacity);
  $this.x2e_1 = new Int32Array(newCapacity);
  $this.y2e_1 = new Int32Array(newCapacity);
}
function initializeMetadata($this, capacity) {
  var tmp = $this;
  var tmp_0;
  if (capacity === 0) {
    tmp_0 = get_EmptyGroup();
  } else {
    var size = ((((capacity + 1 | 0) + 7 | 0) + 7 | 0) & -8) >> 3;
    // Inline function 'kotlin.apply' call
    var this_0 = longArray(size);
    fill(this_0, new Long(-2139062144, -2139062144));
    tmp_0 = this_0;
  }
  tmp.w2e_1 = tmp_0;
  var tmp0 = $this.w2e_1;
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(255, 0);
  var i = capacity >> 3;
  var b = (capacity & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  initializeGrowth($this);
}
function initializeGrowth($this) {
  $this.g2f_1 = loadedCapacity($this.h2f()) - $this.a2f_1 | 0;
}
function findInsertIndex($this, key) {
  // Inline function 'androidx.collection.hash' call
  var hash = imul(key, -862048943);
  var hash_0 = hash ^ hash << 16;
  // Inline function 'androidx.collection.h1' call
  var hash1 = hash_0 >>> 7 | 0;
  // Inline function 'androidx.collection.h2' call
  var hash2 = hash_0 & 127;
  var probeMask = $this.z2e_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  $l$loop_0: while (true) {
    var tmp0 = $this.w2e_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.match' call
    // Inline function 'kotlin.Long.times' call
    var this_0 = new Long(16843009, 16843009);
    var tmp$ret$5 = multiply(this_0, fromInt(hash2));
    var x = bitwiseXor(g, tmp$ret$5);
    var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
    $l$loop: while (true) {
      // Inline function 'androidx.collection.hasNext' call
      var this_1 = m;
      if (!!equalsLong(this_1, new Long(0, 0))) {
        break $l$loop;
      }
      var tmp = probeOffset;
      // Inline function 'androidx.collection.get' call
      // Inline function 'androidx.collection.lowestBitSet' call
      var this_2 = m;
      var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
      if ($this.x2e_1[index] === key) {
        return index;
      }
      // Inline function 'androidx.collection.next' call
      var this_3 = m;
      m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
    }
    // Inline function 'androidx.collection.maskEmpty' call
    var tmp$ret$10 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
    if (!equalsLong(tmp$ret$10, new Long(0, 0))) {
      break $l$loop_0;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
  var index_0 = findFirstAvailableSlot($this, hash1);
  var tmp_0;
  if ($this.g2f_1 === 0) {
    var tmp0_0 = $this.w2e_1;
    // Inline function 'androidx.collection.isDeleted' call
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset_0 = index_0;
    var tmp$ret$12 = bitwiseAnd(shiftRight(tmp0_0[offset_0 >> 3], (offset_0 & 7) << 3), new Long(255, 0));
    tmp_0 = !equalsLong(tmp$ret$12, new Long(254, 0));
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    $this.i2f();
    index_0 = findFirstAvailableSlot($this, hash1);
  }
  $this.a2f_1 = $this.a2f_1 + 1 | 0;
  var tmp_1 = $this;
  var tmp_2 = $this.g2f_1;
  var tmp_3;
  var tmp0_1 = $this.w2e_1;
  // Inline function 'androidx.collection.isEmpty' call
  // Inline function 'androidx.collection.readRawMetadata' call
  var offset_1 = index_0;
  var tmp$ret$14 = bitwiseAnd(shiftRight(tmp0_1[offset_1 >> 3], (offset_1 & 7) << 3), new Long(255, 0));
  if (equalsLong(tmp$ret$14, new Long(128, 0))) {
    tmp_3 = 1;
  } else {
    tmp_3 = 0;
  }
  tmp_1.g2f_1 = tmp_2 - tmp_3 | 0;
  var tmp0_2 = $this.w2e_1;
  var tmp2 = $this.z2e_1;
  var tmp4 = index_0;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = fromInt(hash2);
  var i_0 = tmp4 >> 3;
  var b_0 = (tmp4 & 7) << 3;
  tmp0_2[i_0] = bitwiseOr(bitwiseAnd(tmp0_2[i_0], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value, b_0));
  var cloneIndex = ((tmp4 - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0_2[cloneIndex >> 3] = tmp0_2[tmp4 >> 3];
  return ~index_0;
}
function findFirstAvailableSlot($this, hash1) {
  var probeMask = $this.z2e_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  while (true) {
    var tmp0 = $this.w2e_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.maskEmptyOrDeleted' call
    var m = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 7)), new Long(-2139062144, -2139062144));
    if (!equalsLong(m, new Long(0, 0))) {
      var tmp = probeOffset;
      // Inline function 'androidx.collection.lowestBitSet' call
      return (tmp + (countTrailingZeroBits(m) >> 3) | 0) & probeMask;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
}
function MutableIntIntMap(initialCapacity) {
  initialCapacity = initialCapacity === VOID ? 6 : initialCapacity;
  IntIntMap.call(this);
  this.g2f_1 = 0;
  // Inline function 'androidx.collection.internal.requirePrecondition' call
  if (!(initialCapacity >= 0)) {
    var tmp$ret$1 = 'Capacity must be a positive value.';
    throwIllegalArgumentException(tmp$ret$1);
  }
  initializeStorage(this, unloadedCapacity(initialCapacity));
}
protoOf(MutableIntIntMap).j2f = function (key, value) {
  var index = findInsertIndex(this, key);
  if (index < 0)
    index = ~index;
  this.x2e_1[index] = key;
  this.y2e_1[index] = value;
};
protoOf(MutableIntIntMap).k2f = function (key) {
  var index = this.l2f(key);
  if (index >= 0) {
    this.m2f(index);
  }
};
protoOf(MutableIntIntMap).m2f = function (index) {
  this.a2f_1 = this.a2f_1 - 1 | 0;
  var tmp0 = this.w2e_1;
  var tmp2 = this.z2e_1;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(254, 0);
  var i = index >> 3;
  var b = (index & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  var cloneIndex = ((index - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0[cloneIndex >> 3] = tmp0[index >> 3];
};
protoOf(MutableIntIntMap).i2f = function () {
  var tmp;
  if (this.z2e_1 > 8) {
    // Inline function 'kotlin.toULong' call
    var this_0 = this.a2f_1;
    var tmp0 = _ULong___init__impl__c78o9k(fromInt(this_0));
    // Inline function 'kotlin.ULong.times' call
    var other = _ULong___init__impl__c78o9k(new Long(32, 0));
    var tmp0_0 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0), _ULong___get_data__impl__fggpzb(other)));
    // Inline function 'kotlin.toULong' call
    var this_1 = this.z2e_1;
    var tmp0_1 = _ULong___init__impl__c78o9k(fromInt(this_1));
    // Inline function 'kotlin.ULong.times' call
    var other_0 = _ULong___init__impl__c78o9k(new Long(25, 0));
    // Inline function 'kotlin.ULong.compareTo' call
    var other_1 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0_1), _ULong___get_data__impl__fggpzb(other_0)));
    tmp = ulongCompare(_ULong___get_data__impl__fggpzb(tmp0_0), _ULong___get_data__impl__fggpzb(other_1)) <= 0;
  } else {
    tmp = false;
  }
  if (tmp) {
    this.o2f();
  } else {
    this.n2f(nextCapacity(this.z2e_1));
  }
};
protoOf(MutableIntIntMap).o2f = function () {
  var metadata = this.w2e_1;
  var capacity = this.z2e_1;
  var keys = this.x2e_1;
  var values = this.y2e_1;
  // Inline function 'androidx.collection.convertMetadataForCleanup' call
  var end = (capacity + 7 | 0) >> 3;
  var inductionVariable = 0;
  if (inductionVariable < end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var maskedGroup = bitwiseAnd(metadata[i], new Long(-2139062144, -2139062144));
      metadata[i] = bitwiseAnd(add(invert(maskedGroup), shiftRightUnsigned(maskedGroup, 7)), new Long(-16843010, -16843010));
    }
     while (inductionVariable < end);
  var lastIndex = get_lastIndex(metadata);
  metadata[lastIndex - 1 | 0] = bitwiseOr(new Long(0, -16777216), bitwiseAnd(metadata[lastIndex - 1 | 0], new Long(-1, 16777215)));
  metadata[lastIndex] = metadata[0];
  var index = 0;
  $l$loop_1: while (!(index === capacity)) {
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset = index;
    var m = bitwiseAnd(shiftRight(metadata[offset >> 3], (offset & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    if (!equalsLong(m, new Long(254, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.hash' call
    var k = keys[index];
    var hash = imul(k, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h1' call
    var hash1 = hash_0 >>> 7 | 0;
    var targetIndex = findFirstAvailableSlot(this, hash1);
    var probeOffset = hash1 & capacity;
    var newProbeIndex = ((targetIndex - probeOffset | 0) & capacity) / 8 | 0;
    var oldProbeIndex = ((index - probeOffset | 0) & capacity) / 8 | 0;
    if (newProbeIndex === oldProbeIndex) {
      // Inline function 'androidx.collection.h2' call
      var hash2 = hash_0 & 127;
      var tmp2 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value = fromInt(hash2);
      var i_0 = tmp2 >> 3;
      var b = (tmp2 & 7) << 3;
      metadata[i_0] = bitwiseOr(bitwiseAnd(metadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
      metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.readRawMetadata' call
    m = bitwiseAnd(shiftRight(metadata[targetIndex >> 3], (targetIndex & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      // Inline function 'androidx.collection.h2' call
      var hash2_0 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_0 = fromInt(hash2_0);
      var i_1 = targetIndex >> 3;
      var b_0 = (targetIndex & 7) << 3;
      metadata[i_1] = bitwiseOr(bitwiseAnd(metadata[i_1], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value_0, b_0));
      var tmp2_0 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_1 = new Long(128, 0);
      var i_2 = tmp2_0 >> 3;
      var b_1 = (tmp2_0 & 7) << 3;
      metadata[i_2] = bitwiseOr(bitwiseAnd(metadata[i_2], invert(shiftLeft(new Long(255, 0), b_1))), shiftLeft(value_1, b_1));
      keys[targetIndex] = keys[index];
      keys[index] = 0;
      values[targetIndex] = values[index];
      values[index] = 0;
    } else {
      // Inline function 'androidx.collection.h2' call
      var hash2_1 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_2 = fromInt(hash2_1);
      var i_3 = targetIndex >> 3;
      var b_2 = (targetIndex & 7) << 3;
      metadata[i_3] = bitwiseOr(bitwiseAnd(metadata[i_3], invert(shiftLeft(new Long(255, 0), b_2))), shiftLeft(value_2, b_2));
      var oldKey = keys[targetIndex];
      keys[targetIndex] = keys[index];
      keys[index] = oldKey;
      var oldValue = values[targetIndex];
      values[targetIndex] = values[index];
      values[index] = oldValue;
      index = index - 1 | 0;
    }
    metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
    index = index + 1 | 0;
  }
  initializeGrowth(this);
};
protoOf(MutableIntIntMap).n2f = function (newCapacity) {
  var previousMetadata = this.w2e_1;
  var previousKeys = this.x2e_1;
  var previousValues = this.y2e_1;
  var previousCapacity = this.z2e_1;
  initializeStorage(this, newCapacity);
  var newMetadata = this.w2e_1;
  var newKeys = this.x2e_1;
  var newValues = this.y2e_1;
  var capacity = this.z2e_1;
  var inductionVariable = 0;
  if (inductionVariable < previousCapacity)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'androidx.collection.isFull' call
      // Inline function 'androidx.collection.readRawMetadata' call
      var tmp$ret$1 = bitwiseAnd(shiftRight(previousMetadata[i >> 3], (i & 7) << 3), new Long(255, 0));
      if (compare(tmp$ret$1, new Long(128, 0)) < 0) {
        var previousKey = previousKeys[i];
        // Inline function 'androidx.collection.hash' call
        var hash = imul(previousKey, -862048943);
        var hash_0 = hash ^ hash << 16;
        // Inline function 'androidx.collection.h1' call
        var tmp$ret$3 = hash_0 >>> 7 | 0;
        var index = findFirstAvailableSlot(this, tmp$ret$3);
        // Inline function 'androidx.collection.h2' call
        var tmp$ret$4 = hash_0 & 127;
        // Inline function 'androidx.collection.writeMetadata' call
        // Inline function 'androidx.collection.writeRawMetadata' call
        var value = fromInt(tmp$ret$4);
        var i_0 = index >> 3;
        var b = (index & 7) << 3;
        newMetadata[i_0] = bitwiseOr(bitwiseAnd(newMetadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
        var cloneIndex = ((index - 7 | 0) & capacity) + (7 & capacity) | 0;
        newMetadata[cloneIndex >> 3] = newMetadata[index >> 3];
        newKeys[index] = previousKey;
        newValues[index] = previousValues[i];
      }
    }
     while (inductionVariable < previousCapacity);
};
function mutableIntIntMapOf() {
  _init_properties_IntIntMap_kt__7n90ay();
  return new MutableIntIntMap();
}
function IntIntMap() {
  this.w2e_1 = get_EmptyGroup();
  this.x2e_1 = get_EmptyIntArray();
  this.y2e_1 = get_EmptyIntArray();
  this.z2e_1 = 0;
  this.a2f_1 = 0;
}
protoOf(IntIntMap).h2f = function () {
  return this.z2e_1;
};
protoOf(IntIntMap).l = function () {
  return this.a2f_1;
};
protoOf(IntIntMap).r = function () {
  return this.a2f_1 === 0;
};
protoOf(IntIntMap).p2f = function () {
  return !(this.a2f_1 === 0);
};
protoOf(IntIntMap).m = function (key) {
  var index = this.l2f(key);
  if (index < 0) {
    throwNoSuchElementException('Cannot find value for key ' + key);
  }
  return this.y2e_1[index];
};
protoOf(IntIntMap).q2f = function (key, defaultValue) {
  var index = this.l2f(key);
  if (index >= 0) {
    return this.y2e_1[index];
  }
  return defaultValue;
};
protoOf(IntIntMap).r2f = function (key) {
  return this.l2f(key) >= 0;
};
protoOf(IntIntMap).hashCode = function () {
  var hash = 0;
  // Inline function 'androidx.collection.IntIntMap.forEach' call
  var k = this.x2e_1;
  var v = this.y2e_1;
  $l$block: {
    // Inline function 'androidx.collection.IntIntMap.forEachIndexed' call
    var m = this.w2e_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                hash = hash + (k[index] ^ v[index]) | 0;
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return hash;
};
protoOf(IntIntMap).equals = function (other) {
  if (other === this) {
    return true;
  }
  if (!(other instanceof IntIntMap)) {
    return false;
  }
  if (!(other.l() === this.l())) {
    return false;
  }
  // Inline function 'androidx.collection.IntIntMap.forEach' call
  var k = this.x2e_1;
  var v = this.y2e_1;
  $l$block: {
    // Inline function 'androidx.collection.IntIntMap.forEachIndexed' call
    var m = this.w2e_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                var tmp0 = k[index];
                var value_0 = v[index];
                var index_0 = other.l2f(tmp0);
                if (index_0 < 0 || !(value_0 === other.y2e_1[index_0])) {
                  return false;
                }
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return true;
};
protoOf(IntIntMap).toString = function () {
  if (this.r()) {
    return '{}';
  }
  var s = StringBuilder_init_$Create$().v7(_Char___init__impl__6a9atx(123));
  var i = 0;
  // Inline function 'androidx.collection.IntIntMap.forEach' call
  var k = this.x2e_1;
  var v = this.y2e_1;
  $l$block: {
    // Inline function 'androidx.collection.IntIntMap.forEachIndexed' call
    var m = this.w2e_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i_0];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i_0 - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i_0 << 3) + j | 0;
                var tmp0 = k[index];
                var value_0 = v[index];
                s.ib(tmp0);
                s.u7('=');
                s.ib(value_0);
                i = i + 1 | 0;
                if (i < this.a2f_1) {
                  s.v7(_Char___init__impl__6a9atx(44)).v7(_Char___init__impl__6a9atx(32));
                }
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i_0 === lastIndex));
  }
  return s.v7(_Char___init__impl__6a9atx(125)).toString();
};
protoOf(IntIntMap).l2f = function (key) {
  // Inline function 'androidx.collection.hash' call
  var hash = imul(key, -862048943);
  var hash_0 = hash ^ hash << 16;
  // Inline function 'androidx.collection.h2' call
  var hash2 = hash_0 & 127;
  var probeMask = this.z2e_1;
  // Inline function 'androidx.collection.h1' call
  var probeOffset = (hash_0 >>> 7 | 0) & probeMask;
  var probeIndex = 0;
  $l$loop_0: while (true) {
    var tmp0 = this.w2e_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.match' call
    // Inline function 'kotlin.Long.times' call
    var this_0 = new Long(16843009, 16843009);
    var tmp$ret$5 = multiply(this_0, fromInt(hash2));
    var x = bitwiseXor(g, tmp$ret$5);
    var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
    $l$loop: while (true) {
      // Inline function 'androidx.collection.hasNext' call
      var this_1 = m;
      if (!!equalsLong(this_1, new Long(0, 0))) {
        break $l$loop;
      }
      var tmp = probeOffset;
      // Inline function 'androidx.collection.get' call
      // Inline function 'androidx.collection.lowestBitSet' call
      var this_2 = m;
      var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
      if (this.x2e_1[index] === key) {
        return index;
      }
      // Inline function 'androidx.collection.next' call
      var this_3 = m;
      m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
    }
    // Inline function 'androidx.collection.maskEmpty' call
    var tmp$ret$10 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
    if (!equalsLong(tmp$ret$10, new Long(0, 0))) {
      break $l$loop_0;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
  return -1;
};
var properties_initialized_IntIntMap_kt_jyvqp8;
function _init_properties_IntIntMap_kt__7n90ay() {
  if (!properties_initialized_IntIntMap_kt_jyvqp8) {
    properties_initialized_IntIntMap_kt_jyvqp8 = true;
    EmptyIntIntMap = new MutableIntIntMap(0);
  }
}
function MutableIntList(initialCapacity) {
  initialCapacity = initialCapacity === VOID ? 16 : initialCapacity;
  IntList.call(this, initialCapacity);
}
protoOf(MutableIntList).u2f = function (element) {
  this.z4(this.w2f_1 + 1 | 0);
  this.v2f_1[this.w2f_1] = element;
  this.w2f_1 = this.w2f_1 + 1 | 0;
  return true;
};
protoOf(MutableIntList).z4 = function (capacity) {
  var oldContent = this.v2f_1;
  if (oldContent.length < capacity) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = imul(oldContent.length, 3) / 2 | 0;
    var newSize = Math.max(capacity, b);
    this.v2f_1 = copyOf_0(oldContent, newSize);
  }
};
protoOf(MutableIntList).f2 = function (index) {
  if (!(0 <= index ? index < this.w2f_1 : false)) {
    throwIndexOutOfBoundsException('Index must be between 0 and size');
  }
  var content = this.v2f_1;
  var item = content[index];
  // Inline function 'androidx.collection.IntList.lastIndex' call
  if (!(index === (this.w2f_1 - 1 | 0))) {
    var tmp6 = index + 1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.w2f_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = content;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, content, index, tmp6, endIndex);
  }
  this.w2f_1 = this.w2f_1 - 1 | 0;
  return item;
};
protoOf(MutableIntList).j4 = function (start, end) {
  if (!(0 <= start ? start <= this.w2f_1 : false) || !(0 <= end ? end <= this.w2f_1 : false)) {
    throwIndexOutOfBoundsException('Index must be between 0 and size');
  }
  if (end < start) {
    throwIllegalArgumentException('The end index must be < start index');
  }
  if (!(end === start)) {
    if (end < this.w2f_1) {
      var tmp0 = this.v2f_1;
      var tmp2 = this.v2f_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.w2f_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = tmp0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, tmp2, start, end, endIndex);
    }
    this.w2f_1 = this.w2f_1 - (end - start | 0) | 0;
  }
};
protoOf(MutableIntList).x2f = function (index, element) {
  if (!(0 <= index ? index < this.w2f_1 : false)) {
    throwIndexOutOfBoundsException('Index must be between 0 and size');
  }
  var content = this.v2f_1;
  var old = content[index];
  content[index] = element;
  return old;
};
function IntList(initialCapacity) {
  var tmp = this;
  var tmp_0;
  if (initialCapacity === 0) {
    tmp_0 = get_EmptyIntArray();
  } else {
    tmp_0 = new Int32Array(initialCapacity);
  }
  tmp.v2f_1 = tmp_0;
  this.w2f_1 = 0;
}
protoOf(IntList).y2f = function () {
  // Inline function 'androidx.collection.IntList.isEmpty' call
  if (this.w2f_1 === 0) {
    throwNoSuchElementException('IntList is empty.');
  }
  return this.v2f_1[0];
};
protoOf(IntList).m = function (index) {
  if (!(0 <= index ? index < this.w2f_1 : false)) {
    throwIndexOutOfBoundsException('Index must be between 0 and size');
  }
  return this.v2f_1[index];
};
protoOf(IntList).z2f = function () {
  // Inline function 'androidx.collection.IntList.isEmpty' call
  if (this.w2f_1 === 0) {
    throwNoSuchElementException('IntList is empty.');
  }
  var tmp = this.v2f_1;
  // Inline function 'androidx.collection.IntList.lastIndex' call
  return tmp[this.w2f_1 - 1 | 0];
};
protoOf(IntList).u2e = function (separator, prefix, postfix, limit, truncated) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$();
  this_0.g(prefix);
  // Inline function 'kotlin.run' call
  $l$block: {
    // Inline function 'androidx.collection.IntList.forEachIndexed' call
    var content = this.v2f_1;
    var inductionVariable = 0;
    var last = this.w2f_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = content[i];
        if (!(i === 0)) {
          this_0.g(separator);
        }
        if (i === limit) {
          this_0.g(truncated);
          break $l$block;
        }
        this_0.ib(element);
      }
       while (inductionVariable < last);
  }
  this_0.g(postfix);
  return this_0.toString();
};
protoOf(IntList).a2g = function (separator, prefix, postfix, limit, truncated, $super) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  return $super === VOID ? this.u2e(separator, prefix, postfix, limit, truncated) : $super.u2e.call(this, separator, prefix, postfix, limit, truncated);
};
protoOf(IntList).hashCode = function () {
  var hashCode = 0;
  // Inline function 'androidx.collection.IntList.forEach' call
  var content = this.v2f_1;
  var inductionVariable = 0;
  var last = this.w2f_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = content[i];
      hashCode = hashCode + imul(31, element) | 0;
    }
     while (inductionVariable < last);
  return hashCode;
};
protoOf(IntList).equals = function (other) {
  var tmp;
  if (!(other instanceof IntList)) {
    tmp = true;
  } else {
    tmp = !(other.w2f_1 === this.w2f_1);
  }
  if (tmp) {
    return false;
  }
  var content = this.v2f_1;
  var otherContent = other.v2f_1;
  // Inline function 'androidx.collection.IntList.indices' call
  var progression = until(0, this.w2f_1);
  var inductionVariable = progression.b1_1;
  var last = progression.c1_1;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!(content[i] === otherContent[i])) {
        return false;
      }
    }
     while (!(i === last));
  return true;
};
protoOf(IntList).toString = function () {
  return this.a2g(VOID, '[', ']');
};
var EmptyIntObjectMap;
function initializeStorage_0($this, initialCapacity) {
  var tmp;
  if (initialCapacity > 0) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = normalizeCapacity(initialCapacity);
    tmp = Math.max(7, b);
  } else {
    tmp = 0;
  }
  var newCapacity = tmp;
  $this.e2g_1 = newCapacity;
  initializeMetadata_0($this, newCapacity);
  $this.c2g_1 = new Int32Array(newCapacity);
  var tmp_0 = $this;
  // Inline function 'kotlin.arrayOfNulls' call
  tmp_0.d2g_1 = Array(newCapacity);
}
function initializeMetadata_0($this, capacity) {
  var tmp = $this;
  var tmp_0;
  if (capacity === 0) {
    tmp_0 = get_EmptyGroup();
  } else {
    var size = ((((capacity + 1 | 0) + 7 | 0) + 7 | 0) & -8) >> 3;
    // Inline function 'kotlin.apply' call
    var this_0 = longArray(size);
    fill(this_0, new Long(-2139062144, -2139062144));
    tmp_0 = this_0;
  }
  tmp.b2g_1 = tmp_0;
  var tmp0 = $this.b2g_1;
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(255, 0);
  var i = capacity >> 3;
  var b = (capacity & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  initializeGrowth_0($this);
}
function initializeGrowth_0($this) {
  $this.l2g_1 = loadedCapacity($this.h2f()) - $this.f2g_1 | 0;
}
function findAbsoluteInsertIndex($this, key) {
  // Inline function 'androidx.collection.hash' call
  var hash = imul(key, -862048943);
  var hash_0 = hash ^ hash << 16;
  // Inline function 'androidx.collection.h1' call
  var hash1 = hash_0 >>> 7 | 0;
  // Inline function 'androidx.collection.h2' call
  var hash2 = hash_0 & 127;
  var probeMask = $this.e2g_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  $l$loop_0: while (true) {
    var tmp0 = $this.b2g_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.match' call
    // Inline function 'kotlin.Long.times' call
    var this_0 = new Long(16843009, 16843009);
    var tmp$ret$5 = multiply(this_0, fromInt(hash2));
    var x = bitwiseXor(g, tmp$ret$5);
    var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
    $l$loop: while (true) {
      // Inline function 'androidx.collection.hasNext' call
      var this_1 = m;
      if (!!equalsLong(this_1, new Long(0, 0))) {
        break $l$loop;
      }
      var tmp = probeOffset;
      // Inline function 'androidx.collection.get' call
      // Inline function 'androidx.collection.lowestBitSet' call
      var this_2 = m;
      var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
      if ($this.c2g_1[index] === key) {
        return index;
      }
      // Inline function 'androidx.collection.next' call
      var this_3 = m;
      m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
    }
    // Inline function 'androidx.collection.maskEmpty' call
    var tmp$ret$10 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
    if (!equalsLong(tmp$ret$10, new Long(0, 0))) {
      break $l$loop_0;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
  var index_0 = findFirstAvailableSlot_0($this, hash1);
  var tmp_0;
  if ($this.l2g_1 === 0) {
    var tmp0_0 = $this.b2g_1;
    // Inline function 'androidx.collection.isDeleted' call
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset_0 = index_0;
    var tmp$ret$12 = bitwiseAnd(shiftRight(tmp0_0[offset_0 >> 3], (offset_0 & 7) << 3), new Long(255, 0));
    tmp_0 = !equalsLong(tmp$ret$12, new Long(254, 0));
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    $this.i2f();
    index_0 = findFirstAvailableSlot_0($this, hash1);
  }
  $this.f2g_1 = $this.f2g_1 + 1 | 0;
  var tmp_1 = $this;
  var tmp_2 = $this.l2g_1;
  var tmp_3;
  var tmp0_1 = $this.b2g_1;
  // Inline function 'androidx.collection.isEmpty' call
  // Inline function 'androidx.collection.readRawMetadata' call
  var offset_1 = index_0;
  var tmp$ret$14 = bitwiseAnd(shiftRight(tmp0_1[offset_1 >> 3], (offset_1 & 7) << 3), new Long(255, 0));
  if (equalsLong(tmp$ret$14, new Long(128, 0))) {
    tmp_3 = 1;
  } else {
    tmp_3 = 0;
  }
  tmp_1.l2g_1 = tmp_2 - tmp_3 | 0;
  var tmp0_2 = $this.b2g_1;
  var tmp2 = $this.e2g_1;
  var tmp4 = index_0;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = fromInt(hash2);
  var i_0 = tmp4 >> 3;
  var b_0 = (tmp4 & 7) << 3;
  tmp0_2[i_0] = bitwiseOr(bitwiseAnd(tmp0_2[i_0], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value, b_0));
  var cloneIndex = ((tmp4 - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0_2[cloneIndex >> 3] = tmp0_2[tmp4 >> 3];
  return index_0;
}
function findFirstAvailableSlot_0($this, hash1) {
  var probeMask = $this.e2g_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  while (true) {
    var tmp0 = $this.b2g_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.maskEmptyOrDeleted' call
    var m = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 7)), new Long(-2139062144, -2139062144));
    if (!equalsLong(m, new Long(0, 0))) {
      var tmp = probeOffset;
      // Inline function 'androidx.collection.lowestBitSet' call
      return (tmp + (countTrailingZeroBits(m) >> 3) | 0) & probeMask;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
}
function MutableIntObjectMap(initialCapacity) {
  initialCapacity = initialCapacity === VOID ? 6 : initialCapacity;
  IntObjectMap.call(this);
  this.l2g_1 = 0;
  // Inline function 'androidx.collection.internal.requirePrecondition' call
  if (!(initialCapacity >= 0)) {
    var tmp$ret$1 = 'Capacity must be a positive value.';
    throwIllegalArgumentException(tmp$ret$1);
  }
  initializeStorage_0(this, unloadedCapacity(initialCapacity));
}
protoOf(MutableIntObjectMap).m2g = function (key, value) {
  var index = findAbsoluteInsertIndex(this, key);
  this.c2g_1[index] = key;
  this.d2g_1[index] = value;
};
protoOf(MutableIntObjectMap).n2g = function (key) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'androidx.collection.IntObjectMap.findKeyIndex' call
    // Inline function 'androidx.collection.hash' call
    var hash = imul(key, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h2' call
    var hash2 = hash_0 & 127;
    var probeMask = this.e2g_1;
    // Inline function 'androidx.collection.h1' call
    var probeOffset = (hash_0 >>> 7 | 0) & probeMask;
    var probeIndex = 0;
    $l$loop_0: while (true) {
      var tmp0 = this.b2g_1;
      // Inline function 'androidx.collection.group' call
      var offset = probeOffset;
      var i = offset >> 3;
      var b = (offset & 7) << 3;
      var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
      // Inline function 'androidx.collection.match' call
      // Inline function 'kotlin.Long.times' call
      var this_0 = new Long(16843009, 16843009);
      var tmp$ret$6 = multiply(this_0, fromInt(hash2));
      var x = bitwiseXor(g, tmp$ret$6);
      var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
      $l$loop: while (true) {
        // Inline function 'androidx.collection.hasNext' call
        var this_1 = m;
        if (!!equalsLong(this_1, new Long(0, 0))) {
          break $l$loop;
        }
        var tmp = probeOffset;
        // Inline function 'androidx.collection.get' call
        // Inline function 'androidx.collection.lowestBitSet' call
        var this_2 = m;
        var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
        if (this.c2g_1[index] === key) {
          tmp$ret$0 = index;
          break $l$block;
        }
        // Inline function 'androidx.collection.next' call
        var this_3 = m;
        m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
      }
      // Inline function 'androidx.collection.maskEmpty' call
      var tmp$ret$11 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
      if (!equalsLong(tmp$ret$11, new Long(0, 0))) {
        break $l$loop_0;
      }
      probeIndex = probeIndex + 8 | 0;
      probeOffset = (probeOffset + probeIndex | 0) & probeMask;
    }
    tmp$ret$0 = -1;
  }
  var index_0 = tmp$ret$0;
  if (index_0 >= 0) {
    return this.o2g(index_0);
  }
  return null;
};
protoOf(MutableIntObjectMap).o2g = function (index) {
  this.f2g_1 = this.f2g_1 - 1 | 0;
  var tmp0 = this.b2g_1;
  var tmp2 = this.e2g_1;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(254, 0);
  var i = index >> 3;
  var b = (index & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  var cloneIndex = ((index - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0[cloneIndex >> 3] = tmp0[index >> 3];
  var oldValue = this.d2g_1[index];
  this.d2g_1[index] = null;
  return oldValue;
};
protoOf(MutableIntObjectMap).i2f = function () {
  var tmp;
  if (this.e2g_1 > 8) {
    // Inline function 'kotlin.toULong' call
    var this_0 = this.f2g_1;
    var tmp0 = _ULong___init__impl__c78o9k(fromInt(this_0));
    // Inline function 'kotlin.ULong.times' call
    var other = _ULong___init__impl__c78o9k(new Long(32, 0));
    var tmp0_0 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0), _ULong___get_data__impl__fggpzb(other)));
    // Inline function 'kotlin.toULong' call
    var this_1 = this.e2g_1;
    var tmp0_1 = _ULong___init__impl__c78o9k(fromInt(this_1));
    // Inline function 'kotlin.ULong.times' call
    var other_0 = _ULong___init__impl__c78o9k(new Long(25, 0));
    // Inline function 'kotlin.ULong.compareTo' call
    var other_1 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0_1), _ULong___get_data__impl__fggpzb(other_0)));
    tmp = ulongCompare(_ULong___get_data__impl__fggpzb(tmp0_0), _ULong___get_data__impl__fggpzb(other_1)) <= 0;
  } else {
    tmp = false;
  }
  if (tmp) {
    this.o2f();
  } else {
    this.n2f(nextCapacity(this.e2g_1));
  }
};
protoOf(MutableIntObjectMap).o2f = function () {
  var metadata = this.b2g_1;
  var capacity = this.e2g_1;
  var keys = this.c2g_1;
  var values = this.d2g_1;
  // Inline function 'androidx.collection.convertMetadataForCleanup' call
  var end = (capacity + 7 | 0) >> 3;
  var inductionVariable = 0;
  if (inductionVariable < end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var maskedGroup = bitwiseAnd(metadata[i], new Long(-2139062144, -2139062144));
      metadata[i] = bitwiseAnd(add(invert(maskedGroup), shiftRightUnsigned(maskedGroup, 7)), new Long(-16843010, -16843010));
    }
     while (inductionVariable < end);
  var lastIndex = get_lastIndex(metadata);
  metadata[lastIndex - 1 | 0] = bitwiseOr(new Long(0, -16777216), bitwiseAnd(metadata[lastIndex - 1 | 0], new Long(-1, 16777215)));
  metadata[lastIndex] = metadata[0];
  var index = 0;
  $l$loop_1: while (!(index === capacity)) {
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset = index;
    var m = bitwiseAnd(shiftRight(metadata[offset >> 3], (offset & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    if (!equalsLong(m, new Long(254, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.hash' call
    var k = keys[index];
    var hash = imul(k, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h1' call
    var hash1 = hash_0 >>> 7 | 0;
    var targetIndex = findFirstAvailableSlot_0(this, hash1);
    var probeOffset = hash1 & capacity;
    var newProbeIndex = ((targetIndex - probeOffset | 0) & capacity) / 8 | 0;
    var oldProbeIndex = ((index - probeOffset | 0) & capacity) / 8 | 0;
    if (newProbeIndex === oldProbeIndex) {
      // Inline function 'androidx.collection.h2' call
      var hash2 = hash_0 & 127;
      var tmp2 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value = fromInt(hash2);
      var i_0 = tmp2 >> 3;
      var b = (tmp2 & 7) << 3;
      metadata[i_0] = bitwiseOr(bitwiseAnd(metadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
      metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.readRawMetadata' call
    m = bitwiseAnd(shiftRight(metadata[targetIndex >> 3], (targetIndex & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      // Inline function 'androidx.collection.h2' call
      var hash2_0 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_0 = fromInt(hash2_0);
      var i_1 = targetIndex >> 3;
      var b_0 = (targetIndex & 7) << 3;
      metadata[i_1] = bitwiseOr(bitwiseAnd(metadata[i_1], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value_0, b_0));
      var tmp2_0 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_1 = new Long(128, 0);
      var i_2 = tmp2_0 >> 3;
      var b_1 = (tmp2_0 & 7) << 3;
      metadata[i_2] = bitwiseOr(bitwiseAnd(metadata[i_2], invert(shiftLeft(new Long(255, 0), b_1))), shiftLeft(value_1, b_1));
      keys[targetIndex] = keys[index];
      keys[index] = 0;
      values[targetIndex] = values[index];
      values[index] = null;
    } else {
      // Inline function 'androidx.collection.h2' call
      var hash2_1 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_2 = fromInt(hash2_1);
      var i_3 = targetIndex >> 3;
      var b_2 = (targetIndex & 7) << 3;
      metadata[i_3] = bitwiseOr(bitwiseAnd(metadata[i_3], invert(shiftLeft(new Long(255, 0), b_2))), shiftLeft(value_2, b_2));
      var oldKey = keys[targetIndex];
      keys[targetIndex] = keys[index];
      keys[index] = oldKey;
      var oldValue = values[targetIndex];
      values[targetIndex] = values[index];
      values[index] = oldValue;
      index = index - 1 | 0;
    }
    metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
    index = index + 1 | 0;
  }
  initializeGrowth_0(this);
};
protoOf(MutableIntObjectMap).n2f = function (newCapacity) {
  var previousMetadata = this.b2g_1;
  var previousKeys = this.c2g_1;
  var previousValues = this.d2g_1;
  var previousCapacity = this.e2g_1;
  initializeStorage_0(this, newCapacity);
  var newMetadata = this.b2g_1;
  var newKeys = this.c2g_1;
  var newValues = this.d2g_1;
  var capacity = this.e2g_1;
  var inductionVariable = 0;
  if (inductionVariable < previousCapacity)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'androidx.collection.isFull' call
      // Inline function 'androidx.collection.readRawMetadata' call
      var tmp$ret$1 = bitwiseAnd(shiftRight(previousMetadata[i >> 3], (i & 7) << 3), new Long(255, 0));
      if (compare(tmp$ret$1, new Long(128, 0)) < 0) {
        var previousKey = previousKeys[i];
        // Inline function 'androidx.collection.hash' call
        var hash = imul(previousKey, -862048943);
        var hash_0 = hash ^ hash << 16;
        // Inline function 'androidx.collection.h1' call
        var tmp$ret$3 = hash_0 >>> 7 | 0;
        var index = findFirstAvailableSlot_0(this, tmp$ret$3);
        // Inline function 'androidx.collection.h2' call
        var tmp$ret$4 = hash_0 & 127;
        // Inline function 'androidx.collection.writeMetadata' call
        // Inline function 'androidx.collection.writeRawMetadata' call
        var value = fromInt(tmp$ret$4);
        var i_0 = index >> 3;
        var b = (index & 7) << 3;
        newMetadata[i_0] = bitwiseOr(bitwiseAnd(newMetadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
        var cloneIndex = ((index - 7 | 0) & capacity) + (7 & capacity) | 0;
        newMetadata[cloneIndex >> 3] = newMetadata[index >> 3];
        newKeys[index] = previousKey;
        newValues[index] = previousValues[i];
      }
    }
     while (inductionVariable < previousCapacity);
};
function mutableIntObjectMapOf() {
  _init_properties_IntObjectMap_kt__bzh4pa();
  return new MutableIntObjectMap();
}
function IntObjectMap() {
  this.b2g_1 = get_EmptyGroup();
  this.c2g_1 = get_EmptyIntArray();
  this.d2g_1 = get_EMPTY_OBJECTS();
  this.e2g_1 = 0;
  this.f2g_1 = 0;
}
protoOf(IntObjectMap).h2f = function () {
  return this.e2g_1;
};
protoOf(IntObjectMap).l = function () {
  return this.f2g_1;
};
protoOf(IntObjectMap).r = function () {
  return this.f2g_1 === 0;
};
protoOf(IntObjectMap).m = function (key) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'androidx.collection.IntObjectMap.findKeyIndex' call
    // Inline function 'androidx.collection.hash' call
    var hash = imul(key, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h2' call
    var hash2 = hash_0 & 127;
    var probeMask = this.e2g_1;
    // Inline function 'androidx.collection.h1' call
    var probeOffset = (hash_0 >>> 7 | 0) & probeMask;
    var probeIndex = 0;
    $l$loop_0: while (true) {
      var tmp0 = this.b2g_1;
      // Inline function 'androidx.collection.group' call
      var offset = probeOffset;
      var i = offset >> 3;
      var b = (offset & 7) << 3;
      var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
      // Inline function 'androidx.collection.match' call
      // Inline function 'kotlin.Long.times' call
      var this_0 = new Long(16843009, 16843009);
      var tmp$ret$6 = multiply(this_0, fromInt(hash2));
      var x = bitwiseXor(g, tmp$ret$6);
      var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
      $l$loop: while (true) {
        // Inline function 'androidx.collection.hasNext' call
        var this_1 = m;
        if (!!equalsLong(this_1, new Long(0, 0))) {
          break $l$loop;
        }
        var tmp = probeOffset;
        // Inline function 'androidx.collection.get' call
        // Inline function 'androidx.collection.lowestBitSet' call
        var this_2 = m;
        var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
        if (this.c2g_1[index] === key) {
          tmp$ret$0 = index;
          break $l$block;
        }
        // Inline function 'androidx.collection.next' call
        var this_3 = m;
        m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
      }
      // Inline function 'androidx.collection.maskEmpty' call
      var tmp$ret$11 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
      if (!equalsLong(tmp$ret$11, new Long(0, 0))) {
        break $l$loop_0;
      }
      probeIndex = probeIndex + 8 | 0;
      probeOffset = (probeOffset + probeIndex | 0) & probeMask;
    }
    tmp$ret$0 = -1;
  }
  var index_0 = tmp$ret$0;
  return index_0 >= 0 ? this.d2g_1[index_0] : null;
};
protoOf(IntObjectMap).r2f = function (key) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'androidx.collection.IntObjectMap.findKeyIndex' call
    // Inline function 'androidx.collection.hash' call
    var hash = imul(key, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h2' call
    var hash2 = hash_0 & 127;
    var probeMask = this.e2g_1;
    // Inline function 'androidx.collection.h1' call
    var probeOffset = (hash_0 >>> 7 | 0) & probeMask;
    var probeIndex = 0;
    $l$loop_0: while (true) {
      var tmp0 = this.b2g_1;
      // Inline function 'androidx.collection.group' call
      var offset = probeOffset;
      var i = offset >> 3;
      var b = (offset & 7) << 3;
      var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
      // Inline function 'androidx.collection.match' call
      // Inline function 'kotlin.Long.times' call
      var this_0 = new Long(16843009, 16843009);
      var tmp$ret$6 = multiply(this_0, fromInt(hash2));
      var x = bitwiseXor(g, tmp$ret$6);
      var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
      $l$loop: while (true) {
        // Inline function 'androidx.collection.hasNext' call
        var this_1 = m;
        if (!!equalsLong(this_1, new Long(0, 0))) {
          break $l$loop;
        }
        var tmp = probeOffset;
        // Inline function 'androidx.collection.get' call
        // Inline function 'androidx.collection.lowestBitSet' call
        var this_2 = m;
        var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
        if (this.c2g_1[index] === key) {
          tmp$ret$0 = index;
          break $l$block;
        }
        // Inline function 'androidx.collection.next' call
        var this_3 = m;
        m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
      }
      // Inline function 'androidx.collection.maskEmpty' call
      var tmp$ret$11 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
      if (!equalsLong(tmp$ret$11, new Long(0, 0))) {
        break $l$loop_0;
      }
      probeIndex = probeIndex + 8 | 0;
      probeOffset = (probeOffset + probeIndex | 0) & probeMask;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0 >= 0;
};
protoOf(IntObjectMap).hashCode = function () {
  var hash = 0;
  // Inline function 'androidx.collection.IntObjectMap.forEach' call
  var k = this.c2g_1;
  var v = this.d2g_1;
  $l$block: {
    // Inline function 'androidx.collection.IntObjectMap.forEachIndexed' call
    var m = this.b2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                var tmp = hash;
                var tmp_0 = k[index];
                // Inline function 'kotlin.hashCode' call
                var tmp0_safe_receiver = v[index];
                var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
                hash = tmp + (tmp_0 ^ (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs)) | 0;
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return hash;
};
protoOf(IntObjectMap).equals = function (other) {
  if (other === this) {
    return true;
  }
  if (!(other instanceof IntObjectMap)) {
    return false;
  }
  if (!(other.l() === this.l())) {
    return false;
  }
  // Inline function 'androidx.collection.IntObjectMap.forEach' call
  var k = this.c2g_1;
  var v = this.d2g_1;
  $l$block: {
    // Inline function 'androidx.collection.IntObjectMap.forEachIndexed' call
    var m = this.b2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                var tmp0 = k[index];
                var value_0 = v[index];
                if (value_0 == null) {
                  if (!(other.m(tmp0) == null) || !other.r2f(tmp0)) {
                    return false;
                  }
                } else if (!equals(value_0, other.m(tmp0))) {
                  return false;
                }
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return true;
};
protoOf(IntObjectMap).toString = function () {
  if (this.r()) {
    return '{}';
  }
  var s = StringBuilder_init_$Create$().v7(_Char___init__impl__6a9atx(123));
  var i = 0;
  // Inline function 'androidx.collection.IntObjectMap.forEach' call
  var k = this.c2g_1;
  var v = this.d2g_1;
  $l$block: {
    // Inline function 'androidx.collection.IntObjectMap.forEachIndexed' call
    var m = this.b2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i_0];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i_0 - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i_0 << 3) + j | 0;
                var tmp0 = k[index];
                var value_0 = v[index];
                s.ib(tmp0);
                s.u7('=');
                s.t7(value_0 === this ? '(this)' : value_0);
                i = i + 1 | 0;
                if (i < this.f2g_1) {
                  s.v7(_Char___init__impl__6a9atx(44)).v7(_Char___init__impl__6a9atx(32));
                }
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i_0 === lastIndex));
  }
  return s.v7(_Char___init__impl__6a9atx(125)).toString();
};
var properties_initialized_IntObjectMap_kt_hqy7tc;
function _init_properties_IntObjectMap_kt__bzh4pa() {
  if (!properties_initialized_IntObjectMap_kt_hqy7tc) {
    properties_initialized_IntObjectMap_kt_hqy7tc = true;
    EmptyIntObjectMap = new MutableIntObjectMap(0);
  }
}
var EmptyIntSet;
function get_EmptyIntArray() {
  _init_properties_IntSet_kt__km4dgt();
  return EmptyIntArray;
}
var EmptyIntArray;
function initializeStorage_1($this, initialCapacity) {
  var tmp;
  if (initialCapacity > 0) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = normalizeCapacity(initialCapacity);
    tmp = Math.max(7, b);
  } else {
    tmp = 0;
  }
  var newCapacity = tmp;
  $this.r2g_1 = newCapacity;
  initializeMetadata_1($this, newCapacity);
  $this.q2g_1 = new Int32Array(newCapacity);
}
function initializeMetadata_1($this, capacity) {
  var tmp = $this;
  var tmp_0;
  if (capacity === 0) {
    tmp_0 = get_EmptyGroup();
  } else {
    var size = ((((capacity + 1 | 0) + 7 | 0) + 7 | 0) & -8) >> 3;
    // Inline function 'kotlin.apply' call
    var this_0 = longArray(size);
    fill(this_0, new Long(-2139062144, -2139062144));
    tmp_0 = this_0;
  }
  tmp.p2g_1 = tmp_0;
  var tmp0 = $this.p2g_1;
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(255, 0);
  var i = capacity >> 3;
  var b = (capacity & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  initializeGrowth_1($this);
}
function initializeGrowth_1($this) {
  $this.x2g_1 = loadedCapacity($this.h2f()) - $this.s2g_1 | 0;
}
function removeElementAt($this, index) {
  $this.s2g_1 = $this.s2g_1 - 1 | 0;
  var tmp0 = $this.p2g_1;
  var tmp2 = $this.r2g_1;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(254, 0);
  var i = index >> 3;
  var b = (index & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  var cloneIndex = ((index - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0[cloneIndex >> 3] = tmp0[index >> 3];
}
function findAbsoluteInsertIndex_0($this, element) {
  // Inline function 'androidx.collection.hash' call
  var hash = imul(element, -862048943);
  var hash_0 = hash ^ hash << 16;
  // Inline function 'androidx.collection.h1' call
  var hash1 = hash_0 >>> 7 | 0;
  // Inline function 'androidx.collection.h2' call
  var hash2 = hash_0 & 127;
  var probeMask = $this.r2g_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  $l$loop_0: while (true) {
    var tmp0 = $this.p2g_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.match' call
    // Inline function 'kotlin.Long.times' call
    var this_0 = new Long(16843009, 16843009);
    var tmp$ret$5 = multiply(this_0, fromInt(hash2));
    var x = bitwiseXor(g, tmp$ret$5);
    var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
    $l$loop: while (true) {
      // Inline function 'androidx.collection.hasNext' call
      var this_1 = m;
      if (!!equalsLong(this_1, new Long(0, 0))) {
        break $l$loop;
      }
      var tmp = probeOffset;
      // Inline function 'androidx.collection.get' call
      // Inline function 'androidx.collection.lowestBitSet' call
      var this_2 = m;
      var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
      if ($this.q2g_1[index] === element) {
        return index;
      }
      // Inline function 'androidx.collection.next' call
      var this_3 = m;
      m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
    }
    // Inline function 'androidx.collection.maskEmpty' call
    var tmp$ret$10 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
    if (!equalsLong(tmp$ret$10, new Long(0, 0))) {
      break $l$loop_0;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
  var index_0 = findFirstAvailableSlot_1($this, hash1);
  var tmp_0;
  if ($this.x2g_1 === 0) {
    var tmp0_0 = $this.p2g_1;
    // Inline function 'androidx.collection.isDeleted' call
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset_0 = index_0;
    var tmp$ret$12 = bitwiseAnd(shiftRight(tmp0_0[offset_0 >> 3], (offset_0 & 7) << 3), new Long(255, 0));
    tmp_0 = !equalsLong(tmp$ret$12, new Long(254, 0));
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    $this.i2f();
    index_0 = findFirstAvailableSlot_1($this, hash1);
  }
  $this.s2g_1 = $this.s2g_1 + 1 | 0;
  var tmp_1 = $this;
  var tmp_2 = $this.x2g_1;
  var tmp_3;
  var tmp0_1 = $this.p2g_1;
  // Inline function 'androidx.collection.isEmpty' call
  // Inline function 'androidx.collection.readRawMetadata' call
  var offset_1 = index_0;
  var tmp$ret$14 = bitwiseAnd(shiftRight(tmp0_1[offset_1 >> 3], (offset_1 & 7) << 3), new Long(255, 0));
  if (equalsLong(tmp$ret$14, new Long(128, 0))) {
    tmp_3 = 1;
  } else {
    tmp_3 = 0;
  }
  tmp_1.x2g_1 = tmp_2 - tmp_3 | 0;
  var tmp0_2 = $this.p2g_1;
  var tmp2 = $this.r2g_1;
  var tmp4 = index_0;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = fromInt(hash2);
  var i_0 = tmp4 >> 3;
  var b_0 = (tmp4 & 7) << 3;
  tmp0_2[i_0] = bitwiseOr(bitwiseAnd(tmp0_2[i_0], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value, b_0));
  var cloneIndex = ((tmp4 - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0_2[cloneIndex >> 3] = tmp0_2[tmp4 >> 3];
  return index_0;
}
function findFirstAvailableSlot_1($this, hash1) {
  var probeMask = $this.r2g_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  while (true) {
    var tmp0 = $this.p2g_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.maskEmptyOrDeleted' call
    var m = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 7)), new Long(-2139062144, -2139062144));
    if (!equalsLong(m, new Long(0, 0))) {
      var tmp = probeOffset;
      // Inline function 'androidx.collection.lowestBitSet' call
      return (tmp + (countTrailingZeroBits(m) >> 3) | 0) & probeMask;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
}
function MutableIntSet(initialCapacity) {
  initialCapacity = initialCapacity === VOID ? 6 : initialCapacity;
  IntSet.call(this);
  this.x2g_1 = 0;
  // Inline function 'androidx.collection.internal.requirePrecondition' call
  if (!(initialCapacity >= 0)) {
    var tmp$ret$1 = 'Capacity must be a positive value.';
    throwIllegalArgumentException(tmp$ret$1);
  }
  initializeStorage_1(this, unloadedCapacity(initialCapacity));
}
protoOf(MutableIntSet).u2f = function (element) {
  var oldSize = this.s2g_1;
  var index = findAbsoluteInsertIndex_0(this, element);
  this.q2g_1[index] = element;
  return !(this.s2g_1 === oldSize);
};
protoOf(MutableIntSet).n2g = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'androidx.collection.IntSet.findElementIndex' call
    // Inline function 'androidx.collection.hash' call
    var hash = imul(element, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h2' call
    var hash2 = hash_0 & 127;
    var probeMask = this.r2g_1;
    // Inline function 'androidx.collection.h1' call
    var probeOffset = (hash_0 >>> 7 | 0) & probeMask;
    var probeIndex = 0;
    $l$loop_0: while (true) {
      var tmp0 = this.p2g_1;
      // Inline function 'androidx.collection.group' call
      var offset = probeOffset;
      var i = offset >> 3;
      var b = (offset & 7) << 3;
      var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
      // Inline function 'androidx.collection.match' call
      // Inline function 'kotlin.Long.times' call
      var this_0 = new Long(16843009, 16843009);
      var tmp$ret$6 = multiply(this_0, fromInt(hash2));
      var x = bitwiseXor(g, tmp$ret$6);
      var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
      $l$loop: while (true) {
        // Inline function 'androidx.collection.hasNext' call
        var this_1 = m;
        if (!!equalsLong(this_1, new Long(0, 0))) {
          break $l$loop;
        }
        var tmp = probeOffset;
        // Inline function 'androidx.collection.get' call
        // Inline function 'androidx.collection.lowestBitSet' call
        var this_2 = m;
        var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
        if (this.q2g_1[index] === element) {
          tmp$ret$0 = index;
          break $l$block;
        }
        // Inline function 'androidx.collection.next' call
        var this_3 = m;
        m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
      }
      // Inline function 'androidx.collection.maskEmpty' call
      var tmp$ret$11 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
      if (!equalsLong(tmp$ret$11, new Long(0, 0))) {
        break $l$loop_0;
      }
      probeIndex = probeIndex + 8 | 0;
      probeOffset = (probeOffset + probeIndex | 0) & probeMask;
    }
    tmp$ret$0 = -1;
  }
  var index_0 = tmp$ret$0;
  var exists = index_0 >= 0;
  if (exists) {
    removeElementAt(this, index_0);
  }
  return exists;
};
protoOf(MutableIntSet).i2f = function () {
  var tmp;
  if (this.r2g_1 > 8) {
    // Inline function 'kotlin.toULong' call
    var this_0 = this.s2g_1;
    var tmp0 = _ULong___init__impl__c78o9k(fromInt(this_0));
    // Inline function 'kotlin.ULong.times' call
    var other = _ULong___init__impl__c78o9k(new Long(32, 0));
    var tmp0_0 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0), _ULong___get_data__impl__fggpzb(other)));
    // Inline function 'kotlin.toULong' call
    var this_1 = this.r2g_1;
    var tmp0_1 = _ULong___init__impl__c78o9k(fromInt(this_1));
    // Inline function 'kotlin.ULong.times' call
    var other_0 = _ULong___init__impl__c78o9k(new Long(25, 0));
    // Inline function 'kotlin.ULong.compareTo' call
    var other_1 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0_1), _ULong___get_data__impl__fggpzb(other_0)));
    tmp = ulongCompare(_ULong___get_data__impl__fggpzb(tmp0_0), _ULong___get_data__impl__fggpzb(other_1)) <= 0;
  } else {
    tmp = false;
  }
  if (tmp) {
    this.o2f();
  } else {
    this.n2f(nextCapacity(this.r2g_1));
  }
};
protoOf(MutableIntSet).o2f = function () {
  var metadata = this.p2g_1;
  var capacity = this.r2g_1;
  var elements = this.q2g_1;
  // Inline function 'androidx.collection.convertMetadataForCleanup' call
  var end = (capacity + 7 | 0) >> 3;
  var inductionVariable = 0;
  if (inductionVariable < end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var maskedGroup = bitwiseAnd(metadata[i], new Long(-2139062144, -2139062144));
      metadata[i] = bitwiseAnd(add(invert(maskedGroup), shiftRightUnsigned(maskedGroup, 7)), new Long(-16843010, -16843010));
    }
     while (inductionVariable < end);
  var lastIndex = get_lastIndex(metadata);
  metadata[lastIndex - 1 | 0] = bitwiseOr(new Long(0, -16777216), bitwiseAnd(metadata[lastIndex - 1 | 0], new Long(-1, 16777215)));
  metadata[lastIndex] = metadata[0];
  var index = 0;
  $l$loop_1: while (!(index === capacity)) {
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset = index;
    var m = bitwiseAnd(shiftRight(metadata[offset >> 3], (offset & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    if (!equalsLong(m, new Long(254, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.hash' call
    var k = elements[index];
    var hash = imul(k, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h1' call
    var hash1 = hash_0 >>> 7 | 0;
    var targetIndex = findFirstAvailableSlot_1(this, hash1);
    var probeOffset = hash1 & capacity;
    var newProbeIndex = ((targetIndex - probeOffset | 0) & capacity) / 8 | 0;
    var oldProbeIndex = ((index - probeOffset | 0) & capacity) / 8 | 0;
    if (newProbeIndex === oldProbeIndex) {
      // Inline function 'androidx.collection.h2' call
      var hash2 = hash_0 & 127;
      var tmp2 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value = fromInt(hash2);
      var i_0 = tmp2 >> 3;
      var b = (tmp2 & 7) << 3;
      metadata[i_0] = bitwiseOr(bitwiseAnd(metadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
      metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.readRawMetadata' call
    m = bitwiseAnd(shiftRight(metadata[targetIndex >> 3], (targetIndex & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      // Inline function 'androidx.collection.h2' call
      var hash2_0 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_0 = fromInt(hash2_0);
      var i_1 = targetIndex >> 3;
      var b_0 = (targetIndex & 7) << 3;
      metadata[i_1] = bitwiseOr(bitwiseAnd(metadata[i_1], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value_0, b_0));
      var tmp2_0 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_1 = new Long(128, 0);
      var i_2 = tmp2_0 >> 3;
      var b_1 = (tmp2_0 & 7) << 3;
      metadata[i_2] = bitwiseOr(bitwiseAnd(metadata[i_2], invert(shiftLeft(new Long(255, 0), b_1))), shiftLeft(value_1, b_1));
      elements[targetIndex] = elements[index];
      elements[index] = 0;
    } else {
      // Inline function 'androidx.collection.h2' call
      var hash2_1 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_2 = fromInt(hash2_1);
      var i_3 = targetIndex >> 3;
      var b_2 = (targetIndex & 7) << 3;
      metadata[i_3] = bitwiseOr(bitwiseAnd(metadata[i_3], invert(shiftLeft(new Long(255, 0), b_2))), shiftLeft(value_2, b_2));
      var oldElement = elements[targetIndex];
      elements[targetIndex] = elements[index];
      elements[index] = oldElement;
      index = index - 1 | 0;
    }
    metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
    index = index + 1 | 0;
  }
  initializeGrowth_1(this);
};
protoOf(MutableIntSet).n2f = function (newCapacity) {
  var previousMetadata = this.p2g_1;
  var previousElements = this.q2g_1;
  var previousCapacity = this.r2g_1;
  initializeStorage_1(this, newCapacity);
  var newMetadata = this.p2g_1;
  var newElements = this.q2g_1;
  var capacity = this.r2g_1;
  var inductionVariable = 0;
  if (inductionVariable < previousCapacity)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'androidx.collection.isFull' call
      // Inline function 'androidx.collection.readRawMetadata' call
      var tmp$ret$1 = bitwiseAnd(shiftRight(previousMetadata[i >> 3], (i & 7) << 3), new Long(255, 0));
      if (compare(tmp$ret$1, new Long(128, 0)) < 0) {
        var previousElement = previousElements[i];
        // Inline function 'androidx.collection.hash' call
        var hash = imul(previousElement, -862048943);
        var hash_0 = hash ^ hash << 16;
        // Inline function 'androidx.collection.h1' call
        var tmp$ret$3 = hash_0 >>> 7 | 0;
        var index = findFirstAvailableSlot_1(this, tmp$ret$3);
        // Inline function 'androidx.collection.h2' call
        var tmp$ret$4 = hash_0 & 127;
        // Inline function 'androidx.collection.writeMetadata' call
        // Inline function 'androidx.collection.writeRawMetadata' call
        var value = fromInt(tmp$ret$4);
        var i_0 = index >> 3;
        var b = (index & 7) << 3;
        newMetadata[i_0] = bitwiseOr(bitwiseAnd(newMetadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
        var cloneIndex = ((index - 7 | 0) & capacity) + (7 & capacity) | 0;
        newMetadata[cloneIndex >> 3] = newMetadata[index >> 3];
        newElements[index] = previousElement;
      }
    }
     while (inductionVariable < previousCapacity);
};
function mutableIntSetOf() {
  _init_properties_IntSet_kt__km4dgt();
  return new MutableIntSet();
}
function IntSet() {
  this.p2g_1 = get_EmptyGroup();
  this.q2g_1 = get_EmptyIntArray();
  this.r2g_1 = 0;
  this.s2g_1 = 0;
}
protoOf(IntSet).h2f = function () {
  return this.r2g_1;
};
protoOf(IntSet).eh = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'androidx.collection.IntSet.findElementIndex' call
    // Inline function 'androidx.collection.hash' call
    var hash = imul(element, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h2' call
    var hash2 = hash_0 & 127;
    var probeMask = this.r2g_1;
    // Inline function 'androidx.collection.h1' call
    var probeOffset = (hash_0 >>> 7 | 0) & probeMask;
    var probeIndex = 0;
    $l$loop_0: while (true) {
      var tmp0 = this.p2g_1;
      // Inline function 'androidx.collection.group' call
      var offset = probeOffset;
      var i = offset >> 3;
      var b = (offset & 7) << 3;
      var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
      // Inline function 'androidx.collection.match' call
      // Inline function 'kotlin.Long.times' call
      var this_0 = new Long(16843009, 16843009);
      var tmp$ret$6 = multiply(this_0, fromInt(hash2));
      var x = bitwiseXor(g, tmp$ret$6);
      var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
      $l$loop: while (true) {
        // Inline function 'androidx.collection.hasNext' call
        var this_1 = m;
        if (!!equalsLong(this_1, new Long(0, 0))) {
          break $l$loop;
        }
        var tmp = probeOffset;
        // Inline function 'androidx.collection.get' call
        // Inline function 'androidx.collection.lowestBitSet' call
        var this_2 = m;
        var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
        if (this.q2g_1[index] === element) {
          tmp$ret$0 = index;
          break $l$block;
        }
        // Inline function 'androidx.collection.next' call
        var this_3 = m;
        m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
      }
      // Inline function 'androidx.collection.maskEmpty' call
      var tmp$ret$11 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
      if (!equalsLong(tmp$ret$11, new Long(0, 0))) {
        break $l$loop_0;
      }
      probeIndex = probeIndex + 8 | 0;
      probeOffset = (probeOffset + probeIndex | 0) & probeMask;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0 >= 0;
};
protoOf(IntSet).u2e = function (separator, prefix, postfix, limit, truncated) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$();
  this_0.g(prefix);
  // Inline function 'kotlin.run' call
  $l$block: {
    var index = 0;
    // Inline function 'androidx.collection.IntSet.forEach' call
    var k = this.q2g_1;
    $l$block_0: {
      // Inline function 'androidx.collection.IntSet.forEachIndex' call
      var m = this.p2g_1;
      var lastIndex = m.length - 2 | 0;
      var inductionVariable = 0;
      if (inductionVariable <= lastIndex)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var slot = m[i];
          // Inline function 'androidx.collection.maskEmptyOrDeleted' call
          var this_1 = slot;
          var tmp$ret$7 = bitwiseAnd(bitwiseAnd(this_1, shiftLeft(invert(this_1), 7)), new Long(-2139062144, -2139062144));
          if (!equalsLong(tmp$ret$7, new Long(-2139062144, -2139062144))) {
            var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
            var inductionVariable_0 = 0;
            if (inductionVariable_0 < bitCount)
              do {
                var j = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                // Inline function 'androidx.collection.isFull' call
                var value = bitwiseAnd(slot, new Long(255, 0));
                if (compare(value, new Long(128, 0)) < 0) {
                  var index_0 = (i << 3) + j | 0;
                  var element = k[index_0];
                  if (!(index === 0)) {
                    this_0.g(separator);
                  }
                  if (index === limit) {
                    this_0.g(truncated);
                    break $l$block;
                  }
                  this_0.ib(element);
                  index = index + 1 | 0;
                }
                slot = shiftRight(slot, 8);
              }
               while (inductionVariable_0 < bitCount);
            if (!(bitCount === 8)) {
              break $l$block_0;
            }
          }
        }
         while (!(i === lastIndex));
    }
  }
  this_0.g(postfix);
  return this_0.toString();
};
protoOf(IntSet).y2g = function (separator, prefix, postfix, limit, truncated, $super) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  return $super === VOID ? this.u2e(separator, prefix, postfix, limit, truncated) : $super.u2e.call(this, separator, prefix, postfix, limit, truncated);
};
protoOf(IntSet).hashCode = function () {
  var hash = 0;
  // Inline function 'androidx.collection.IntSet.forEach' call
  var k = this.q2g_1;
  $l$block: {
    // Inline function 'androidx.collection.IntSet.forEachIndex' call
    var m = this.p2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                hash = hash + k[index] | 0;
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return hash;
};
protoOf(IntSet).equals = function (other) {
  if (other === this) {
    return true;
  }
  if (!(other instanceof IntSet)) {
    return false;
  }
  if (!(other.s2g_1 === this.s2g_1)) {
    return false;
  }
  // Inline function 'androidx.collection.IntSet.forEach' call
  var k = this.q2g_1;
  $l$block: {
    // Inline function 'androidx.collection.IntSet.forEachIndex' call
    var m = this.p2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                var element = k[index];
                if (!other.eh(element)) {
                  return false;
                }
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return true;
};
protoOf(IntSet).toString = function () {
  return this.y2g(VOID, '[', ']');
};
var properties_initialized_IntSet_kt_za7tcl;
function _init_properties_IntSet_kt__km4dgt() {
  if (!properties_initialized_IntSet_kt_za7tcl) {
    properties_initialized_IntSet_kt_za7tcl = true;
    EmptyIntSet = new MutableIntSet(0);
    EmptyIntArray = new Int32Array(0);
  }
}
function initializeStorage_2($this, initialCapacity) {
  var tmp;
  if (initialCapacity > 0) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = normalizeCapacity(initialCapacity);
    tmp = Math.max(7, b);
  } else {
    tmp = 0;
  }
  var newCapacity = tmp;
  $this.c2h_1 = newCapacity;
  initializeMetadata_2($this, newCapacity);
  var tmp_0 = $this;
  // Inline function 'kotlin.arrayOfNulls' call
  tmp_0.a2h_1 = Array(newCapacity);
  $this.b2h_1 = new Int32Array(newCapacity);
}
function initializeMetadata_2($this, capacity) {
  var tmp = $this;
  var tmp_0;
  if (capacity === 0) {
    tmp_0 = get_EmptyGroup();
  } else {
    var size = ((((capacity + 1 | 0) + 7 | 0) + 7 | 0) & -8) >> 3;
    // Inline function 'kotlin.apply' call
    var this_0 = longArray(size);
    fill(this_0, new Long(-2139062144, -2139062144));
    tmp_0 = this_0;
  }
  tmp.z2g_1 = tmp_0;
  var tmp0 = $this.z2g_1;
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(255, 0);
  var i = capacity >> 3;
  var b = (capacity & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  initializeGrowth_2($this);
}
function initializeGrowth_2($this) {
  $this.j2h_1 = loadedCapacity($this.h2f()) - $this.d2h_1 | 0;
}
function findIndex($this, key) {
  // Inline function 'androidx.collection.hash' call
  // Inline function 'kotlin.hashCode' call
  var tmp1_elvis_lhs = key == null ? null : hashCode(key);
  var tmp$ret$1 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  var hash = imul(tmp$ret$1, -862048943);
  var hash_0 = hash ^ hash << 16;
  // Inline function 'androidx.collection.h1' call
  var hash1 = hash_0 >>> 7 | 0;
  // Inline function 'androidx.collection.h2' call
  var hash2 = hash_0 & 127;
  var probeMask = $this.c2h_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  $l$loop_0: while (true) {
    var tmp0 = $this.z2g_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.match' call
    // Inline function 'kotlin.Long.times' call
    var this_0 = new Long(16843009, 16843009);
    var tmp$ret$6 = multiply(this_0, fromInt(hash2));
    var x = bitwiseXor(g, tmp$ret$6);
    var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
    $l$loop: while (true) {
      // Inline function 'androidx.collection.hasNext' call
      var this_1 = m;
      if (!!equalsLong(this_1, new Long(0, 0))) {
        break $l$loop;
      }
      var tmp = probeOffset;
      // Inline function 'androidx.collection.get' call
      // Inline function 'androidx.collection.lowestBitSet' call
      var this_2 = m;
      var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
      if (equals($this.a2h_1[index], key)) {
        return index;
      }
      // Inline function 'androidx.collection.next' call
      var this_3 = m;
      m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
    }
    // Inline function 'androidx.collection.maskEmpty' call
    var tmp$ret$11 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
    if (!equalsLong(tmp$ret$11, new Long(0, 0))) {
      break $l$loop_0;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
  var index_0 = findFirstAvailableSlot_2($this, hash1);
  var tmp_0;
  if ($this.j2h_1 === 0) {
    var tmp0_0 = $this.z2g_1;
    // Inline function 'androidx.collection.isDeleted' call
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset_0 = index_0;
    var tmp$ret$13 = bitwiseAnd(shiftRight(tmp0_0[offset_0 >> 3], (offset_0 & 7) << 3), new Long(255, 0));
    tmp_0 = !equalsLong(tmp$ret$13, new Long(254, 0));
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    $this.i2f();
    index_0 = findFirstAvailableSlot_2($this, hash1);
  }
  $this.d2h_1 = $this.d2h_1 + 1 | 0;
  var tmp_1 = $this;
  var tmp_2 = $this.j2h_1;
  var tmp_3;
  var tmp0_1 = $this.z2g_1;
  // Inline function 'androidx.collection.isEmpty' call
  // Inline function 'androidx.collection.readRawMetadata' call
  var offset_1 = index_0;
  var tmp$ret$15 = bitwiseAnd(shiftRight(tmp0_1[offset_1 >> 3], (offset_1 & 7) << 3), new Long(255, 0));
  if (equalsLong(tmp$ret$15, new Long(128, 0))) {
    tmp_3 = 1;
  } else {
    tmp_3 = 0;
  }
  tmp_1.j2h_1 = tmp_2 - tmp_3 | 0;
  var tmp0_2 = $this.z2g_1;
  var tmp2 = $this.c2h_1;
  var tmp4 = index_0;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = fromInt(hash2);
  var i_0 = tmp4 >> 3;
  var b_0 = (tmp4 & 7) << 3;
  tmp0_2[i_0] = bitwiseOr(bitwiseAnd(tmp0_2[i_0], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value, b_0));
  var cloneIndex = ((tmp4 - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0_2[cloneIndex >> 3] = tmp0_2[tmp4 >> 3];
  return ~index_0;
}
function findFirstAvailableSlot_2($this, hash1) {
  var probeMask = $this.c2h_1;
  var probeOffset = hash1 & probeMask;
  var probeIndex = 0;
  while (true) {
    var tmp0 = $this.z2g_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.maskEmptyOrDeleted' call
    var m = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 7)), new Long(-2139062144, -2139062144));
    if (!equalsLong(m, new Long(0, 0))) {
      var tmp = probeOffset;
      // Inline function 'androidx.collection.lowestBitSet' call
      return (tmp + (countTrailingZeroBits(m) >> 3) | 0) & probeMask;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
}
function MutableObjectIntMap(initialCapacity) {
  initialCapacity = initialCapacity === VOID ? 6 : initialCapacity;
  ObjectIntMap.call(this);
  this.j2h_1 = 0;
  // Inline function 'androidx.collection.internal.requirePrecondition' call
  if (!(initialCapacity >= 0)) {
    var tmp$ret$1 = 'Capacity must be a positive value.';
    throwIllegalArgumentException(tmp$ret$1);
  }
  initializeStorage_2(this, unloadedCapacity(initialCapacity));
}
protoOf(MutableObjectIntMap).k2h = function (key, value, default_0) {
  var index = findIndex(this, key);
  var previous = default_0;
  if (index < 0) {
    index = ~index;
  } else {
    previous = this.b2h_1[index];
  }
  this.a2h_1[index] = key;
  this.b2h_1[index] = value;
  return previous;
};
protoOf(MutableObjectIntMap).m2f = function (index) {
  this.d2h_1 = this.d2h_1 - 1 | 0;
  var tmp0 = this.z2g_1;
  var tmp2 = this.c2h_1;
  // Inline function 'androidx.collection.writeMetadata' call
  // Inline function 'androidx.collection.writeRawMetadata' call
  var value = new Long(254, 0);
  var i = index >> 3;
  var b = (index & 7) << 3;
  tmp0[i] = bitwiseOr(bitwiseAnd(tmp0[i], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
  var cloneIndex = ((index - 7 | 0) & tmp2) + (7 & tmp2) | 0;
  tmp0[cloneIndex >> 3] = tmp0[index >> 3];
  this.a2h_1[index] = null;
};
protoOf(MutableObjectIntMap).i2f = function () {
  var tmp;
  if (this.c2h_1 > 8) {
    // Inline function 'kotlin.toULong' call
    var this_0 = this.d2h_1;
    var tmp0 = _ULong___init__impl__c78o9k(fromInt(this_0));
    // Inline function 'kotlin.ULong.times' call
    var other = _ULong___init__impl__c78o9k(new Long(32, 0));
    var tmp0_0 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0), _ULong___get_data__impl__fggpzb(other)));
    // Inline function 'kotlin.toULong' call
    var this_1 = this.c2h_1;
    var tmp0_1 = _ULong___init__impl__c78o9k(fromInt(this_1));
    // Inline function 'kotlin.ULong.times' call
    var other_0 = _ULong___init__impl__c78o9k(new Long(25, 0));
    // Inline function 'kotlin.ULong.compareTo' call
    var other_1 = _ULong___init__impl__c78o9k(multiply(_ULong___get_data__impl__fggpzb(tmp0_1), _ULong___get_data__impl__fggpzb(other_0)));
    tmp = ulongCompare(_ULong___get_data__impl__fggpzb(tmp0_0), _ULong___get_data__impl__fggpzb(other_1)) <= 0;
  } else {
    tmp = false;
  }
  if (tmp) {
    this.o2f();
  } else {
    this.n2f(nextCapacity(this.c2h_1));
  }
};
protoOf(MutableObjectIntMap).o2f = function () {
  var metadata = this.z2g_1;
  var capacity = this.c2h_1;
  var keys = this.a2h_1;
  var values = this.b2h_1;
  // Inline function 'androidx.collection.convertMetadataForCleanup' call
  var end = (capacity + 7 | 0) >> 3;
  var inductionVariable = 0;
  if (inductionVariable < end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var maskedGroup = bitwiseAnd(metadata[i], new Long(-2139062144, -2139062144));
      metadata[i] = bitwiseAnd(add(invert(maskedGroup), shiftRightUnsigned(maskedGroup, 7)), new Long(-16843010, -16843010));
    }
     while (inductionVariable < end);
  var lastIndex = get_lastIndex(metadata);
  metadata[lastIndex - 1 | 0] = bitwiseOr(new Long(0, -16777216), bitwiseAnd(metadata[lastIndex - 1 | 0], new Long(-1, 16777215)));
  metadata[lastIndex] = metadata[0];
  var index = 0;
  $l$loop_1: while (!(index === capacity)) {
    // Inline function 'androidx.collection.readRawMetadata' call
    var offset = index;
    var m = bitwiseAnd(shiftRight(metadata[offset >> 3], (offset & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    if (!equalsLong(m, new Long(254, 0))) {
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.hash' call
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = keys[index];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var tmp$ret$3 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    var hash = imul(tmp$ret$3, -862048943);
    var hash_0 = hash ^ hash << 16;
    // Inline function 'androidx.collection.h1' call
    var hash1 = hash_0 >>> 7 | 0;
    var targetIndex = findFirstAvailableSlot_2(this, hash1);
    var probeOffset = hash1 & capacity;
    var newProbeIndex = ((targetIndex - probeOffset | 0) & capacity) / 8 | 0;
    var oldProbeIndex = ((index - probeOffset | 0) & capacity) / 8 | 0;
    if (newProbeIndex === oldProbeIndex) {
      // Inline function 'androidx.collection.h2' call
      var hash2 = hash_0 & 127;
      var tmp2 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value = fromInt(hash2);
      var i_0 = tmp2 >> 3;
      var b = (tmp2 & 7) << 3;
      metadata[i_0] = bitwiseOr(bitwiseAnd(metadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
      metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
      index = index + 1 | 0;
      continue $l$loop_1;
    }
    // Inline function 'androidx.collection.readRawMetadata' call
    m = bitwiseAnd(shiftRight(metadata[targetIndex >> 3], (targetIndex & 7) << 3), new Long(255, 0));
    if (equalsLong(m, new Long(128, 0))) {
      // Inline function 'androidx.collection.h2' call
      var hash2_0 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_0 = fromInt(hash2_0);
      var i_1 = targetIndex >> 3;
      var b_0 = (targetIndex & 7) << 3;
      metadata[i_1] = bitwiseOr(bitwiseAnd(metadata[i_1], invert(shiftLeft(new Long(255, 0), b_0))), shiftLeft(value_0, b_0));
      var tmp2_0 = index;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_1 = new Long(128, 0);
      var i_2 = tmp2_0 >> 3;
      var b_1 = (tmp2_0 & 7) << 3;
      metadata[i_2] = bitwiseOr(bitwiseAnd(metadata[i_2], invert(shiftLeft(new Long(255, 0), b_1))), shiftLeft(value_1, b_1));
      keys[targetIndex] = keys[index];
      keys[index] = null;
      values[targetIndex] = values[index];
      values[index] = 0;
    } else {
      // Inline function 'androidx.collection.h2' call
      var hash2_1 = hash_0 & 127;
      // Inline function 'androidx.collection.writeRawMetadata' call
      var value_2 = fromInt(hash2_1);
      var i_3 = targetIndex >> 3;
      var b_2 = (targetIndex & 7) << 3;
      metadata[i_3] = bitwiseOr(bitwiseAnd(metadata[i_3], invert(shiftLeft(new Long(255, 0), b_2))), shiftLeft(value_2, b_2));
      var oldKey = keys[targetIndex];
      keys[targetIndex] = keys[index];
      keys[index] = oldKey;
      var oldValue = values[targetIndex];
      values[targetIndex] = values[index];
      values[index] = oldValue;
      index = index - 1 | 0;
    }
    metadata[get_lastIndex(metadata)] = bitwiseOr(new Long(0, -2147483648), bitwiseAnd(metadata[0], new Long(-1, 16777215)));
    index = index + 1 | 0;
  }
  initializeGrowth_2(this);
};
protoOf(MutableObjectIntMap).n2f = function (newCapacity) {
  var previousMetadata = this.z2g_1;
  var previousKeys = this.a2h_1;
  var previousValues = this.b2h_1;
  var previousCapacity = this.c2h_1;
  initializeStorage_2(this, newCapacity);
  var newMetadata = this.z2g_1;
  var newKeys = this.a2h_1;
  var newValues = this.b2h_1;
  var capacity = this.c2h_1;
  var inductionVariable = 0;
  if (inductionVariable < previousCapacity)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'androidx.collection.isFull' call
      // Inline function 'androidx.collection.readRawMetadata' call
      var tmp$ret$1 = bitwiseAnd(shiftRight(previousMetadata[i >> 3], (i & 7) << 3), new Long(255, 0));
      if (compare(tmp$ret$1, new Long(128, 0)) < 0) {
        var previousKey = previousKeys[i];
        // Inline function 'androidx.collection.hash' call
        // Inline function 'kotlin.hashCode' call
        var tmp1_elvis_lhs = previousKey == null ? null : hashCode(previousKey);
        var tmp$ret$3 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
        var hash = imul(tmp$ret$3, -862048943);
        var hash_0 = hash ^ hash << 16;
        // Inline function 'androidx.collection.h1' call
        var tmp$ret$4 = hash_0 >>> 7 | 0;
        var index = findFirstAvailableSlot_2(this, tmp$ret$4);
        // Inline function 'androidx.collection.h2' call
        var tmp$ret$5 = hash_0 & 127;
        // Inline function 'androidx.collection.writeMetadata' call
        // Inline function 'androidx.collection.writeRawMetadata' call
        var value = fromInt(tmp$ret$5);
        var i_0 = index >> 3;
        var b = (index & 7) << 3;
        newMetadata[i_0] = bitwiseOr(bitwiseAnd(newMetadata[i_0], invert(shiftLeft(new Long(255, 0), b))), shiftLeft(value, b));
        var cloneIndex = ((index - 7 | 0) & capacity) + (7 & capacity) | 0;
        newMetadata[cloneIndex >> 3] = newMetadata[index >> 3];
        newKeys[index] = previousKey;
        newValues[index] = previousValues[i];
      }
    }
     while (inductionVariable < previousCapacity);
};
function ObjectIntMap() {
  this.z2g_1 = get_EmptyGroup();
  this.a2h_1 = get_EMPTY_OBJECTS();
  this.b2h_1 = get_EmptyIntArray();
  this.c2h_1 = 0;
  this.d2h_1 = 0;
}
protoOf(ObjectIntMap).h2f = function () {
  return this.c2h_1;
};
protoOf(ObjectIntMap).l = function () {
  return this.d2h_1;
};
protoOf(ObjectIntMap).r = function () {
  return this.d2h_1 === 0;
};
protoOf(ObjectIntMap).hashCode = function () {
  var hash = 0;
  // Inline function 'androidx.collection.ObjectIntMap.forEach' call
  var k = this.a2h_1;
  var v = this.b2h_1;
  $l$block: {
    // Inline function 'androidx.collection.ObjectIntMap.forEachIndexed' call
    var m = this.z2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                var tmp0 = k[index];
                var tmp = hash;
                // Inline function 'kotlin.hashCode' call
                var tmp1_elvis_lhs = tmp0 == null ? null : hashCode(tmp0);
                hash = tmp + ((tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) ^ v[index]) | 0;
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return hash;
};
protoOf(ObjectIntMap).equals = function (other) {
  if (other === this) {
    return true;
  }
  if (!(other instanceof ObjectIntMap)) {
    return false;
  }
  if (!(other.l() === this.l())) {
    return false;
  }
  var o = other instanceof ObjectIntMap ? other : THROW_CCE();
  // Inline function 'androidx.collection.ObjectIntMap.forEach' call
  var k = this.a2h_1;
  var v = this.b2h_1;
  $l$block: {
    // Inline function 'androidx.collection.ObjectIntMap.forEachIndexed' call
    var m = this.z2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i << 3) + j | 0;
                var tmp0 = k[index];
                var value_0 = v[index];
                var index_0 = o.l2h(tmp0);
                if (index_0 < 0 || !(value_0 === o.b2h_1[index_0])) {
                  return false;
                }
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i === lastIndex));
  }
  return true;
};
protoOf(ObjectIntMap).toString = function () {
  if (this.r()) {
    return '{}';
  }
  var s = StringBuilder_init_$Create$().v7(_Char___init__impl__6a9atx(123));
  var i = 0;
  // Inline function 'androidx.collection.ObjectIntMap.forEach' call
  var k = this.a2h_1;
  var v = this.b2h_1;
  $l$block: {
    // Inline function 'androidx.collection.ObjectIntMap.forEachIndexed' call
    var m = this.z2g_1;
    var lastIndex = m.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= lastIndex)
      do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slot = m[i_0];
        // Inline function 'androidx.collection.maskEmptyOrDeleted' call
        var this_0 = slot;
        var tmp$ret$2 = bitwiseAnd(bitwiseAnd(this_0, shiftLeft(invert(this_0), 7)), new Long(-2139062144, -2139062144));
        if (!equalsLong(tmp$ret$2, new Long(-2139062144, -2139062144))) {
          var bitCount = 8 - (~(i_0 - lastIndex | 0) >>> 31 | 0) | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < bitCount)
            do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'androidx.collection.isFull' call
              var value = bitwiseAnd(slot, new Long(255, 0));
              if (compare(value, new Long(128, 0)) < 0) {
                var index = (i_0 << 3) + j | 0;
                var tmp0 = k[index];
                var value_0 = v[index];
                s.t7(tmp0 === this ? '(this)' : tmp0);
                s.u7('=');
                s.ib(value_0);
                i = i + 1 | 0;
                if (i < this.d2h_1) {
                  s.v7(_Char___init__impl__6a9atx(44)).v7(_Char___init__impl__6a9atx(32));
                }
              }
              slot = shiftRight(slot, 8);
            }
             while (inductionVariable_0 < bitCount);
          if (!(bitCount === 8)) {
            break $l$block;
          }
        }
      }
       while (!(i_0 === lastIndex));
  }
  return s.v7(_Char___init__impl__6a9atx(125)).toString();
};
protoOf(ObjectIntMap).l2h = function (key) {
  // Inline function 'androidx.collection.hash' call
  // Inline function 'kotlin.hashCode' call
  var tmp1_elvis_lhs = key == null ? null : hashCode(key);
  var tmp$ret$1 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  var hash = imul(tmp$ret$1, -862048943);
  var hash_0 = hash ^ hash << 16;
  // Inline function 'androidx.collection.h2' call
  var hash2 = hash_0 & 127;
  var probeMask = this.c2h_1;
  // Inline function 'androidx.collection.h1' call
  var probeOffset = (hash_0 >>> 7 | 0) & probeMask;
  var probeIndex = 0;
  $l$loop_0: while (true) {
    var tmp0 = this.z2g_1;
    // Inline function 'androidx.collection.group' call
    var offset = probeOffset;
    var i = offset >> 3;
    var b = (offset & 7) << 3;
    var g = bitwiseOr(shiftRightUnsigned(tmp0[i], b), bitwiseAnd(shiftLeft(tmp0[i + 1 | 0], 64 - b | 0), shiftRight(negate(fromInt(b)), 63)));
    // Inline function 'androidx.collection.match' call
    // Inline function 'kotlin.Long.times' call
    var this_0 = new Long(16843009, 16843009);
    var tmp$ret$6 = multiply(this_0, fromInt(hash2));
    var x = bitwiseXor(g, tmp$ret$6);
    var m = bitwiseAnd(bitwiseAnd(subtract(x, new Long(16843009, 16843009)), invert(x)), new Long(-2139062144, -2139062144));
    $l$loop: while (true) {
      // Inline function 'androidx.collection.hasNext' call
      var this_1 = m;
      if (!!equalsLong(this_1, new Long(0, 0))) {
        break $l$loop;
      }
      var tmp = probeOffset;
      // Inline function 'androidx.collection.get' call
      // Inline function 'androidx.collection.lowestBitSet' call
      var this_2 = m;
      var index = (tmp + (countTrailingZeroBits(this_2) >> 3) | 0) & probeMask;
      if (equals(this.a2h_1[index], key)) {
        return index;
      }
      // Inline function 'androidx.collection.next' call
      var this_3 = m;
      m = bitwiseAnd(this_3, subtract(this_3, new Long(1, 0)));
    }
    // Inline function 'androidx.collection.maskEmpty' call
    var tmp$ret$11 = bitwiseAnd(bitwiseAnd(g, shiftLeft(invert(g), 6)), new Long(-2139062144, -2139062144));
    if (!equalsLong(tmp$ret$11, new Long(0, 0))) {
      break $l$loop_0;
    }
    probeIndex = probeIndex + 8 | 0;
    probeOffset = (probeOffset + probeIndex | 0) & probeMask;
  }
  return -1;
};
function get_EmptyArray() {
  _init_properties_ObjectList_kt__fnapct();
  return EmptyArray;
}
var EmptyArray;
function get_EmptyObjectList() {
  _init_properties_ObjectList_kt__fnapct();
  return EmptyObjectList;
}
var EmptyObjectList;
function throwIndexOutOfBoundsInclusiveException($this, index) {
  throwIndexOutOfBoundsException('Index ' + index + ' must be in 0..' + $this.n2h_1);
}
function MutableObjectListIterator(list, index) {
  this.o2h_1 = list;
  this.p2h_1 = index - 1 | 0;
}
protoOf(MutableObjectListIterator).j = function () {
  return this.p2h_1 < (this.o2h_1.l() - 1 | 0);
};
protoOf(MutableObjectListIterator).k = function () {
  this.p2h_1 = this.p2h_1 + 1 | 0;
  return this.o2h_1.m(this.p2h_1);
};
protoOf(MutableObjectListIterator).q3 = function () {
  this.o2h_1.f2(this.p2h_1);
  this.p2h_1 = this.p2h_1 - 1 | 0;
};
protoOf(MutableObjectListIterator).a4 = function () {
  return this.p2h_1 >= 0;
};
protoOf(MutableObjectListIterator).b4 = function () {
  return this.p2h_1 + 1 | 0;
};
protoOf(MutableObjectListIterator).c4 = function () {
  var _unary__edvuaz = this.p2h_1;
  this.p2h_1 = _unary__edvuaz - 1 | 0;
  return this.o2h_1.m(_unary__edvuaz);
};
protoOf(MutableObjectListIterator).d4 = function () {
  return this.p2h_1;
};
function ObjectListMutableList(objectList) {
  this.q2h_1 = objectList;
}
protoOf(ObjectListMutableList).l = function () {
  return this.q2h_1.l();
};
protoOf(ObjectListMutableList).r2h = function (element) {
  return this.q2h_1.t(element);
};
protoOf(ObjectListMutableList).t = function (element) {
  if (!true)
    return false;
  return this.r2h(element);
};
protoOf(ObjectListMutableList).m = function (index) {
  checkIndex(this, index);
  return this.q2h_1.m(index);
};
protoOf(ObjectListMutableList).s2h = function (element) {
  return this.q2h_1.u(element);
};
protoOf(ObjectListMutableList).u = function (element) {
  if (!true)
    return -1;
  return this.s2h(element);
};
protoOf(ObjectListMutableList).r = function () {
  return this.q2h_1.r();
};
protoOf(ObjectListMutableList).i = function () {
  return new MutableObjectListIterator(this, 0);
};
protoOf(ObjectListMutableList).t2h = function (element) {
  return this.q2h_1.h(element);
};
protoOf(ObjectListMutableList).h = function (element) {
  return this.t2h(element);
};
protoOf(ObjectListMutableList).lf = function (index, element) {
  return this.q2h_1.e2(index, element);
};
protoOf(ObjectListMutableList).e2 = function (index, element) {
  return this.lf(index, element);
};
protoOf(ObjectListMutableList).x2h = function (index, elements) {
  return this.q2h_1.b2(index, elements);
};
protoOf(ObjectListMutableList).b2 = function (index, elements) {
  return this.x2h(index, elements);
};
protoOf(ObjectListMutableList).y2h = function (elements) {
  return this.q2h_1.z2h(elements);
};
protoOf(ObjectListMutableList).q = function (elements) {
  return this.y2h(elements);
};
protoOf(ObjectListMutableList).c2 = function () {
  return this.q2h_1.c2();
};
protoOf(ObjectListMutableList).s = function (index) {
  return new MutableObjectListIterator(this, index);
};
protoOf(ObjectListMutableList).a2i = function (element) {
  return this.q2h_1.a2(element);
};
protoOf(ObjectListMutableList).a2 = function (element) {
  if (!true)
    return false;
  return this.a2i(element);
};
protoOf(ObjectListMutableList).f2 = function (index) {
  checkIndex(this, index);
  return this.q2h_1.f2(index);
};
protoOf(ObjectListMutableList).kf = function (index, element) {
  checkIndex(this, index);
  return this.q2h_1.d2(index, element);
};
protoOf(ObjectListMutableList).d2 = function (index, element) {
  return this.kf(index, element);
};
protoOf(ObjectListMutableList).u1 = function (fromIndex, toIndex) {
  checkSubIndex(this, fromIndex, toIndex);
  return new SubList(this, fromIndex, toIndex);
};
function SubList(list, start, end) {
  this.b2i_1 = list;
  this.c2i_1 = start;
  this.d2i_1 = end;
}
protoOf(SubList).l = function () {
  return this.d2i_1 - this.c2i_1 | 0;
};
protoOf(SubList).r2h = function (element) {
  var inductionVariable = this.c2i_1;
  var last = this.d2i_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (equals(this.b2i_1.m(i), element)) {
        return true;
      }
    }
     while (inductionVariable < last);
  return false;
};
protoOf(SubList).t = function (element) {
  if (!true)
    return false;
  return this.r2h(element);
};
protoOf(SubList).m = function (index) {
  checkIndex(this, index);
  return this.b2i_1.m(index + this.c2i_1 | 0);
};
protoOf(SubList).s2h = function (element) {
  var inductionVariable = this.c2i_1;
  var last = this.d2i_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (equals(this.b2i_1.m(i), element)) {
        return i - this.c2i_1 | 0;
      }
    }
     while (inductionVariable < last);
  return -1;
};
protoOf(SubList).u = function (element) {
  if (!true)
    return -1;
  return this.s2h(element);
};
protoOf(SubList).r = function () {
  return this.d2i_1 === this.c2i_1;
};
protoOf(SubList).i = function () {
  return new MutableObjectListIterator(this, 0);
};
protoOf(SubList).t2h = function (element) {
  var _unary__edvuaz = this.d2i_1;
  this.d2i_1 = _unary__edvuaz + 1 | 0;
  this.b2i_1.e2(_unary__edvuaz, element);
  return true;
};
protoOf(SubList).h = function (element) {
  return this.t2h(element);
};
protoOf(SubList).lf = function (index, element) {
  this.b2i_1.e2(index + this.c2i_1 | 0, element);
  this.d2i_1 = this.d2i_1 + 1 | 0;
};
protoOf(SubList).e2 = function (index, element) {
  return this.lf(index, element);
};
protoOf(SubList).x2h = function (index, elements) {
  this.b2i_1.b2(index + this.c2i_1 | 0, elements);
  this.d2i_1 = this.d2i_1 + elements.l() | 0;
  return elements.l() > 0;
};
protoOf(SubList).b2 = function (index, elements) {
  return this.x2h(index, elements);
};
protoOf(SubList).y2h = function (elements) {
  this.b2i_1.b2(this.d2i_1, elements);
  this.d2i_1 = this.d2i_1 + elements.l() | 0;
  return elements.l() > 0;
};
protoOf(SubList).q = function (elements) {
  return this.y2h(elements);
};
protoOf(SubList).c2 = function () {
  var inductionVariable = this.d2i_1 - 1 | 0;
  var last = this.c2i_1;
  if (last <= inductionVariable)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      this.b2i_1.f2(i);
    }
     while (!(i === last));
  this.d2i_1 = this.c2i_1;
};
protoOf(SubList).s = function (index) {
  return new MutableObjectListIterator(this, index);
};
protoOf(SubList).a2i = function (element) {
  var inductionVariable = this.c2i_1;
  var last = this.d2i_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (equals(this.b2i_1.m(i), element)) {
        this.b2i_1.f2(i);
        this.d2i_1 = this.d2i_1 - 1 | 0;
        return true;
      }
    }
     while (inductionVariable < last);
  return false;
};
protoOf(SubList).a2 = function (element) {
  if (!true)
    return false;
  return this.a2i(element);
};
protoOf(SubList).f2 = function (index) {
  checkIndex(this, index);
  var element = this.b2i_1.f2(index + this.c2i_1 | 0);
  this.d2i_1 = this.d2i_1 - 1 | 0;
  return element;
};
protoOf(SubList).kf = function (index, element) {
  checkIndex(this, index);
  return this.b2i_1.d2(index + this.c2i_1 | 0, element);
};
protoOf(SubList).d2 = function (index, element) {
  return this.kf(index, element);
};
protoOf(SubList).u1 = function (fromIndex, toIndex) {
  checkSubIndex(this, fromIndex, toIndex);
  return new SubList(this, fromIndex, toIndex);
};
function MutableObjectList(initialCapacity) {
  initialCapacity = initialCapacity === VOID ? 16 : initialCapacity;
  ObjectList.call(this, initialCapacity);
  this.w2h_1 = null;
}
protoOf(MutableObjectList).h = function (element) {
  // Inline function 'androidx.collection.MutableObjectList.ensureCapacity' call
  var capacity = this.n2h_1 + 1 | 0;
  var oldContent = this.m2h_1;
  if (oldContent.length < capacity) {
    this.e2i(capacity, oldContent);
  }
  this.m2h_1[this.n2h_1] = element;
  this.n2h_1 = this.n2h_1 + 1 | 0;
  return true;
};
protoOf(MutableObjectList).e2 = function (index, element) {
  if (!(0 <= index ? index <= this.n2h_1 : false)) {
    throwIndexOutOfBoundsInclusiveException(this, index);
  }
  // Inline function 'androidx.collection.MutableObjectList.ensureCapacity' call
  var capacity = this.n2h_1 + 1 | 0;
  var oldContent = this.m2h_1;
  if (oldContent.length < capacity) {
    this.e2i(capacity, oldContent);
  }
  var content = this.m2h_1;
  if (!(index === this.n2h_1)) {
    var tmp4 = index + 1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.n2h_1;
    arrayCopy(content, content, tmp4, index, endIndex);
  }
  content[index] = element;
  this.n2h_1 = this.n2h_1 + 1 | 0;
};
protoOf(MutableObjectList).b2 = function (index, elements) {
  if (!(0 <= index ? index <= this.n2h_1 : false)) {
    throwIndexOutOfBoundsInclusiveException(this, index);
  }
  if (elements.r())
    return false;
  // Inline function 'androidx.collection.MutableObjectList.ensureCapacity' call
  var capacity = this.n2h_1 + elements.l() | 0;
  var oldContent = this.m2h_1;
  if (oldContent.length < capacity) {
    this.e2i(capacity, oldContent);
  }
  var content = this.m2h_1;
  if (!(index === this.n2h_1)) {
    var tmp4 = index + elements.l() | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.n2h_1;
    arrayCopy(content, content, tmp4, index, endIndex);
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_0 = 0;
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index_0;
    index_0 = _unary__edvuaz + 1 | 0;
    content[index + checkIndexOverflow(_unary__edvuaz) | 0] = item;
  }
  this.n2h_1 = this.n2h_1 + elements.l() | 0;
  return true;
};
protoOf(MutableObjectList).f2i = function (elements) {
  var oldSize = this.n2h_1;
  this.g2i(elements);
  return !(oldSize === this.n2h_1);
};
protoOf(MutableObjectList).z2h = function (elements) {
  var oldSize = this.n2h_1;
  this.h2i(elements);
  return !(oldSize === this.n2h_1);
};
protoOf(MutableObjectList).g2i = function (elements) {
  if (elements.r())
    return Unit_instance;
  // Inline function 'androidx.collection.MutableObjectList.ensureCapacity' call
  var capacity = this.n2h_1 + elements.n2h_1 | 0;
  var oldContent = this.m2h_1;
  if (oldContent.length < capacity) {
    this.e2i(capacity, oldContent);
  }
  var content = this.m2h_1;
  var tmp0 = elements.m2h_1;
  var tmp4 = this.n2h_1;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = elements.n2h_1;
  arrayCopy(tmp0, content, tmp4, 0, endIndex);
  this.n2h_1 = this.n2h_1 + elements.n2h_1 | 0;
};
protoOf(MutableObjectList).h2i = function (elements) {
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'androidx.collection.MutableObjectList.plusAssign' call
    this.h(element);
  }
};
protoOf(MutableObjectList).c2 = function () {
  fill_0(this.m2h_1, null, 0, this.n2h_1);
  this.n2h_1 = 0;
};
protoOf(MutableObjectList).e2i = function (capacity, oldContent) {
  var oldSize = oldContent.length;
  // Inline function 'kotlin.math.max' call
  var b = imul(oldSize, 3) / 2 | 0;
  var newSize = Math.max(capacity, b);
  // Inline function 'kotlin.arrayOfNulls' call
  var newContent = Array(newSize);
  var tmp = this;
  // Inline function 'kotlin.collections.copyInto' call
  arrayCopy(oldContent, newContent, 0, 0, oldSize);
  tmp.m2h_1 = newContent;
};
protoOf(MutableObjectList).a2 = function (element) {
  var index = this.u(element);
  if (index >= 0) {
    this.f2(index);
    return true;
  }
  return false;
};
protoOf(MutableObjectList).f2 = function (index) {
  if (!(0 <= index ? index < this.n2h_1 : false)) {
    this.i2i(index);
  }
  var content = this.m2h_1;
  var element = content[index];
  // Inline function 'androidx.collection.ObjectList.lastIndex' call
  if (!(index === (this.n2h_1 - 1 | 0))) {
    var tmp6 = index + 1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.n2h_1;
    arrayCopy(content, content, index, tmp6, endIndex);
  }
  this.n2h_1 = this.n2h_1 - 1 | 0;
  content[this.n2h_1] = null;
  return element;
};
protoOf(MutableObjectList).d2 = function (index, element) {
  if (!(0 <= index ? index < this.n2h_1 : false)) {
    this.i2i(index);
  }
  var content = this.m2h_1;
  var old = content[index];
  content[index] = element;
  return old;
};
protoOf(MutableObjectList).j2i = function () {
  var tmp0_elvis_lhs = this.w2h_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new ObjectListMutableList(this);
    this.w2h_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
function ObjectList$toString$lambda(this$0) {
  return function (element) {
    var tmp;
    if (element === this$0) {
      tmp = '(this)';
    } else {
      tmp = toString(element);
    }
    return tmp;
  };
}
function ObjectList(initialCapacity) {
  var tmp = this;
  var tmp_0;
  if (initialCapacity === 0) {
    tmp_0 = get_EmptyArray();
  } else {
    // Inline function 'kotlin.arrayOfNulls' call
    tmp_0 = Array(initialCapacity);
  }
  tmp.m2h_1 = tmp_0;
  this.n2h_1 = 0;
}
protoOf(ObjectList).l = function () {
  return this.n2h_1;
};
protoOf(ObjectList).t = function (element) {
  return this.u(element) >= 0;
};
protoOf(ObjectList).y2f = function () {
  if (this.r()) {
    throwNoSuchElementException('ObjectList is empty.');
  }
  return this.m2h_1[0];
};
protoOf(ObjectList).m = function (index) {
  if (!(0 <= index ? index < this.n2h_1 : false)) {
    this.i2i(index);
  }
  return this.m2h_1[index];
};
protoOf(ObjectList).i2i = function (index) {
  // Inline function 'androidx.collection.ObjectList.lastIndex' call
  var tmp$ret$0 = this.n2h_1 - 1 | 0;
  throwIndexOutOfBoundsException('Index ' + index + ' must be in 0..' + tmp$ret$0);
};
protoOf(ObjectList).u = function (element) {
  if (element == null) {
    // Inline function 'androidx.collection.ObjectList.forEachIndexed' call
    var content = this.m2h_1;
    var inductionVariable = 0;
    var last = this.n2h_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (content[i] == null) {
          return i;
        }
      }
       while (inductionVariable < last);
  } else {
    // Inline function 'androidx.collection.ObjectList.forEachIndexed' call
    var content_0 = this.m2h_1;
    var inductionVariable_0 = 0;
    var last_0 = this.n2h_1;
    if (inductionVariable_0 < last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var item = content_0[i_0];
        if (equals(element, item)) {
          return i_0;
        }
      }
       while (inductionVariable_0 < last_0);
  }
  return -1;
};
protoOf(ObjectList).r = function () {
  return this.n2h_1 === 0;
};
protoOf(ObjectList).p2f = function () {
  return !(this.n2h_1 === 0);
};
protoOf(ObjectList).k2i = function (separator, prefix, postfix, limit, truncated, transform) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$();
  this_0.g(prefix);
  // Inline function 'kotlin.run' call
  $l$block: {
    // Inline function 'androidx.collection.ObjectList.forEachIndexed' call
    var content = this.m2h_1;
    var inductionVariable = 0;
    var last = this.n2h_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = content[i];
        if (!(i === 0)) {
          this_0.g(separator);
        }
        if (i === limit) {
          this_0.g(truncated);
          break $l$block;
        }
        if (transform == null) {
          this_0.t7(element);
        } else {
          this_0.g(transform(element));
        }
      }
       while (inductionVariable < last);
  }
  this_0.g(postfix);
  return this_0.toString();
};
protoOf(ObjectList).l2i = function (separator, prefix, postfix, limit, truncated, transform, $super) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return $super === VOID ? this.k2i(separator, prefix, postfix, limit, truncated, transform) : $super.k2i.call(this, separator, prefix, postfix, limit, truncated, transform);
};
protoOf(ObjectList).hashCode = function () {
  var hashCode_0 = 0;
  // Inline function 'androidx.collection.ObjectList.forEach' call
  var content = this.m2h_1;
  var inductionVariable = 0;
  var last = this.n2h_1;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = hashCode_0;
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = content[i];
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      var tmp$ret$2 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
      hashCode_0 = tmp + imul(31, tmp$ret$2) | 0;
    }
     while (inductionVariable < last);
  return hashCode_0;
};
protoOf(ObjectList).equals = function (other) {
  var tmp;
  if (!(other instanceof ObjectList)) {
    tmp = true;
  } else {
    tmp = !(other.n2h_1 === this.n2h_1);
  }
  if (tmp) {
    return false;
  }
  var content = this.m2h_1;
  var otherContent = other.m2h_1;
  // Inline function 'androidx.collection.ObjectList.indices' call
  var progression = until(0, this.n2h_1);
  var inductionVariable = progression.b1_1;
  var last = progression.c1_1;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals(content[i], otherContent[i])) {
        return false;
      }
    }
     while (!(i === last));
  return true;
};
protoOf(ObjectList).toString = function () {
  return this.l2i(VOID, '[', ']', VOID, VOID, ObjectList$toString$lambda(this));
};
function emptyObjectList() {
  _init_properties_ObjectList_kt__fnapct();
  var tmp = get_EmptyObjectList();
  return tmp instanceof ObjectList ? tmp : THROW_CCE();
}
function mutableObjectListOf(element1, element2) {
  _init_properties_ObjectList_kt__fnapct();
  var list = new MutableObjectList(2);
  // Inline function 'androidx.collection.MutableObjectList.plusAssign' call
  list.h(element1);
  // Inline function 'androidx.collection.MutableObjectList.plusAssign' call
  list.h(element2);
  return list;
}
function objectListOf(element1) {
  _init_properties_ObjectList_kt__fnapct();
  return mutableObjectListOf_0(element1);
}
function checkIndex(_this__u8e3s4, index) {
  _init_properties_ObjectList_kt__fnapct();
  var size = _this__u8e3s4.l();
  if (index < 0 || index >= size) {
    throwIndexOutOfBoundsException('Index ' + index + ' is out of bounds. The list has ' + size + ' elements.');
  }
}
function checkSubIndex(_this__u8e3s4, fromIndex, toIndex) {
  _init_properties_ObjectList_kt__fnapct();
  var size = _this__u8e3s4.l();
  if (fromIndex > toIndex) {
    throwIllegalArgumentException('Indices are out of order. fromIndex (' + fromIndex + ') is greater than toIndex (' + toIndex + ').');
  }
  if (fromIndex < 0) {
    throwIndexOutOfBoundsException('fromIndex (' + fromIndex + ') is less than 0.');
  }
  if (toIndex > size) {
    throwIndexOutOfBoundsException('toIndex (' + toIndex + ') is more than than the list size (' + size + ')');
  }
}
function mutableObjectListOf_0(element1) {
  _init_properties_ObjectList_kt__fnapct();
  var list = new MutableObjectList(1);
  // Inline function 'androidx.collection.MutableObjectList.plusAssign' call
  list.h(element1);
  return list;
}
var properties_initialized_ObjectList_kt_7isazj;
function _init_properties_ObjectList_kt__fnapct() {
  if (!properties_initialized_ObjectList_kt_7isazj) {
    properties_initialized_ObjectList_kt_7isazj = true;
    // Inline function 'kotlin.arrayOfNulls' call
    EmptyArray = Array(0);
    EmptyObjectList = new MutableObjectList(0);
  }
}
function get_EmptyGroup() {
  _init_properties_ScatterMap_kt__cygxb2();
  return EmptyGroup;
}
var EmptyGroup;
function get_EmptyScatterMap() {
  _init_properties_ScatterMap_kt__cygxb2();
  return EmptyScatterMap;
}
var EmptyScatterMap;
function emptyScatterMap() {
  _init_properties_ScatterMap_kt__cygxb2();
  var tmp = get_EmptyScatterMap();
  return tmp instanceof ScatterMap ? tmp : THROW_CCE();
}
function mutableScatterMapOf() {
  _init_properties_ScatterMap_kt__cygxb2();
  return MutableScatterMap_init_$Create$();
}
function unloadedCapacity(capacity) {
  _init_properties_ScatterMap_kt__cygxb2();
  if (true && capacity === 7) {
    return 8;
  }
  return capacity + ((capacity - 1 | 0) / 7 | 0) | 0;
}
function normalizeCapacity(n) {
  _init_properties_ScatterMap_kt__cygxb2();
  var tmp;
  if (n > 0) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = -1 >>> clz32(n) | 0;
  } else {
    tmp = 0;
  }
  return tmp;
}
function loadedCapacity(capacity) {
  _init_properties_ScatterMap_kt__cygxb2();
  if (true && capacity === 7) {
    return 6;
  }
  return capacity - (capacity / 8 | 0) | 0;
}
function nextCapacity(capacity) {
  _init_properties_ScatterMap_kt__cygxb2();
  var tmp;
  if (capacity === 0) {
    tmp = 6;
  } else {
    tmp = imul(capacity, 2) + 1 | 0;
  }
  return tmp;
}
var properties_initialized_ScatterMap_kt_apzngg;
function _init_properties_ScatterMap_kt__cygxb2() {
  if (!properties_initialized_ScatterMap_kt_apzngg) {
    properties_initialized_ScatterMap_kt_apzngg = true;
    // Inline function 'kotlin.longArrayOf' call
    EmptyGroup = longArrayOf([new Long(-2139062017, -2139062144), new Long(-1, -1)]);
    EmptyScatterMap = MutableScatterMap_init_$Create$(0);
  }
}
var EmptyScatterSet;
function mutableScatterSetOf() {
  _init_properties_ScatterSet_kt__vy48mc();
  return MutableScatterSet_init_$Create$();
}
function mutableScatterSetOf_0(element1, element2) {
  _init_properties_ScatterSet_kt__vy48mc();
  // Inline function 'kotlin.apply' call
  var this_0 = MutableScatterSet_init_$Create$(2);
  this_0.n2i(element1);
  this_0.n2i(element2);
  return this_0;
}
var properties_initialized_ScatterSet_kt_dmj456;
function _init_properties_ScatterSet_kt__vy48mc() {
  if (!properties_initialized_ScatterSet_kt_dmj456) {
    properties_initialized_ScatterSet_kt_dmj456 = true;
    EmptyScatterSet = MutableScatterSet_init_$Create$(0);
  }
}
var EMPTY_INTS;
var EMPTY_LONGS;
function get_EMPTY_OBJECTS() {
  _init_properties_ContainerHelpers_kt__6fon4s();
  return EMPTY_OBJECTS;
}
var EMPTY_OBJECTS;
var properties_initialized_ContainerHelpers_kt_9fe6be;
function _init_properties_ContainerHelpers_kt__6fon4s() {
  if (!properties_initialized_ContainerHelpers_kt_9fe6be) {
    properties_initialized_ContainerHelpers_kt_9fe6be = true;
    EMPTY_INTS = new Int32Array(0);
    EMPTY_LONGS = longArray(0);
    // Inline function 'kotlin.arrayOfNulls' call
    EMPTY_OBJECTS = Array(0);
  }
}
function throwIndexOutOfBoundsException(message) {
  throw IndexOutOfBoundsException_init_$Create$(message);
}
function throwIllegalArgumentException(message) {
  throw IllegalArgumentException_init_$Create$(message);
}
function throwNoSuchElementException(message) {
  throw NoSuchElementException_init_$Create$(message);
}
function MutableScatterMap_init_$Init$(initialCapacity, $this) {
  initialCapacity = initialCapacity === VOID ? 6 : initialCapacity;
  MutableScatterMap.call($this, HashMap_init_$Create$(initialCapacity));
  return $this;
}
function MutableScatterMap_init_$Create$(initialCapacity) {
  return MutableScatterMap_init_$Init$(initialCapacity, objectCreate(protoOf(MutableScatterMap)));
}
function MutableScatterMap(delegate) {
  ScatterMap.call(this, delegate);
}
protoOf(MutableScatterMap).p2i = function (key, value) {
  // Inline function 'kotlin.collections.set' call
  this.q2i_1.g2(key, value);
};
protoOf(MutableScatterMap).g2 = function (key, value) {
  return this.q2i_1.g2(key, value);
};
protoOf(MutableScatterMap).h2 = function (key) {
  return this.q2i_1.h2(key);
};
protoOf(MutableScatterMap).c2 = function () {
  this.q2i_1.c2();
};
protoOf(MutableScatterMap).r2i = function () {
  return new MutableMapWrapper(this, this.q2i_1);
};
function ScatterMap(delegate) {
  this.q2i_1 = delegate;
}
protoOf(ScatterMap).l = function () {
  return this.q2i_1.l();
};
protoOf(ScatterMap).r = function () {
  return this.l() === 0;
};
protoOf(ScatterMap).p2f = function () {
  return !(this.l() === 0);
};
protoOf(ScatterMap).x1 = function (key) {
  return this.q2i_1.x1(key);
};
protoOf(ScatterMap).h5 = function (key) {
  // Inline function 'kotlin.collections.contains' call
  // Inline function 'kotlin.collections.containsKey' call
  var this_0 = this.q2i_1;
  return (isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).v1(key);
};
protoOf(ScatterMap).v1 = function (key) {
  // Inline function 'kotlin.collections.contains' call
  // Inline function 'kotlin.collections.containsKey' call
  var this_0 = this.q2i_1;
  return (isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).v1(key);
};
protoOf(ScatterMap).hashCode = function () {
  return hashCode(this.q2i_1);
};
protoOf(ScatterMap).equals = function (other) {
  if (other === this) {
    return true;
  }
  var tmp;
  if (other instanceof ScatterMap) {
    tmp = equals(this.q2i_1, other.q2i_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(ScatterMap).toString = function () {
  if (this.r()) {
    return '{}';
  }
  var s = StringBuilder_init_$Create$().v7(_Char___init__impl__6a9atx(123));
  var i = 0;
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = this.q2i_1.w().i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.component1' call
    var key = _destruct__k2r9zo.x();
    // Inline function 'kotlin.collections.component2' call
    var value = _destruct__k2r9zo.y();
    s.t7(key === this ? '(this)' : key);
    s.v7(_Char___init__impl__6a9atx(61));
    s.t7(value === this ? '(this)' : value);
    i = i + 1 | 0;
    if (i < this.l()) {
      s.u7(', ');
    }
  }
  return s.v7(_Char___init__impl__6a9atx(125)).toString();
};
function MutableMapWrapper(scatterMap, map) {
  this.s2i_1 = scatterMap;
  this.t2i_1 = map;
}
protoOf(MutableMapWrapper).hashCode = function () {
  return hashCode(this.t2i_1);
};
protoOf(MutableMapWrapper).equals = function (other) {
  return equals(this.t2i_1, other);
};
protoOf(MutableMapWrapper).toString = function () {
  return this.s2i_1.toString();
};
protoOf(MutableMapWrapper).g2 = function (key, value) {
  return this.t2i_1.g2(key, value);
};
protoOf(MutableMapWrapper).h2 = function (key) {
  return this.t2i_1.h2(key);
};
protoOf(MutableMapWrapper).c2 = function () {
  this.t2i_1.c2();
};
protoOf(MutableMapWrapper).y1 = function () {
  return this.t2i_1.y1();
};
protoOf(MutableMapWrapper).z1 = function () {
  return this.t2i_1.z1();
};
protoOf(MutableMapWrapper).w = function () {
  return this.t2i_1.w();
};
protoOf(MutableMapWrapper).r = function () {
  return this.t2i_1.r();
};
protoOf(MutableMapWrapper).v1 = function (key) {
  return this.t2i_1.v1(key);
};
protoOf(MutableMapWrapper).x1 = function (key) {
  return this.t2i_1.x1(key);
};
protoOf(MutableMapWrapper).l = function () {
  return this.t2i_1.l();
};
function ScatterSet$toString$lambda(this$0) {
  return function (element) {
    var tmp;
    if (element === this$0) {
      tmp = '(this)';
    } else {
      tmp = toString(element);
    }
    return tmp;
  };
}
function ScatterSet(delegate) {
  this.u2i_1 = delegate;
}
protoOf(ScatterSet).l = function () {
  return this.u2i_1.l();
};
protoOf(ScatterSet).r = function () {
  return this.l() === 0;
};
protoOf(ScatterSet).p2f = function () {
  return !(this.l() === 0);
};
protoOf(ScatterSet).t = function (element) {
  return this.u2i_1.t(element);
};
protoOf(ScatterSet).k2i = function (separator, prefix, postfix, limit, truncated, transform) {
  return joinToString(this.u2i_1, separator, prefix, postfix, limit, truncated, transform);
};
protoOf(ScatterSet).v2i = function (separator, prefix, postfix, limit, truncated, transform, $super) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return $super === VOID ? this.k2i(separator, prefix, postfix, limit, truncated, transform) : $super.k2i.call(this, separator, prefix, postfix, limit, truncated, transform);
};
protoOf(ScatterSet).hashCode = function () {
  return hashCode(this.u2i_1);
};
protoOf(ScatterSet).equals = function (other) {
  if (other === this) {
    return true;
  }
  var tmp;
  if (other instanceof ScatterSet) {
    tmp = equals(this.u2i_1, other.u2i_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(ScatterSet).toString = function () {
  return this.v2i(VOID, '[', ']', VOID, VOID, ScatterSet$toString$lambda(this));
};
function MutableScatterSet_init_$Init$(initialCapacity, $this) {
  initialCapacity = initialCapacity === VOID ? 6 : initialCapacity;
  MutableScatterSet.call($this, HashSet_init_$Create$(initialCapacity));
  return $this;
}
function MutableScatterSet_init_$Create$(initialCapacity) {
  return MutableScatterSet_init_$Init$(initialCapacity, objectCreate(protoOf(MutableScatterSet)));
}
function MutableScatterSet(delegate) {
  ScatterSet.call(this, delegate);
}
protoOf(MutableScatterSet).h = function (element) {
  return this.u2i_1.h(element);
};
protoOf(MutableScatterSet).n2i = function (element) {
  // Inline function 'kotlin.collections.plusAssign' call
  this.u2i_1.h(element);
};
protoOf(MutableScatterSet).z2h = function (elements) {
  return addAll(this.u2i_1, elements);
};
protoOf(MutableScatterSet).w2i = function (elements) {
  return this.u2i_1.q(elements.u2i_1);
};
protoOf(MutableScatterSet).h2i = function (elements) {
  // Inline function 'kotlin.collections.plusAssign' call
  var this_0 = this.u2i_1;
  addAll(this_0, elements);
};
protoOf(MutableScatterSet).x2i = function (elements) {
  var tmp0 = this.u2i_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var elements_0 = elements.u2i_1;
  addAll(tmp0, elements_0);
};
protoOf(MutableScatterSet).a2 = function (element) {
  return this.u2i_1.a2(element);
};
protoOf(MutableScatterSet).c2 = function () {
  this.u2i_1.c2();
};
protoOf(MutableScatterSet).y2i = function () {
  return new MutableSetWrapper(this, this.u2i_1);
};
function MutableSetWrapper(scatterSet, set) {
  this.z2i_1 = scatterSet;
  this.a2j_1 = set;
}
protoOf(MutableSetWrapper).hashCode = function () {
  return hashCode(this.a2j_1);
};
protoOf(MutableSetWrapper).equals = function (other) {
  return equals(this.a2j_1, other);
};
protoOf(MutableSetWrapper).toString = function () {
  return this.z2i_1.toString();
};
protoOf(MutableSetWrapper).i = function () {
  return this.a2j_1.i();
};
protoOf(MutableSetWrapper).h = function (element) {
  return this.a2j_1.h(element);
};
protoOf(MutableSetWrapper).a2 = function (element) {
  return this.a2j_1.a2(element);
};
protoOf(MutableSetWrapper).q = function (elements) {
  return this.a2j_1.q(elements);
};
protoOf(MutableSetWrapper).c2 = function () {
  this.a2j_1.c2();
};
protoOf(MutableSetWrapper).r = function () {
  return this.a2j_1.r();
};
protoOf(MutableSetWrapper).t = function (element) {
  return this.a2j_1.t(element);
};
protoOf(MutableSetWrapper).s1 = function (elements) {
  return this.a2j_1.s1(elements);
};
protoOf(MutableSetWrapper).l = function () {
  return this.a2j_1.l();
};
//region block: exports
export {
  MutableDoubleList as MutableDoubleList17zp36gc5asqr,
  MutableIntIntMap as MutableIntIntMapelz2z51q90lw,
  MutableIntList as MutableIntList1ufb3m5010ppd,
  MutableIntObjectMap as MutableIntObjectMap226x6lnccc731,
  MutableIntSet as MutableIntSet2xxoin46kauql,
  MutableObjectIntMap as MutableObjectIntMap1ffl70mv56rjv,
  MutableObjectList as MutableObjectList370jqbf1tk821,
  MutableScatterSet as MutableScatterSetcffu86129j6b,
  ObjectList as ObjectListm9esooo6mbz2,
  ScatterSet as ScatterSet2hbfochhupan9,
  emptyObjectList as emptyObjectList10ti35z25kmbc,
  emptyScatterMap as emptyScatterMap2oiup8h20o52n,
  mutableIntIntMapOf as mutableIntIntMapOf22phopnvmx5yb,
  mutableIntObjectMapOf as mutableIntObjectMapOf2bhnry2w28qlk,
  mutableIntSetOf as mutableIntSetOf1h7o8gunwz2bp,
  mutableObjectListOf as mutableObjectListOf14bpfh2zala4f,
  mutableScatterMapOf as mutableScatterMapOf3abcfp1zp1j0e,
  mutableScatterSetOf_0 as mutableScatterSetOf69e8opkemqij,
  mutableScatterSetOf as mutableScatterSetOfp6qdzgccnsa0,
  objectListOf as objectListOf1tay3ze9p1jo2,
  MutableScatterMap_init_$Create$ as MutableScatterMap_init_$Create$2r4aidwqsxtxw,
  MutableScatterSet_init_$Create$ as MutableScatterSet_init_$Create$2pes5ktda1b20,
};
//endregion

//# sourceMappingURL=androidx-collection-collection.mjs.map
