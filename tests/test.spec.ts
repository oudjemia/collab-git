import test, { expect } from "@playwright/test"
import { AccueilPage } from "../pages/Accueil.page"
import { connexionPage } from "../pages/connexion.page"

let ac: AccueilPage
let cp: connexionPage

test.beforeEach(async ({ page }) => {
    await page.goto("https://adjuge.thrundrz.fr/")
    ac = new AccueilPage(page)
    cp = new connexionPage(page)

})
test("login invalide", async ({ page }) => {

    await ac.cliquerconnexion()
    await expect(page).toHaveURL(/connexion/)
    await cp.saisirEmail("membre12@adjuge.test")
    await cp.saisirpassword("Password1232!")
    await cp.cliquerSeconnecter()
    await expect(cp.getmserreur()).toHaveText("Email ou mot de passe incorrect")

})