export const config = {

    runner: 'local',

    specs: [
        './test/specs/**/*.ts'
    ],

    maxInstances: 2,   // total parallel workers

    capabilities: [

        // 🔵 Chrome
        {
            browserName: 'chrome',
            maxInstances: 1,
            'goog:chromeOptions': {
                args: [
                    '--start-maximized',
                    '--disable-blink-features=AutomationControlled',
                    '--disable-infobars',
                    '--no-sandbox',
                    '--disable-dev-shm-usage'
                ]
            }
        },

        // 🟠 Firefox
        // {
        //     browserName: 'firefox',
        //     maxInstances: 1,
        //     'moz:firefoxOptions': {
        //         args: []
        //     }
        // },

        // 🟢 Edge
        // {
        //     browserName: 'MicrosoftEdge',
        //     maxInstances: 1,
        //     'ms:edgeOptions': {
        //         args: []
        //     }
        // }

    ],

    logLevel: 'info',

    framework: 'mocha',

    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 300000
    }
}
