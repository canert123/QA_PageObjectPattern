export class Homepage {

kitty='.next-1sh4jrc > img'
weeks='.next-1cl89bs'
menu='#open-navigation-menu-mobile'
greet='.next-1ib1no1'

    checkKitty(){
    cy.get(this.kitty).
    should("be.visible").
    and("exist")
    }

    checkWeeks(){
    cy.get(this.weeks).
    should("be.visible").
    and("exist")
    }

    checkHamburgerMenu(){
    cy.get(this.menu).
    should("be.visible").
    and("exist")
    }

    checkGreeting(text){
    cy.get(this.greet).
    should("be.visible").
    and("contain",text)
    }









}