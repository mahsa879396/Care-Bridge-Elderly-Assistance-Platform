// fi.js: all Finnish texts of the site (same keys as en.js).
// Finnish changes the ending of names ("Aino" -> "Ainolta"), so sentences
// with {name} are written so the name keeps its basic form.
const fi = {
  // ===== Header (Layout) =====
  "header.home": "CareBridge etusivu",
  "header.howItWorks": "Näin se toimii",
  "header.login": "Kirjaudu",
  "header.createAccount": "Luo tili",
  "header.logout": "Kirjaudu ulos",
  "header.language": "Kieli",

  // ===== Shared words used on many pages =====
  "common.pleaseWait": "Odota hetki…",
  "common.loading": "Ladataan…",
  "common.cancel": "Peru",
  "common.back": "Takaisin",
  "common.hello": "Hei, {name}",
  "common.there": "ystävä",
  "common.helpDone": "Apu on annettu",
  "common.sendRating": "Lähetä arvio",
  "common.fewWords": "Muutama sana (ei pakollinen)",
  "common.howWasHelp": "Miten {name} onnistui auttamaan?",
  "common.youRated": "Arviosi: {name} {rating} / 5",
  "common.theVolunteer": "vapaaehtoinen",
  "common.oneStar": "1 tähti",
  "common.manyStars": "{count} tähteä",
  "common.noVolunteerYet": "Ei vielä vapaaehtoista. Olemme ilmoittaneet lähellä asuville.",
  "common.firstName": "Etunimi",
  "common.lastName": "Sukunimi",
  "common.email": "Sähköposti",
  "common.phone": "Puhelin",
  "common.password": "Salasana",
  "common.city": "Kaupunki",
  "common.language": "Kieli",
  "common.typeOfHelp": "Avun tyyppi",
  "common.validEmail": "Kirjoita oikea sähköpostiosoite.",
  "common.chooseLanguage": "Valitse vähintään yksi kieli.",

  // Status badges
  "status.Pending": "Odottaa",
  "status.Accepted": "Hyväksytty",
  "status.Completed": "Valmis",

  // Kinds of help
  "category.grocery": "Kauppa-asiat",
  "category.mobility": "Liikkumisapu",
  "category.companionship": "Seuraa",
  "category.other": "Muu apu",

  // Names of languages
  "langName.Finnish": "Suomi",
  "langName.Swedish": "Ruotsi",
  "langName.English": "Englanti",

  // ===== Landing page =====
  "landing.badge": "Yhteisön tukea Suomessa",
  "landing.title": "Arjen apua lähellä asuvilta",
  "landing.intro":
    "Ikäihmiset ja heidän läheisensä pyytävät apua kauppa-asioihin, liikkumiseen tai vain seuraksi. Tarkistetut vapaaehtoiset lähialueelta vastaavat.",
  "landing.card1Title": "Tarvitsen apua",
  "landing.card1Desc": "Tee avunpyyntö itsellesi",
  "landing.card2Title": "Autan läheistäni",
  "landing.card2Desc": "Pyydä apua vanhemmallesi tai sukulaisellesi ja seuraa jokaista vaihetta",
  "landing.card3Title": "Haluan vapaaehtoiseksi",
  "landing.card3Desc": "Auta ikäihmisiä alueellasi kertaluonteisen henkilöllisyyden tarkistuksen jälkeen",
  "landing.howHeading": "Näin se toimii",
  "landing.step1Title": "Pyydä apua",
  "landing.step1Desc": "Ikäihminen tai läheinen kertoo, mitä tarvitaan ja milloin.",
  "landing.step2Title": "Vapaaehtoinen hyväksyy",
  "landing.step2Desc":
    "Tarkistetut vapaaehtoiset lähellä, jotka puhuvat samaa kieltä, näkevät pyynnön ja voivat hyväksyä sen.",
  "landing.step3Title": "Soittakaa ja tavatkaa",
  "landing.step3Desc":
    "Molemmat näkevät toistensa yhteystiedot, joten sovitte yksityiskohdista puhelimessa.",

  // ===== Log in page =====
  "login.title": "Kirjaudu sisään",
  "login.enterPassword": "Kirjoita salasanasi.",
  "login.forgot": "Unohditko salasanan?",
  "login.newHere": "Uusi CareBridgessä?",
  "login.createLink": "Luo tili",
  "login.guide": "Kirjoita sähköpostiosoitteesi ja salasanasi ja paina sitten \"Kirjaudu sisään\".",

  // ===== Create account page =====
  "register.roleSenior": "Ikäihminen",
  "register.roleFamily": "Läheinen",
  "register.roleVolunteer": "Vapaaehtoinen",
  "register.enterFirstName": "Kirjoita etunimesi.",
  "register.enterLastName": "Kirjoita sukunimesi.",
  "register.enterPhone": "Kirjoita puhelinnumerosi.",
  "register.passwordShort": "Salasanassa pitää olla vähintään 8 merkkiä.",
  "register.whoCanJoin": "Kuka voi liittyä?",
  "register.seniorsBold": "Ikäihmiset",
  "register.seniorsText": "tekevät avunpyyntöjä itselleen.",
  "register.familyBold": "Läheiset",
  "register.familyText": "tekevät pyyntöjä vanhemmalleen tai sukulaiselleen ja näkevät, kuka hyväksyi.",
  "register.volunteersBold": "Vapaaehtoiset",
  "register.volunteersText":
    "auttavat lähellä. Ylläpitäjä tarkistaa henkilöllisyytesi kerran, sen jälkeen voit hyväksyä pyyntöjä.",
  "register.phonePrivacy": "Puhelinnumerosi näkyy vain sille, jonka kanssa toimit.",
  "register.title": "Luo tilisi",
  "register.iAm": "Olen…",
  "register.volunteerNote":
    "Vapaaehtoiset: ylläpitäjä tarkistaa henkilöllisyytesi kerran. Sen jälkeen voit hyväksyä pyyntöjä.",
  "register.passwordHint": "Vähintään 8 merkkiä",
  "register.languagesISpeak": "Kielet, joita puhun",
  "register.submit": "Luo tili",
  "register.haveAccount": "Onko sinulla jo tili?",
  "register.loginLink": "Kirjaudu",
  "register.guide": "Valitse kuka olet, täytä tietosi ja kielet, joita puhut, ja paina sitten \"Luo tili\".",

  // ===== Senior home page =====
  "senior.askHelp": "Pyydä apua",
  "senior.askText": "Kauppa-asiat, liikkuminen, seura tai jokin muu.",
  "senior.myRequests": "Omat pyyntöni",
  "senior.empty": "Sinulla ei ole vielä pyyntöjä. Paina \"Pyydä apua\" tehdäksesi ensimmäisen.",
  "senior.willHelp": "{name} auttaa sinua",
  "senior.confirmCancel": "Perutaanko pyyntö? Vapaaehtoiset eivät enää näe sitä.",
  "senior.chooseStars": "Valitse 1–5 tähteä.",
  "senior.rate": "Arvioi: {name}",
  "senior.volunteer": "vapaaehtoinen",
  "senior.notNow": "Ei nyt",

  // ===== New request page =====
  "newRequest.back": "Takaisin omiin pyyntöihin",
  "newRequest.titleSelf": "Missä tarvitset apua?",
  "newRequest.titleFamily": "Missä {name} tarvitsee apua?",
  "newRequest.yourRelative": "läheisesi",
  "newRequest.catGrocery": "Ruokaostokset",
  "newRequest.catMobility": "Liikkuminen",
  "newRequest.catCompany": "Seura",
  "newRequest.catOther": "Jokin muu",
  "newRequest.tellMore": "Kerro lisää",
  "newRequest.placeholder": "Esimerkiksi: leipää, maitoa ja kahvia lähikaupasta.",
  "newRequest.day": "Päivä",
  "newRequest.time": "Kellonaika",
  "newRequest.errDescription": "Kerro, mitä tarvitset.",
  "newRequest.errTooLong": "Käytä enintään {max} merkkiä.",
  "newRequest.errDay": "Valitse päivä.",
  "newRequest.errTime": "Valitse kellonaika.",
  "newRequest.errPastDay": "Valitse tämä päivä tai myöhempi päivä.",
  "newRequest.errPastTime": "Tämä kellonaika on jo mennyt. Valitse myöhempi aika.",
  "newRequest.errCity": "Kirjoita kaupunki.",
  "newRequest.submit": "Lähetä pyyntö",
  "newRequest.hint": "Lähellä olevat vapaaehtoiset, jotka puhuvat kieltäsi, saavat ilmoituksen.",
  "newRequest.guide": "Valitse avun tyyppi, kerro mitä tarvitset ja valitse päivä ja kellonaika. Paina lopuksi \"Lähetä pyyntö\".",

  // ===== Family home page =====
  "family.peopleYouHelp": "Henkilöt, joita autat",
  "family.noPeople": "Lisää vanhempi tai sukulainen, niin voit pyytää apua hänelle.",
  "family.newRequestFor": "Uusi pyyntö: {name}",
  "family.addPerson": "+ Lisää henkilö, jota autat",
  "family.requests": "Pyynnöt",
  "family.noRequests": "Ei vielä pyyntöjä.",
  "family.for": "Avun saaja:",
  "family.confirmCancel": "Perutaanko pyyntö?",
  "family.confirmDone": "Onko apu annettu?",
  "family.callVolunteer": "Soita vapaaehtoiselle ja sopikaa yksityiskohdista.",

  // ===== Add a senior page (family) =====
  "addSenior.errFirstName": "Kirjoita hänen etunimensä.",
  "addSenior.errLastName": "Kirjoita hänen sukunimensä.",
  "addSenior.errPhone": "Kirjoita puhelinnumero, johon vapaaehtoiset voivat soittaa.",
  "addSenior.errConsent": "Vahvista, että sinulla on hänen lupansa.",
  "addSenior.title": "Lisää henkilö, jota autat",
  "addSenior.intro":
    "Hän ei tarvitse omaa tiliä. Sinä teet pyynnöt hänen puolestaan ja vapaaehtoiset soittavat suoraan hänelle.",
  "addSenior.theirPhone": "Hänen puhelinnumeronsa",
  "addSenior.phoneHint": "Lankapuhelin käy hyvin. Vapaaehtoiset soittavat tähän numeroon.",
  "addSenior.languagesTheySpeak": "Kielet, joita hän puhuu",
  "addSenior.consent":
    "Minulla on hänen lupansa tallentaa nämä tiedot ja pyytää apua hänen puolestaan.",
  "addSenior.save": "Tallenna",
  "addSenior.guide": "Kirjoita hänen nimensä ja puhelinnumeronsa, valitse kaupunki ja kielet, vahvista että sinulla on hänen lupansa ja paina sitten \"Tallenna\".",

  // ===== Volunteer feed page =====
  "volunteer.title": "Pyynnöt lähelläsi",
  "volunteer.myTasksLink": "Omat tehtävät →",
  "volunteer.filters": "Suodattimet",
  "volunteer.filter": "Suodata",
  "volunteer.allCities": "Kaikki kaupungit",
  "volunteer.allLanguages": "Kaikki kielet",
  "volunteer.allTypes": "Kaikki tyypit",
  "volunteer.openRequests": "Avoimet pyynnöt",
  "volunteer.empty":
    "Näillä suodattimilla ei juuri nyt löydy avoimia pyyntöjä. Kokeile muita suodattimia tai katso myöhemmin uudelleen.",
  "volunteer.senior": "Ikäihminen",
  "volunteer.aSenior": "ikäihminen",
  "volunteer.accept": "Hyväksy",
  "volunteer.contactAfter": "Yhteystiedot näkyvät, kun olet hyväksynyt pyynnön.",
  "volunteer.success":
    "Kiitos! Hyväksyit pyynnön \"{category}\" (pyytäjä: {name}). Puhelinnumero löytyy nyt kohdasta Omat tehtävät.",

  // ===== Volunteer "My tasks" page =====
  "tasks.back": "Takaisin pyyntöihin",
  "tasks.title": "Omat tehtävät",
  "tasks.tabsLabel": "Tehtävien tila",
  "tasks.upcoming": "Tulevat ({count})",
  "tasks.done": "Valmiit ({count})",
  "tasks.noDone": "Ei vielä valmiita tehtäviä.",
  "tasks.noUpcoming": "Ei tulevia tehtäviä. Hyväksy pyyntö, niin se näkyy tässä.",
  "tasks.contact": "Yhteystiedot",
  "tasks.call": "Soita: {name}",
  "tasks.agree": "Sopikaa osoitteesta ja yksityiskohdista puhelimessa.",
  "tasks.markDone": "Merkitse valmiiksi",
  "tasks.rated": "Arvio {rating} / 5",

  // ===== Admin page =====
  "admin.title": "Ylläpito",
  "admin.signedInAs": "Kirjautunut: {name}",
  "admin.overview": "Yleiskatsaus",
  "admin.seniors": "Ikäihmiset",
  "admin.families": "Läheiset",
  "admin.volunteers": "Vapaaehtoiset",
  "admin.openRequests": "Avoimet pyynnöt",
  "admin.waitingNote": "{count} odottaa tarkistusta",
  "admin.requestsNote": "{accepted} hyväksytty · {done} valmis",
  "admin.verificationTitle": "Vapaaehtoisten tarkistus",
  "admin.verificationInfo":
    "Jokainen vapaaehtoinen tarkistetaan kerran. Tarkistetut vapaaehtoiset voivat hyväksyä pyyntöjä ilman uusia tarkistuksia.",
  "admin.verificationStatus": "Tarkistuksen tila",
  "admin.tabPending": "Odottaa",
  "admin.tabVerified": "Tarkistetut",
  "admin.tabRejected": "Hylätyt",
  "admin.colName": "Nimi",
  "admin.colContact": "Yhteystiedot",
  "admin.colCity": "Kaupunki",
  "admin.colLanguages": "Kielet",
  "admin.colSignedUp": "Rekisteröitynyt",
  "admin.colActions": "Toiminnot",
  "admin.noVolunteers": "Ei vapaaehtoisia tässä.",
  "admin.verify": "Hyväksy",
  "admin.reject": "Hylkää",
  "admin.allRequests": "Kaikki pyynnöt",
  "admin.colRequest": "Pyyntö",
  "admin.colFor": "Avun saaja",
  "admin.colPostedBy": "Tekijä",
  "admin.colWhen": "Milloin",
  "admin.colStatus": "Tila",
  "admin.colVolunteer": "Vapaaehtoinen",
  "admin.noRequests": "Ei vielä pyyntöjä.",
  "admin.footerInfo":
    "Ylläpitäjä näkee kaikki pyynnöt, mutta ei hyväksy niitä. Ikäihmiset ja vapaaehtoiset sopivat avusta suoraan.",

  // ===== Read aloud button =====
  "speak.read": "Lue ääneen",
  "speak.stop": "Lopeta lukeminen",
  "speak.notSupported": "Selaimesi ei osaa lukea tekstiä ääneen.",

  // ===== Accessibility menu =====
  "a11y.title": "Saavutettavuus",
  "a11y.largeText": "Suuri teksti",
  "a11y.largeTextHint": "Suurentaa tekstiä, painikkeita ja kuvakkeita",
  "a11y.highContrast": "Korkea kontrasti",
  "a11y.highContrastHint": "Tummempi teksti ja selkeämmät reunat",

  // ===== Volunteer "Your social impact" card =====
  "impact.title": "Vaikutuksesi yhteisöön",
  "impact.yourLevel": "Vapaaehtoisen taso: {medal}",
  "impact.noMedal": "Ei vielä mitalia",
  "impact.completed": "Valmiit pyynnöt",
  "impact.seniorsHelped": "Autetut ikäihmiset",
  "impact.averageRating": "Arvioiden keskiarvo",
  "impact.progressLabel": "Edistyminen kohti seuraavaa mitalia",
  "impact.nextOne": "Vielä 1 valmis pyyntö, niin saavutat tason {medal}.",
  "impact.nextMany": "Vielä {count} valmista pyyntöä, niin saavutat tason {medal}.",
  "impact.topLevel": "Olet saavuttanut korkeimman tason. Kiitos avustasi!",
  "impact.medal.bronze": "Pronssi",
  "impact.medal.silver": "Hopea",
  "impact.medal.gold": "Kulta",
  "impact.medal.platinum": "Platina",

  // ===== Page not found =====
  "notFound.title": "Sivua ei löytynyt",
  "notFound.text": "Valitettavasti etsimääsi sivua ei löytynyt.",
};

export default fi;
