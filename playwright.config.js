import { defineConfig } from '@playwright/test';


 
export default defineConfig({
//testDir: './tests',
  fullyParallel: true,
  
  
  retries: 2,
  workers: 2,
  reporter: [['html'],['allure-playwright']],

  use: {
    screenshot : 'only-on-failure',
    video : 'retain-on-failure',
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects :
  [
    {
      name : 'chromium',
      use :
      {
        browserName : 'chromium'
      }
    },
    {
      name : 'firefox',
      use :
      {
        browserName : 'firefox'
      }
    },
    {
      name : 'webkit',
      use :
      {
        browserName : 'webkit'
      }
    }
  ]

    
});

