import { render, screen } from "@testing-library/react"
import { FormComponent } from "../pages/Contact"

describe("Form Component test cases", () => {
    it("Should load the FormComponent", () => {
        // Render
        render(<FormComponent/>);
        // Query
        const heading = screen.getByRole("heading");
        // Assertion
        expect(heading).toBeInTheDocument();
    });
    it("Should load button inside the FormComponent", () => {
        render(<FormComponent/>);
        const button = screen.getByText("Submit");
        expect(button).toBeInTheDocument();
    });
    it("Should load input name inside the FormComponent", () => {
        render(<FormComponent/>);
        const inputName = screen.getByPlaceholderText("Message");
        expect(inputName).toBeInTheDocument();
    });
    it("Should load 2 input boxes inside the FormComponent", () => {
        render(<FormComponent/>);
        const inputs = screen.getAllByRole("textbox");
        expect(inputs.length).toBe(2);
    })
})