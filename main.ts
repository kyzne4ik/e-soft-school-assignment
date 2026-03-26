function deepClone<T>(obj: T, cache = new WeakMap()): T {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (cache.has(obj as object)) {
    return cache.get(obj as object) as T;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T;
  }

  if (obj instanceof Map) {
    const clone = new Map();
    cache.set(obj, clone);
    obj.forEach((value, key) => {
      clone.set(deepClone(key, cache), deepClone(value, cache));
    });
    return clone as T;
  }

  if (obj instanceof Set) {
    const clone = new Set();
    cache.set(obj, clone);
    obj.forEach((value) => {
      clone.add(deepClone(value, cache));
    });
    return clone as T;
  }

  if (obj instanceof RegExp) {
    return new RegExp(obj.source, obj.flags) as T;
  }

  if (Array.isArray(obj)) {
    const clone: any[] = [];
    cache.set(obj, clone);
    for (let i = 0; i < obj.length; i++) {
      clone[i] = deepClone(obj[i], cache);
    }
    return clone as T;
  }

  const prototype = Object.getPrototypeOf(obj);
  const clone = Object.create(prototype) as T;
  cache.set(obj, clone);

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      clone[key] = deepClone(obj[key], cache);
    }
  }

  const symbols = Object.getOwnPropertySymbols(obj);
  for (const sym of symbols) {
    clone[sym as keyof T] = deepClone(obj[sym as keyof T], cache);
  }

  return clone;
}

const testObj = {
  a: "some-a",
  b: "some-b",
  func: function () {
    console.log(this.a);
  },
  someObj: {
    c: "some-c",
    d: "some-d",
  },
  sym: Symbol("test"),
};

const circular: any = { name: "circular" };
circular.self = circular;

console.log(deepClone(testObj));
console.log(deepClone(new Date("2024-01-01")));
console.log(deepClone(new Set([1, 2, 3])));
console.log(deepClone(circular));

const original = { nested: { value: 1 } };
const cloned = deepClone(original);
cloned.nested.value = 2;
console.log(original.nested.value);
console.log(cloned.nested.value);
