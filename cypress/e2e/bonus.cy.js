it("Bonus: Check if a button is visible", () => {
  cy.visit("https://www.saucedemo.com");
  cy.get("#login-button").should("be.visible");
});

it("Bonus: Dropdown selection (on a different site like the-internet)", () => {
  cy.visit("https://the-internet.herokuapp.com/dropdown");
  cy.get("#dropdown").select("Option 1");
  cy.get("#dropdown").should("have.value", "1");
});

it("Bonus: Logout and assert login page shown", () => {
  cy.login("standard_user", "secret_sauce");
  cy.get("#react-burger-menu-btn").click();
  cy.get("#logout_sidebar_link").click();
  cy.url().should("eq", "https://www.saucedemo.com/");
  cy.get("#login-button").should("be.visible");
});

it("Bonus: Use cy.screenshot()", () => {
  cy.visit("https://www.saucedemo.com");
  cy.screenshot("login-page");
});
