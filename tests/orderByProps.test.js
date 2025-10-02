import orderByProps from '../src/orderByProps';

describe('orderByProps function', () => {
  test('должна сортировать по заданному порядку и алфавиту для остальных', () => {
    const obj = {
      name: 'мечник',
      health: 10,
      level: 2,
      attack: 80,
      defence: 40,
    };

    const result = orderByProps(obj, ['name', 'level']);
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ]);
  });

  test('должна корректно работать с пустым объектом', () => {
    const obj = {};
    const result = orderByProps(obj, ['any']);
    expect(result).toEqual([]);
  });

  test('должна игнорировать отсутствующие ключи из порядка сортировки', () => {
    const obj = { z: 1, a: 2 };
    const result = orderByProps(obj, ['fake', 'z']);
    expect(result).toEqual([
      { key: 'z', value: 1 },
      { key: 'a', value: 2 },
    ]);
  });

  test('должна возвращать только алфавитно отсортированные, если порядок пуст', () => {
    const obj = { b: 1, a: 2, c: 3 };
    const result = orderByProps(obj, []);
    expect(result).toEqual([
      { key: 'a', value: 2 },
      { key: 'b', value: 1 },
      { key: 'c', value: 3 },
    ]);
  });

  test('должна вернуть только ключи из order, если они все перечислены', () => {
    const obj = { a: 1, b: 2 };
    const result = orderByProps(obj, ['a', 'b']);
    expect(result).toEqual([
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
    ]);
  });

  test('должна корректно работать, если объект содержит только ключи вне order', () => {
    const obj = { x: 5, y: 10 };
    const result = orderByProps(obj, []);
    expect(result).toEqual([
      { key: 'x', value: 5 },
      { key: 'y', value: 10 },
    ]);
  });

  test('должна игнорировать ключи из order, которых нет в объекте', () => {
    const obj = { a: 1 };
    const result = orderByProps(obj, ['a', 'b']);
    expect(result).toEqual([{ key: 'a', value: 1 }]);
  });

  test('должна игнорировать унаследованные свойства прототипа', () => {
    const parent = { inherited: 42 };
    const obj = Object.create(parent);
    obj.own = 1;

    const result = orderByProps(obj, []);
    expect(result).toEqual([{ key: 'own', value: 1 }]);
  });
});