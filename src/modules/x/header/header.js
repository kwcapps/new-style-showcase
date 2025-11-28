import { api } from '@kdcloudjs/kwc';
import { CURRENT_USER } from '@/utils/constants';
import { getImageUrl } from '@/utils/common';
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
    currentUser = CURRENT_USER;

    handleTabChange = (value) => {
        this.currentTab = value;
    };

    get avatarUrl() {
        return getImageUrl('images/person2.png');
    }

    get logoUrl() {
        return getImageUrl('images/logo.svg');
    }

    get dropDownUrl() {
        return getImageUrl('images/bottom-arrow.svg');
    }

    get natificatUrl() {
        return getImageUrl('images/bell.svg');
    }

    get settingUrl() {
        return getImageUrl('images/setting.svg');
    }

    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.tabLabel1 = getLangMsg('header.my_workbench');
            this.tabLabel2 = getLangMsg('header.agent_development_platform');
            this.tabLabel3 = getLangMsg('header.chatai_home_page');
            this.tabLabel4 = getLangMsg('header.custom_development_platform');
            this.tabLabel5 = getLangMsg('header.data_analysis');
            this.role = getLangMsg('header.role');
            this.tabs = (new Array(5).fill('a')).map((item, index) => ({
                label: this[`tabLabel${index + 1}`],
                value: this[`tabLabel${index + 1}`]
            }));
            console.log('tabs: ', this.tabs);
        }
    }
}