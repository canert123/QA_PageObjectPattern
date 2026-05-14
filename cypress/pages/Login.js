export class Login {

url="https://www.edu.goit.global/account/login";
title='.next-10stgr7 > .next-c1vj7d';
email='[name="email"]';
pass='[name="password"]';
button='.eckniwg2';
forgetText='.next-1v2ri13 > .next-mtc523';



   navigateUrl() {
        cy.visit(this.url)
    }


    checkTitle(title){
        cy.get(this.title).
        should("be.visible").
        and("have.text",title)
    }

 

    checkEmailField(){
        cy.get(this.email).
        should("be.visible").
        and("exist")
    }

    checkPassField(){
        cy.get(this.pass).
        should("be.visible").
        and("exist")
    }

    checkLoginButton(){
        cy.get(this.button).
        should("be.visible").
        and("exist")
    }

    forgetPassText(text){
        cy.get(this.forgetText).
        should("be.visible").
        and("have.text",text)
    }



}
