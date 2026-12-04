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