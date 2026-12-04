import { render, screen } from '@testing-library/react';
import i18n from './i18n';
import App from './App.jsx';

test('renders the home page preview sections', async () => {
  render(<App />);
  expect(await screen.findByText(i18n.t('preview.title'))).toBeInTheDocument();
});
