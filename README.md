# React Redux Toolkit + createAsyncThunk User Fetch

Цей проєкт демонструє використання **Redux Toolkit** у React-додатку для централізованого управління станом, з фокусом на реалізацію асинхронного завантаження користувачів через `createAsyncThunk`. Обраний користувач, список користувачів, статус завантаження та помилки — зберігаються у глобальному Redux Store.

## Стек технологій
- **React + TypeScript**
- **Vite** (шаблон проєкту)
- **Redux Toolkit**
- **React Redux**
- **createAsyncThunk** (Redux Thunk)
- API-запит до [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)

## Структура
- `/redux/store.ts` — створення Redux Store:
  - підключає userSlice до кореневого редюсера
  - експортує типи AppDispatch, RootState

- `/redux/slices/userSlice.ts` — слайс користувача:
  - містить currentUser, users, isLoading, error
  - додано extraReducers для обробки fetchUsers (pending, fulfilled, rejected)
  - редюсер: setCurrentUser

- `/redux/asyncActions/fetchUsers.ts` — асинхронна дія:
  - реалізовано через createAsyncThunk
  - API-запит до JSONPlaceholder
  - імітація затримки через setTimeout
  - обробка помилок через rejectWithValue

- `/redux/selectors.ts` — селектори для доступу до стану:
  - selectUser, selectLoading, selectError

- `/redux/types.ts` — інтерфейс типу User

- `/components/UserList.tsx` — список користувачів:
  - виконує запит при монтуванні компонента
  - обробляє помилки, статус завантаження
  - дозволяє обрати користувача (встановлює його в Redux)
  - відображає компонент UserProfile

- `/components/UserProfile.tsx` — профіль користувача:
  - отримує поточного користувача з Redux через useSelector
  - відображає ID, ім’я, username, email
  - також показує тему та мову (поки статично)

- `/App.tsx` — головний контейнер, обгортає додаток у Redux Provider

## Що реалізовано

### 1. Redux Store
- Створено через `configureStore`
- Додано userReducer до кореневого редюсера
- Типізація через AppDispatch, RootState

### 2. userSlice
Стан:
- `currentUser`: обраний користувач
- `users`: масив користувачів
- `isLoading`: статус завантаження
- `error`: повідомлення про помилку

Редюсери:
- `setCurrentUser()` — встановлює користувача
- Обробка `fetchUsers` через `extraReducers`:
  - `pending` — запускає завантаження
  - `fulfilled` — зберігає користувачів
  - `rejected` — зберігає помилку

### 3. UserList
- При монтуванні викликає `dispatch(fetchUsers())`
- Виводить:
  - "Завантаження..." — якщо йде запит
  - Помилку — якщо запит не вдався
  - Список користувачів — після успішного отримання
- При кліку — викликає `setCurrentUser(user)`
- Компонент оптимізовано через `React.memo`

### 4. UserProfile
- Отримує `currentUser` зі стану Redux
- Виводить:
  - ID, ім’я, username, email
  - Тему та мову (тимчасово хардкодом)
- Якщо не обрано користувача — показує повідомлення

### 5. fetchUsers()
- Запит до `https://jsonplaceholder.typicode.com/users`
- Затримка 2с для симуляції реального завантаження
- Помилки обробляються через try/catch та `rejectWithValue`

## Як запустити

### 1. Клонувати репозиторій
```bash
git clone https://github.com/BieliaievaIryna/fullstack-hw46-react-redux-thunk
```
### 2. Встановити залежності
```bash
npm install
```

### 3. Запустити проєкт
```bash
npm run dev
```

## Демо
Розгорнуто на [Vercel](https://fullstack-hw46-react-redux-thunk.vercel.app/)

## Примітки
- Проєкт ініціалізовано через Vite
- Всі Redux стани зібрані в userSlice
- Асинхронні запити винесено в окремі файли (asyncActions)
- Селектори та типи зберігаються окремо
- Типізація через TypeScript (включно з AppDispatch і RootState)
- Компоненти оптимізовано через React.memo
- Повна документація міститься в цьому README.md

## Додатково виконано
- Централізоване управління станом через Redux Toolkit
- Дані користувачів передаються через Redux (без пропсів)
- Реалізовано обробку завантаження та помилок
- Весь код структуровано для підтримки масштабування