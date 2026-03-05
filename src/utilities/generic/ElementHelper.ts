import allure from '@wdio/allure-reporter'

interface CommandMeta {
    command: string
    locator?: string
    input?: string
    screenshotAfter?: boolean
}

export default class ElementHelper {

    private static readonly DEFAULT_TIMEOUT = 10000

    // ==========================================
    // Central Command Wrapper (CORE ENGINE)
    // ==========================================
    private static async commandStep(
        meta: CommandMeta,
        action: () => Promise<any>
    ): Promise<any> {

        try {
            allure.addStep(`${meta.command} - ${meta.locator || ''}`)

            if (meta.input) {
                allure.addStep(`Input: ${meta.input}`)
            }

            const result = await action()

            if (meta.screenshotAfter) {
                const screenshot = await browser.takeScreenshot()
                allure.addAttachment(
                    `${meta.command} Screenshot`,
                    Buffer.from(screenshot, 'base64'),
                    'image/png'
                )
            }

            return result

        } catch (error: any) {
            allure.addStep(`❌ Failed: ${meta.command}`)
            throw error
        }
    }

    // ==========================================
    // CLICK METHODS
    // ==========================================

    // static async cmdClick(
    //     locator: string,
    //     screenshotAfter = false,
    //     timeout: number = ElementHelper.DEFAULT_TIMEOUT
    // ): Promise<void> {

    //     const element = await $(locator)
    //     await element.waitForClickable({ timeout })

    //     return ElementHelper.commandStep(
    //         { command: 'Click', locator, screenshotAfter },
    //         async () => element.click()
    //     )
    // }

    static async cmdClick(
        locator: string,
        screenshotAfter = false,
        timeout: number = ElementHelper.DEFAULT_TIMEOUT
    ): Promise<void> {
        const element = await $(locator);
        // Platform-specific click logic
        const platform = require('../enum/Platform').PlatformHelper.getCurrentPlatform();
        if (platform === require('../enum/Platform').Platform.WEB) {
            await element.waitForClickable({ timeout });
        } else if (platform === require('../enum/Platform').Platform.ANDROID) {
            await element.waitForDisplayed({ timeout });
        } else {
            await element.waitForDisplayed({ timeout });
        }
        return ElementHelper.commandStep(
            { command: 'Click', locator, screenshotAfter },
            async () => element.click()
        );
    }

