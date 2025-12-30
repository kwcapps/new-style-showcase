import { api, track } from '@kdcloudjs/kwc';
import { getRemoteUrl } from '../../../utils/common';
import KDMultiLang from '../multiLang/multiLang.js';

const sortOptions = [
    { label: 'sort1', value: 'sort1' },
    { label: 'sort2', value: 'sort2' },
    { label: 'sort3', value: 'sort3' },
    { label: 'sort4', value: 'sort4' }
];

const person1 = getRemoteUrl('images/person1.png');
const person2 = getRemoteUrl('images/person2.png');
const person3 = getRemoteUrl('images/person3.png');
const person4 = getRemoteUrl('images/person4.png');
const person5 = getRemoteUrl('images/person5.png');

export default class KDTodoCard extends KDMultiLang {
    @api instanceId;

    // 国际化相关词条 start
    upcomingTasks;
    // 国际化相关词条 end

    @track sortOptions = sortOptions;

    @track person1 = [person1, person2, person3];
    @track person2 = [person4, person5];
    @track person3 = [person2];

    @track info1 = { msg: 2, attach: 2, content: 'card.client_feedback_description1' };
    @track info2 = { attach: 1, content: 'card.client_feedback_description2' };
    @track info3 = { msg: 1, content: 'card.client_feedback_description3' };

    @track timeSlots = ['10:00 am', '11:00 am', '12:00 am', '01:00 pm', '02:00 pm'];

    // 国际化相关词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.upcomingTasks = getLangMsg('card.upcoming_tasks');
        }
    }
}