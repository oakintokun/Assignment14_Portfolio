import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.pushState({}, '', '/');
});

test('renders the portfolio owner name', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: /Oluwadamilola Akintokun/i,
    })
  ).toBeInTheDocument();
});

test('renders the main navigation links', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Work' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Skills' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Resources' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Developer Setup' })).toBeInTheDocument();
});

test('renders the GitHub profile link', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'View GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/oakintokun'
  );
});

test('navigates to the Work page', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Work' }));

  expect(window.location.pathname).toBe('/work');
});

test('renders the Explore My Work button', () => {
  render(<App />);

  expect(screen.getByRole('button', { name: 'Explore My Work' })).toBeInTheDocument();
});