    static async cmdJsClick(locator: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'JS Click', locator },
            async () => browser.execute((el) => el.click(), element)
        )
    }

    static async cmdGetElementCount(locator: string): Promise<number> {
  const elements = await $$(locator);
  return elements.length;
}


    static async cmdForceClick(locator: string): Promise<void> {
        const element = await $(locator)
        await element.waitForExist()

        return ElementHelper.commandStep(
            { command: 'Force Click', locator },
            async () => browser.execute((el: HTMLElement) => el.click(), element)
        )
    }

    // ==========================================
    // INPUT METHODS
    // ==========================================

    static async cmdFill(
        locator: string,
        value: string,
        timeout: number = ElementHelper.DEFAULT_TIMEOUT
    ): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed({ timeout })

        return ElementHelper.commandStep(
            { command: 'Fill', locator, input: value },
            async () => element.setValue(value)
        )
    }

    static async cmdClear(locator: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Clear', locator },
            async () => element.clearValue()
        )
    }

    static async cmdPress(locator: string, key: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Press Key', locator, input: key },
            async () => {
                await element.click()
                await browser.keys(key)
            }
        )
    }

    // ==========================================
    // CHECKBOX / RADIO
    // ==========================================

    static async cmdCheck(locator: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Check', locator },
            async () => {
                if (!(await element.isSelected())) {
                    await element.click()
                }
            }
        )
    }

    static async cmdUncheck(locator: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Uncheck', locator },
            async () => {
                if (await element.isSelected()) {
                    await element.click()
                }
            }
        )
    }

    static async cmdIsChecked(
        locator: string,
        timeout: number = ElementHelper.DEFAULT_TIMEOUT
    ): Promise<boolean> {

        const element = await $(locator)
        await element.waitForExist({ timeout })

        return ElementHelper.commandStep(
            { command: 'Check Checked Status', locator },
            async () => element.isSelected()
        )
    }

    // ==========================================
    // DROPDOWN
    // ==========================================

    static async cmdSelectByText(locator: string, text: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Select By Text', locator, input: text },
            async () => element.selectByVisibleText(text)
        )
    }

    static async cmdSelectByValue(locator: string, value: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Select By Value', locator, input: value },
            async () => element.selectByAttribute('value', value)
        )
    }

    // ==========================================
    // GET METHODS
    // ==========================================

    static async cmdGetText(locator: string): Promise<string> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Get Text', locator },
            async () => (await element.getText()).trim()
        )
    }

    static async cmdGetValue(locator: string): Promise<string> {

        const element = await $(locator)

        return ElementHelper.commandStep(
            { command: 'Get Value', locator },
            async () => element.getValue()
        )
    }

    static async cmdGetCount(locator: string): Promise<number> {

        return ElementHelper.commandStep(
            { command: 'Get Count', locator },
            async () => (await $$(locator)).length
        )
    }

    static async cmdGetAllTexts(locator: string): Promise<string[]> {

        return ElementHelper.commandStep(
            { command: 'Get All Texts', locator },
            async () => {
                const elements = await $$(locator)
                const texts: string[] = []
                for (const el of elements) {
                    texts.push((await el.getText()).trim())
                }
                return texts
            }
        )
    }

    // ==========================================
    // VISIBILITY
    // ==========================================

    static async cmdIsVisible(locator: string): Promise<boolean> {

        return ElementHelper.commandStep(
            { command: 'Is Visible', locator },
            async () => {
                try {
                    const element = await $(locator)
                    return await element.isDisplayed()
                } catch {
                    return false
                }
            }
        )
    }

    // ==========================================
    // HOVER / SCROLL
    // ==========================================

    static async cmdHover(locator: string): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed()

        return ElementHelper.commandStep(
            { command: 'Hover', locator },
            async () => element.moveTo()
        )
    }

    static async cmdScrollIntoView(locator: string): Promise<void> {

        const element = await $(locator)

        return ElementHelper.commandStep(
            { command: 'Scroll Into View', locator },
            async () => element.scrollIntoView()
        )
    }

    // ==========================================
    // FILE UPLOAD
    // ==========================================

    static async cmdUploadFile(locator: string, filePath: string): Promise<void> {

        return ElementHelper.commandStep(
            { command: 'Upload File', locator, input: filePath },
            async () => {
                const remotePath = await browser.uploadFile(filePath)
                const input = await $(locator)
                await input.setValue(remotePath)
            }
        )
    }

    // ==========================================
    // WINDOW / TAB
    // ==========================================



    static async cmdSwitchToWindow(index: number): Promise<void> {

        return ElementHelper.commandStep(
            { command: 'Switch Window', input: index.toString() },
            async () => {
                const handles = await browser.getWindowHandles()
                await browser.switchToWindow(handles[index])
            }
        )
    }

    static async cmdCloseCurrentTab(): Promise<void> {

        return ElementHelper.commandStep(
            { command: 'Close Current Tab' },
            async () => browser.closeWindow()
        )
    }

    // ==========================================
    // KEYBOARD
    // ==========================================

    static async cmdKeyboardType(text: string): Promise<void> {

        return ElementHelper.commandStep(
            { command: 'Keyboard Type', input: text },
            async () => browser.keys(text)
        )
    }

    static async cmdKeyboardShortcut(keys: string[]): Promise<void> {

        return ElementHelper.commandStep(
            { command: 'Keyboard Shortcut', input: keys.join('+') },
            async () => browser.keys(keys)
        )
    }

    // ==========================================
    // PAUSE
    // ==========================================

    static async cmdPause(milliseconds: number): Promise<void> {

        return ElementHelper.commandStep(
            { command: 'Pause', input: milliseconds.toString() },
            async () => browser.pause(milliseconds)
        )
    }

    // ---------------------------
    // Backwards-compatible aliases
    // ---------------------------

    static async isElementPresent(selector: string): Promise<boolean> {
        try {
            const count = await ElementHelper.cmdGetCount(selector)
            return (count ?? 0) > 0
        } catch {
            return false
        }
    }

    static async isElementVisible(selector: string): Promise<boolean> {
        return ElementHelper.cmdIsVisible(selector)
    }

    static async isElementEnabled(selector: string): Promise<boolean> {
        try {
            const el = await $(selector)
            return await el.isEnabled()
        } catch {
            return false
        }
    }

    static async safeClick(selector: string, retries: number = 3, timeout: number = 5000): Promise<void> {
        for (let i = 0; i < retries; i++) {
            try {
                await ElementHelper.cmdClick(selector, false, timeout)
                return
            } catch (e) {
                if (i === retries - 1) throw e
                await browser.pause(300)
            }
        }
    }

    static async safeType(selector: string, text: string, clearFirst: boolean = true): Promise<void> {
        if (clearFirst) await ElementHelper.cmdClear(selector)
        await ElementHelper.cmdFill(selector, text)
    }

    static async getTextWithRetry(selector: string, retries: number = 3): Promise<string> {
        for (let i = 0; i < retries; i++) {
            try {
                return await ElementHelper.cmdGetText(selector)
            } catch (e) {
                if (i === retries - 1) throw e
                await browser.pause(250)
            }
        }
        return ''
    }

    static async setCheckbox(selector: string, checked: boolean): Promise<void> {
        if (checked) await ElementHelper.cmdCheck(selector)
        else await ElementHelper.cmdUncheck(selector)
    }

    // Backwards-compatible aliases for old method names
    static async selectByText(selector: string, text: string): Promise<void> {
        return ElementHelper.cmdSelectByText(selector, text)
    }

    static async uploadFile(selector: string, filePath: string): Promise<void> {
        return ElementHelper.cmdUploadFile(selector, filePath)
    }

    // static async cmdSeekByPercentage(
    //     percentage: number,
    //     yPositionPercent: number = 0.75
    // ): Promise<void> {
    //     console.log("Seeking to percentage:", percentage);
    //     if (percentage < 0 || percentage > 1) {
    //         throw new Error('Percentage must be between 0 and 1');
    //     }

    //     return ElementHelper.commandStep(
    //         {
    //             command: 'Seek',
    //             locator: `ScreenPercentage(${percentage})`
    //         },
    //         async () => {
    //             const { width, height } = await driver.getWindowRect();

    //             const startX = Math.floor(width * 0.1);
    //             const endX = Math.floor(width * percentage);
    //             const y = Math.floor(height * yPositionPercent);

    //             await driver.performActions([
    //                 {
    //                     type: 'pointer',
    //                     id: 'finger1',
    //                     parameters: { pointerType: 'touch' },
    //                     actions: [
    //                         { type: 'pointerMove', duration: 0, x: startX, y },
    //                         { type: 'pointerDown', button: 0 },
    //                         { type: 'pointerMove', duration: 700, x: endX, y },
    //                         { type: 'pointerUp', button: 0 }
    //                     ]
    //                 }
    //             ]);

    //             await driver.releaseActions();
    //         }
    //     );
    // }


