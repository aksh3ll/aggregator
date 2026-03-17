
const toCamel = (s: string): string => {
  return s.replace(/([-_][a-z])/ig, ($1) => {
    return $1.toUpperCase()
      .replace('-', '')
      .replace('_', '');
  });
};

const isObject = (o: any) => o === Object(o) && !Array.isArray(o) && typeof o !== 'function';

const keysToCamel = function (o: any): any {
  if (isObject(o)) {
    const n: { [key: string]: any } = {};

    Object.keys(o)
      .forEach((k: string) => {
        n[toCamel(k)] = keysToCamel(o[k]);
      });

    return n;
  } else if (Array.isArray(o)) {
    return o.map((i) => {
      return keysToCamel(i);
    });
  }

  return o;
};

const keysToSnake = function (o: any): any {
  if (isObject(o)) {
    const n: { [key: string]: any } = {};

    Object.keys(o)
      .forEach((k: string) => {
        n[toSnake(k)] = keysToSnake(o[k]);
      });

    return n;
  } else if (Array.isArray(o)) {
    return o.map((i) => {
      return keysToSnake(i);
    });
  }

  return o;
};

const toSnake = (s: string): string => {
  return s.replace(/([A-Z])/g, ($1) => {
    return '_' + $1.toLowerCase();
  });
};

export { toCamel, keysToCamel, toSnake, keysToSnake };
