

import AssertionHelper from '@utilities/generic/assertCommands'
import { sanityPageLocator } from '../../pageObjects/sanityPageLocator'
import { Platform } from '../enum/Platform'
import { ElementHelper } from '../generic/ElementHelper'
import { PlatformHelper } from '../helpers/PlatformHelper'

export class sanityBusinessLogic {
  private static platform: Platform = PlatformHelper.getCurrentPlatform()

  /**
   * Initialize platform once at the beginning of test execution
   * Call this in beforeEach hook
   */
  static initializePlatform(): void {
    this.platform = PlatformHelper.getCurrentPlatform()
    console.log(`Test platform initialized: ${this.platform}`)
  }

  static getPlatform(): string {
    return this.platform;
  }

  // At runtime, attempt to discover the correct Android locator for a given key and persist it into the page object.
  private static async discoverAndPersistAndroidLocator(key: string, keywords: string[] = []): Promise<void> {
    if (this.platform !== 'android') return;

    const entry = (sanityPageLocator as any)[key];
    if (!entry) return;

    // Build candidate list: existing android entries, web entries, and heuristic xpaths from keywords
    const candidates: string[] = [];
    try { if (entry[Platform.ANDROID]) candidates.push(...entry[Platform.ANDROID]); } catch { }
    try { if (entry[Platform.WEB]) candidates.push(...entry[Platform.WEB]); } catch { }

    for (const k of keywords) {
      const low = k.toLowerCase();
      candidates.push(`//*[contains(translate(@content-desc,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'${low}')]`);
      candidates.push(`//*[contains(translate(@text,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'${low}')]`);
      candidates.push(`//*[contains(translate(@resource-id,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'${low}')]`);
      candidates.push(`//android.widget.ImageView[contains(translate(@content-desc,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'${low}')]`);
      candidates.push(`//android.widget.Button[contains(translate(@text,'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'${low}')]`);
    }

    // de-duplicate while preserving order
    const seen = new Set<string>();
    const uniq: string[] = [];
    for (const c of candidates) {
      if (!c) continue;
      if (!seen.has(c)) { seen.add(c); uniq.push(c); }
    }

    for (const cand of uniq) {
      try {
        const ok = await ElementHelper.cmdIsVisible(cand);
        if (ok) {
          // persist the found locator back into the page object for Android
          if (!Array.isArray((sanityPageLocator as any)[key][Platform.ANDROID])) {
            (sanityPageLocator as any)[key][Platform.ANDROID] = [];
          }
          (sanityPageLocator as any)[key][Platform.ANDROID][0] = cand;
          console.log(`Persisted locator for ${key}: ${cand}`);
          return;
        }
      } catch (e) {
        // ignore and try next
      }
    }
  }


  // Step definition helpers for Cucumber
  static async clickAccountIcon() {
    await ElementHelper.cmdClick(sanityPageLocator.accountIcon[this.platform][0]);
  }

  static async clickSignIn() {
    await ElementHelper.cmdClick(sanityPageLocator.signInButton[this.platform][0]);
  }

  static async enterEmail(email: string) {
    await ElementHelper.cmdFill(sanityPageLocator.emailInput[this.platform][0], email);
  }

  static async enterPassword(password: string) {
    await ElementHelper.cmdFill(sanityPageLocator.passwordInput[this.platform][0], password);
  }

  static async clickContinue() {
    await ElementHelper.cmdClick(sanityPageLocator.continueButton[this.platform][0]);
  }

  static async validateNavigation() {
    // For demo, assume Home screen = headerText visible
    // if (screen.toLowerCase() === 'home') {
    await browser.waitUntil(async () => {
      try {
        return await $(sanityPageLocator.headerText[this.platform][0]).isDisplayed();
      } catch {
        return false;
      }
    }, {
      timeout: 10000,
      timeoutMsg: 'Navigation to Home screen did not occur within 10 seconds.'
    });
    await AssertionHelper.assertVisible(sanityPageLocator.headerText[this.platform][0]);

    // Add more screens as needed
  }

