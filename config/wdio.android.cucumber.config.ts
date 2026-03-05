import * as path from 'path';
import { config as sharedConfig } from './wdio.shared.config';

export const config = {
    ...sharedConfig,
    params: {
        userType: process.env.USER_TYPE || 'guest',
        platform: 'android'
    },

    framework: 'cucumber' as const,
    cucumberOpts: {
        require: [
            path.join(__dirname, '../test/step-definitions/sanity.steps.ts')
        ],
        requireModule: ['tsx/cjs'],
        format: ['progress-bar', 'html:./cucumber-report.html'],
        strict: true,
        dryRun: false,
        timeout: 60000
    },

    specs: [
        path.join(__dirname, '../test/features/sanity.feature')
    ],
    exclude: [
        './test/specs/**/*.web.spec.ts',
        './test/specs/**/*.ios.spec.ts',
        './test/specs/**/*.api.spec.ts'
    ],

    maxInstances: 1,
    waitforTimeout: 50000,

    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:platformVersion': '16',
        'appium:automationName': 'UiAutomator2',
        'appium:app': './src/utilities/26.02.19-2 (260219022) Android Mobile.apk',
        'appium:noReset': false,
        'appium:fullReset': false,
        'appium:newCommandTimeout': 240,
        'appium:autoGrantPermissions': true,
        'appium:skipDeviceInitialization': true,
        'appium:skipServerInstallation': true
    }],

    services: [
        ['appium', {
            command: 'appium',
            args: {
                port: 4723,
                basePath: '/wd/hub',
                relaxedSecurity: true,
                address: '127.0.0.1',
                logLevel: 'info'
            },
            logPath: './logs/'
        }]
    ],

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false
        }],
        ['timeline', {
            outputDir: 'timeline-reports',
            outputFile: 'timeline.html'
        }]
    ]
};
