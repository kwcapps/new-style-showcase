import { api, KingdeeElement, track } from '@kdcloudjs/kwc';
import { getComponentContext } from '../../../index';

export default class MultiLang extends KingdeeElement {
    @api instanceId;
    ctx;
    @track isMobile = false;

    connectedCallback() {
        const ctx = getComponentContext(this.instanceId);
        if (ctx) {
            this.ctx = ctx;
        }

        window.addEventListener('resize', () => {
            this.isMobile = window.innerWidth < 768;
        });
    }

    renderedCallback() {
        this.isMobile = window.innerWidth < 768;
    }
}