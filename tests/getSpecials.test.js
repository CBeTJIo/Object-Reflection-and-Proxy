import getSpecials from '../src/getSpecials';

describe('getSpecials function', () => {
  test('должна корректно возвращать все спец.атаки с описанием', () => {
    const character = {
      special: [
        { id: 1, name: 'Удар', icon: 'icon1.png', description: 'Сильный удар' },
        { id: 2, name: 'Защита', icon: 'icon2.png', description: 'Блокирует урон' },
      ],
    };

    const result = getSpecials(character);
    expect(result).toEqual([
      { id: 1, name: 'Удар', description: 'Сильный удар', icon: 'icon1.png' },
      { id: 2, name: 'Защита', description: 'Блокирует урон', icon: 'icon2.png' },
    ]);
  });

  test('должна подставлять дефолтное описание, если его нет', () => {
    const character = {
      special: [
        { id: 1, name: 'Секретный удар', icon: 'icon.png' },
      ],
    };

    const result = getSpecials(character);
    expect(result).toEqual([
      { id: 1, name: 'Секретный удар', description: 'Описание недоступно', icon: 'icon.png' },
    ]);
  });

  test('должна корректно работать с пустым массивом special', () => {
    const character = { special: [] };
    const result = getSpecials(character);
    expect(result).toEqual([]);
  });
});