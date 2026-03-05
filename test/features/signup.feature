Feature: Sign In flow for IWantTFC Application
  As an existing user of IWantTFC
  I want to complete the sign-in process
  So that I can access my account

  Scenario: Sign in with valid email and password
    Given I navigate to the site
    When I click Icon
    And I click Sign In
    And I enter gmail id "testuser@example.com"
    And I click Continue
    And I enter password "TestPassword123!"
    And I click Continue
    Then I should see header text containing "Invalid username or password"
