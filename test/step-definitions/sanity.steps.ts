
import { ConfigHelper } from '@utilities/index';
import { Given, Then, When } from '@wdio/cucumber-framework';
import { sanityBusinessLogic } from '../../src/utilities/business/sanityBusinessLogic';
import credentials from '../data/credentials.json';
import sanityTestData from '../data/sanity-test-data.json';

// --- Background Steps ---
function getPlatform() {
    return sanityBusinessLogic.getPlatform();
}

function getUserType() {
    // Prefer CLI/env param, fallback to 'guest'
    // browser.options.params is the correct way in WDIO
    const params = (browser as WebdriverIO.Browser & { options: any }).options.params;
    return params && params.userType ? params.userType : 'guest';
}

Given('the user launches the application', async () => {
    sanityBusinessLogic.initializePlatform();
    const platform = getPlatform();
    if (platform === 'web') {
        await browser.url(ConfigHelper.getBaseUrl());
        await browser.pause(2000);
    }
});

Given('I am logged in as a valid user', async () => {
    const platform = getPlatform();
    const userType = getUserType();
    // Type assertions to fix TS index error
    const creds = (credentials as any)[platform][userType];
    if (userType === 'guest') {
        // No login for guest
        return;
    }
    if (platform === 'web') {
        await sanityBusinessLogic.loginToIwant(creds.username, creds.password);
    } else {
        await browser.pause(5000); // Ensure app is ready before login
        await sanityBusinessLogic.loginToMobile(creds.username, creds.password);
    }
});

Then('I should be navigated to {string} screen', async () => {
    await sanityBusinessLogic.validateNavigation();
});

// --- GMA Playback Steps ---
// Given('I login with gmail id {string} and password {string}', async (email, password) => {
//     await sanityBusinessLogic.loginToIwant(email, password);
// });

When('I tap on GMA tab', async () => {
    await sanityBusinessLogic.tapOnGmaTab();
    await sanityBusinessLogic.playAnyGmaContent();
});

Then('GMA content playback should behave as per entitlement', async () => {
    const userType = getUserType();
    await sanityBusinessLogic.validateGmaPlaybackEntitlement(userType);
    await sanityBusinessLogic.verifyTimerIsRunning();
    await sanityBusinessLogic.verifyPauseButton();
});

// --- Search Steps ---
When('Search for show content', async (showName) => {
    await sanityBusinessLogic.searchForShowContent(sanityTestData.search.searchTerm);
});
When('search any show content', async (showName) => {
    await sanityBusinessLogic.searchForShowContent(sanityTestData.search.searchTerm);
});

// --- Skip Recap Steps ---
When('Observe the "Skip Recap" marker.', async () => {
    await sanityBusinessLogic.verifySkipRecapPresence();
});

Then('Skip Recap button should be displayed during initial content Playback', async () => {
    await sanityBusinessLogic.verifySkipRecapPresence();
});

When('Tap on "Skip Recap" marker.', async () => {
    await sanityBusinessLogic.verifySkipRecapFunctionality();
});



