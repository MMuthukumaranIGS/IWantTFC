// // helpers/ElementHelper.ts
// import { browser, $ } from '@wdio/globals'
// import { PlatformHelper } from './PlatformHelper'
// import { LoginSelectors as LoginSelectorMap } from '../../pageObjects/selectors/LoginSelectorMap'
// import { LoginSelectors } from '../enum/LoginSelectors'

// export class ElementHelper {

//   static async getElement(selectorKey: LoginSelectors) {
//     const platform = PlatformHelper.getCurrentPlatform()
//     const selector = LoginSelectorMap[selectorKey][platform]

//     return $(selector[0])
//   }

//   static async click(selectorKey: LoginSelectors) {
//     const element = await this.getElement(selectorKey)
//     await element.waitForDisplayed()
//     await element.click()
//   }

//   static async type(selectorKey: LoginSelectors, value: string) {
//     const element = await this.getElement(selectorKey)
//     await element.waitForDisplayed()
//     await element.setValue(value)
//   }
// }
