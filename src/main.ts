import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/instrument-serif/400-italic.css';
import './styles/index.css';
import { createApp } from './app';

const root = document.getElementById('app');
if (!root) throw new Error('Elemen #app tidak ditemukan');
createApp(root);
