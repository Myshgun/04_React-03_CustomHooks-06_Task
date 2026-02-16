# `useToggle` - React Hook для переключения между значениями (усложненный)

Кастомный React хук для циклического переключения между значениями. Поддерживает массивы любых значений и классический режим `true/false`.

## Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/ваш-юзернейм/репозиторий.git

# Перейти в папку проекта
cd репозиторий

# Установить зависимости
npm install

# Запустить проект (Vite)
npm run dev
```

## Файлы хука

### `useToggle.ts`

```typescript
import { useReducer } from "react";
import type {
	ToggleReducer,
	ToggleState,
	ToggleValue,
	UseToggle,
} from "./types";

const toggleReducer: ToggleReducer = (state, action) => {
	switch (action.type) {
		case "TOGGLE":
			return {
				...state,
				currentIndex: (state.currentIndex + 1) % state.values.length,
			};
		case "SET": {
			const newIndex = state.values.indexOf(action.value);
			if (newIndex === -1) return state;
			return {
				...state,
				currentIndex: newIndex,
			};
		}
		default:
			return state;
	}
};

export const useToggle: UseToggle = (defaultValues) => {
	const isBooleanMode = !defaultValues || defaultValues.length === 0;

	const initialState: ToggleState = isBooleanMode
		? {
				values: [true, false],
				currentIndex: 0,
			}
		: {
				values: defaultValues,
				currentIndex: 0,
			};

	const [state, dispatch] = useReducer(toggleReducer, initialState);

	const toggle = (newValue?: ToggleValue) => {
		if (newValue !== undefined) {
			dispatch({ type: "SET", value: newValue });
		} else {
			dispatch({ type: "TOGGLE" });
		}
	};

	return [state.values[state.currentIndex], toggle];
};
```

### `types.ts`

```typescript
export type ToggleValue = string | boolean | number;

export type ToggleState = {
	values: ToggleValue[];
	currentIndex: number;
};

type ToggleAction =
	| {
			type: "TOGGLE";
	  }
	| {
			type: "SET";
			value: ToggleValue;
	  };

export type ToggleReducer = (
	state: ToggleState,
	action: ToggleAction,
) => ToggleState;

export type UseToggle = (
	defaultValues?: ToggleValue[],
) => [value: ToggleValue, toggle: (newValue?: ToggleValue) => void];
```

## Использование

```tsx
import { useToggle } from "./useToggle";

function App() {
	const [value, toggle] = useToggle(["blue", "orange", "cyan", "teal"]);

	return <button onClick={() => toggle()}>{value}</button>;
}

