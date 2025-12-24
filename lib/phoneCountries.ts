// 手机号国家配置
export interface PhoneCountry {
  code: string;
  name: string;
  dialCode: string;
  format: string; // X 代表数字
  digitCount: number; // 号码位数（不含国家码）
}

// 国家配置列表 - 便于维护和扩展
export const phoneCountries: PhoneCountry[] = [
  {
    code: 'AF',
    name: '阿富汗',
    dialCode: '+93',
    format: 'XX XXX XXXX',
    digitCount: 9
  },
  {
    code: 'AL',
    name: '阿尔巴尼亚',
    dialCode: '+355',
    format: 'XX XXX XXXX',
    digitCount: 9
  },
  {
    code: 'DZ',
    name: '阿尔及利亚',
    dialCode: '+213',
    format: 'XXX XX XX XX',
    digitCount: 9
  },
  {
    code: 'AS',
    name: '美属萨摩亚',
    dialCode: '+1',
    format: 'XXX XXX XXXX',
    digitCount: 10
  }
];

// 生成随机数字
function randomDigit(min: number = 0, max: number = 9): string {
  const randomBuffer = new Uint32Array(1);
  crypto.getRandomValues(randomBuffer);
  return (min + (randomBuffer[0] % (max - min + 1))).toString();
}

// 生成单个手机号
export function generateSinglePhone(country: PhoneCountry): string {
  let phone = country.format;

  // 特殊处理：第一位数字通常不为0
  let isFirstDigit = true;

  phone = phone.replace(/X/g, () => {
    if (isFirstDigit) {
      isFirstDigit = false;
      return randomDigit(1, 9);
    }
    return randomDigit(0, 9);
  });

  return `${country.dialCode} ${phone}`;
}

// 批量生成手机号
export function generatePhones(country: PhoneCountry, count: number): string[] {
  const phones: string[] = [];
  const maxCount = Math.min(count, 1000); // 限制最大数量

  for (let i = 0; i < maxCount; i++) {
    phones.push(generateSinglePhone(country));
  }

  return phones;
}

// 根据国家代码获取国家信息
export function getCountryByCode(code: string): PhoneCountry | undefined {
  return phoneCountries.find(c => c.code === code);
}
