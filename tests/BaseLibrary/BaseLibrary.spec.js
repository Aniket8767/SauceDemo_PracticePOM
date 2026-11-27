
export class BaseClass {

    constructor(page, expect){
        this.page=page;
        this.expect=expect;
    }

    async waitforsecond(second){
        await this.page.waitForTimeout(second*1000)
    }

    async launchbrowser(url){
        await this.page.goto(url)
    }

    async closebrowser(){
        await this.page.close();
    }
}