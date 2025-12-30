import { api, track } from '@kdcloudjs/kwc';
import { getRemoteUrl } from '@/utils/common';
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDSearchbar extends KDMultiLang {
    @track isMobile = false; // TODO：待优化


    @api instanceId;
    placeholder = 'Intelligent service matching based on your needs';

    get searchIcon() {
        const path = this.isMobile ? 'images/search.svg' : 'images/star.png';
        return getRemoteUrl(path);
    }

    // 国际化词条初始化
    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('resize', () => {
            this.isMobile = window.innerWidth < 768;
        });

        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.placeholder = getLangMsg('search.intelligent_service_matching');
        }
    }

    renderedCallback() {
        this.isMobile = window.innerWidth < 768;
    }
}