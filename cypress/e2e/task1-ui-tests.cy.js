// task1-ui-tests.cy.js

describe("Task 1 - UI Test Suite on SauceDemo", () => {
  // Helper function to visit the base URL before each test (optional but good)
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
  });

  // ---- LOGIN TESTS ----
  it("Login Test 1: Valid credentials -> lands on inventory page", () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Assert that we are on the inventory page (home/dashboard)
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });

  it("Login Test 2: Invalid password -> error message appears", () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("wrongpassword");
    cy.get("#login-button").click();

    // Assert error message is visible
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and(
        "have.text",
        "Epic sadface: Username and password do not match any user in this service"
      );
  });

  it("Login Test 3: Empty fields -> validation message shown", () => {
    cy.get("#login-button").click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("have.text", "Epic sadface: Username is required");
  });

  // ---- NAVIGATION TESTS ----
  // First we need to log in to access navigation elements
  beforeEach(() => {
    // This runs before each navigation test. But note: "beforeEach" is scoped to the describe block.
    // However, we already have a beforeEach at the top that visits login page.
    // For navigation tests we need to be logged in. Let's create a separate context.
  });
});

// Better to group navigation tests in a separate describe block, but still in same file
describe("Navigation Tests (logged in)", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    // Now we are on inventory page
  });

  it('Navigation Test 1: Click on "All Items" from burger menu', () => {
    cy.get("#react-burger-menu-btn").click();
    cy.get("#inventory_sidebar_link").click(); // "All Items"
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });

  it("Navigation Test 2: Visit 2 different pages in sequence", () => {
    // Already on inventory page
    cy.get(".inventory_item").should("have.length", 6);
    // Go to cart
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".cart_list").should("be.visible");
    // Go back to inventory using continue shopping button
    cy.get("#continue-shopping").should("be.visible").click();
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  });

  // ---- FORM TEST ----
  it("Form Test 1: Add an item to cart (acts as a form submission) and verify success", () => {
    // Choose a product and click "Add to cart"
    cy.get("#add-to-cart-sauce-labs-backpack").click();
    // Verify cart badge shows 1
    cy.get(".shopping_cart_badge").should("have.text", "1");
    // Go to cart and verify the product is there
    cy.get(".shopping_cart_link").click();
    cy.get(".cart_item").should("have.length", 1);
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");
  });
});
