import { api, track } from '@kdcloudjs/kwc';
import { getRemoteUrl } from '../../../utils/common';
import { toolBg } from './images';
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDToolsCard extends KDMultiLang {
    @api instanceId;

    // 国际化相关词条 start
    commonTools;
    more;
    hiGoodMorning;
    agentIntro;
    businessTravel;
    myTeam;
    leaveApplication;
    performance;
    learningDocuments;
    personalInformation;
    // 国际化相关词条 end

    @track toolsBg = toolBg;

    get sunUrl() {
        return getRemoteUrl('images/sun.png');
    }

    get toolUrl1() {
        return getRemoteUrl('images/card1.svg');
    }

    get toolUrl2() {
        return getRemoteUrl('images/card2.svg');
    }

    get toolUrl3() {
        return getRemoteUrl('images/card3.svg');
    }

    get toolUrl4() {
        return getRemoteUrl('images/card4.svg');
    }

    get toolUrl5() {
        return getRemoteUrl('images/card5.svg');
    }

    get toolUrl6() {
        return getRemoteUrl('images/card6.svg');
    }

    get toolBgStyle() {
        return `background-image: url(${this.toolsBg})`;
    }

    get tools() {
        return [
            { name: this.businessTravel, iconUrl: this.toolUrl1 },
            { name: this.myTeam, iconUrl: this.toolUrl2 },
            { name: this.leaveApplication, iconUrl: this.toolUrl3 },
            { name: this.performance, iconUrl: this.toolUrl4 },
            { name: this.learningDocuments, iconUrl: this.toolUrl5 },
            { name: this.personalInformation, iconUrl: this.toolUrl6 }
        ];
    }

    // 国际化相关词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.commonTools = getLangMsg('card.common_tools');
            this.more = getLangMsg('card.more');
            this.hiGoodMorning = getLangMsg('card.hi_good_morning');
            this.agentIntro = getLangMsg('card.agent_intro');
            this.businessTravel = getLangMsg('card.business_travel');
            this.myTeam = getLangMsg('card.my_team');
            this.leaveApplication = getLangMsg('card.leave_application');
            this.performance = getLangMsg('card.performance');
            this.learningDocuments = getLangMsg('card.learning_documents');
            this.personalInformation = getLangMsg('card.personal_information');
        }
    }
}