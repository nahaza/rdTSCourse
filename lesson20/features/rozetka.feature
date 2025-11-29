Feature: Rozetka tests

  Scenario: Verify title and buy button on product page
    Given the user navigates to rozetka 'ua/quantum-0746020702103/p390193107/' product page
    Then the user verifies that buy button is visible
    And the user verifies that product title mathches 'ліхтар'

  Scenario: Verify notebooks position on catalog list modal
    Given the user navigates to rozetka home page
    Then the user verifies that catalog button is visible
    When the user clicks on catalog button
    Then the user verifies that catalog list modal is visible
    And the user verifies that notebooks menu position is visible