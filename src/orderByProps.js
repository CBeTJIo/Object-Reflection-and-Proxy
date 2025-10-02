export default function orderByProps(obj, order) {
  const result = [];

  for (let i = 0; i < order.length; i += 1) {
    const key = order[i];
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result.push({ key, value: obj[key] });
    }
  }

  const restProps = [];
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (!order.includes(key)) {
        restProps.push({ key, value: obj[key] });
      }
    }
  }

  restProps.sort((a, b) => (a.key > b.key ? 1 : -1));

  return [...result, ...restProps];
}
