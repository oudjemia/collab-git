import { test, expect } from '@playwright/test';
import { AccueilPage } from "../pages/Accueil.page"
import { ConnexionPage } from "../pages/connexion.page"

let ac: AccueilPage
let cp: ConnexionPage

test.beforeEach('setup', async ({ page }) => {
  ac = new AccueilPage(page)
    cp = new ConnexionPage(page)


  await page.goto('https://adjuge.thrundrz.fr/');
});

test('Login with valid creditienl', async ({ page }) => {
  await ac.cliquerconnexion()
  await expect(page).toHaveURL(/connexion/)
  await cp.saisirEmail("membre1@adjuge.test")
  await cp.saisirPassword("Password123!")
  await cp.cliquebutton()
await expect(ac.getBtDeconnexion()).toBeVisible()
})

test('Login with invalid creditienl', async ({ page }) => {
await ac.cliquerconnexion()
    await expect(page).toHaveURL(/connexion/)
    await cp.saisirEmail("membre12@adjuge.test")
    await cp.saisirPassword("Password1232!")
    await cp.cliquebutton()
    await expect(cp.getmessage()).toHaveText("Email ou mot de passe incorrect")
})
;





