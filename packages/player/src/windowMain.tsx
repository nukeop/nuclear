import ReactDOM from 'react-dom/client';

import '@nuclearplayer/tailwind-config';
import '@nuclearplayer/themes';
import '@nuclearplayer/i18n';

import { initWindowTemplate } from './windowTemplate';

const root = ReactDOM.createRoot(document.getElementById('root')!);
initWindowTemplate(root);
