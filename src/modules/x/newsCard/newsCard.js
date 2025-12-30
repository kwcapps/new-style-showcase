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
        if (this.getLangMsg) {
            this.newsUpdates = this.getLangMsg('card.news_updates');
            this.kwcLiveAnnouncement = this.getLangMsg('card.kwc_live_announcement');
            this.enterpriseComprehensiveTraining = this.getLangMsg('card.enterprise_comprehensive_training');
            this.understandingEnvironmentalImpact = this.getLangMsg('card.understanding_environmental_impact');
        }
    }
}