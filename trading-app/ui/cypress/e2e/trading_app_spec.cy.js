describe('Secure Trading App E2E Tests', () => {
  beforeEach(() => {
    // Visit the app URL (assuming it runs on localhost:5173)
    cy.visit('http://localhost:5173');
  });

  it('should allow user to add a stock and view list', () => {
    // Test adding a stock
    cy.contains('button', 'Add Stock').click();
    cy.get('input[label="Stock Symbol"]').type('AAPL');
    cy.get('input[label="Stock Name"]').type('Apple Inc.');
    cy.contains('button', 'Submit').click();
    
    // Verify stock appears in list
    cy.contains('AAPL').should('be.visible');
    cy.contains('Apple Inc.').should('be.visible');
  });

  it('should display stock chart for selected stock', () => {
    // Assuming a stock is already added
    cy.contains('AAPL').click();
    cy.contains('h2', 'AAPL Price Chart').should('be.visible');
    cy.get('canvas').should('be.visible'); // Chart should render
  });

  it('should allow user to create a trading strategy', () => {
    // Test creating a strategy
    cy.contains('button', 'Create Strategy').click();
    cy.get('input[label="Strategy Name"]').type('Test Strategy');
    cy.get('textarea[label="Parameters (JSON)"]').type('{"EMA": 20, "RSI": 14}');
    cy.contains('button', 'Save Strategy').click();
    
    // Verify strategy appears in list
    cy.contains('Test Strategy').should('be.visible');
  });
});