//     static async cmdSeekByPercentage(percentage: number): Promise<void> {

//     if (percentage < 0 || percentage > 1) {
//         throw new Error('Percentage must be between 0 and 1');
//     }

//     const { width, height } = await driver.getWindowRect();

//     // 🔹 Calculate positions
//     const startX = Math.floor(width * 0.1);      // Start from 10%
//     const endX   = Math.floor(width * percentage);
//     const y      = Math.floor(height * 0.85);    // 85% of screen height

//     console.log(`Height is ${height}, performing seek at Y = ${y}`);

//     await driver.performActions([
//         {
//             type: 'pointer',
//             id: 'finger1',
//             parameters: { pointerType: 'touch' },
//             actions: [
//                 { type: 'pointerMove', duration: 0, x: startX, y },
//                 { type: 'pointerDown', button: 0 },
//                 { type: 'pointerMove', duration: 600, x: endX, y },
//                 { type: 'pointerUp', button: 0 }
//             ]
//         }
//     ]);

//     await driver.releaseActions();
// }

// static async cmdSeekByPercentage(percentage: number): Promise<void> {
//     if (percentage < 0 || percentage > 1) {
//         throw new Error('Percentage must be between 0 and 1');
//     }

//     // Screen size from your logs
//     const width = 1080;
//     const height = 2424;

//     // Vertical position of seek bar (~85% down)
//     const y = Math.floor(height * 0.85);

//     // Target X based on percentage (avoid extreme edges)
//     const targetX = Math.floor(width * percentage);

//     // Start X slightly offset from target, always inside the seek bar area
//     const offset = Math.floor(width * 0.05); // 5% of width offset
//     let startX = targetX - offset;
//     if (startX < 50) startX = 50; // prevent too close to left edge
//     if (startX > width - 50) startX = width - 50; // prevent too close to right edge

//     console.log(`StartX: ${startX}, TargetX: ${targetX}, Y: ${y}`);

//     // Perform swipe
//     await driver.performActions([
//         {
//             type: 'pointer',
//             id: 'finger1',
//             parameters: { pointerType: 'touch' },
//             actions: [
//                 { type: 'pointerMove', duration: 0, x: startX, y },
//                 { type: 'pointerDown', button: 0 },
//                 { type: 'pointerMove', duration: 800, x: targetX, y },
//                 { type: 'pointerUp', button: 0 }
//             ]
//         }
//     ]);

//     await driver.releaseActions();
// }


