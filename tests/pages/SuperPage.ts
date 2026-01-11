import { type Page, type Locator, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
// See https://github.com/motdotla/dotenv
dotenv.config();

//nos aseguramos que las variables de entorno existen
const USERNAME = process.env.ORANGEHRM_USERNAME ?? new Error('No USERNAME env variable found');
const PASSWORD = process.env.ORANGEHRM_PASSWORD ?? new Error('No PASSWORD env variable found');

export class SuperPage {
	page: Page;
	popup: (text? : string) => Locator;
	username: string | Error;
	password: string | Error;
	
	constructor(page: Page){
		this.page = page;
		this.username = USERNAME;
		this.password = PASSWORD;
		//*---Locators utilities
		this.popup = (text? : string) => this.page.getByRole('dialog', { name: text }); 
	}

	async getPopup(name: string){
		const popup = this.popup(name);
		await expect(this.popup()).toBeVisible();
		return popup
	}
}