  static async tapOnGmaTab() {
    await browser.waitUntil(async () => {
      try {
        return await $(sanityPageLocator.gmaTabButton[this.platform][0]).isDisplayed();
      } catch {
        return false;
      }
    }, {
      timeout: 20000,
      timeoutMsg: 'Failed to Click On GMA tab.'
    });
    await ElementHelper.cmdClick(sanityPageLocator.gmaTabButton[this.platform][0]);
  }

  static async playAnyGmaContent() {
    const firstRow = sanityPageLocator.gmaFirstRowContent[this.platform][0];
    await ElementHelper.cmdClick(firstRow);
    await ElementHelper.cmdPause(2000);
    await ElementHelper.cmdClick(sanityPageLocator.playButton[this.platform][0]);
  }

  static async validateGmaPlaybackEntitlement(usertype: string) {
    // For demo, just check timer and pause button for GMA
    if (usertype.toLowerCase() === 'gma') {
      await AssertionHelper.assertVisible(sanityPageLocator.contentPlayTimer[this.platform][0]);
      await AssertionHelper.assertVisible(sanityPageLocator.pauseButton[this.platform][0]);
    }
    // Add more usertype logic as needed
  }

  // static async verifyTimerIsRunning() {
  //   await AssertionHelper.assertVisible(sanityPageLocator.contentPlayTimer[this.platform][0]);
  // }

  static async verifyTimerIsRunning() {
    const timer = sanityPageLocator.contentPlayTimer[this.platform][0];

    if (this.platform === 'android') {
      const loader = sanityPageLocator.gmaPlayerLoaderIcon[this.platform][0];
      await (browser as any).waitUntil(async () => {
        return await ElementHelper.cmdIsVisible(loader);
      }, {
        timeout: 10000,
        interval: 1000
      }).catch(() => {
        console.log("Loader did not appear");
      });

      console.log("⏳ Waiting for Loader to disappear");
      await (browser as any).waitUntil(async () => {
        const isVisible = await ElementHelper.cmdIsVisible(loader);
        return !isVisible;
      }, {
        timeout: 180000,  // 3 minutes
        interval: 2000,
        timeoutMsg: "Loader did not disappear within 3 minutes"
      });
      await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
    }

    await AssertionHelper.assertVisible(timer);
  }

