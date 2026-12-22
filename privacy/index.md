---
title: JAIB privacy policy
layout: default
---

# JAIB privacy policy

Last updated: 23 December 2026.

## In short

JAIB keeps your money picture on your phone, encrypted. There is no JAIB account. Nothing about your money leaves the
phone unless you choose to send or save it somewhere. There is no JAIB server. Everything in JAIB is free for now,
with nothing on sale and no ads (see "Price and ads").

## What JAIB reads

- **Payment alerts as they arrive**, only from the apps on JAIB's list (banks, wallets, shops, your messages app and
  the Gmail app), after you turn on notification access. Notifications from every other app are ignored the moment
  they arrive: JAIB never reads or stores what they say. It keeps only the app's name for 7 days, on your phone, so
  you can choose to add it (below); for well-known chat, email and phone apps it does not keep even that. Chats,
  one-time passwords (OTPs) and promotions from listed apps are read in memory and dropped (of a promotion from a bank
  or wallet app, only a template is kept for 7 days; see below).
- **Bank texts** are read this way too: JAIB reads the alert your messages app shows when a bank or wallet texts you.
  JAIB has no permission to read your SMS and never opens your messages app or its inbox, so texts from people are
  dropped. The one exception is a text that mentions a payment ("I sent you Rs 5,000"): JAIB cannot always tell it
  from a bank's, so it is kept on your phone like any money message (see "What JAIB keeps"). JAIB knows a bank's texts
  by their sender: a short number such as 8558, or a name in capital letters such as HBL. A contact you saved with a
  short name all in capital letters looks the same to it.
- **Your SMS app, if it is not on the list and you say yes.** If your bank texts arrive in another SMS app, such as
  Truecaller, JAIB names that app and asks before reading its notifications. It reads them the same way: it keeps
  messages about money, and other chats and everything else are read on the phone and dropped at once. You can say
  "Not now", and JAIB does not ask again. If you said yes, you can change your mind at any time: Sources lists the SMS
  app with "Stop reading", and JAIB stops reading it at once and does not ask again.
- **Other apps, if you switch them on.** In Sources > Apps JAIB reads you can switch on any app that posted a
  notification this week, if it sends you payment alerts. JAIB reads it the same way as your SMS app: it keeps
  messages about money, and other chats, one-time passwords and everything else are read on the phone and dropped at
  once. The well-known chat, email and phone apps, such as WhatsApp and Outlook, can never be switched on. Switch an
  app off to stop at once; payments already recorded stay.
- **A message you paste or share to JAIB.** It is read on the phone and waits in your Review Inbox for you to check.
  JAIB never adds it by itself.
- **Not your Gmail.** JAIB has no access to your Gmail inbox and asks Google for none. It sees a bank email only when
  the Gmail app shows a notification for it (above), or when you paste or share its text. Earlier test versions could
  read bank emails from Gmail after a Google sign-in (before 0.2.43), and 0.2.43 offered a Gmail add-on; both are
  gone. If you used either, see "Deleting your data" for how to remove the access you gave.
- **Files you pick**: a JAIB backup you restore.
- **What you type to the JAIB Assistant (optional)**: it is understood by a model that runs on your phone. JAIB never
  sends what you type, or the Assistant's answers, anywhere. They leave the phone only if you turn on "Help improve
  the Assistant" and export them yourself.

## What JAIB keeps

- What it read from each money message: amount, date, account, reference, the other side's name, and category.
- The text of a message for 7 days (so you can check it), then only its fingerprint (a hash), never the text.
- For a message from a bank or wallet app, or a text from a sender that looks like a bank (above), that JAIB did not
  count (a promotion, a notice, or one it could not read), a template of it for 7 days: its wording with names,
  amounts, numbers and addresses replaced, so you can send it to help JAIB learn. JAIB can miss a name, and shop names
  stay. Never a one-time password, and never the whole message.
- The names of other apps that posted a notification in the last 7 days, and the apps you switched on. The list stays
  on the phone: it is in no backup, report or diagnostics. (A report, diagnostics or a second phone does name the app
  each payment message came from.)
- Your accounts, balances, budgets, savings goals, bills and subscriptions, categories, rules and settings; payments
  and notes you add yourself; people you lend to or borrow from, with amounts and due dates; your own name and account
  digits, so JAIB can tell your own transfers; and the Google account you choose for Drive. A
  rule can look for words you choose in a new message. That check happens on your phone as the message arrives;
  nothing is sent anywhere.
- If you turn on "Help improve the Assistant" (off unless you turn it on): each request you typed, what the Assistant
  understood and what you saved, so you can export it yourself to help train the Assistant. It stays on the phone,
  encrypted, until you export or clear it.
- If JAIB closes because of an error, a note of where in its code that happened (the names of JAIB's parts and line
  numbers), never your amounts, names or messages. It stays on the phone. The next time you open JAIB, Home says that
  it closed and that nothing was lost; the note is only sent if you choose Send diagnostics, and Dismiss deletes it.
- Your money data, messages and settings are encrypted on the phone with a key protected by Android's hardware
  keystore. The note about an error, and a copy of the last report or diagnostics you prepared, are kept in JAIB's
  private storage, which other apps cannot open.
- If you add a JAIB widget to your home screen, it shows figures such as your net worth, this month's money in and
  out, recent payments or your budgets there, outside JAIB's lock, to anyone who can see your screen. Hide amounts
  hides the figures. Remove the widget to stop.

