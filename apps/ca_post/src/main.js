import { createApp } from 'vue'
import App from './App.vue'
import {initSailors} from "@sailors-website/sailors-lib";
// 当前配置
import config from "./config.js"
import Menu from "./views/Menu.vue";
import Index from "./views/Index.vue";
import Info from "./views/Info.vue";
import Payment from "./views/Payment.vue";
import Success from "./views/Success.vue";

(async () => {
    const {router} = await initSailors({
        menu:Menu,
        routers:[
            {
                name:"index",
                component:Index,
                isChildren:true,
            },{
                name:"info",
                component:Info,
                isChildren:true,
            },{
                name:"payment",
                component:Payment,
                isChildren:true,
            },
            {
                name:"success",
                component:Success,
                isChildren:true,
            },
        ],
    },config);

    const app = createApp(App);
    app.use(router)
    app.mount('#app')
})();