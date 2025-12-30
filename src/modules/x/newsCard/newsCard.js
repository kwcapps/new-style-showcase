import { api } from '@kdcloudjs/kwc';
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDNewsCard extends KDMultiLang {
    @api instanceId;

    // 国际化相关词条 start
    newsUpdates;
    kwcLiveAnnouncement;
    enterpriseComprehensiveTraining;
    understandingEnvironmentalImpact;
    // 国际化相关词条 end

    // 国际化相关词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.newsUpdates = getLangMsg('card.news_updates');
            this.kwcLiveAnnouncement = getLangMsg('card.kwc_live_announcement');
            this.enterpriseComprehensiveTraining = getLangMsg('card.enterprise_comprehensive_training');
            this.understandingEnvironmentalImpact = getLangMsg('card.understanding_environmental_impact');
        }
    }
}