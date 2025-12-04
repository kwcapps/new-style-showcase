import { api, track } from '@kdcloudjs/kwc';
import { getImageUrl } from '../../../utils/common';
import { toolBg } from './images';
import KDMultiLang from '../multiLang/multiLang.js';

const sortOptions = [
    { label: 'sort1', value: 'sort1' },
    { label: 'sort2', value: 'sort2' },
    { label: 'sort3', value: 'sort3' },
    { label: 'sort4', value: 'sort4' }
];

const dateOptions = [
    { label: 'Year', value: 'Year' },
    { label: 'Month', value: 'Month' },
    { label: 'Day', value: 'Day' },
];

const person1 = getImageUrl('images/person1.png');
const person2 = getImageUrl('images/person2.png');
const person3 = getImageUrl('images/person3.png');
const person4 = getImageUrl('images/person4.png');
const person5 = getImageUrl('images/person5.png');

export default class KDMain extends KDMultiLang {
    @api instanceId;

    // 国际化相关词条 start
    common_tools;
    more;
    hi_good_morning;
    agent_intro;
    business_travel;
    my_team;
    leave_application;
    performance;
    learning_documents;
    personal_information;
    upcoming_tasks;
    sort_by;
    filter;
    client_feedback_revisions;
    client_feedback_description;
    task_progress;
    design_mood_board;
    design_mood_board_description;
    ui_tweaks;
    ui_tweaks_description;
    scheduled_meetings;
    project_team_meeting;
    meeting_with_client;
    tasks_completed;
    tasks_in_progress;
    news_updates;
    kwc_live_announcement;
    enterprise_comprehensive_training;
    understanding_environmental_impact;
    // 国际化相关词条 end

    @track sortOptions = sortOptions;
    @track dateOptions = dateOptions;
    @api sortValue = '';
    @track dateValue = 'Month';

    @track toolsBg = toolBg;

    @track person1 = [person1, person2, person3];
    @track person2 = [person4, person5];
    @track person3 = [person2];

    @track info1 = { msg: 2, attach: 2 };
    @track info2 = { attach: 1 };
    @track info3 = { msg: 1 };

    get clockUrl() {
        return getImageUrl('images/clock.svg');
    }

    get rightArrowUrl() {
        return getImageUrl('images/right-arrow.svg');
    }

    get leftArrowGrayUrl() {
        return getImageUrl('images/left-arrow-gray.svg');
    }

    get rightArrowGrayUrl() {
        return getImageUrl('images/right-arrow-gray.svg');
    }

    get sunUrl() {
        return getImageUrl('images/sun.png');
    }

    get toolUrl1() {
        return getImageUrl('images/card1.svg');
    }

    get toolUrl2() {
        return getImageUrl('images/card2.svg');
    }

    get toolUrl3() {
        return getImageUrl('images/card3.svg');
    }

    get toolUrl4() {
        return getImageUrl('images/card4.svg');
    }

    get toolUrl5() {
        return getImageUrl('images/card5.svg');
    }

    get toolUrl6() {
        return getImageUrl('images/card6.svg');
    }

    get toolBgStyle() {
        return `background-image: url(${this.toolsBg})`;
    }

    get bnnerBg() {
        const bgUrl = getImageUrl('images/bg.png');
        return `background-image: url(${bgUrl})`;
    }

    get arrowIconToken() {
        const leftArrowGray = getImageUrl('images/left-arrow-gray.svg');
        const rightArrowGray = getImageUrl('images/right-arrow-gray.svg');
        return `--kdds-arrow-left: url(${leftArrowGray}); --kdds-arrow-right: url(${rightArrowGray});`;
    }

    // 国际化相关词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.common_tools = getLangMsg('card.common_tools');
            this.more = getLangMsg('card.more');
            this.hi_good_morning = getLangMsg('card.hi_good_morning');
            this.agent_intro = getLangMsg('card.agent_intro');
            this.business_travel = getLangMsg('card.business_travel');
            this.my_team = getLangMsg('card.my_team');
            this.leave_application = getLangMsg('card.leave_application');
            this.performance = getLangMsg('card.performance');
            this.learning_documents = getLangMsg('card.learning_documents');
            this.personal_information = getLangMsg('card.personal_information');
            this.upcoming_tasks = getLangMsg('card.upcoming_tasks');

            this.sort_by = getLangMsg('card.sort_by');
            this.filter = getLangMsg('card.filter');
            this.client_feedback_revisions = getLangMsg('card.client_feedback_revisions');
            this.client_feedback_description = getLangMsg('card.client_feedback_description');
            this.task_progress = getLangMsg('card.task_progress');
            this.design_mood_board = getLangMsg('card.design_mood_board');
            this.design_mood_board_description = getLangMsg('card.design_mood_board_description');
            this.ui_tweaks = getLangMsg('card.ui_tweaks');
            this.ui_tweaks_description = getLangMsg('card.ui_tweaks_description');

            this.scheduled_meetings = getLangMsg('card.scheduled_meetings');
            this.project_team_meeting = getLangMsg('card.project_team_meeting');
            this.meeting_with_client = getLangMsg('card.meeting_with_client');
            this.tasks_completed = getLangMsg('card.tasks_completed');
            this.tasks_in_progress = getLangMsg('card.tasks_in_progress');
            this.news_updates = getLangMsg('card.news_updates');
            this.kwc_live_announcement = getLangMsg('card.kwc_live_announcement');
            this.enterprise_comprehensive_training = getLangMsg('card.enterprise_comprehensive_training');
            this.understanding_environmental_impact = getLangMsg('card.understanding_environmental_impact');
        }
    }
}