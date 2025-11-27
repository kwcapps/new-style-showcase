import { createElement } from '@kdcloudjs/kwc';
import { loadStyle } from 'kingdee/platformResourceLoader';

(async () => {
    const { default: App } = await import('x/app');
    const elm = createElement('x-app', { is: App });
    document.body.appendChild(elm);
    loadStyle(document.head, '/css/base.css');
    loadStyle(document.head, '/css/header.css');
})();