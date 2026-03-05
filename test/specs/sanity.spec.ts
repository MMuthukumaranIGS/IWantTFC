import { ConfigHelper } from '@utilities/index';
import { sanityBusinessLogic } from '../../src/utilities/business/sanityBusinessLogic';
import loginTestData from '../data/login-test-data.json';


describe('Sanity Test', () => {
  beforeEach(async () => {
    sanityBusinessLogic.initializePlatform();
    const platform = sanityBusinessLogic.getPlatform();
    console.log('Detected platform in beforeEach:', platform);
    if (platform === 'web') {
      await (browser as any).url(ConfigHelper.getBaseUrl());
      await (browser as any).pause(2000);
    }
    // For mobile (android/ios), do not call url or pause
  });

  afterEach(async () => {
    const platform = sanityBusinessLogic.getPlatform();
    if (platform === 'web') {
      await (browser as any).deleteAllCookies();
      await (browser as any).execute(() => localStorage.clear());
      await (browser as any).execute(() => sessionStorage.clear());
      await (browser as any).url('about:blank');
    }
    // For mobile (android/ios), skip unsupported browser commands
  });

  it('should login successfully', async () => {
    // await sanityBusinessLogic.loginToIwant(loginTestData.validCredentials.email, loginTestData.validCredentials.password);
    // await sanityBusinessLogic.validateSuccessMsg(loginTestData.validCredentials.expectedMessage);
    // await sanityBusinessLogic.loginToMobile(loginTestData.validCredentials.email, loginTestData.validCredentials.password);
    const platform = sanityBusinessLogic.getPlatform();
    if (platform === 'web') {
      // await (browser as any).url(ConfigHelper.getBaseUrl());
      // await (browser as any).pause(2000);
      await sanityBusinessLogic.loginToIwant(loginTestData.validCredentials.email, loginTestData.validCredentials.password);
      await sanityBusinessLogic.validateSuccessMsg(loginTestData.expectedMessages.invalidLogin);
    } else if (platform === 'android') {
      await (browser as any).pause(2000);
      await sanityBusinessLogic.loginToMobile(loginTestData.validCredentials.email, loginTestData.validCredentials.password);
      // await sanityBusinessLogic.verifyTheGMAContentPlaybackForGMAUsers();
    }
  });

  it('Verify free users are able to play "Free" contents.', async () => {
    await sanityBusinessLogic.playFreeContentAndValidate();
  });

  // it.only('Verify premium users are allowed to play all the contents except GMA contents.', async () => {
  //   const platform = sanityBusinessLogic.getPlatform();
  //   if (platform === 'web') {
  //     await sanityBusinessLogic.loginToIwant(loginTestData.premiumUserCredentials.email, loginTestData.premiumUserCredentials.password);
  //     await sanityBusinessLogic.verifyGmaAllContents(loginTestData.premiumUserCredentials.subscribeOrrenewText, loginTestData.premiumUserCredentials.subscribeToWatchBtnText);
  //   } else if (platform === 'android') {
  //     await sanityBusinessLogic.loginToMobile(loginTestData.premiumUserCredentials.email, loginTestData.premiumUserCredentials.password);
  //     await sanityBusinessLogic.verifyGmaAllContents(loginTestData.premiumUserCredentials.subscribeText, loginTestData.premiumUserCredentials.subscribeBtnText);
  //   }
  // });

  it('Verify premium users are allowed to play all contents except GMA contents.', async () => {
  const platform = sanityBusinessLogic.getPlatform();
  const { email, password } = loginTestData.premiumUserCredentials;

  let subscribeText: string;
  let subscribeBtnText: string;

  if (platform === 'web') {
    await sanityBusinessLogic.loginToIwant(email, password);
    subscribeText = loginTestData.premiumUserCredentials.subscribeOrrenewText;
    subscribeBtnText = loginTestData.premiumUserCredentials.subscribeToWatchBtnText;
  } else if (platform === 'android') {
    await sanityBusinessLogic.loginToMobile(email, password);
    subscribeText = loginTestData.premiumUserCredentials.subscribeText;
    subscribeBtnText = loginTestData.premiumUserCredentials.subscribeBtnText;
  } else {
    throw new Error(`Unsupported platform: ${platform}`);
  }
  await sanityBusinessLogic.verifyGmaAllContents(subscribeText, subscribeBtnText);
});

  it('Verify the GMA content playback for GMA users.', async () => {
    const platform = sanityBusinessLogic.getPlatform();
    const { email, password } = loginTestData.gmaUserCredentials;
    if (platform === 'web') {
      await sanityBusinessLogic.loginToIwant(email, password);

    } else if (platform === 'android') {
      await sanityBusinessLogic.loginToMobile(email, password);
      // await sanityBusinessLogic.verifyTheGMAContentPlaybackForGMAUsers();
    }
    await sanityBusinessLogic.playGmaContent();
  });

  it.only('Verify the player controls (Pause, play, Seek forward, backward, Full screen, subtitle, Volume)', async () => {
    const platform = sanityBusinessLogic.getPlatform();
    const { email, password } = loginTestData.premiumUserCredentials;
    if (platform === 'web') {
      await sanityBusinessLogic.loginToIwant(email, password);
    } else if (platform === 'android') {
      await sanityBusinessLogic.loginToMobile(email, password);
    } else {
      throw new Error(`Unsupported platform: ${platform}`);
    }
    await sanityBusinessLogic.verifyPlayerControlsFunctionality();
  });


});
