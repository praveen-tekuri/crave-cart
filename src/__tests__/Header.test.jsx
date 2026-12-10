import { render, screen, fireEvent } from "@testing-library/react"
import Header from "../components/Header"
import { BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import appStore from "../store/appStore"
import AppProvider from "../context/AppContext"
import userEvent from "@testing-library/user-event"

describe("Header Component test cases", () => {
  it("Should load Header component with a Switch to Light theme button", () => {
    render(
      <AppProvider>
        <BrowserRouter>
          <Provider store={appStore}>
            <Header/>
          </Provider>
        </BrowserRouter>
      </AppProvider>
    )
    const switchToLightThemeBtn = screen.getByRole("button", {name: "Switch to Light theme"});
    expect(switchToLightThemeBtn).toBeInTheDocument();
  });
  
  it("Should load Header component with Cart Items 0", () => {
    render(
      <AppProvider>
        <BrowserRouter>
          <Provider store={appStore}>
            <Header/>
          </Provider>
        </BrowserRouter>
      </AppProvider>
    )
    const cartItems = screen.getByText("Cart - (0)"); // Can also use RegX (/Cart/)
    expect(cartItems).toBeInTheDocument();
  });

  it("Should Change Login button to Logout on click using fireEvent", () => {
    render(
      <AppProvider>
        <BrowserRouter>
          <Provider store={appStore}>
            <Header/>
          </Provider>
        </BrowserRouter>
      </AppProvider>
    )
    const loginText = screen.getByRole("button", {name: "login"});
    fireEvent.click(loginText);

    const logoutText = screen.getByRole("button", {name: "logout"});
    expect(logoutText).toBeInTheDocument();    
  });

  // Prefer userEvent for events
  it("Should Change Switch to Light theme to Switch to Dark theme on click using userEvent", async() => {
    
    // 1. Initialize userEvent before rendering
    const user = userEvent.setup();
    
    // 2. Render the component
    render(
      <AppProvider>
        <BrowserRouter>
          <Provider store={appStore}>
            <Header/>
          </Provider>
        </BrowserRouter>
      </AppProvider>
    )
    
    // 3. Find the button using getByRole
    const loginText = screen.getByRole("button", {name: "Switch to Light theme"});
    
    // 4. Simulate the click (must use await)
    await user.click(loginText);
    
    const logoutText = screen.getByRole("button", {name: "Switch to Dark theme"});
    
    // 5. Assert the updated UI
    expect(logoutText).toBeInTheDocument();    
  });
})