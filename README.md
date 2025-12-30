# KWC Demo

#### 预览效果

PC：
![PC预览效果](./static/images/preview/PC.png)

Mobile：
![Mobile预览效果](./static/images/preview/mobile.png)

#### 开发
```
yarn install
yarn dev
```

#### 打包
```
yarn build
```

#### 本地调试
```
yarn server
```
启动服务后在苍穹项目地址栏后加上`&kdcus_cdn=http://localhost:3001`

#### 目录结构
    |-- .vscode  
    |-- .gitignore -配置git上传时忽略文件
    |-- package.json -项目描述文件
    |-- eslint.config.js - eslint配置
    |-- kwc.config.json - kwc配置
    |-- README.md
    |-- jsconfig.json
    |-- build - 打包配置
    |   |-- webpack.common.js
    |   |-- webpack.dev.js
    |   |-- webpack.prod.js
    |-- server - 本地调试
    |   |-- config.js
    |   |-- index.js
    |-- src
    |   |-- devIndex.js - 本地启动入口文件，用于本地实时预览样式
    |   |-- index.js - 项目主要入口文件，与苍穹交互相关逻辑
    |   |-- modules - 组件
    |   |   |-- [namespace]  - 组件命名空间
    |   |       |-- [controlName] 组件名
    |   |           |-- [controlName].html
    |   |           |-- [controlName].js
    |   |           |-- [controlName].css
    |-- static
        |-- lang - 多语言词条
            |-- zh_CN.json

#### 国际化
> note: 本工程使用了国际化词条，需要按照上面章节中的开发，打包，本地调试，才能正常显示多语言词条。

项目采用多语言词条，词条文件位于`static/lang/zh_CN.json`

1. 需要支持国际化的组件应该`extends` MultiLang 组件，这个组件内提供了`getLangMsg`方法，用于获取词条

组件中使用`getLangMsg`方法获取词条，例如：
```javascript
import KDMultiLang from '../multiLang/multiLang.js';

export default class KDToolsCard extends KDMultiLang {
    connectedCallback() {
        super.connectedCallback();
        if (this.getLangMsg) {
            this.more = this.getLangMsg('card.more');
        }
    }
}
```
#### 参考链接
[自定义控件脚手架使用指南](https://vip.kingdee.com/link/s/Z4Uwg)
