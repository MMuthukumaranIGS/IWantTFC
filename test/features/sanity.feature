Scenario: Sign in with valid email and password
    Given I navigate to the site
    When I click Icon
    And I click Sign In
    And I enter gmail id "testuser@example.com"
    And I click Continue
    And I enter password "TestPassword123!"
    And I click Continue
    Then I should see header text containing "Invalid username or password"

  Scenario: Verify that "Continue as Guest" is displayed on the login screen on launching the application as guest user.
    Given User should be connected to a PH region.
    When 1. Launch the app as a  guest user.
    Then "Continue as Guest" should be displayed on the login screen.

  Scenario: Verify premium users are allowed to play all the contents except GMA contents.
    Given 1. Launch the application and login as premium user.
    When 2. Tap on any content except GMA content and start playback.
    Then Premium users should be able to play all available content except GMA contents

   Scenario: Verify the GMA content playback for GMA users.
    Given I navigate to the site
    When  login as GMA user.
    And  Tap on GMA tab.
    And Play any GMA content.
    Then GMA contents should be played for GMA users (Verify timer and pause button).


  Scenario: Verify the player controls (Pause, play, Seek forward, backward, Full screen, subtitle, Volume)
    Given Launch the application and login.
    When Tap on any content and start playback.
    And Tap on pause icon.
    And Resume the playback.
    And Click on forward icon.
    And Click on backward icon.
    And Scrub the seekbar.
    And Click on Full screen icon.
    And Enable the subtitle.
    And Increase or decrease the volume.
    Then Pause/Play should stop and resume playback accurately.
    And Seek forward/backward should navigate the video correctly.
    And Full-screen toggle should switch modes seamlessly.
    And Subtitles should appear/disappear correctly.
    And Volume adjustments and mute/unmute should work without affecting playback.
 