## What leaves the phone

- **Nothing financial**, unless you do one of these yourself:
  - export a CSV or JSON file;
  - export your Assistant requests, if you turned on "Help improve the Assistant" (your own words and what you saved,
    with nothing hidden);
  - make a backup file, encrypted with your passphrase (JAIB cannot open it without your passphrase or recovery key);
  - if you turn it on, an automatic backup to your own Google Drive, in a hidden JAIB folder, encrypted on the phone
    with your backup passphrase first (Google stores it but cannot read what is in it; the file's name shows the time
    of the backup and your phone's name; JAIB cannot see your other Drive files);
  - if you link a second phone: that phone's name and what it read from each payment alert (amount, fee, balance,
    time, type, account, reference, the other side, the app or sender it came from, and the alert's wording with names
    and numbers replaced, though JAIB can miss a name), encrypted on the phone with a key only your two phones have,
    through a hidden JAIB folder in your own Google Drive. Google stores it but cannot read it; the main phone deletes
    each file once read. Scanning the link code uses Google's code scanner, which sends Google diagnostics and usage
    for the scanner and device information such as the phone's maker, model and Android version, and an identifier for
    this install of JAIB (never the code; Google does not pass it on);
  - send a "wrong result" report or diagnostics (which include how far you got setting up JAIB, as days since install,
    how many balances JAIB's weekly self-check corrected, as a count, and where in its code JAIB last closed because
    of an error, if it did) from your own email app, to the JAIB team (hello@jaib.pk). You see what is sent first: in
    diagnostics you can untick any message, and in a wrong-result report you can edit the text. Messages, including
    bank and wallet emails, are sent only as templates: the bank's wording with names, amounts, references, account
    numbers, phone numbers, dates, emails and street addresses replaced (for example "Rs. {AMOUNT} sent to {NAME}"),
    with what JAIB did with them. JAIB can miss a name, and shop names stay, so read the text before you send it. With
    them go the day each message came, the app or sender it came from, account and category names, any note you type,
    JAIB's version, and your phone's maker, model and Android version; diagnostics also carry counts, such as how many
    accounts and payments you have. As with any email, we see the address and name you send from, and use them only to
    reply. Reports are used only to teach JAIB new message formats and to fix what went wrong. We keep them for up to
    12 months, then delete them.
- **The JAIB Assistant's model**: if you turn the Assistant on, JAIB downloads its model file once (about 540 MB, and
  again only when you choose to update it) from the address in JAIB's model list (currently Hugging Face,
  huggingface.co). Opening the Assistant's page before that, or checking for an update, asks the same address for a
  small file that names the current model.
- **Exchange rates**: once a day JAIB downloads public currency rates (fawazahmed0/exchange-api through jsDelivr or
  Cloudflare).
- **What these downloads show**: nothing about your money or who you are. As with any web request, the service sees your
  internet address and your phone's model and Android version. JAIB's own connections are always encrypted (HTTPS).
- **Google**: only if you turn on Drive backup or link a second phone, JAIB asks Google for access to its own hidden
  folder in your Drive (above), and to nothing else. When JAIB opens, it asks Google Play whether a newer version is
  out, and Play gets JAIB's version and basic details of the phone; Play may count crashes for users who share usage
  data with developers. JAIB has no analytics or crash SDK.

## Price and ads

Everything in JAIB is free for now. Nothing is on sale, so JAIB makes no purchase or plan check, and it shows no ads.

If paid plans or ads are added later, this policy will first say what they send and to whom, and JAIB will tell you in
the app before they start.

## Google API Services User Data Policy (Limited Use)

JAIB's use and transfer of information received from Google APIs to any other app will adhere to the [Google API
Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited
Use requirements. The only Google access JAIB asks for is its own hidden folder in your Google Drive
(`drive.appdata`), and only if you turn on Drive backup or link a second phone. JAIB cannot see your other Drive
files, your Gmail or anything else in your Google account. The contents of what it puts in that folder are encrypted
on your phone first, and it is used only to restore your backup or to pass payments between your own phones. It is not
used for advertising, not sold, not shared with anyone else, and not used to train AI models.

## Deleting your data

JAIB has no account and no server, so there is nothing of yours to delete anywhere except on your phone and, if you
used them, in your own Google Drive and in emails you sent us. To delete everything:

1. **In JAIB: Menu > About > Delete all my data.** This removes every transaction, account, setting and key from the
   phone, unlinks your other phones, and, if you tick "Also delete my backups in Google Drive", deletes JAIB's backups
   there too; JAIB then says what it removed. The Assistant's model, a note about the last error and a copy of the
   last report you prepared stay until you uninstall JAIB. Uninstalling removes everything on the phone, but not what
   is in your Google Drive.
2. **Remove JAIB's access to your Google account**, if you gave it any: myaccount.google.com > Security > Your
   connections to third-party apps & services > JAIB > Delete all connections. This also removes Gmail access given to
   a version before 0.2.43. If you added the JAIB add-on to Gmail, remove it on gmail.com: Settings > Add-ons.
3. **Backups and the second-phone link in your Google Drive**, if you turned them on and did not tick the box above:
   in Google Drive on the web, Settings > Manage apps > JAIB > Options > Delete hidden app data.
4. **Reports or diagnostics you emailed to the JAIB team**: write to hello@jaib.pk and ask for them to be deleted;
   they are deleted within 30 days.

JAIB keeps nothing else about you anywhere.

## Contact

hello@jaib.pk
