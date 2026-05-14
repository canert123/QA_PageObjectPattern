import { Login }  from "../pages/Login.js";
import { Homepage } from "../pages/Homepage.js";

describe('Page Object Pattern HW', () => {

  let login;
  let homepage;

  beforeEach(() =>{

  login = new Login();
  homepage = new Homepage();

  })

  it('TC_01 UI Check', () => {
    


    login.navigateUrl();
    login.checkTitle("Login");
    login.checkEmailField();
    login.checkPassField();
    login.checkLoginButton();
    login.forgetPassText("I can't remember the password");

  

  })

  it('TC_02 Login Check w/fixtures', () => {
    
    cy.fixture("credentials.json").then((data) => {

    login.navigateUrl();
    cy.logIn(data.email1, data.pass1)

    })

    homepage.checkKitty();
    homepage.checkWeeks();
    homepage.checkHamburgerMenu();
    homepage.checkGreeting("Hello");

    cy.logOut();

  })

  it('TC_03 Login Check w/fixtures', () => {

cy.fixture("credentials.json").then((data) => {

    login.navigateUrl();
    cy.logIn(data.email2, data.pass2)

    })

    homepage.checkKitty();
    homepage.checkWeeks();
    homepage.checkHamburgerMenu();
    homepage.checkGreeting("Hello");

    cy.logOut();




  })




})