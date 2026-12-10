import { fireEvent, render, screen } from "@testing-library/react"
import ResContainer from "../components/ResContainer"
import MOCK_RES_CONTAINER_LIST from "../mocks/resContainerList.json"
import { act } from "react"
import { BrowserRouter } from "react-router-dom"
import userEvent from "@testing-library/user-event"

// Mock Fetch function
globalThis.fetch = jest.fn(() => {
    return Promise.resolve({
        ok: true,
        json: () => {
            return Promise.resolve(MOCK_RES_CONTAINER_LIST);
        }
    })
})

describe("Restaurants List - Integration Testing", () => {
    it("Should search restaurant list for burger input", async() => {
        const user = userEvent.setup();
        // act() is a helper function that ensures all state updates, effects (useEffect), and DOM updates finish executing before your test makes assertions.
        await act(async ()=> 
            render(
                <BrowserRouter>
                    <ResContainer/>
                </BrowserRouter>
            )
        )
        // Cards length Before Search
        const cardsBeforeSearch = screen.getAllByTestId("restCard");
        expect(cardsBeforeSearch.length).toBe(9);
        
        // find the Search button
        const searchBtn = screen.getByRole("button", {name: "Search"});
        // console.log(searchBtn);
        
        // find the Search input
        const searchInput = screen.getByTestId("searchInput");
        
        // enter burger text in the input
        // fireEvent.change({target: {value: "burger"}})
        await user.type(searchInput, "burger");
        
        // now click on Search button
        await user.click(searchBtn);
        
        // Cards length after Search
        const cardsAfterSearch = screen.getAllByTestId("restCard");
        expect(cardsAfterSearch.length).toBe(1);
    });

    it("Should filter top rated restaurants", async() => {
        const user = userEvent.setup();
        await act(async() => render(
            <BrowserRouter>
                <ResContainer/>
            </BrowserRouter>
        ))
        // Cards before Search
        const cardsBeforeFilter = screen.getAllByTestId("restCard");
        expect(cardsBeforeFilter.length).toBe(9);

        const topRatedRestaurantsBtn = screen.getByRole("button", {name: "Top Rated Restaurants"});
        
        // Cards After search
        await user.click(topRatedRestaurantsBtn);
        const cardsAfterFilter = screen.getAllByTestId("restCard");
        expect(cardsAfterFilter.length).toBe(5);
    })
})