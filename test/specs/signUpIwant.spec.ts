import { ConfigHelper } from '@utilities/index';
import { sanityBusinessLogic } from '../../src/utilities/business/sanityBusinessLogic';
import { signUpLogicPage } from '../../src/utilities/business/signUpLogicPage';
import loginTestData from '../data/login-test-data.json';


describe('Login Test', () => {

beforeEach(() => {
  sanityBusinessLogic.initializePlatform();
});


  it('should login successfully', async () => {

    await (browser as any).url(ConfigHelper.getBaseUrl());
    await (browser as any).pause(2000);
    await signUpLogicPage.login(loginTestData.validCredentials.email, loginTestData.validCredentials.password);
    await signUpLogicPage.validateHeaderText(loginTestData.expectedMessages.invalidLogin);
  })

})
