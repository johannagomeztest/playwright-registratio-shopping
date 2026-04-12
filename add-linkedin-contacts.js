const { chromium } = require("@playwright/test");
const { spawn } = require("node:child_process");

(async () => {

  // 1. Iniciamos el proceso de Chrome
  const chrome = spawn(
    `"C:/Program Files/Google/Chrome/Application/chrome.exe"`,
    ["--remote-debugging-port=9222"],
    { shell: true }
  );

  // Esperamos a que el navegador levante
  await new Promise(r => setTimeout(r, 3000));

  const browser = await chromium.connectOverCDP("http://localhost:9222");

  const defaultContext = browser.contexts()[0];
  const page = defaultContext.pages()[0];

  await page.goto("https://www.linkedin.com/mynetwork");

  const allContactsFromBogota = "//h2[contains(., 'Personas que podrías conocer en Área metropolitana de Bogotá D.C.')]/ancestor::div[@class='discover-sections-list_item']//ul/li";
  const occupation = ".discover-person-card__occupation";
  const connectButton = "//button[contains(., 'connect')]" // ejemplo, debes validar selector real
  const contactName = "//span[contains(@class, 'discover-person-card_name')]"

  await page.waitForTimeout(6000);

  for (let i=0; i<4; i++){
    await page.evaluate(() => window.scrollBy(0, document.body.scrollHeight))
    await page.waitForTimeout(3_000)
  }

  const allContacts = await page.locator(allContactsFromBogota).all();
  await allContacts.at(0).scrollIntoViewIfNeeded()

  console.log("Number of contacts found:", allContacts.length);

  for (let contact of allContacts) {
    let currentRole = await contact.locator(occupation).textContent();
    console.log(currentRole);
  }

  const matches = ["qa", "automation", "pruebas"];
  const contactsThatMatch = [];

  console.log("Start: All contacts that match");

  for (let contact of allContacts) {
    let currentRole = await contact
      .locator(occupation)
      .textContent();

    currentRole = currentRole.toLowerCase();

    for (let match of matches) {
      if (currentRole.includes(match)) {
        contactsThatMatch.push(contact);
        break;
      }
    }
  }

  console.log("End: All contacts that match");
  console.log("contacts that match:", contactsThatMatch.length);

  for (let contact of contactsThatMatch) {
    let currentRole = await contact.locator(occupation).textContent()
    let currentName = await contact.locator(contactName).textContent()
    await contact.locator(connectButton).click()
    console.log("Inviting to: ", currentName)
    console.log("Adding the role: ", currentRole);
    await page.waitForTimeout(4_000)
  }

})();