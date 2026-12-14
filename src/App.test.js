// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockMintKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockMintKit/i);
    expect(titleElement).toBeInTheDocument();
});
