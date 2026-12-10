import { render, screen } from "@testing-library/react"
import ResCard from "../components/ResCard"
import MOCK_DATA from "../mocks/resCardMock.json"
import withTopRatedLabel from "../utils/withTopRatedLabel"

const ResCardWithTopRatedLabel = withTopRatedLabel(ResCard);

describe("ResCard Component test cases", () => {
    it("Should render ResCard Component with props data", () => {
        render(<ResCard restaurantData ={{info: MOCK_DATA}}/>)
        const restaurantName = screen.getByText("Pasta Palace");
        expect(restaurantName).toBeInTheDocument();
    })

    it("Should render ResCard Component with TopRated Label(HOC)", () => {
        render(<ResCardWithTopRatedLabel restaurantData={{info: MOCK_DATA}} />)
        expect(screen.getByText("Top Rated")).toBeInTheDocument()
        expect(screen.getByText("Pasta Palace")).toBeInTheDocument()
    })
})