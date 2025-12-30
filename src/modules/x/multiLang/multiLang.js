import { api, KingdeeElement, track } from '@kdcloudjs/kwc';
import { getComponentContext } from '../../../index';

export default class MultiLang extends KingdeeElement {
    @api instanceId;
    ctx;
    getLangMsg;

    connectedCallback() {
        const ctx = getComponentContext(this.instanceId);
        if (ctx) {
            this.ctx = ctx;
            this.getLangMsg = ctx.getLangMsg;
        }
    }
}