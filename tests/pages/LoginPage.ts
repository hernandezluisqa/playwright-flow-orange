import type { Page, Locator } from "@playwright/test";
import { SuperPage } from "./SuperPage"

export class LoginPage extends SuperPage{
	usernameInput: Locator;
	passwordInput: Locator;
	loginButton: Locator;

	constructor(page: Page){
		super(page); 
		this.usernameInput = this.page.locator('input[name="username"]');
		this.passwordInput = this.page.locator('input[name="password"]');
		this.loginButton = this.page.locator('button.orangehrm-login-button');
	}

	async login(username?: string, password?: string){ // ? significa opcional, para hacer casos de prueba
		username && await this.usernameInput.fill(username); //cuando se coloca opcional hay que hacer eso. 
		password && await this.passwordInput.fill(password);
		await this.loginButton.click();
		this.page.waitForLoadState('domcontentloaded'); //espera a que la pagina cargue despues del login
	}
}