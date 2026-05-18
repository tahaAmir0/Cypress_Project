describe("Task 2 – Assertions, Aliases & Custom Commands", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
  });

  // Fixed: use have.value because it's an input button
  it("Assertion Practice: be.visible, have.text, have.attr", () => {
    cy.get("#user-name").should("be.visible");
    cy.get("#login-button").should("be.visible").and("have.value", "Login");
    cy.get("#user-name").should("have.attr", "placeholder", "Username");
  });

  it("Negative Assertion: error message should not exist before login attempt", () => {
    cy.get('[data-test="error"]').should("not.exist");
    cy.get("#login-button").click();
    cy.get('[data-test="error"]').should("be.visible");
  });

  it("Alias Practice: save an element and reuse it", () => {
    cy.get("#user-name").as("usernameField");
    cy.get("@usernameField").type("standard_user");
    cy.get("@usernameField").should("have.value", "standard_user");
  });

  it("Custom Command: use cy.login() to log in", () => {
    cy.login("standard_user", "secret_sauce");
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });

  it("Use custom command and then perform an action", () => {
    cy.login("standard_user", "secret_sauce");
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
  });
});