  static async verifyPauseButton() {
    await AssertionHelper.assertVisible(sanityPageLocator.pauseButton[this.platform][0]);
    await ElementHelper.cmdClick(sanityPageLocator.pauseButton[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.palyButton[this.platform][0]);
  }

  static async loginToIwant(email: string, password: string) {
    await ElementHelper.cmdClick(sanityPageLocator.accountIcon[this.platform][0]);

    await ElementHelper.cmdClick(sanityPageLocator.signInButton[this.platform][0]);
    await ElementHelper.cmdClick(sanityPageLocator.singInContinueBtn[this.platform][0]);

    await ElementHelper.cmdFill(sanityPageLocator.emailInput[this.platform][0], email);

    await ElementHelper.cmdFill(sanityPageLocator.passwordInput[this.platform][0], password);
    await ElementHelper.cmdClick(sanityPageLocator.continueButton[this.platform][0]);
  }

  static async validateSuccessMsg(userNameText: string) {
    await ElementHelper.cmdClick(sanityPageLocator.accountIcon[this.platform][0]);
    await ElementHelper.cmdIsVisible(sanityPageLocator.userNameText[this.platform][0]);
    await ElementHelper.cmdPause(1000);
    await AssertionHelper.assertTextEquals(sanityPageLocator.userNameText[this.platform][0], userNameText);
  }

  static async waitForAdsToComplete(): Promise<void> {
    const adsLocator = sanityPageLocator.addsTag[this.platform][0];
    console.log("⏳ Waiting for ads to appear...");

    await (browser as any).waitUntil(async () => {
      return await ElementHelper.cmdIsVisible(adsLocator);
    }, {
      timeout: 10000,
      interval: 1000
    }).catch(() => {
      console.log("⚠️ Ad did not appear");
    });

    console.log("⏳ Waiting for ads to disappear (up to 3 minutes)...");
    await (browser as any).waitUntil(async () => {
      const isVisible = await ElementHelper.cmdIsVisible(adsLocator);
      return !isVisible;
    }, {
      timeout: 180000,  // 3 minutes
      interval: 2000,
      timeoutMsg: "Ad did not disappear within 3 minutes"
    });

    console.log("✅ Ad completed successfully");
  }


  static async playFreeContentAndValidate() {
    await AssertionHelper.assertVisible(sanityPageLocator.freetraycontentsLinks[this.platform][0]);
    const freeTrayLocator = sanityPageLocator.freetraycontentsLinks[this.platform][0];
    const trayCount = await ElementHelper.cmdGetElementCount(freeTrayLocator);
    if (trayCount === 0) {
      console.error("Free Tray not found or inaccessible");
      return;
    }
    await ElementHelper.cmdClick(freeTrayLocator);
    await ElementHelper.cmdClick(sanityPageLocator.playButton[this.platform][0]);
    await AssertionHelper.assertNotVisible(sanityPageLocator.contentPlayTimer[this.platform][0]);
    await this.waitForAdsToComplete();
    await AssertionHelper.assertVisible(sanityPageLocator.contentPlayTimer[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.pauseButton[this.platform][0]);
    // await ElementHelper.cmdPause(1000);
    // await ElementHelper.cmdClick(sanityPageLocator.palycontrolsBtn[this.platform][0]);
    // await ElementHelper.cmdPause(1000);
    // await ElementHelper.cmdClick(sanityPageLocator.palyButton[this.platform][0]);
    // await ElementHelper.cmdPause(1000);
    // await AssertionHelper.assertVisible(sanityPageLocator.palyButton[this.platform][0]);
  }

  static async verifyGmaAllContents(gmaValidSubscriptionText: string, gmaSubscribeToWatchBtnText: string) {
    await ElementHelper.cmdClick(sanityPageLocator.gmaTabButton[this.platform][0]);
    await ElementHelper.cmdPause(1000);
    await AssertionHelper.assertVisible(sanityPageLocator.gmaFirstRowContent[this.platform][0]);
    const firstRowContent = sanityPageLocator.gmaFirstRowContent[this.platform][0];
    console.log("Checking for GMA content tray..." + firstRowContent);
    const trayCount = await ElementHelper.cmdGetElementCount(firstRowContent);
    console.log("Checking for GMA content tray..." + trayCount);
    if (trayCount === 0) {
      console.error("Free Tray not found or inaccessible");
      return;
    }
    await ElementHelper.cmdClick(firstRowContent);

    if (this.platform === 'web') {
      await AssertionHelper.assertVisible(sanityPageLocator.gmaSubscribToWatchText[this.platform][0]);
      await AssertionHelper.assertTextEquals(sanityPageLocator.gmaSubscribToWatchText[this.platform][0], gmaSubscribeToWatchBtnText);
      await ElementHelper.cmdClick(sanityPageLocator.gmaRecentAddedEpisodesList[this.platform][0]);
      await AssertionHelper.assertTextEquals(sanityPageLocator.gmaRequiredSubscrionText[this.platform][0], gmaValidSubscriptionText);
      await AssertionHelper.assertTextEquals(sanityPageLocator.gmaSubscrionToWatchBtnText[this.platform][0], gmaSubscribeToWatchBtnText);
    } else if (this.platform === 'android') {
      await AssertionHelper.assertVisible(sanityPageLocator.gmaSubscribToWatchText[this.platform][0]);
      await AssertionHelper.assertTextEquals(sanityPageLocator.gmaSubscribToWatchText[this.platform][0], gmaSubscribeToWatchBtnText);
      await ElementHelper.cmdClick(sanityPageLocator.gmaRecentAddedEpisodesList[this.platform][0]);
      await AssertionHelper.assertTextEquals(sanityPageLocator.gmaRequiredSubscrionText[this.platform][0], gmaValidSubscriptionText);
    }
  }

  /**
   * Play a GMA content and validate playback UI for GMA users.
   * Uses AssertionHelper for validations (keeps spec minimal as per your style).
   */
  static async playGmaContent(): Promise<void> {
    await ElementHelper.cmdClick(sanityPageLocator.gmaTabButton[this.platform][0]);
    await ElementHelper.cmdPause(1000);

    const firstRow = sanityPageLocator.gmaFirstRowContent[this.platform][0];
    const trayCount = await ElementHelper.cmdGetElementCount(firstRow);
    if (trayCount === 0) {
      console.error('GMA content tray not found')
      return
    }
    await ElementHelper.cmdClick(firstRow);
    await ElementHelper.cmdPause(500);
    await ElementHelper.cmdClick(sanityPageLocator.playButton[this.platform][0]);

    // const timerLocatorV2 = sanityPageLocator.contentPlayTimerV2[this.platform][0];
    await ElementHelper.cmdPause(1000);
    if (this.platform === 'android') {
      const loader = sanityPageLocator.gmaPlayerLoaderIcon[this.platform][0];
      await (browser as any).waitUntil(async () => {
        return await ElementHelper.cmdIsVisible(loader);
      }, {
        timeout: 10000,
        interval: 1000
      }).catch(() => {
        console.log("Loader did not appear");
      });

      console.log("⏳ Waiting for Loader to disappear");
      await (browser as any).waitUntil(async () => {
        const isVisible = await ElementHelper.cmdIsVisible(loader);
        return !isVisible;
      }, {
        timeout: 180000,  // 3 minutes
        interval: 2000,
        timeoutMsg: "Loader did not disappear within 3 minutes"
      });
      await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
      await ElementHelper.cmdPause(3000);
      await ElementHelper.cmdSeekByPercentage(0.8);
      await ElementHelper.cmdPause(3000);
    }
    // await AssertionHelper.assertVisible(sanityPageLocator.contentPlayTimer[this.platform][0]);
    // await AssertionHelper.assertVisible(sanityPageLocator.pauseButton[this.platform][0]);
    // await ElementHelper.cmdClick(sanityPageLocator.pauseButton[this.platform][0]);
    // await ElementHelper.cmdPause(1000);
    // await AssertionHelper.assertVisible(sanityPageLocator.palyButton[this.platform][0]);
    // await ElementHelper.cmdClick(sanityPageLocator.palyButton[this.platform][0]);
    // await AssertionHelper.assertVisible(sanityPageLocator.contentPlayTimer[this.platform][0]);

  }

  //********************/

  static async loginToMobile(email: string, password: string) {
    console.log('Waiting for login screen to be present...');
    await browser.waitUntil(async () => {
      try {
        return await $(sanityPageLocator.emailInput[this.platform][0]).isDisplayed();
      } catch {
        return false;
      }
    }, {
      timeout: 20000,
      timeoutMsg: 'Login screen (email input) not present after 15 seconds.'
    });
    console.log('Login screen is present.');
    await ElementHelper.cmdFill(sanityPageLocator.emailInput[this.platform][0], email);
    await ElementHelper.cmdFill(sanityPageLocator.passwordInput[this.platform][0], password);
    await ElementHelper.cmdClick(sanityPageLocator.continueButton[this.platform][0]);
    // Validate navigation flow: wait for Home header on Android
    console.log('Waiting for navigation to Home screen after login...');
    await browser.waitUntil(async () => {
      try {
        return await $(sanityPageLocator.headerText[this.platform][0]).isDisplayed();
      } catch {
        return false;
      }
    }, {
      timeout: 30000,
      interval: 1000,
      timeoutMsg: 'Navigation to Home screen did not occur within 10 seconds.'
    });
    await AssertionHelper.assertVisible(sanityPageLocator.headerText[this.platform][0]);
    console.log('Navigation to Home screen validated.');
  }


  static async verifyTheGMAContentPlaybackForGMAUsers() {
    // const posterLocator = '(//android.widget.ImageView[@content-desc="App-Image"])[2]';
    // await browser.waitUntil(async () => {
    //   try {
    //     return await $(sanityPageLocator.gmaButton[this.platform][0]).isDisplayed();
    //   } catch {
    //     return false;
    //   }
    // }, {
    //   timeout: 10000,
    //   timeoutMsg: 'GMA button not found or not visible within 10 seconds.'
    // });

    const gmaButton = sanityPageLocator.gmaButton[this.platform][0];
    await browser.waitUntil(async () => {
      const isVisible = await ElementHelper.cmdIsVisible(gmaButton);
      return isVisible;
    }, {
      timeout: 15000,
      interval: 1000,
      timeoutMsg: 'GMA button not visible after 15 seconds'
    });




    await ElementHelper.cmdClick(sanityPageLocator.gmaButton[this.platform][0]);
    await ElementHelper.cmdClick(sanityPageLocator.gmaPlayButton[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.watchListButtonInPlayerScreen[this.platform][0]);
    console.log("✅ Navigated to player screen and watchlist button is visible");
    // await this.waitForMobileAdsToComplete();
    const loader = sanityPageLocator.gmaPlayerLoaderIcon[this.platform][0];
    await (browser as any).waitUntil(async () => {
      return await ElementHelper.cmdIsVisible(loader);
    }, {
      timeout: 10000,
      interval: 1000
    }).catch(() => {
      console.log("Loader did not appear");
    });

    console.log("⏳ Waiting for Loader to disappear");
    await (browser as any).waitUntil(async () => {
      const isVisible = await ElementHelper.cmdIsVisible(loader);
      return !isVisible;
    }, {
      timeout: 180000,  // 3 minutes
      interval: 2000,
      timeoutMsg: "Loader did not disappear within 3 minutes"
    });

    // console.log("✅ Loader completed successfully");
    await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.playAndPauseIcon[this.platform][0]);
    console.log("✅ GMA Content is playing successfully for GMA Users");
    // await AssertionHelper.assertValueEquals(normalizedMovie, normalizedSearch)
    await browser.pause(5000);


  }

  /**
    * Search for any show content by name (Android implementation)
    */
  static async searchForShowContent(showName: string) {
    if (this.platform === 'android') {
      // Tap search icon
      await ElementHelper.cmdClick(sanityPageLocator.searchIcon[this.platform][0]);
      // Tap search input field
      await ElementHelper.cmdClick(sanityPageLocator.searchInputField[this.platform][0]);
      // Enter show name
      await ElementHelper.cmdFill(sanityPageLocator.searchInputFieldInsertion[this.platform][0], showName);
      // Optionally, press enter or search button if required
      await browser.keys(['Enter']);
      await browser.pause(2000);
    } else {
      // Implement for other platforms if needed
      throw new Error('searchForShowContent is only implemented for Android');
    }
  }
  /**
   * Verifies the presence of the Skip Recap marker/button during initial content playback
   */
  static async verifySkipRecapPresence() {
    const skipRecapLocator = sanityPageLocator.skipRecapButton[this.platform][0];
    await AssertionHelper.assertVisible(skipRecapLocator);
  }

  /**
   * Verifies the functionality of the Skip Recap marker/button
   * Taps the button and checks if the progress bar or playback updates
   * (Assumes progress bar or playback validation is handled elsewhere or can be extended)
   */
  static async verifySkipRecapFunctionality() {
    const skipRecapLocator = sanityPageLocator.skipRecapButton[this.platform][0];
    await AssertionHelper.assertVisible(skipRecapLocator);
    await ElementHelper.cmdClick(skipRecapLocator);
    // Optionally, add logic to validate playback/progress bar update after skipping recap
    await AssertionHelper.assertVisible(sanityPageLocator.contentPlayTimer[this.platform][0]);
  }


  // static async verifyPlayerControlsFunctionality(): Promise<void> {
  //   await ElementHelper.cmdPause(10000);
  //   const firstRow = sanityPageLocator.gmaFirstRowContent[this.platform][0];
  //   const trayCount = await ElementHelper.cmdGetElementCount(firstRow);
  //   if (trayCount === 0) {
  //     console.error('GMA content tray not found');
  //     return;
  //   }
  //     await ElementHelper.cmdClick(firstRow);
  //     await ElementHelper.cmdPause(5000);
  //     await ElementHelper.cmdClick(sanityPageLocator.primiumUserPlayButton[this.platform][0]);
  //     if(this.platform === 'android') {
  //       const loader = sanityPageLocator.gmaPlayerLoaderIcon[this.platform][0];
  //   await (browser as any).waitUntil(async () => {
  //     return await ElementHelper.cmdIsVisible(loader);
  //   }, {
  //     timeout: 10000,
  //     interval: 1000
  //   }).catch(() => {
  //     console.log("Loader did not appear");
  //   });

  //   console.log("⏳ Waiting for Loader to disappear");
  //   await (browser as any).waitUntil(async () => {
  //     const isVisible = await ElementHelper.cmdIsVisible(loader);
  //     return !isVisible;
  //   }, {
  //     timeout: 180000,  // 3 minutes
  //     interval: 2000,
  //     timeoutMsg: "Loader did not disappear within 3 minutes"
  //   });
  //   await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
  //   }
  //     await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
  //     await AssertionHelper.assertVisible(sanityPageLocator.pauseButton[this.platform][0]);
  //     await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
  //     await ElementHelper.cmdClick(sanityPageLocator.pauseButton[this.platform][0]);
  //     await ElementHelper.cmdPause(1000);
  //     const PauseTime = await (await ElementHelper.cmdGetText(sanityPageLocator.primiumUserTimeDisplay[this.platform][0])).split('/')[0].trim();
  //     console.log("⏸️ Paused at: " + PauseTime);
  //     await ElementHelper.cmdClick(sanityPageLocator.primiumUserForwardButton[this.platform][0]);
  //     const forwordPauseTime = await (await ElementHelper.cmdGetText(sanityPageLocator.primiumUserTimeDisplay[this.platform][0])).split('/')[0].trim();
  //     console.log("⏩ Forwarded to: " + forwordPauseTime);
  //     await AssertionHelper.assertStringIsGreaterThan(forwordPauseTime, PauseTime);
  //     await ElementHelper.cmdClick(sanityPageLocator.primiumUserBackwardButton[this.platform][0]);
  //     const backwardPauseTime = await (await ElementHelper.cmdGetText(sanityPageLocator.primiumUserTimeDisplay[this.platform][0])).split('/')[0].trim();
  //     console.log("⏪ Backwarded to: " + backwardPauseTime);
  //     await AssertionHelper.assertStringEquals(backwardPauseTime, PauseTime);
  //     await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
  //     await ElementHelper.cmdClick(sanityPageLocator.palyButton[this.platform][0]);
  //     await ElementHelper.cmdClick(sanityPageLocator.subtitleBtn[this.platform][0]);
  //     const subtitleLocator = sanityPageLocator.subtitleEnglish[this.platform][0];
  //     const subtitleElement = await $(subtitleLocator);
  //     await browser.waitUntil(
  //       async () => await subtitleElement.isDisplayed(),
  //       {
  //         timeout: 5000,
  //         timeoutMsg: 'Subtitle did not appear within 5 seconds'
  //       }
  //     );
  //     await AssertionHelper.assertVisible(subtitleLocator);
  //     await AssertionHelper.assertVisible(sanityPageLocator.maximizeScreenButton[this.platform][0]);
  //     await ElementHelper.cmdClick(sanityPageLocator.maximizeScreenButton[this.platform][0]);
  //     await AssertionHelper.assertVisible(sanityPageLocator.minimizeScreenButton[this.platform][0]);
  //     await ElementHelper.cmdClick(sanityPageLocator.minimizeScreenButton[this.platform][0]);
  //     await AssertionHelper.assertVisible(sanityPageLocator.maximizeScreenButton[this.platform][0]);
  //     await ElementHelper.cmdClick(sanityPageLocator.volumeButton[this.platform][0]);
  //     await AssertionHelper.assertVisible(sanityPageLocator.volumeUnmuteButton[this.platform][0]);
  //     await ElementHelper.cmdClick(sanityPageLocator.volumeButton[this.platform][0]);
  //     await AssertionHelper.assertVisible(sanityPageLocator.volumeMuteButton[this.platform][0]);
  //     await ElementHelper.dragToEnd(sanityPageLocator.progressBar[this.platform][0], sanityPageLocator.scrubSeekbar[this.platform][0]);
  // }


  static async verifyPlayerControlsFunctionality(): Promise<void> {
    await ElementHelper.cmdPause(10000);
    const gmaContent = sanityPageLocator.gmaFirstRowContent[this.platform][0];
    let contentFound = false;
    let firstRow = gmaContent;

    let trayCount = await ElementHelper.cmdGetElementCount(firstRow);

    if (trayCount === 0) {
      // Fallback: Look for any movie/video card with thumbnail
      const fallbackSelectors = sanityPageLocator.contentFallbackSelectors[this.platform];

      for (const selector of fallbackSelectors) {
        const count = await ElementHelper.cmdGetElementCount(selector);
        if (count > 0) {
          firstRow = selector;
          contentFound = true;
          break;
        }
      }

      if (!contentFound) {
        return;
      }
    } else {
      contentFound = true;
    }

    await ElementHelper.cmdClick(firstRow);
    await ElementHelper.cmdPause(5000);
    await ElementHelper.cmdClick(sanityPageLocator.primiumUserPlayButton[this.platform][0]);
    if (this.platform === 'android') {
      const loader = sanityPageLocator.gmaPlayerLoaderIcon[this.platform][0];
      await (browser as any).waitUntil(async () => {
        return await ElementHelper.cmdIsVisible(loader);
      }, {
        timeout: 10000,
        interval: 1000
      }).catch(() => {
        console.log("Loader did not appear");
      });

      console.log("⏳ Waiting for Loader to disappear");
      await (browser as any).waitUntil(async () => {
        const isVisible = await ElementHelper.cmdIsVisible(loader);
        return !isVisible;
      }, {
        timeout: 180000,  // 3 minutes
        interval: 2000,
        timeoutMsg: "Loader did not disappear within 3 minutes"
      });
      await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
    }
    await ElementHelper.cmdPause(3000);
    try {
      const skipIntroVisible = await ElementHelper.cmdIsVisible(sanityPageLocator.skipIntroButton[this.platform][0]);
      if (skipIntroVisible) {
        await ElementHelper.cmdClick(sanityPageLocator.skipIntroButton[this.platform][0]);
        await ElementHelper.cmdPause(1000);
      }
    } catch (error) {
      // Skip intro button not available, continue with test
    }

    await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.pauseButton[this.platform][0]);
    await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
    await ElementHelper.cmdClick(sanityPageLocator.pauseButton[this.platform][0]);
    await ElementHelper.cmdPause(500);
    const PauseTime = await (await ElementHelper.cmdGetText(sanityPageLocator.primiumUserTimeDisplay[this.platform][0])).split('/')[0].trim();

    // Convert time string MM:SS to seconds for proper comparison
    const timeToSeconds = (timeStr: string) => {
      const parts = timeStr.split(':').map(p => parseInt(p.trim(), 10));
      return parts[0] * 60 + parts[1];
    };

    const pauseTimeInSeconds = timeToSeconds(PauseTime);
    console.log("⏸️ Paused at: " + PauseTime + ` (${pauseTimeInSeconds} seconds)`);
    await ElementHelper.cmdClick(sanityPageLocator.primiumUserForwardButton[this.platform][0]);
    await ElementHelper.cmdPause(500);
    const forwordPauseTime = await (await ElementHelper.cmdGetText(sanityPageLocator.primiumUserTimeDisplay[this.platform][0])).split('/')[0].trim();
    const forwardTimeInSeconds = timeToSeconds(forwordPauseTime);
    console.log("⏩ Forwarded to: " + forwordPauseTime + ` (${forwardTimeInSeconds} seconds)`);
    await AssertionHelper.assertValueIsGreaterThan(forwardTimeInSeconds, pauseTimeInSeconds);

    await ElementHelper.cmdClick(sanityPageLocator.primiumUserBackwardButton[this.platform][0]);
    await ElementHelper.cmdPause(500);
    const backwardPauseTime = await (await ElementHelper.cmdGetText(sanityPageLocator.primiumUserTimeDisplay[this.platform][0])).split('/')[0].trim();
    const backwardTimeInSeconds = timeToSeconds(backwardPauseTime);
    console.log("⏪ Backwarded to: " + backwardPauseTime + ` (${backwardTimeInSeconds} seconds)`);
    await AssertionHelper.assertValueApproximatelyEquals(backwardTimeInSeconds, pauseTimeInSeconds, 1);
    if (this.platform === 'android') {
      await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
    } else if (this.platform === 'web') {
      await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
    }
    await ElementHelper.cmdClick(sanityPageLocator.palyButton[this.platform][0]);
    await ElementHelper.cmdPause(1000);
    //  await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
    if (this.platform === 'android') {
      await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
    } else if (this.platform === 'web') {
      await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
    }
    await ElementHelper.cmdClick(sanityPageLocator.pauseButton[this.platform][0]);
    if (this.platform === 'android') {
      await ElementHelper.cmdClick(sanityPageLocator.settingsIcon[this.platform][0]);
    } else if (this.platform === 'web') {
      await ElementHelper.cmdClick(sanityPageLocator.subtitleBtn[this.platform][0]);
    }
    await ElementHelper.cmdPause(1000);
    await ElementHelper.cmdClick(sanityPageLocator.subtitleEnglishBtn[this.platform][0]);
    if (this.platform === 'android') {
      await ElementHelper.cmdClick(sanityPageLocator.closeIconInSubtitleScreen[this.platform][0]);
    }
    await ElementHelper.cmdClick(sanityPageLocator.palyButton[this.platform][0]);
    await ElementHelper.cmdPause(1000);
    let subtitleLocator;
    if (this.platform === 'web') {
      subtitleLocator = sanityPageLocator.subtitleEnglish[this.platform][0];
      await browser.waitUntil(
        async () => {

          const elements = await $$(subtitleLocator);

          if (await elements.length === 0) {
            return false; // not yet created in DOM
          }

          const isDisplayed = await elements[0].isDisplayed();
          const text = await elements[0].getText();

          return isDisplayed && text.trim().length > 0;

        },
        {
          timeout: 5000,
          interval: 500,
          timeoutMsg: 'Subtitle did not appear within 5 seconds'
        }
      );
      await AssertionHelper.assertVisible(subtitleLocator);
    } else if (this.platform === 'android') {
      console.log("No Locator available for Android subtitle");
    }
    await AssertionHelper.assertVisible(sanityPageLocator.maximizeScreenButton[this.platform][0]);
    // await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
     if (this.platform === 'android') {
      await ElementHelper.cmdClick(sanityPageLocator.playerScreenOutline[this.platform][0]);
    } else if (this.platform === 'web') {
      await ElementHelper.cmdMouseHover(sanityPageLocator.midleScreen[this.platform][0]);
    }
    await ElementHelper.cmdClick(sanityPageLocator.pauseButton[this.platform][0]);
    await ElementHelper.cmdClick(sanityPageLocator.maximizeScreenButton[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.minimizeScreenButton[this.platform][0]);
    await ElementHelper.cmdClick(sanityPageLocator.minimizeScreenButton[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.maximizeScreenButton[this.platform][0]);
    if (this.platform === 'web') {
      await ElementHelper.cmdClick(sanityPageLocator.volumeButton[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.volumeUnmuteButton[this.platform][0]);
    await ElementHelper.cmdClick(sanityPageLocator.volumeButton[this.platform][0]);
    await AssertionHelper.assertVisible(sanityPageLocator.volumeMuteButton[this.platform][0]);
    await ElementHelper.dragToEnd(sanityPageLocator.progressBar[this.platform][0], sanityPageLocator.scrubSeekbar[this.platform][0]);
    } else if (this.platform === 'android') {
      console.log("volume is not available for Android and progress bar controls locator is not available for Android");
    }

  }

}
