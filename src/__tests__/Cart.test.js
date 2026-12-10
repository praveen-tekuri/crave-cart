import { render, screen } from "@testing-library/react";
import ResCardMenu from "../components/ResCardMenu";
import userEvent from "@testing-library/user-event";
import { act } from "react";
import RES_MENU_MOCK_DATA from "../mocks/resMenuMock.json"
import { Provider } from "react-redux";
import appStore from "../store/appStore";
import Header from "../components/Header";
import AppProvider from "../context/AppContext";
import { BrowserRouter } from "react-router-dom";
import Cart from "../pages/Cart";

globalThis.fetch = jest.fn(() => {
    return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(RES_MENU_MOCK_DATA)
    })
})

describe("Cart functionality flow - Integration testing", () => {
    it("Should load restaurant menu component", async() => {
        const user = userEvent.setup();
        await act(async() => 
            render(
                <BrowserRouter>
                    <Provider store={appStore}>
                        <AppProvider>
                            <Header/>
                            <ResCardMenu/>
                            <Cart/>
                        </AppProvider>
                    </Provider>
                </BrowserRouter>
            )
        )

        const accordionHeader = screen.getByText("Smoothie Bowls 2");
        await user.click(accordionHeader);
        expect(screen.getAllByTestId("foodItems").length).toBe(2); // resMenu(ResCategoryContent) => foodItems
        
        expect(screen.getByText("Cart - (0)")).toBeInTheDocument();
        
        const addBtns = screen.getAllByRole("button", {name: "Add"});

        await user.click(addBtns[0]);
        expect(screen.getByText("Cart - (1)")).toBeInTheDocument();
        
        await user.click(addBtns[1]);
        expect(screen.getByText("Cart - (2)")).toBeInTheDocument();
        
        expect(screen.getAllByTestId("foodItems").length).toBe(4); // resMenu(ResCategoryContent) + Cart(reUsing ResCategoryContent) => foodItems
        
        await user.click(screen.getByRole("button", {name: "Clear Cart"}));
        expect(screen.getAllByTestId("foodItems").length).toBe(2); // resMenu(ResCategoryContent)

        expect(screen.getByText("You don't have items in the cart, please Add")).toBeInTheDocument();
    })
})