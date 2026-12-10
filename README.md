## 1. Initial Setup
- Project Setup
- Cleared unwanted files
- TailwindCSS configuration

## 2. Mock Data
- Header
- Restaurant Container
- Restaurant Card
- Layout Styles
- Props
- Rendering Mock Data
- Separating the Mock Data
## 3. Hooks
- useState
- Top Rated Restaurants filter
- virtual DOM
- Reconciliation
## 4. Connecting with Backend Service
- useEffect
- CORS Policy
- Error Handling
- Optional Chaining
- Conditional Rendering
- Shimmer UI 
## 5. Login Toggle
- Login Button functionality
## 6. Search Functionality
- Binding state variable to input, and updating state using onChange.
- On Search button click, filter the restaurants(Original), then update the state(a copy).
- Render a Copy.
## 7. Routing
- createBrowserRouter
- children routes
- Outlet
- RouterProvider
- Link
- useRouteError
- Dynamic Routing
    - useParams 
## 8. Class Components
- extends React.component
- Constructor(props)
- super(props)
- this.state = {}
- this.setState = ({})
- render()
- componentDidMount
- componentDidUpdate
- componentWillUnmount
## 9. Optimizing the app
- Single Responsibility principle
- customHooks
- onlineStatus
- Lazy Loading => Load code on demand
## 10. Data is the new Oil
- higher order component
- API Fix
- Uncontrolled Component
- State lifting
- Controlled Component
- Context API
## 11. Building the Store
- Redux Toolkit
- React Redux
- Cart
- Making ResCategoryContent Cmp loosely coupled to be reused.
    - Moving the redux logic to parent, so ResCategoryContent behaves independently
    - Add To Cart button on condition
- Updating price and default price with nullish collision
    - price/100 || defaultPrice/100 (left is falsy ? returns right value. fails in case of 0 amount)
    - (price ?? defaultPrice) / 100 (left is null / undefined ? returns right, will consider 0 amount)
- Removed showAddButton from the Cart Cmp
- Removing the item from the cart using the remove button
- AddToCart, Increment, Decrement Actions
- Improved Cart & ResCategoryContent Component

## Unit testing

This project uses Jest as the test runner, jsdom to provide a browser-like DOM, Babel to transform JSX, and React Testing Library to render components and exercise them as a user would.

### 1. Install the testing dependencies

For a new project, install Jest, its Babel transformer and DOM environment, Babel's JavaScript and React presets, and React Testing Library:

```sh
npm install --save-dev jest babel-jest jest-environment-jsdom \
  @babel/core @babel/preset-env @babel/preset-react \
  @testing-library/react @testing-library/jest-dom
```

### 2. Configure Babel to transform JavaScript and JSX

This project uses ES modules (`"type": "module"` in `package.json`). Name the Babel config `babel.config.cjs` so Node loads the config as CommonJS. The presets below let Jest run modern JavaScript and JSX in its Node test environment:

```js
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
}
```

### 3. Configure Jest for React components

Create `jest.config.cjs`:

```js
module.exports = {
  clearMocks: true,
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/src/**/*.test.[jt]s?(x)'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
}
```

- `testEnvironment: 'jsdom'` provides `window`, `document`, and other DOM APIs needed to render React components.
- `testMatch` discovers test files under `src` with names such as `UserFn.test.jsx`.
- `setupFilesAfterEnv` loads shared test matchers after Jest initializes.
- `transform` uses `babel-jest` to compile JSX before running the tests.
- `clearMocks` clears mock call history between tests.

### 4. Load the DOM matchers

Create `jest.setup.js` to import jest-dom and provide the text encoders that React Router expects when it is loaded in Jest's jsdom environment:

```js
import { TextDecoder, TextEncoder } from 'node:util'
import '@testing-library/jest-dom'

globalThis.TextEncoder ??= TextEncoder
globalThis.TextDecoder ??= TextDecoder
```

This adds DOM assertions such as `toBeInTheDocument()` to Jest's `expect`. Node's `TextEncoder` and `TextDecoder` implementations fill in the Web APIs missing from jsdom.

### 5. Add a test command

Add a test script to the `scripts` section of `package.json`:

```json
{
  "scripts": {
    "test": "jest"
  }
}
```

Run all tests once with `npm test`. Run Jest in watch mode during development with `npm test -- --watch`. To generate a coverage report, run `npm test -- --coverage`.

### 6. Write a component test

Place a test beside its component or in another folder under `src`, and give it a `.test.jsx` suffix. Import `render` and query helpers from React Testing Library. Prefer queries based on accessible text and roles, and assert visible behavior:

```jsx
import { fireEvent, render, screen } from '@testing-library/react'
import UserFn from './UserFn'

describe('UserFn', () => {
  it('renders the user details and increments both counters', () => {
    render(<UserFn name="Ada" location="London" />)

    expect(screen.getByText('Name: Ada')).toBeInTheDocument()
    expect(screen.getByText('Location: London')).toBeInTheDocument()
    expect(screen.getByText('Count1: 0')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))

    expect(screen.getByText('Count1: 1')).toBeInTheDocument()
  })
})
```

The project has this example in `src/class-components/UserFn.test.jsx`. Run it and the rest of the suite with `npm test`.

### 7. Keep test files lintable

The ESLint config declares Jest globals for `*.test.js`, `*.test.jsx`, `*.spec.js`, and `*.spec.jsx` files. This lets tests use `describe`, `it`, and `expect` without importing them. Run `npm run lint` to lint the project.

