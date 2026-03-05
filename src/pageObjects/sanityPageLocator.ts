  import { Platform } from '../utilities/enum/Platform'

  export const sanityPageLocator: Record<string, Record<Platform, string[]>> = {

    seekForwardButton: {
      [Platform.WEB]: ["//button[contains(@aria-label, 'Seek forward') or contains(@class, 'seek-forward')]"],
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

    seekBackwardButton: {
      [Platform.WEB]: ["//button[contains(@aria-label, 'Seek backward') or contains(@class, 'seek-backward')]"],
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

    fullscreenButton: {
      [Platform.WEB]: ["//button[contains(@aria-label, 'Full screen') or contains(@class, 'fullscreen')]"],
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

    subtitleButton: {
      [Platform.WEB]: ["//button[contains(@aria-label, 'Subtitles') or contains(@class, 'subtitle')]"],
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

    volumeSlider: {
      [Platform.WEB]: ["//input[@type='range' and contains(@aria-label, 'volume')]", "//div[contains(@class, 'volume-slider')]"] ,
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

    muteButton: {
      [Platform.WEB]: ["//button[contains(@aria-label, 'Mute') or contains(@class, 'mute')]"],
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

    unmuteButton: {
      [Platform.WEB]: ["//button[contains(@aria-label, 'Unmute') or contains(@class, 'unmute')]"],
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

    seekbar: {
      [Platform.WEB]: ["//input[@type='range' and contains(@aria-label, 'seek')]", "//div[contains(@class, 'seekbar') or contains(@class, 'progress-bar')]"] ,
      [Platform.ANDROID]: [
        // 👉 Add Android locators here
      ],
      [Platform.IOS]: [
        // 👉 Add iOS locators here
      ]
    },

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

   singInContinueBtn: {
    [Platform.WEB]: [
      '//button[text()="Confirm"]',
      '//button[contains(text(), "Continue")]',
      '//a[contains(text(), "Continue")]',
      '//a[contains(text(), "Continue")]',
    ],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  emailInput: {
    [Platform.WEB]: ['//input[@name="userEmail"]', 'input[id="username"]', '//input[@type="email"]', 'input[placeholder*="email"]'],

    [Platform.ANDROID]: ['//android.widget.EditText[@resource-id="userNameInputField"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    passwordInput: {
    [Platform.WEB]: ['//input[@name="userPassword"]', '[name="password"]', '#password', 'input[placeholder*="password"]', 'input[placeholder*="Password"]'],

    [Platform.ANDROID]: ['//android.widget.EditText[@resource-id="passwordInputField"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    continueButton: {
    [Platform.WEB]: ['//button[@type="submit"]', '//span[contains(text(),"Continue")]', 'button[type="submit"]', '//button[contains(text(),"Sign in")]', '//button[contains(text(), "Login")]'],

    [Platform.ANDROID]: ['//android.view.View[@resource-id="loginButton"]/android.widget.Button'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    successMessage: {
    [Platform.WEB]: ['//div[contains(@class, "toast")]', '//div[contains(@class, "notification")]', '//div[@role="alert"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

      palycontrolsBtn: {
    [Platform.WEB]: ["//div[@class='player-special-menu']", '//div[contains(@class, "notification")]', '//div[@role="alert"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

        palyButton: {
    [Platform.WEB]: ["//button[@id='player-container-main-playPauseButton']", '//div[contains(@class, "notification")]', '//div[@role="alert"]'],

    [Platform.ANDROID]: ['(//android.widget.ImageView[@content-desc="App-Icon"])[4]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

        pauseButton: {
    [Platform.WEB]: ["//img[@alt='Pause']", '//button[@id="player-container-main-playPauseButton"]', '//div[@role="alert"]'],

    [Platform.ANDROID]: ['(//android.widget.ImageView[@content-desc="App-Icon"])[4]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    userNameText: {
    [Platform.WEB]: ['//span[@class="font-semibold"]', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    freetraycontentsLinks: {
    [Platform.WEB]: ['//img[@alt="https://pql-static.iwanttfc.com/static/prod/common/images/monetisation/free.png"]', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    playButton: {
    [Platform.WEB]: ['//img[@alt="/assets/button_icons/focused/play.svg"]', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.ScrollView/android.view.View[1]/android.widget.Button'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    addsTag: {
    [Platform.WEB]: ['//div[@id="ad-ui-overlay"]', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

      contentPlayTimer: {
    [Platform.WEB]: ['//span[@class="player-time-display"]', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="/"]/preceding-sibling::android.widget.TextView[3]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

      gmaFirstRowContent: {
    [Platform.WEB]: ["//div[contains(@class,'scrollbar-hidden absolute bottom')]//div[@class='thumbnail relative cursor-pointer outline-none']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.view.View[@content-desc="App-Image"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    gmaTabButton: {
    [Platform.WEB]: ["//div[@id='gma']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="GMA"]/following-sibling::android.widget.Button'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },


        gmaSubscribToWatchText: {
    [Platform.WEB]: ["//div[@id='play']//p", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="Subscribe"]'],


    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    gmaRecentAddedEpisodesList: {
    [Platform.WEB]: ["//div[@class='episodes-list']//div[@class='relative overflow-hidden']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['(//android.view.View[@content-desc="App-Image"])[1]'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

      gmaRequiredSubscrionText: {
    [Platform.WEB]: ["//div[@class='flex h-screen flex-col items-center justify-center']//h2", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="A valid GMA Pinoy subscription is required to view this content. Please subscribe or renew your plan."]'],
      // 👉 Add Android locators here


    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

        gmaSubscrionToWatchBtnText: {
    [Platform.WEB]: ["//div[@id='subscribe-to-watch']//p", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  headerText: {
    [Platform.WEB]: ['//h1', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="Home"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },


  searchIcon: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.ImageView[@content-desc="Search"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  searchInputField: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.view.View[@content-desc="Search"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

   searchInputFieldInsertion: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.EditText'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  firstThumbnail: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['(//android.view.View[@content-desc="App-Image"])[1]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  imageTextElement: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['(//android.widget.ImageView[@content-desc="App-Image"])[2]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  watchListButtonInPlayerScreen: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="Watchlist"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },



  downloadButtonInPlayerScreen: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="Download"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  playerScreenOutline: {
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.FrameLayout[@resource-id="com.absi.tfctv:id/exo_subtitles"]/android.view.View'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  questionMarkIconOnAdScreen:{
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.Button[@text="help_outline_white_24dp_with_3px_trbl_padding"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  playerScreenView:{
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.FrameLayout[@resource-id="com.absi.tfctv:id/playerView"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  playAndPauseIcon:{
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['(//android.widget.ImageView[@content-desc="App-Icon"])[4]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  gmaButton:{
    [Platform.WEB]: [],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="GMA"]/following-sibling::android.widget.Button'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  gmaPlayButton: {
    [Platform.WEB]: ['//img[@alt="/assets/button_icons/focused/play.svg"]', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="Play"]/following-sibling::android.widget.Button'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

   gmaPlayerLoaderIcon: {
    [Platform.WEB]: ['//img[@alt="/assets/button_icons/focused/play.svg"]', '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.ProgressBar'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  resumeButton: {
    [Platform.WEB]: [''],

    [Platform.ANDROID]: ['//android.widget.TextView[contains(@text,"Resume")]/following-sibling::android.widget.Button'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

  skipRecapButton: {
    [Platform.WEB]: ["//button[contains(text(), 'Skip Recap') or contains(@aria-label, 'Skip Recap') or contains(@class, 'skip-recap') or contains(@id, 'skip-recap')]"],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="Skip Recap"]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },


  //****************************** */

  primiumUserPlayButton: {
    [Platform.WEB]: ["//div[@id='play']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[contains(@text,"Play") or contains(@text,"Resume")]/following-sibling::android.widget.Button'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    primiumUserTimeDisplay: {
    [Platform.WEB]: ["//div[@class='player-progress-and-time-container']//span[@class='player-time-display']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="/"]/preceding-sibling::android.widget.TextView[3]'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    primiumUserForwardButton: {
    [Platform.WEB]: ["//button[@id='player-container-main-forwardButton']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="/"]/preceding-sibling::android.view.View[2]'],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

      primiumUserBackwardButton: {
    [Platform.WEB]: ["//button[@id='player-container-main-rewindButton']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="/"]/preceding-sibling::android.view.View[1]'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉 Add iOS locators here  //div[@class='player-progress-indicator']
    ]
  },

     scrubSeekbar: {
    [Platform.WEB]: ["//div[@class='player-progress-indicator']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

        progressBar: {
    [Platform.WEB]: ["//div[@class='player-progress-container']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    subtitleBtn: {
    [Platform.WEB]: ["//button[@id='player-container-main-subtitleButton']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here  //div[@class='player-track-modal-option player-track-modal-option-active']
    ]
  },

      subtitleEnglishBtn: {
    [Platform.WEB]: ["//div[@class='player-track-modal-option']//span[text()='English (Philippines)']']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.TextView[@text="English (Philippines)"]'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

    subtitleEnglish: {
    [Platform.WEB]: ["//div[@class='shaka-text-container']//span", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here  //button[@class='player-fullscreen-button player-button']
    ]
  },

    maximizeScreenButton: {
    [Platform.WEB]: ["//button[@class='player-fullscreen-button player-button']//span[text()='Maximize']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['(//android.widget.ImageView[@content-desc="App-Icon"])[3]'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

      minimizeScreenButton: {
    [Platform.WEB]: ["//button[@class='player-fullscreen-button player-button']//span[text()='Minimize']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here //button[@id='player-container-main-volumeButton']
    ]
  },

    volumeButton: {
    [Platform.WEB]: ["//button[@id='player-container-main-volumeButton']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

      volumeUnmuteButton: {
    [Platform.WEB]: ["//button[@id='player-container-main-volumeButton']//span[text()='Unmute']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 Add iOS locators here
    ]
  },

        volumeMuteButton: {
    [Platform.WEB]: ["//button[@id='player-container-main-volumeButton']//span[text()='Mute']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: [
      // 👉 Add Android locators here
    ],

    [Platform.IOS]: [
      // 👉 //div[@class='player-video-controls player-controls-hidden']
    ]
  },

    midleScreen: {
    [Platform.WEB]: ["//*[@id='video-player-container-main']", '//h2', '.page-header', '//div[@type="error"]', '[class*="header"]'],

    [Platform.ANDROID]: ['//android.widget.FrameLayout[@resource-id="com.absi.tfctv:id/exo_subtitles"]/android.view.View'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉
    ]
  },
  settingsIcon: {
    [Platform.WEB]: [''],

    [Platform.ANDROID]: ['(//android.widget.ImageView[@content-desc="App-Icon"])[2]'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉
    ]
  },
  closeIconInSubtitleScreen: {
    [Platform.WEB]: [''],

    [Platform.ANDROID]: ['(//android.widget.ImageView[@content-desc="App-Icon"])[1]'],
      // 👉 Add Android locators here

    [Platform.IOS]: [
      // 👉
    ]
  },


}


