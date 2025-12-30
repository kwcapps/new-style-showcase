import { api } from '@kdcloudjs/kwc';
import { getRemoteUrl } from '../../../utils/common';
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDTasks extends KDMultiLang {
    @api instanceId;

    @api persons = [];
    @api background = '';
    @api theme = 'primary'; // primary | normal | danger
    @api progress = 0;
    @api info = {};

    sortBy;
    filter;
    clientFeedbackRevisions;
    clientFeedbackDescription;
    taskProgress;
    designMoodBoard;
    designMoodBoardDescription;
    uiTweaks;
    uiTweaksDescription;
    description;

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
        return getRemoteUrl('images/six-dots.svg');
    }

    get clockUrl() {
        return getRemoteUrl('images/clock.svg');
    }

    get messageUrl() {
        return getRemoteUrl('images/message.svg');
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
        if (this.getLangMsg) {
            this.sortBy = this.getLangMsg('card.sort_by');
            this.filter = this.getLangMsg('card.filter');
            this.clientFeedbackRevisions = this.getLangMsg('card.client_feedback_revisions');
            this.clientFeedbackDescription = this.getLangMsg(this.info.content);
            this.taskProgress = this.getLangMsg('card.task_progress');
            this.designMoodBoard = this.getLangMsg('card.design_mood_board');
            this.designMoodBoardDescription = this.getLangMsg('card.design_mood_board_description');
            this.uiTweaks = this.getLangMsg('card.ui_tweaks');
            this.uiTweaksDescription = this.getLangMsg('card.ui_tweaks_description');
            this.description = this.getLangMsg('card.description');
        }
    }
}