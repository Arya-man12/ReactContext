import {screen,render,fireEvent} from '@testing-library/react'
import LoginForm from './LoginForm'
describe('LoginForm',() => {
    test('renders login form',() => {
        render(<LoginForm/>)
        expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByRole('button',{name:/submit/i})).toBeInTheDocument();
    });
    test('updates username field',() => {
        render(<LoginForm/>)
        const usernameInput=screen.getByLabelText(/username/i);
        fireEvent.change(usernameInput,{target:{value:'testuser'}});
        expect(usernameInput).toHaveValue('testuser');
    });
}
);