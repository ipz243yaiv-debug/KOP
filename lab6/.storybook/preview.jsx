import '../src/index.css';
import '../src/ui/atoms/ui.css';
import './preview.css';

export const tags = ['autodocs'];

export const globalTypes = {
  theme: { description: 'Тема оформлення', toolbar: { title: 'Тема', items: ['light', 'dark'] } },
};
export const initialGlobals = { theme: 'light' };
export const decorators = [(Story, context) => <div className={`app-shell storybook-preview ${context.globals.theme === 'dark' ? 'theme-dark' : ''}`}><Story /></div>];
