import { render, screen } from '@testing-library/react';

jest.mock('./services/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

import App from './App';

test('renders login page content', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /find lost items faster/i });
  expect(heading).toBeInTheDocument();
});
