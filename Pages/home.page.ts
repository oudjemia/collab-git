import { Page } from "@playwright/test"

export class Pagehome {
    readonly page: Page
    constructor(p: Page) {
        this.page = p
    }
    element = {
        btseconnecter: () => this.page.locator("#lien-connexion"),
        btndeconexion: () => this.page.locator("#bouton-deconnexion"),
    }
    async allerseconnecter() {
        await this.element.btseconnecter().click()
    }
getbtndexion() {
    return this.element.btndeconexion()
}
}