export default App;
```

## API хука

### Параметры

| Параметр        | Тип                           | Описание                                                                       |
| --------------- | ----------------------------- | ------------------------------------------------------------------------------ |
| `defaultValues` | `ToggleValue[]` (опционально) | Массив значений для переключения. Если не указан, используется `[true, false]` |

### Возвращаемое значение

Хук возвращает кортеж (массив) из двух элементов:

```typescript
const [value, toggle] = useToggle();
```

| Элемент  | Тип                                | Описание                          |
| -------- | ---------------------------------- | --------------------------------- |
| `value`  | `ToggleValue`                      | Текущее значение                  |
| `toggle` | `(newValue?: ToggleValue) => void` | Функция для переключения значений |

## Как это работает

1. **Инициализация**: Хук принимает массив значений или ничего (тогда используется `[true, false]`)
2. **Хранение состояния**: `useReducer` хранит массив значений и текущий индекс
3. **Переключение**:
    - Без аргумента → переходит к следующему значению по кругу
    - С аргументом → устанавливает указанное значение (если оно есть в массиве)
4. **Цикличность**: После последнего значения переходит к первому

## Примеры использования

### 1. Переключение цветов

```tsx
function ColorPicker() {
	const [color, toggleColor] = useToggle(["red", "green", "blue"]);

	return (
		<button
			style={{ backgroundColor: color }}
			onClick={() => toggleColor()}
		>
			Current: {color}
		</button>
	);
}
```

### 2. Переключение темы

```tsx
function ThemeSwitcher() {
	const [theme, toggleTheme] = useToggle(["light", "dark"]);

	useEffect(() => {
		document.body.className = theme;
	}, [theme]);

	return (
		<button onClick={() => toggleTheme()}>
			Switch to {theme === "light" ? "dark" : "light"} mode
		</button>
	);
}
```

### 3. Установка конкретного значения

```tsx
function SizeSelector() {
	const [size, setSize] = useToggle(["small", "medium", "large"]);

	return (
		<div>
			<p>Current size: {size}</p>
			<button onClick={() => setSize("small")}>Small</button>
			<button onClick={() => setSize("medium")}>Medium</button>
			<button onClick={() => setSize("large")}>Large</button>
			<button onClick={() => setSize()}>Next size</button>
		</div>
	);
}
```

### 4. Классический true/false toggle

```tsx
function Switch() {
	const [isOn, toggleIsOn] = useToggle();

	return (
		<div>
			<p>The switch is {isOn ? "ON" : "OFF"}</p>
			<button onClick={() => toggleIsOn()}>Toggle</button>
			<button onClick={() => toggleIsOn(true)}>Turn On</button>
			<button onClick={() => toggleIsOn(false)}>Turn Off</button>
		</div>
	);
}
```

### 5. Числовые значения

```tsx
function Rating() {
	const [rating, setRating] = useToggle([1, 2, 3, 4, 5]);

	return (
		<div>
			<p>
				Rating: {"★".repeat(rating)}
				{"☆".repeat(5 - rating)}
			</p>
			<button onClick={() => setRating()}>Next rating</button>
		</div>
	);
}
```

### 6. Множественные переключатели

```tsx
function Filters() {
	const [sortBy, toggleSort] = useToggle(["price", "rating", "date"]);
	const [order, toggleOrder] = useToggle(["asc", "desc"]);

	return (
		<div>
			<p>
				Sort by: {sortBy} ({order})
			</p>
			<button onClick={() => toggleSort()}>Change sort field</button>
			<button onClick={() => toggleOrder()}>Change order</button>
		</div>
	);
}
```

## Особенности

✅ **Универсальность**: Работает с любыми типами значений (строки, числа, булевы)
✅ **Гибкость**: Можно переключать по порядку или устанавливать конкретное значение
✅ **Цикличность**: Автоматически переходит к первому значению после последнего
✅ **TypeScript**: Полная типизация
✅ **useReducer**: Использует reducer для управления сложной логикой

## Ограничения

⚠️ **Поиск значения**: При использовании `SET` ищет значение через `indexOf` (строгое сравнение)
⚠️ **Типы значений**: Массив должен содержать значения одного типа (все строки, все числа или все булевы)

## Лицензия

MIT License

Copyright (c) 2024 mexanoid11@mail.ru

Данная лицензия разрешает лицам, получившим копию данного программного обеспечения и сопутствующей документации (в дальнейшем именуемыми «Программное Обеспечение»), безвозмездно использовать Программное Обеспечение без ограничений, включая неограниченное право на использование, копирование, изменение, слияние, публикацию, распространение, сублицензирование и/или продажу копий Программного Обеспечения, а также лицам, которым предоставляется данное Программное Обеспечение, при соблюдении следующих условий:

Указанное выше уведомление об авторском праве и данные условия должны быть включены во все копии или значимые части данного Программного Обеспечения.

ДАННОЕ ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ ПРЕДОСТАВЛЯЕТСЯ «КАК ЕСТЬ», БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ, ЯВНО ВЫРАЖЕННЫХ ИЛИ ПОДРАЗУМЕВАЕМЫХ, ВКЛЮЧАЯ ГАРАНТИИ ТОВАРНОЙ ПРИГОДНОСТИ, СООТВЕТСТВИЯ ПО ЕГО КОНКРЕТНОМУ НАЗНАЧЕНИЮ И ОТСУТСТВИЯ НАРУШЕНИЙ, НО НЕ ОГРАНИЧИВАЯСЬ ИМИ. НИ В КАКОМ СЛУЧАЕ АВТОРЫ ИЛИ ПРАВООБЛАДАТЕЛИ НЕ НЕСУТ ОТВЕТСТВЕННОСТИ ПО КАКИМ-ЛИБО ИСКАМ, ЗА УЩЕРБ ИЛИ ПО ИНЫМ ТРЕБОВАНИЯМ, В ТОМ ЧИСЛЕ, ПРИ ДЕЙСТВИИ КОНТРАКТА, ДЕЛИКТЕ ИЛИ ИНОЙ СИТУАЦИИ, ВОЗНИКШИМ ИЗ-ЗА ИСПОЛЬЗОВАНИЯ ПРОГРАММНОГО ОБЕСПЕЧЕНИЯ ИЛИ ИНЫХ ДЕЙСТВИЙ С ПРОГРАММНЫМ ОБЕСПЕЧЕНИЕМ.
