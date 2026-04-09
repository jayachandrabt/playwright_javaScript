//import { Locator, Page } from '@playwright/test'
import { expect, Locator,page } from '@playwright/test';
export class ForgotPasswordPage {
   page= page
   EmailTextBoxInput = Locator
   SendPasswordButton = Locator
   ForgetPasswordTitle = Locator
     
  constructor(page= page) {
    this.page = page
    this.EmailTextBoxInput = page.getByRole('textbox', { name: 'Email' })
    this.SendPasswordButton = page.getByRole('button')
    this.ForgetPasswordTitle = page.locator('div.offset3.span6')

  }


  async enterUserEmail(useremail) {
    await this.EmailTextBoxInput.type(useremail) 
  }

    async clickOnSendPassword() {
    await this.SendPasswordButton.click() 
  }

   async VerifyPasswordReset(useremail) {
    await this.ForgetPasswordTitle.toContainText('Your password will be sent to the following email: '+useremail);
  }

    async ForgotPasswordTitle() {
    await this.ForgetPasswordTitle.toContainText('Forgotten Password');
  }
}
