# 手机号生成器 - 国家数据维护指南

## 如何添加新国家

只需在 `lib/phoneCountries.ts` 文件的 `phoneCountries` 数组中添加新的国家配置即可。

### 配置格式

```typescript
{
  code: 'XX',           // 国家代码（ISO 3166-1 alpha-2）
  name: '国家名称',      // 显示名称（中文）
  dialCode: '+XX',      // 国际电话区号
  format: 'XX XXX XXXX', // 号码格式（X 代表数字，空格表示分隔）
  digitCount: 9         // 号码位数（不含国家码）
}
```

### 示例 1: 添加日本

```typescript
{
  code: 'JP',
  name: '日本',
  dialCode: '+81',
  format: 'XX XXXX XXXX',
  digitCount: 10
}
```

### 示例 2: 添加英国

```typescript
{
  code: 'GB',
  name: '英国',
  dialCode: '+44',
  format: 'XXXX XXX XXX',
  digitCount: 10
}
```

### 示例 3: 添加德国

```typescript
{
  code: 'DE',
  name: '德国',
  dialCode: '+49',
  format: 'XXX XXXXXXX',
  digitCount: 10
}
```

## 完整添加步骤

1. 打开 `lib/phoneCountries.ts` 文件
2. 在 `phoneCountries` 数组末尾添加新国家配置
3. 保存文件
4. 刷新页面即可看到新国家

### 快速批量添加模板

```typescript
export const phoneCountries: PhoneCountry[] = [
  // 现有国家...

  // 亚洲
  { code: 'JP', name: '日本', dialCode: '+81', format: 'XX XXXX XXXX', digitCount: 10 },
  { code: 'KR', name: '韩国', dialCode: '+82', format: 'XX XXXX XXXX', digitCount: 10 },
  { code: 'IN', name: '印度', dialCode: '+91', format: 'XXXXX XXXXX', digitCount: 10 },
  { code: 'TH', name: '泰国', dialCode: '+66', format: 'XX XXX XXXX', digitCount: 9 },
  { code: 'VN', name: '越南', dialCode: '+84', format: 'XX XXX XXXX', digitCount: 9 },
  { code: 'SG', name: '新加坡', dialCode: '+65', format: 'XXXX XXXX', digitCount: 8 },
  { code: 'MY', name: '马来西亚', dialCode: '+60', format: 'XX XXX XXXX', digitCount: 9 },
  { code: 'ID', name: '印度尼西亚', dialCode: '+62', format: 'XXX XXX XXXX', digitCount: 10 },
  { code: 'PH', name: '菲律宾', dialCode: '+63', format: 'XXX XXX XXXX', digitCount: 10 },

  // 欧洲
  { code: 'GB', name: '英国', dialCode: '+44', format: 'XXXX XXX XXX', digitCount: 10 },
  { code: 'DE', name: '德国', dialCode: '+49', format: 'XXX XXXXXXX', digitCount: 10 },
  { code: 'FR', name: '法国', dialCode: '+33', format: 'X XX XX XX XX', digitCount: 9 },
  { code: 'IT', name: '意大利', dialCode: '+39', format: 'XXX XXX XXXX', digitCount: 10 },
  { code: 'ES', name: '西班牙', dialCode: '+34', format: 'XXX XX XX XX', digitCount: 9 },
  { code: 'RU', name: '俄罗斯', dialCode: '+7', format: 'XXX XXX XX XX', digitCount: 10 },
  { code: 'NL', name: '荷兰', dialCode: '+31', format: 'X XXXXXXXX', digitCount: 9 },
  { code: 'SE', name: '瑞典', dialCode: '+46', format: 'XX XXX XX XX', digitCount: 9 },
  { code: 'CH', name: '瑞士', dialCode: '+41', format: 'XX XXX XX XX', digitCount: 9 },

  // 美洲
  { code: 'US', name: '美国', dialCode: '+1', format: 'XXX XXX XXXX', digitCount: 10 },
  { code: 'CA', name: '加拿大', dialCode: '+1', format: 'XXX XXX XXXX', digitCount: 10 },
  { code: 'BR', name: '巴西', dialCode: '+55', format: 'XX XXXXX XXXX', digitCount: 11 },
  { code: 'MX', name: '墨西哥', dialCode: '+52', format: 'XXX XXX XXXX', digitCount: 10 },
  { code: 'AR', name: '阿根廷', dialCode: '+54', format: 'XX XXXX XXXX', digitCount: 10 },

  // 大洋洲
  { code: 'AU', name: '澳大利亚', dialCode: '+61', format: 'XXX XXX XXX', digitCount: 9 },
  { code: 'NZ', name: '新西兰', dialCode: '+64', format: 'XX XXX XXXX', digitCount: 9 },

  // 非洲
  { code: 'ZA', name: '南非', dialCode: '+27', format: 'XX XXX XXXX', digitCount: 9 },
  { code: 'EG', name: '埃及', dialCode: '+20', format: 'XXX XXX XXXX', digitCount: 10 },
  { code: 'NG', name: '尼日利亚', dialCode: '+234', format: 'XXX XXX XXXX', digitCount: 10 },
];
```

## 注意事项

1. **国家代码**：使用标准的 ISO 3166-1 alpha-2 代码
2. **格式化**：空格用于显示分隔，使号码更易读
3. **位数计算**：digitCount 不包含国家码，只计算本地号码位数
4. **第一位数字**：系统会自动确保第一位数字不为 0（1-9 之间）
5. **唯一性**：确保每个国家的 code 是唯一的

## 常见手机号格式参考

- 8位：新加坡、马尔代夫
- 9位：多数欧洲国家、部分亚洲国家
- 10位：美国、加拿大、中国、印度、日本、韩国
- 11位：巴西

## 测试建议

添加新国家后，建议：
1. 选择该国家并生成几个号码
2. 检查格式是否正确
3. 验证位数是否符合该国标准
4. 确认国际区号显示正确

---

**当前支持**: 4 个国家
**目标**: 239 个国家
