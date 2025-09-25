import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  //locator
  readonly login_btn:Locator;


  constructor(page: Page) {
    this.page = page;

    this.login_btn = page.getByRole('link', { name: 'Log in' });
   
  }
// function
 
  }
