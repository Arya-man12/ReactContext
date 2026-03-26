import { use } from "react"
import { useState } from "react"
import DepartmentForm from "./DepartmentForm"
import { describe } from "vitest"
import {screen,render,fireEvent} from '@testing-library/react'
describe('DepartmentForm',() => {
    test('renders department form',() => {
        render(<DepartmentForm/>) 
        expect(screen.getByLabelText(/Department form/i)).toBeInTheDocument();
    });
    test('updates department selection',() => {
        render(<DepartmentForm/>)
        const selectInput=screen.getByLabelText(/Department form/i);
        fireEvent.change(selectInput,{target:{value:'HR'}});
        expect(selectInput).toHaveValue('HR');
    });});