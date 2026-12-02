// en.js: all English texts of the site.
// Each line is "key": "text". Pages ask for a text by its key, e.g. t("login.title").
// Words in {curly braces} are filled in by the page, e.g. {name} -> "Aino".
// sv.js and fi.js have exactly the same keys, with Swedish and Finnish texts.
const en = {
  // ===== Header (Layout) =====
  "header.home": "CareBridge home",
  "header.howItWorks": "How it works",
  "header.login": "Log in",
  "header.createAccount": "Create account",
  "header.logout": "Log out",
  "header.language": "Language",

  // ===== Shared words used on many pages =====
  "common.pleaseWait": "Please wait…",
  "common.loading": "Loading…",
  "common.cancel": "Cancel",
  "common.back": "Back",
  "common.hello": "Hello, {name}",
  "common.there": "there",
  "common.helpDone": "The help is done",
  "common.sendRating": "Send rating",
  "common.fewWords": "A few words (optional)",
  "common.howWasHelp": "How was the help from {name}?",
  "common.youRated": "You rated {name} {rating} / 5",
  "common.theVolunteer": "the volunteer",
  "common.oneStar": "1 star",
  "common.manyStars": "{count} stars",
  "common.noVolunteerYet": "No volunteer yet. We have told people nearby.",
  "common.firstName": "First name",
  "common.lastName": "Last name",
  "common.email": "Email",
  "common.phone": "Phone",
  "common.password": "Password",
  "common.city": "City",
  "common.language": "Language",
  "common.typeOfHelp": "Type of help",
  "common.validEmail": "Please enter a valid email address.",
  "common.chooseLanguage": "Choose at least one language.",

  // Status badges
  "status.Pending": "Waiting",
  "status.Accepted": "Accepted",
  "status.Completed": "Done",

  // Kinds of help (the server sends grocery, mobility, companionship, other)
  "category.grocery": "Grocery shopping",
  "category.mobility": "Getting around",
  "category.companionship": "Company",
  "category.other": "Other help",

  // Names of the languages a person speaks (the server keeps them in English)
  "langName.Finnish": "Finnish",
  "langName.Swedish": "Swedish",
  "langName.English": "English",

  // ===== Landing page =====
  "landing.badge": "Community support in Finland",
  "landing.title": "Everyday help from people nearby",
  "landing.intro":
    "Seniors and their families ask for help with shopping, getting around or simply some company. Verified local volunteers answer.",
  "landing.card1Title": "I need help",
  "landing.card1Desc": "Post a request for yourself",
  "landing.card2Title": "I help a family member",
  "landing.card2Desc": "Ask for help for a parent or relative, and follow every step",
  "landing.card3Title": "I want to volunteer",
  "landing.card3Desc": "Help seniors in your area after a one-time identity check",
  "landing.howHeading": "How it works",
  "landing.step1Title": "Ask for help",
  "landing.step1Desc": "A senior or a family member posts what is needed and when.",
  "landing.step2Title": "A volunteer accepts",
  "landing.step2Desc":
    "Verified volunteers nearby who speak the language see the request and can accept it.",
  "landing.step3Title": "Call and meet",
  "landing.step3Desc":
    "Contact details appear for both sides, so you agree on the details by phone.",
  "landing.footer": "CareBridge · A full-stack student project, 2026",

  // ===== Log in page =====
  "login.title": "Log in",
  "login.enterPassword": "Please enter your password.",
  "login.forgot": "Forgot password?",
  "login.newHere": "New to CareBridge?",
  "login.createLink": "Create an account",
  "login.guide": "Write your email and your password, then press \"Log in\".",

  // ===== Create account page =====
  "register.roleSenior": "A senior",
  "register.roleFamily": "Family member",
  "register.roleVolunteer": "A volunteer",
  "register.enterFirstName": "Please enter your first name.",
  "register.enterLastName": "Please enter your last name.",
  "register.enterPhone": "Please enter your phone number.",
  "register.passwordShort": "The password needs at least 8 characters.",
  "register.whoCanJoin": "Who can join?",
  "register.seniorsBold": "Seniors",
  "register.seniorsText": "post requests for themselves.",
  "register.familyBold": "Family members",
  "register.familyText": "post requests for a parent or relative, and see who accepted.",
  "register.volunteersBold": "Volunteers",
  "register.volunteersText":
    "help nearby. An admin checks your identity once, then you can accept requests.",
  "register.phonePrivacy": "Your phone number is shown only to the person you work with.",
  "register.title": "Create your account",
  "register.iAm": "I am…",
  "register.volunteerNote":
    "Volunteers: an admin checks your identity once. After that you can accept requests.",
  "register.passwordHint": "At least 8 characters",
  "register.languagesISpeak": "Languages I speak",
  "register.submit": "Create account",
  "register.haveAccount": "Already have an account?",
  "register.loginLink": "Log in",
  "register.guide": "Choose who you are, fill in your details and the languages you speak, then press \"Create account\".",

  // ===== Senior home page =====
  "senior.askHelp": "Ask for help",
  "senior.askText": "Shopping, getting around, company or something else.",
  "senior.myRequests": "My requests",
  "senior.empty": "You have no requests yet. Press \"Ask for help\" to make your first one.",
  "senior.willHelp": "{name} will help you",
  "senior.confirmCancel": "Cancel this request? Volunteers will no longer see it.",
  "senior.chooseStars": "Please choose 1 to 5 stars.",
  "senior.rate": "Rate {name}",
  "senior.volunteer": "volunteer",
  "senior.notNow": "Not now",

  // ===== New request page =====
  "newRequest.back": "Back to my requests",
  "newRequest.titleSelf": "What do you need help with?",
  "newRequest.titleFamily": "What does {name} need help with?",
  "newRequest.yourRelative": "your relative",
  "newRequest.catGrocery": "Groceries",
  "newRequest.catMobility": "Getting around",
  "newRequest.catCompany": "Company",
  "newRequest.catOther": "Something else",
  "newRequest.tellMore": "Tell us more",
  "newRequest.placeholder": "For example: bread, milk and coffee from the shop nearby.",
  "newRequest.day": "Day",
  "newRequest.time": "Time",
  "newRequest.errDescription": "Please tell us what you need.",
  "newRequest.errTooLong": "Please use at most {max} characters.",
  "newRequest.errDay": "Please choose a day.",
  "newRequest.errTime": "Please choose a time.",
  "newRequest.errPastDay": "Please choose today or a later day.",
  "newRequest.errPastTime": "This time has already passed. Please choose a later time.",
  "newRequest.errCity": "Please enter the city.",
  "newRequest.submit": "Send request",
  "newRequest.hint": "Volunteers nearby who speak your language get a notification.",
  "newRequest.guide": "Choose the kind of help, tell us what you need, then choose the day and time. Press \"Send request\" when you are ready.",

  // ===== Family home page =====
  "family.peopleYouHelp": "People you help",
  "family.noPeople": "Add a parent or relative to start asking for help for them.",
  "family.newRequestFor": "New request for {name}",
  "family.addPerson": "+ Add a person you help",
  "family.requests": "Requests",
  "family.noRequests": "No requests yet.",
  "family.for": "For",
  "family.confirmCancel": "Cancel this request?",
  "family.confirmDone": "Has the help been given?",
  "family.callVolunteer": "Call the volunteer to agree on the details.",

  // ===== Add a senior page (family) =====
  "addSenior.errFirstName": "Please enter their first name.",
  "addSenior.errLastName": "Please enter their last name.",
  "addSenior.errPhone": "Please enter a phone number volunteers can call.",
  "addSenior.errConsent": "Please confirm you have their permission.",
  "addSenior.title": "Add a person you help",
  "addSenior.intro":
    "They do not need their own account. You post requests for them and volunteers call them directly.",
  "addSenior.theirPhone": "Their phone",
  "addSenior.phoneHint": "A landline is fine. Volunteers call this number.",
  "addSenior.languagesTheySpeak": "Languages they speak",
  "addSenior.consent":
    "I have their permission to save these details and ask for help on their behalf.",
  "addSenior.save": "Save",
  "addSenior.guide": "Write their name and phone number, choose their city and languages, confirm you have their permission, then press \"Save\".",

  // ===== Volunteer feed page =====
  "volunteer.title": "Requests near you",
  "volunteer.myTasksLink": "My tasks →",
  "volunteer.filters": "Filters",
  "volunteer.filter": "Filter",
  "volunteer.allCities": "All cities",
  "volunteer.allLanguages": "All languages",
  "volunteer.allTypes": "All types",
  "volunteer.openRequests": "Open requests",
  "volunteer.empty":
    "No open requests match these filters right now. Try other filters or check again later.",
  "volunteer.senior": "Senior",
  "volunteer.aSenior": "a senior",
  "volunteer.accept": "Accept",
  "volunteer.contactAfter": "Contact details appear after you accept.",
  "volunteer.success":
    "Thank you! You accepted \"{category}\" for {name}. Their phone number is now in My tasks.",

  // ===== Volunteer "My tasks" page =====
  "tasks.back": "Back to requests",
  "tasks.title": "My tasks",
  "tasks.tabsLabel": "Task status",
  "tasks.upcoming": "Upcoming ({count})",
  "tasks.done": "Done ({count})",
  "tasks.noDone": "No finished tasks yet.",
  "tasks.noUpcoming": "No upcoming tasks. Accept a request to see it here.",
  "tasks.contact": "Contact",
  "tasks.call": "Call {name}",
  "tasks.agree": "Agree on the address and details when you call.",
  "tasks.markDone": "Mark as done",
  "tasks.rated": "Rated {rating} / 5",

  // ===== Admin page =====
  "admin.title": "Admin",
  "admin.signedInAs": "Signed in as {name}",
  "admin.overview": "Overview",
  "admin.seniors": "Seniors",
  "admin.families": "Family members",
  "admin.volunteers": "Volunteers",
  "admin.openRequests": "Open requests",
  "admin.waitingNote": "{count} waiting for verification",
  "admin.requestsNote": "{accepted} accepted · {done} done",
  "admin.verificationTitle": "Volunteer verification",
  "admin.verificationInfo":
    "Each volunteer is checked once. Verified volunteers can accept requests without further checks.",
  "admin.verificationStatus": "Verification status",
  "admin.tabPending": "Waiting",
  "admin.tabVerified": "Verified",
  "admin.tabRejected": "Rejected",
  "admin.colName": "Name",
  "admin.colContact": "Contact",
  "admin.colCity": "City",
  "admin.colLanguages": "Languages",
  "admin.colSignedUp": "Signed up",
  "admin.colActions": "Actions",
  "admin.noVolunteers": "No volunteers here.",
  "admin.verify": "Verify",
  "admin.reject": "Reject",
  "admin.allRequests": "All requests",
  "admin.colRequest": "Request",
  "admin.colFor": "For",
  "admin.colPostedBy": "Posted by",
  "admin.colWhen": "When",
  "admin.colStatus": "Status",
  "admin.colVolunteer": "Volunteer",
  "admin.noRequests": "No requests yet.",
  "admin.footerInfo":
    "Admins can see every request but do not approve them. Seniors and volunteers arrange help directly.",

  // ===== Read aloud button =====
  "speak.read": "Read aloud",
  "speak.stop": "Stop reading",
  "speak.notSupported": "Your browser cannot read text aloud.",

  // ===== Accessibility menu =====
  "a11y.title": "Accessibility",
  "a11y.largeText": "Large text",
  "a11y.largeTextHint": "Makes text, buttons and icons bigger",
  "a11y.highContrast": "High contrast",
  "a11y.highContrastHint": "Darker text and clearer borders",

  // ===== Volunteer "Your social impact" card =====
  "impact.title": "Your social impact",
  "impact.yourLevel": "{medal} Volunteer",
  "impact.noMedal": "No medal yet",
  "impact.completed": "Requests completed",
  "impact.seniorsHelped": "Seniors helped",
  "impact.averageRating": "Average rating",
  "impact.progressLabel": "Progress to the next medal",
  "impact.nextOne": "Complete 1 more request to become a {medal} Volunteer.",
  "impact.nextMany": "Complete {count} more requests to become a {medal} Volunteer.",
  "impact.topLevel": "You have reached the highest level. Thank you for your help!",
  "impact.medal.bronze": "Bronze",
  "impact.medal.silver": "Silver",
  "impact.medal.gold": "Gold",
  "impact.medal.platinum": "Platinum",

  // ===== Page not found =====
  "notFound.title": "Page not found",
  "notFound.text": "Sorry, we couldn't find the page you were looking for.",
};

export default en;
