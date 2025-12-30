import { api, track } from '@kdcloudjs/kwc';
import { getRemoteUrl } from '../../../utils/common';
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDScheduleCard extends KDMultiLang {
    @api instanceId;

    // 国际化相关词条 start
    scheduledMeetings;
    projectTeamMeeting;
    meetingWithClient;
    // 国际化相关词条 end

    get clockUrl() {
        return getRemoteUrl('images/clock.svg');
    }

    // 国际化相关词条初始化
    connectedCallback() {
        super.connectedCallback();
        if (this.ctx) {
            const { getLangMsg } = this.ctx;
            this.scheduledMeetings = getLangMsg('card.scheduled_meetings');
            this.projectTeamMeeting = getLangMsg('card.project_team_meeting');
            this.meetingWithClient = getLangMsg('card.meeting_with_client');
        }
    }
}