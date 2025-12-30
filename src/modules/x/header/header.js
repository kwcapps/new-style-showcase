import { api } from '@kdcloudjs/kwc';
import { getRemoteUrl } from '@/utils/common';
import KDMultiLang from '../multiLang/multiLang';

export default class KDHeader extends KDMultiLang {
    @api instanceId;

    tabLabel1;
    tabLabel2;
    tabLabel3;
    tabLabel4;
    tabLabel5;

    role = 'Designer';

    currentTab = '';
    tabs = [];
    src = ['images/person2.png'];
    alt = ['avatar'];

    handleTabChange = (value) => {
        this.currentTab = value;
    };

    get avatarUrl() {
        return getRemoteUrl('images/person2.png');
    }

    get logoUrl() {
        return getRemoteUrl('images/logo.svg');
    }

    get natificatUrl() {
        return getRemoteUrl('images/bell.svg');
    }

    get settingUrl() {
        return getRemoteUrl('images/setting.svg');
    }

    // 国际化相关词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.getLangMsg) {
            this.tabLabel1 = this.getLangMsg('header.my_workbench');
            this.tabLabel2 = this.getLangMsg('header.agent_development_platform');
            this.tabLabel3 = this.getLangMsg('header.chatai_home_page');
            this.tabLabel4 = this.getLangMsg('header.custom_development_platform');
            this.tabLabel5 = this.getLangMsg('header.data_analysis');
            this.role = this.getLangMsg('header.role');
            this.tabs = (new Array(5).fill('a')).map((item, index) => ({
                label: this[`tabLabel${index + 1}`],
                value: this[`tabLabel${index + 1}`]
            }));
        }
    }
}