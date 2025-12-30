import { api, track } from '@kdcloudjs/kwc';
import KDMultiLang from '../multiLang/multiLang.js';

const dateOptions = [
    { label: 'Year', value: 'Year' },
    { label: 'Month', value: 'Month' },
    { label: 'Day', value: 'Day' },
];

export default class KDPerformanceCard extends KDMultiLang {
    @api instanceId;

    // 国际化相关词条 start
    performance;
    tasksCompleted;
    tasksInProgress;
    // 国际化相关词条 end

    @track dateOptions = dateOptions;
    @track dateValue = 'Month';

    // 国际化相关词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.performance = getLangMsg('card.performance');
            this.tasksCompleted = getLangMsg('card.tasks_completed');
            this.tasksInProgress = getLangMsg('card.tasks_in_progress');
        }
    }
}