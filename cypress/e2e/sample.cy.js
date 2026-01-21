// describe('template spec', () => {
//   it('passes', () => {
//     cy.visit('https://example.cypress.io')
//   })
// })
import * as LandingPage from './pages/landingPage.js'
import * as InputPage from './pages/inputPage.js'
import * as ButtonPage from './pages/ButtonPage.js'
import * as SelectPage from './pages/SelectPage.js'

describe('Sample Test', () => {

  it('first_sample_test', () => {
    cy.visit('https://letcode.in/');
    LandingPage.getWorkSpaceTab().click();
    LandingPage.getEditFooter().click();
    InputPage.getFullNameField().should('have.attr', 'placeholder', 'Enter first & last name');
    InputPage.getFullNameField().type("Ramanan Ramasamy");
    InputPage.getAppendField().type(" Person");
    InputPage.getInsideField().should('have.value', "ortonikc");
    InputPage.getClearMeField().should('have.value', "Koushik Chatterjee");
    InputPage.getClearMeField().clear();
    InputPage.getClearMeField().should('have.value', "");
    InputPage.getDisableField().should('have.attr', 'disabled');
    InputPage.getReadOnlyField().should('have.attr', 'readonly');
    InputPage.getReadOnlyField().should('have.value', "This text is readonly");
  });

  it('Button_Sample_test', () => {
    cy.visit('https://letcode.in/');
    LandingPage.getWorkSpaceTab().click();
    LandingPage.getClickFooter().click();
    ButtonPage.getGoToHomeButton().click();
    LandingPage.getLetCodeWithKoushikTitle().should('be.visible');
    LandingPage.getWorkSpaceTab().click();
    LandingPage.getClickFooter().click();
    cy.get('button#position').then((el) => {
        const position = el[0].getBoundingClientRect();
        const x = position.x;
        const y = position.y;
        cy.log(x,y)
    });
    cy.get('button#color').then((el) => {
        const color = el[0].getBoundingClientRect();
        const height = color.height;
        const width = color.width;
        cy.log(height, width);
    });
    ButtonPage.getColorButton().then((el) => {
        const rect = el[0].getBoundingClientRect();
        const x = rect.x;
        const y = rect.y;
        const width = rect.width;
        const height = rect.height;
        cy.log(x, y, width, height);
    });
    ButtonPage.getDisabledButton().should('have.attr', 'disabled');
    ButtonPage.getClickHoldButton().should('contain.text', " Button Hold!");
    ButtonPage.getClickHoldButton().trigger("mousedown");
    cy.wait(3000);
    ButtonPage.getClickHoldButton().trigger("mouseup");
    ButtonPage.getClickHoldButton().should('contain.text', " Button has been long pressed");
  });

  it.only("Select Dropdown test", () => {
      cy.visit('https://letcode.in/');
      LandingPage.getWorkSpaceTab().click();
      LandingPage.getDropdownFooter().click();
      SelectPage.getFruitDropdown().select("Mango");
      SelectPage.getFruitSelectText().should('contain.text', "Mango");
      SelectPage.getFruitDropdown().select("3");
      SelectPage.getFruitSelectText().should('contain.text', "Banana");
      SelectPage.getFruitDropdown().select("0");
      SelectPage.getFruitSelectText().should('contain.text', "Apple");


  })
})