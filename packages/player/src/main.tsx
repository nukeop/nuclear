import ReactDOM from 'react-dom/client';

import '@nuclearplayer/tailwind-config';
import '@nuclearplayer/themes';
import '@nuclearplayer/i18n';

import { startApp } from './startApp';

const root = ReactDOM.createRoot(document.getElementById('root')!);
await startApp(root);