// static async cmdSeekByPercentage(percentage: number): Promise<void> {
//     if (percentage < 0 || percentage > 1) {
//         throw new Error('Percentage must be between 0 and 1');
//     }

//     const width = 1080;
//     const height = 2424;
//     const y = Math.floor(height * 0.85); // seek bar vertical position

//     const targetX = Math.floor(width * percentage);

//     // First, tap near the current thumb to activate it
//     const thumbTapX = Math.floor(width * 0.5); // middle of bar
//     await driver.performActions([
//         {
//             type: 'pointer',
//             id: 'tapFinger',
//             parameters: { pointerType: 'touch' },
//             actions: [
//                 { type: 'pointerMove', duration: 0, x: thumbTapX, y },
//                 { type: 'pointerDown', button: 0 },
//                 { type: 'pointerUp', button: 0 }
//             ]
//         }
//     ]);
//     await driver.releaseActions();

//     // Then perform the drag from thumb to target
//     const offset = Math.floor(width * 0.05); // 5% offset to start slightly inside
//     let startX = targetX - offset;
//     if (startX < 50) startX = 50;
//     if (startX > width - 50) startX = width - 50;

//     await driver.performActions([
//         {
//             type: 'pointer',
//             id: 'dragFinger',
//             parameters: { pointerType: 'touch' },
//             actions: [
//                 { type: 'pointerMove', duration: 0, x: startX, y },
//                 { type: 'pointerDown', button: 0 },
//                 { type: 'pointerMove', duration: 1000, x: targetX, y },
//                 { type: 'pointerUp', button: 0 }
//             ]
//         }
//     ]);
//     await driver.releaseActions();
// }


static async cmdSeekByPercentage(
    percentage: number
): Promise<void> {
    if (percentage < 0 || percentage > 1) throw new Error('Percentage must be 0..1');

    const { width, height } = await driver.getWindowRect();

    // Y coordinate of seek bar (~85% down)
    const y = Math.floor(height * 0.85);

    // Avoid edges: 50px padding
    const minX = 50;
    const maxX = width - 50;

    // Calculate target X
    let targetX = Math.floor(width * percentage);
    if (targetX < minX) targetX = minX;
    if (targetX > maxX) targetX = maxX;

    // Start slightly left or right of target
    let startX = targetX - Math.floor(width * 0.05);
    if (startX < minX) startX = minX;

    await driver.performActions([{
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
            { type: 'pointerMove', duration: 0, x: startX, y },
            { type: 'pointerDown', button: 0 },
            { type: 'pointerMove', duration: 800, x: targetX, y },
            { type: 'pointerUp', button: 0 }
        ]
    }]);

    await driver.releaseActions();
}


// HORIZONTAL DRAG TO END
// =========================================================

static async dragToEnd(
    progressBarLocator: string,
    scrubberLocator: string
): Promise<void> {

    const progressBar = await $(progressBarLocator);
    const scrubber = await $(scrubberLocator);

    await progressBar.waitForDisplayed({ timeout: 10000 });

    const barLocation = await progressBar.getLocation();
    const barSize = await progressBar.getSize();

    // Calculate right end position
    const endX = barLocation.x + barSize.width - 2;
    const centerY = barLocation.y + (barSize.height / 2);

    await browser.performActions([
        {
            type: 'pointer',
            id: 'mouse',
            parameters: { pointerType: 'mouse' },
            actions: [
                {
                    type: 'pointerMove',
                    duration: 0,
                    origin: scrubber,
                    x: 0,
                    y: 0
                },
                { type: 'pointerDown', button: 0 },
                {
                    type: 'pointerMove',
                    duration: 800,
                    origin: 'viewport',
                    x: Math.floor(endX),
                    y: Math.floor(centerY)
                },
                { type: 'pointerUp', button: 0 }
            ]
        }
    ]);

    await browser.releaseActions();
}

    // =========================================================
// MOUSE HOVER
// =========================================================

static async cmdMouseHover(locator: string): Promise<void> {

    const element = await $(locator);

    await element.waitForDisplayed({ timeout: 10000 });

    await element.moveTo();
}

//     static async cmdJsClick(locator: string): Promise<void> {

//         const element = await $(locator)
//         await element.waitForDisplayed()

//         return ElementHelper.commandStep(
//             { command: 'JS Click', locator },
//             async () => browser.execute((el) => el.click(), element)
//         )
//     }

//     static async cmdGetElementCount(locator: string): Promise<number> {
//   const elements = await $$(locator);
//   return elements.length;
// }














}

// Provide a named export for existing imports that use `import { ElementHelper }`
export { ElementHelper }
