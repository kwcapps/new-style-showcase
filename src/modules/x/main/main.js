import { KingdeeElement, api, track } from '@kdcloudjs/kwc';
import { getImageUrl } from '../../../utils/common';
import { toolBg } from './images';
// import KDMultiLang from '../multiLang/multiLang.js';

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

export default class App extends KingdeeElement {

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
}