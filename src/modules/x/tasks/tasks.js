import { api } from '@kdcloudjs/kwc';
import { getImageUrl } from '../../../utils/common';
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDTasks extends KDMultiLang {
    @api instanceId;

    @api persons = [];
    @api background = '';
    @api theme = 'primary'; // primary | normal | danger
    @api progress = 0;
    @api info = {};

    sort_by;
    filter;
    client_feedback_revisions;
    client_feedback_description;
    task_progress;
    design_mood_board;
    design_mood_board_description;
    ui_tweaks;
    ui_tweaks_description;

    get computedTasksClass() {
        return `tasks-container task-theme-${this.theme}`;
    }

    get progressRate() {
        return `${this.progress}%`;
    }

    get doneWidth() {
        return `width: ${this.progress}%`;
    }

    get sixDotsUrl() {
        return getImageUrl('images/six-dots.svg');
    }

    get clockUrl() {
        return getImageUrl('images/clock.svg');
    }

    get messageUrl() {
        return getImageUrl('images/message.svg');
    }

    get attachUrl() {
        return getImageUrl('images/attach.svg');
    }

    get showMessage() {
        return this?.info?.msg > 0;
    }

    get showAttach() {
        return this?.info?.attach > 0;
    }

    get messageCount() {
        return this?.info?.msg || '';
    }

    get attachCount() {
        return this?.info?.attach || '';
    }

    // 国际化词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.sort_by = getLangMsg('card.sort_by');
            this.filter = getLangMsg('card.filter');
            this.client_feedback_revisions = getLangMsg('card.client_feedback_revisions');
            console.log('this.client_feedback_revisions', this.client_feedback_revisions);
            this.client_feedback_description = getLangMsg('card.client_feedback_description');
            this.task_progress = getLangMsg('card.task_progress');
            this.design_mood_board = getLangMsg('card.design_mood_board');
            this.design_mood_board_description = getLangMsg('card.design_mood_board_description');
            this.ui_tweaks = getLangMsg('card.ui_tweaks');
            this.ui_tweaks_description = getLangMsg('card.ui_tweaks_description');
        }
    }
}