import { test, expect } from '@playwright/test';
import { Pagehome } from '../Pages/home.page';
import { ConnexionPage } from '../Pages/connexion.page';


  let home :Pagehome
  let cnx: ConnexionPage

test.beforeEach('setup', async ({ page }) => {
  home = new Pagehome(page)
  cnx = new ConnexionPage(page)


  await page.goto('https://adjuge.thrundrz.fr/');
});

test('Login with valid creditienl', async ({ page }) => {
  await home.allerseconnecter()
  await expect(page).toHaveURL(/connexion/)
  await cnx.saisirEmail("membre1@adjuge.test")
  await cnx.saisirPassword("Password123!")
  await cnx.cliquebutton()
await expect(home.getbtndexion()).toBeVisible()
})
;
