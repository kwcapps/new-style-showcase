import { api } from '@kdcloudjs/kwc';
import { getImageUrl } from '@/utils/common';
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDSearchbar extends KDMultiLang {
    @api instanceId;
    placeholder = 'Intelligent service matching based on your needs';

    get searchIcon() {
        const path = this.isMobile ? 'images/search.svg' : 'images/star.png';
        return getImageUrl(path);
    }
    get uploadIcon() {
        return getImageUrl('images/upload.svg');
    }
    get voiceIcon() {
        return getImageUrl('images/voice.svg');
    }
    // 国际化词条初始化
    connectedCallback() {
        super.connectedCallback();

        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.placeholder = getLangMsg('search.intelligent_service_matching');
        }
    }
}