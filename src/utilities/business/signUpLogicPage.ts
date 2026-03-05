import AssertionHelper from '@utilities/generic/assertCommands'
import { sanityPageLocator } from '../../pageObjects/sanityPageLocator'
import { Platform } from '../enum/Platform'
import { ElementHelper } from '../generic/ElementHelper'
import { PlatformHelper } from '../helpers/PlatformHelper'
export class signUpLogicPage {
  // Global platform - initialized once at test start
  private static platform: Platform = PlatformHelper.getCurrentPlatform()

  /**
   * Initialize platform once at the beginning of test execution
   * Call this in beforeEach hook
   */
  static initializePlatform(): void {
    this.platform = PlatformHelper.getCurrentPlatform()
    console.log(`Test platform initialized: ${this.platform}`)
  }

  static async login(email: string, password: string) {
    await ElementHelper.cmdClick(sanityPageLocator.accountIcon[this.platform][0]);


    await ElementHelper.cmdClick(sanityPageLocator.signInButton[this.platform][0]);
    await (browser as any).pause(5000);

    await ElementHelper.cmdFill(sanityPageLocator.emailInput[this.platform][0], email);
    await ElementHelper.cmdClick(sanityPageLocator.continueButton[this.platform][0]);

    await ElementHelper.cmdFill(sanityPageLocator.passwordInput[this.platform][0], password);
    await ElementHelper.cmdClick(sanityPageLocator.continueButton[this.platform][0]);
  }

  static async validateHeaderText(headerText: string) {
      await ElementHelper.cmdIsVisible(sanityPageLocator.headerText[this.platform][0]);
      await AssertionHelper.assertValueEquals(sanityPageLocator.headerText[this.platform][0], headerText)
  }
}
