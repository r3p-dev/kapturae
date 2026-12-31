import type { LegalDocument } from './documents.ts'

export interface LegalSection {
  title: string
  body: string
  href?: string
}
export interface LegalPage {
  title: string
  summary: string
  sections: LegalSection[]
}

export const enLegal: Record<LegalDocument, LegalPage> = {
  privacy: {
    title: 'Privacy Policy',
    summary:
      "Your photos never leave your device. Kapturae has no accounts, no cookies, and no trackers, and we don't run a server of our own. The app's files are served as static assets through Cloudflare.",
    sections: [
      {
        title: 'Your photos stay on your device',
        body: "Taking photos, editing them, and making the final print, GIF and ZIP all happen inside your browser. No photo, GIF frame or sticker is ever uploaded to Kapturae's servers.",
      },
      {
        title: 'Camera',
        body: "Camera access is used only inside your browser, to show the preview and take your photos. The camera image isn't sent anywhere. The Camera Permission page has the details.",
      },
      {
        title: 'Browser storage',
        body: "So a reload doesn't lose your work, the current session (your photos, the short bursts used for the GIF, stickers you add and your edits) is kept in this site's storage in your browser: session storage and IndexedDB. The browser also keeps a copy of the app's own files so it works offline. None of this is sent to us.",
      },
      {
        title: 'Clearing your data',
        body: "Starting a new session, or leaving one with the close button, clears its data. Closing the tab ends the session, and anything it left behind is removed the next time you open Kapturae in the same browser. You can clear everything at any time by deleting this site's data in your browser settings. The Deleting Your Data page explains how.",
      },
      {
        title: 'Hosting',
        body: "Kapturae is hosted on Cloudflare Workers as static files. We don't run a server of our own. Cloudflare only sends the app's files to your browser. As with any website, Cloudflare processes your IP address and browser details under its own privacy policy, and it may show us aggregate traffic totals.",
      },
      {
        title: 'Third parties',
        body: "Kapturae uses no analytics, advertising, error tracking or payment services, and loads nothing from other websites: fonts and icons are served alongside the app itself from Cloudflare. When you use Share, the file goes to the app you choose, and that app's own policy applies.",
      },
      {
        title: 'Your rights',
        body: "We don't collect your photos or any personal data, so there is nothing of yours on our side to access, correct or delete. If you have a question about your privacy, contact us.",
      },
      {
        title: 'Changes',
        body: 'If the way Kapturae handles data changes, this page is updated first and the date above changes with it.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    summary:
      "Kapturae is free to use. Your photos are yours, and so is the responsibility for them. Don't use it to harm anyone or to break the law.",
    sections: [
      {
        title: 'The service',
        body: 'Kapturae is a free photo booth that runs in your browser. We try to keep it available, but it may change, pause or stop at any time.',
      },
      {
        title: 'Your photos, your responsibility',
        body: 'You own the photos you take, save and share with Kapturae, and you alone are responsible for them. That includes getting consent from everyone who appears in a photo before you take, keep or share it.',
      },
      {
        title: "We can't see your photos",
        body: "Kapturae has no access to your photos. They are made and kept on your device, so we can't view, moderate or delete them, including photos you have shared elsewhere.",
      },
      {
        title: 'The Kapturae name on frames',
        body: 'Some frames show the Kapturae name as part of their design. It does not mean that Kapturae created, approved or endorses a photo, or is connected with what it shows.',
      },
      {
        title: "What's not allowed",
        body: "Don't use Kapturae to make or share content that is unlawful, harasses or threatens anyone, or infringes other people's rights, including their privacy, likeness or copyright. Don't try to disrupt or abuse the service.",
      },
      {
        title: 'Frames and stickers',
        body: 'Frame designs, stickers and the look of the site belong to Kapturae. You may use them in your own photos for personal purposes. For commercial use, contact us first.',
      },
      {
        title: 'No warranty',
        body: 'Kapturae is provided “as is”, without warranties of any kind. To the extent permitted by applicable law, we are not liable for any loss or damage that comes from using it, including lost photos or edits.',
      },
      {
        title: 'Changes & governing law',
        body: 'These terms may be updated at any time; the date of the latest update is shown above. They are governed by the laws of the Republic of Indonesia.',
      },
    ],
  },
  deletion: {
    title: 'Deleting Your Data',
    summary:
      "Nothing of yours is stored on our side. We don't run a server of our own. Your session lives in your browser, and you decide when it goes.",
    sections: [
      {
        title: "When it's cleared for you",
        body: 'Starting a new session, or leaving one with the close button, clears its photos and edits right away. Closing the tab ends the session; whatever it left behind is removed the next time you open Kapturae in the same browser.',
      },
      {
        title: 'Clear it yourself',
        body: "Delete this site's data in your browser to remove everything at once. Chrome: click the icon to the left of the address, open Site settings, then Delete data. Safari on iPhone: Settings → Apps → Safari → Advanced → Website Data. Firefox: click the padlock, then Clear cookies and site data.",
      },
      {
        title: 'Photos you saved or shared',
        body: 'Files you downloaded, or sent to another app with Share, are outside Kapturae. Delete them on your device or in that app; we have no way to reach them.',
      },
      {
        title: 'Asking us to delete something',
        body: "We hold no photos and no personal data, so there is nothing for us to delete. You're still welcome to ask us anything through the Contact page.",
      },
    ],
  },
  camera: {
    title: 'Camera Permission',
    summary:
      'The camera is only on while you take photos, and its image never leaves your browser. You can revoke permission at any time in your browser settings.',
    sections: [
      {
        title: 'Why we need the camera',
        body: 'No camera, no photos from it. Your browser asks for permission when you reach the Shoot step.',
      },
      {
        title: 'When the camera is on',
        body: 'Only on the Shoot step, or in the editor while you retake a single photo. Your browser or device shows its camera indicator, and the camera turns off as soon as you leave.',
      },
      {
        title: 'Is video recorded?',
        body: 'Not as a video. While the countdown runs, Kapturae keeps a short burst of small frames, up to three seconds, to make the GIF. The burst and the photo stay on your device and are never sent to a server.',
      },
      {
        title: 'How to allow or revoke it',
        body: 'Chrome: click the icon to the left of the site address, then change the Camera permission. Safari on iPhone: open Settings, find Safari, then change Camera. Reload the page after changing the permission.',
      },
      {
        title: 'If permission is denied',
        body: "The camera can't start, and we show a short guide to turn it back on. You can still add photos from your device instead.",
      },
    ],
  },
  data: {
    title: 'Data Handling',
    summary: "Your photo's journey, from camera to download. It never leaves your device.",
    sections: [
      {
        title: '1 · Preview & shoot',
        body: 'The camera image is shown and captured right in your browser, together with a short burst of frames for the GIF. Nothing is sent to a server.',
      },
      {
        title: '2 · Edit',
        body: 'Filters, stickers, text and frame colours are applied on your device. The unedited photos are kept too, for the ZIP download.',
      },
      {
        title: '3 · Download & share',
        body: 'Your print, GIF and ZIP are put together in your browser and saved straight to your device. Share hands the file to an app you choose. No copy goes to Kapturae.',
      },
      {
        title: "4 · Until you're done",
        body: "While the session is open it's kept in browser storage, so a reload doesn't lose it. A new session, leaving the session or closing the tab clears it. See Deleting Your Data.",
      },
      {
        title: 'Cookies & storage',
        body: "Kapturae sets no cookies and uses no ads or third-party trackers. Besides the session data above, your browser keeps a copy of the app's own files so it works offline. That copy holds no photos.",
      },
    ],
  },
  contact: {
    title: 'Contact',
    summary: 'Questions, feedback, or something not working? We read every message.',
    sections: [
      { title: 'Email', body: 'r3p.dev@gmail.com', href: 'mailto:r3p.dev@gmail.com' },
      { title: 'Website', body: 'r3p.dev', href: 'https://r3p.dev' },
      {
        title: 'Photos posted online',
        body: "We can't see, moderate or remove photos made with Kapturae, because they never reach us. To report a photo posted somewhere, contact the site or app where it appears.",
      },
      { title: 'Response time', body: 'Usually within 1–2 business days.' },
      { title: 'Operator', body: 'Muhamad Repiyan Riski, Indonesia.' },
    ],
  },
}
