import { Platform } from '../../utilities/enum/Platform'

export const signUpLogicPage: Record<string, Record<Platform, string[]>> = {

  accountIcon: {
    [Platform.WEB]: ['[alt="account"]', '[aria-label*="account" i]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  signInButton: {
    [Platform.WEB]: [
      '//img[@alt="Sign In"]',
      '//button[contains(text(), "Sign In")]',
      '//a[contains(text(), "Sign in")]',
      '//a[contains(text(), "Sign In")]',
    ],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  emailInput: {
    [Platform.WEB]: ['input[type="text"]', 'input[id="username"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    passwordInput: {
    [Platform.WEB]: ['input[type="password"]', '[name="password"]', '#password', 'input[placeholder*="password"]', 'input[placeholder*="Password"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    continueButton: {
    [Platform.WEB]: ['//button[@type="submit"]', '//span[contains(text(),"Continue")]', 'button[type="submit"]', '//button[contains(text(),"Sign in")]', '//button[contains(text(), "Login")]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    headerText: {
    [Platform.WEB]: ['//h1', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  }

}


