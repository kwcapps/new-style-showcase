import { api, track, KingdeeElement } from '@kdcloudjs/kwc';
import { getComponentContext } from '../../../index';
import { getImageUrl } from '../../../utils/common';

export default class KDTasks extends KingdeeElement {
  @api persons = [];
  @api background = '';
  @api theme = 'primary'; // primary | normal | danger
  @api progress = 0;
  @api info = {};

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
}