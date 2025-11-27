import { getImageUrl } from '@/utils/common';
import KDMultiLang from '../multiLang/multiLang.js';

export default class App extends KDMultiLang {
    get searchIcon() {
        const path = this.isMobile ? 'images/search.svg' : 'images/star.png';
        return getImageUrl(path);
    }
    get uploadIcon() {
        return getImageUrl('images/upload.svg');
    }
    get voiceIcon() {
        return getImageUrl('images/voice.svg');
    }
}