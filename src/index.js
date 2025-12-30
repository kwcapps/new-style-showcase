import { createElement } from '@kdcloudjs/kwc';
import { loadStyle } from '@kdcloudjs/kwc-shared-utils/platformResourceLoader';
import { getRemoteUrl } from './utils/common';

// 连接符
const CONNECTOR = '__$$__';
const ctxMap = new Map();

const getInstanceId = (m) => `${m.pageId}${CONNECTOR}${m.key}`;

(function (KDApi) {
    function MyComponent (model) {
        this._initInternalState(model);
    }

    MyComponent.prototype = {
        _initInternalState: function (model) {
            this.model = model;
            this.instanceId = getInstanceId(model);
            this._isDestroyed = false; // 异步加载完成前就可能被销毁
        },
        init: function (props) {
            loadStyle(document.head, getRemoteUrl('css/base.css'));
            loadStyle(document.head, getRemoteUrl('css/header.css'));
            const getLangMsg = (value) => window.KDApi.getLangMsg(this.model, value);
            const ctx = { model: this.model, props, getLangMsg };
            ctxMap.set(this.instanceId, ctx);
            const { dom } = this.model;
            // 异步加载
            import('x/app').then(({ default: App }) => {
                if (this._isDestroyed) { return; }
                const elm = createElement('x-app', { is: App });
                elm.instanceId = this.instanceId;
                dom.appendChild(elm);
            });
        },
        update: function (props) {
            const ctx = ctxMap.get(this.instanceId);
            if (ctx) { ctx.props = props; }
        },
        handleDirective: function () {
            // 参数：customProps, methodname, args
            // 这里的methodname 对应的是指令发过来定义的methodname，可根据方法名拿到对应的参数args
        },
        destoryed: function () {
            this._isDestroyed = true;
            ctxMap.delete(this.instanceId);
        }
        // 以下生命周期在V7.0.4+版本支持
        // 新版生命周期无法与旧版本update同时使用

        // onPropsUpdate: function (this: ComponentInstance, props: TCustomProps) {
        //   // 任意props数据变更时触发
        // },

        // onThemeUpdate: function (this: ComponentInstance, props: IThemeUpdateProps) {
        //   // 主题变更时触发
        // },

        // onDataUpdate: function (this: ComponentInstance, props: IDataUpdateProps) {
        //   // 控件数据变更时触发
        // },

        // onLockUpdate: function (this: ComponentInstance, props: ILockUpdateProps) {
        //   // 控件锁定性变更时触发
        // },

        // onCardRowDataUpdate: function (this: ComponentInstance, props: ICardRowDataUpdateProps) {
        //   // 卡片行数据变更时触发
        // },

        // onGridRowDataUpdate: function (this: ComponentInstance, props: IGridRowDataUpdateProps) {
        //   // 单据体行数据变更时触发
        // },
    };
    if (!KDApi) { return; }
    // 注册自定义组件
    // 这里需要配置成自定义控件的方案id
    KDApi.register('kwc_demo', MyComponent, {
        isMulLang: true
    });
})(window.KDApi);

/**
 * 获取组件上下文信息
 * @param {string} instanceId  pageId__$$__componentId
 * @returns {object|null} 返回组件上下文，包含 model 和 props 属性；如果未找到对应上下文，则返回 null
 */
export function getComponentContext(instanceId) {
    return ctxMap.get(instanceId) || null;
}