import allure from '@wdio/allure-reporter'

interface CommandMeta {
    command: string
    locator?: string
    expected?: string
    screenshotAfter?: boolean
}

export default class AssertionHelper {

    private static readonly DEFAULT_TIMEOUT = 10000

    // =========================================================
    // CORE ASSERT STEP ENGINE
    // =========================================================
    private static async assertStep<T>(
        meta: CommandMeta,
        action: () => Promise<T>
    ): Promise<T> {

        try {
            allure.addStep(`${meta.command} - ${meta.locator || ''}`)

            if (meta.expected) {
                allure.addAttachment(
                    'Expected',
                    meta.expected,
                    'text/plain'
                )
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

            if (browser) {
                const screenshot = await browser.takeScreenshot()
                allure.addAttachment(
                    'Assertion Failure Screenshot',
                    Buffer.from(screenshot, 'base64'),
                    'image/png'
                )
            }

            throw error
        }
    }

    // =========================================================
    // VISIBILITY
    // =========================================================

    static async assertVisible(locator: string, screenshot = false): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT })

        return this.assertStep(
            { command: 'Assert Visible', locator, screenshotAfter: screenshot },
            async () => expect(await element.isDisplayed()).toBe(true)
        )
    }

    static async assertNotVisible(locator: string, screenshot = false): Promise<void> {

        const element = await $(locator)

        return this.assertStep(
            { command: 'Assert Not Visible', locator, screenshotAfter: screenshot },
            async () => expect(await element.isDisplayed()).toBe(false)
        )
    }

    static async assertNotPresent(locator: string): Promise<void> {

        return this.assertStep(
            { command: 'Assert Not Present', locator },
            async () => {
                const elements = await $$(locator)
                expect(elements.length).toBe(0)
            }
        )
    }

    // =========================================================
    // TEXT
    // =========================================================

    static async assertTextEquals(
        locator: string,
        expected: string,
        screenshot = false
    ): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT })

        return this.assertStep(
            { command: 'Assert Text Equals', locator, expected, screenshotAfter: screenshot },
            async () => {
                const actual = (await element.getText()).trim()
                expect(actual).toBe(expected.trim())
            }
        )
    }

    static async assertTextContains(
        locator: string,
        expectedPart: string,
        screenshot = false
    ): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT })

        return this.assertStep(
            { command: 'Assert Text Contains', locator, expected: expectedPart, screenshotAfter: screenshot },
            async () => {
                const actual = (await element.getText()).trim()
                expect(actual).toContain(expectedPart)
            }
        )
    }

    // =========================================================
    // VALUE
    // =========================================================

    static async assertValueEquals(
        locator: string,
        expected: string
    ): Promise<void> {

        const element = await $(locator)
        await element.waitForDisplayed({ timeout: this.DEFAULT_TIMEOUT })

        return this.assertStep(
            { command: 'Assert Value Equals', locator, expected },
            async () => {
                const actual = await element.getValue()
                expect(actual).toBe(expected)
            }
        )
    }

    static async assertValueContains(
        locator: string,
        expectedPart: string
    ): Promise<void> {

        const element = await $(locator)

        return this.assertStep(
            { command: 'Assert Value Contains', locator, expected: expectedPart },
            async () => {
                const actual = await element.getValue()
                expect(actual).toContain(expectedPart)
            }
        )
    }

    // =========================================================
    // CHECKBOX / STATE
    // =========================================================

    static async assertChecked(locator: string): Promise<void> {

        const element = await $(locator)
        await element.waitForExist({ timeout: this.DEFAULT_TIMEOUT })

        return this.assertStep(
            { command: 'Assert Checked', locator },
            async () => expect(await element.isSelected()).toBe(true)
        )
    }

    static async assertNotChecked(locator: string): Promise<void> {

        const element = await $(locator)

        return this.assertStep(
            { command: 'Assert Not Checked', locator },
            async () => expect(await element.isSelected()).toBe(false)
        )
    }

    static async assertEnabled(locator: string): Promise<void> {

        const element = await $(locator)

        return this.assertStep(
            { command: 'Assert Enabled', locator },
            async () => expect(await element.isEnabled()).toBe(true)
        )
    }

    static async assertDisabled(locator: string): Promise<void> {

        const element = await $(locator)

        return this.assertStep(
            { command: 'Assert Disabled', locator },
            async () => expect(await element.isEnabled()).toBe(false)
        )
    }

    // =========================================================
    // COUNT
    // =========================================================

    static async assertCountEquals(
        locator: string,
        expectedCount: number
    ): Promise<void> {

        return this.assertStep(
            { command: 'Assert Count Equals', locator, expected: String(expectedCount) },
            async () => {
                const elements = await $$(locator)
                expect(elements.length).toBe(expectedCount)
            }
        )
    }

    static async assertCountGte(
        locator: string,
        minCount: number
    ): Promise<void> {

        return this.assertStep(
            { command: 'Assert Count >=', locator, expected: String(minCount) },
            async () => {
                const elements = await $$(locator)
                expect(elements.length).toBeGreaterThanOrEqual(minCount)
            }
        )
    }

    static async assertCountLte(
        locator: string,
        maxCount: number
    ): Promise<void> {

        return this.assertStep(
            { command: 'Assert Count <=', locator, expected: String(maxCount) },
            async () => {
                const elements = await $$(locator)
                expect(elements.length).toBeLessThanOrEqual(maxCount)
            }
        )
    }

    // =========================================================
    // URL & TITLE
    // =========================================================

    static async assertUrlContains(expected: string): Promise<void> {

        return this.assertStep(
            { command: 'Assert URL Contains', expected },
            async () => {
                const url = await browser.getUrl()
                expect(url).toContain(expected)
            }
        )
    }

    static async assertUrlEquals(expected: string): Promise<void> {

        return this.assertStep(
            { command: 'Assert URL Equals', expected },
            async () => {
                const url = await browser.getUrl()
                expect(url).toBe(expected)
            }
        )
    }

    static async assertTitleEquals(expected: string): Promise<void> {

        return this.assertStep(
            { command: 'Assert Title Equals', expected },
            async () => {
                const title = await browser.getTitle()
                expect(title).toBe(expected)
            }
        )
    }

    // =========================================================
    // ATTRIBUTE
    // =========================================================

    static async assertAttributeEquals(
        locator: string,
        attributeName: string,
        expected: string
    ): Promise<void> {

        const element = await $(locator)

        return this.assertStep(
            { command: 'Assert Attribute Equals', locator, expected },
            async () => {
                const attr = await element.getAttribute(attributeName)
                expect((attr ?? '').trim()).toBe(expected.trim())
            }
        )
    }

    static async assertAttributeContains(
        locator: string,
        attributeName: string,
        expectedPart: string
    ): Promise<void> {

        const element = await $(locator)

        return this.assertStep(
            { command: 'Assert Attribute Contains', locator, expected: expectedPart },
            async () => {
                const attr = await element.getAttribute(attributeName)
                expect(attr ?? '').toContain(expectedPart)
            }
        )
    }

    // =========================================================
    // NUMERIC
    // =========================================================

    static async assertValueIsLessThan(
        actual: number,
        expected: number
    ): Promise<void> {

        return this.assertStep(
            { command: 'Assert Value Is Less Than', expected: `${actual} < ${expected}` },
            async () => expect(actual).toBeLessThan(expected)
        )
    }


    // =========================================================
// STRING - EQUALS
// =========================================================

static async assertStringEquals(
    actual: string,
    expected: string
): Promise<void> {

    return this.assertStep(
        {
            command: 'Assert String Equals',
            expected: expected
        },
        async () => {
            expect(actual).toBe(expected);
        }
    );
}



// =========================================================
// STRING - GREATER THAN
// =========================================================

static async assertStringIsGreaterThan(
    actual: string,
    expected: string
): Promise<void> {

    return this.assertStep(
        {
            command: 'Assert String Is Greater Than',
            expected: `${actual} > ${expected}`
        },
        async () => expect(actual > expected).toBe(true)
    )
}

static async assertValueIsGreaterThan(
        actual: number,
        expected: number
    ): Promise<void> {

        return this.assertStep(
            { command: 'Assert Value Is Greater Than', expected: `${actual} > ${expected}` },
            async () => expect(actual).toBeGreaterThan(expected)
        )
    }

static async assertValueApproximatelyEquals(
        actual: number,
        expected: number,
        tolerance: number = 1
    ): Promise<void> {

        return this.assertStep(
            { command: 'Assert Value Approximately Equals', expected: `${actual} ≈ ${expected} (±${tolerance})` },
            async () => expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tolerance)
        )
    }
 

}
