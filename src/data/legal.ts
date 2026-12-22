import { site } from '../config/site';
import type { LegalDoc } from '../types';

const mail = `<a href="mailto:${site.contactEmail}">${site.contactEmail}</a>`;

/*
 * DRAFT TEMPLATE. Review with a qualified lawyer and adjust every statement to FOS's real practices
 * (analytics, crash reports, payments, license model, governing law) before publishing.
 */

export const privacy: LegalDoc = {
  id: 'privacy',
  title: 'Privacy Policy',
  intro: 'This policy explains what information FOS collects, how it is used, and the choices you have when you visit our website or use the FOS app for Windows.',
  sections: [
    { id: 'overview', title: 'Overview', blocks: [
      { p: 'This Privacy Policy describes how FOS ("FOS", "we", "us") handles information when you visit our website or use the FOS application for Windows (the "App"). By using the website or the App, you agree to the practices described here.' },
    ] },
    { id: 'information-we-collect', title: 'Information we collect', blocks: [
      { p: '<strong>Files you process.</strong> FOS is designed to compress and convert files on your own computer. Files you select are processed locally by the App and are not uploaded to our servers by its core compression and conversion features.' },
      { p: '<strong>Information you give us.</strong> If you join the waitlist or contact us, we receive the details you provide, such as your email address and the content of your message.' },
      { p: '<strong>Website usage data.</strong> Like most websites, our hosting infrastructure may record technical information such as your IP address, browser type, device type, referring page, and the pages you view.' },
      { p: '<strong>App diagnostics (optional).</strong> If diagnostics or crash reporting is available and you enable it, we may receive technical details such as the App version, Windows version, and error information. We do not include the contents of your files.' },
    ] },
    { id: 'how-we-use-information', title: 'How we use information', blocks: [
      { p: 'We use information to:' },
      { ul: ['provide, maintain, and improve the website and the App;', 'respond to your questions and support requests;', 'send updates about the beta or waitlist, which you can opt out of at any time;', 'protect the security and integrity of our services and prevent abuse;', 'comply with legal obligations.'] },
    ] },
    { id: 'legal-bases', title: 'Legal bases', blocks: [
      { p: 'Where data protection law requires a legal basis, we rely on: performing a contract with you (providing the App), our legitimate interests (running and securing our services), your consent (for optional communications or diagnostics), and compliance with legal obligations.' },
    ] },
    { id: 'sharing', title: 'How we share information', blocks: [
      { p: 'We do not sell your personal information. We may share it only with:' },
      { ul: ['service providers that help us operate the website and communicate with you (such as hosting and email providers), under appropriate confidentiality and data-protection terms;', 'authorities when required by law or to protect rights, safety, and security;', 'a successor entity if FOS is involved in a merger, acquisition, or sale of assets, with notice where required.'] },
    ] },
    { id: 'cookies', title: 'Cookies and similar technologies', blocks: [
      { p: 'The FOS website does not use advertising cookies. If we add analytics or other optional technologies, we will update this policy and provide any choices required by law.' },
    ] },
    { id: 'retention', title: 'Data retention', blocks: [
      { p: 'We keep personal information only as long as needed for the purposes described in this policy, or as required by law. For example, we keep waitlist contact details until you unsubscribe or ask us to delete them.' },
    ] },
    { id: 'security', title: 'Security', blocks: [
      { p: 'We use reasonable technical and organizational measures to protect information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.' },
    ] },
    { id: 'your-rights', title: 'Your rights and choices', blocks: [
      { p: 'Depending on where you live, you may have the right to access, correct, delete, or export your personal information, to object to or restrict certain processing, and to withdraw consent. To exercise these rights, contact us at ' + mail + '. We may need to verify your identity before responding.' },
    ] },
    { id: 'children', title: 'Children', blocks: [
      { p: 'Our services are not directed to children under 13 (or the minimum age in your country). We do not knowingly collect personal information from children. If you believe a child has given us information, contact us and we will delete it.' },
    ] },
    { id: 'international', title: 'International transfers', blocks: [
      { p: 'We and our service providers may process information in countries other than your own. Where required, we use appropriate safeguards for such transfers.' },
    ] },
    { id: 'changes', title: 'Changes to this policy', blocks: [
      { p: 'We may update this policy from time to time. We will post the new version on this page and change the "Last updated" date. If changes are significant, we will provide additional notice where appropriate.' },
    ] },
    { id: 'contact', title: 'Contact us', blocks: [
      { p: 'Questions about this policy? Email us at ' + mail + '.' },
    ] },
  ],
};

export const terms: LegalDoc = {
  id: 'terms',
  title: 'Terms of Service',
  intro: 'These terms govern your use of the FOS website and the FOS app for Windows. Please read them carefully before using our services.',
  sections: [
    { id: 'agreement', title: 'Agreement to these terms', blocks: [
      { p: 'By accessing our website or installing or using the FOS application for Windows (the "App"), you agree to these Terms of Service ("Terms"). If you do not agree, do not use the website or the App. If you use FOS on behalf of an organization, you confirm that you have authority to bind it to these Terms.' },
    ] },
    { id: 'the-service', title: 'The service', blocks: [
      { p: 'FOS helps you compress images, PDF, Word, Excel, and video files, convert image formats, and turn images into PDFs. The App is currently in beta, and features, limits, and availability may change.' },
    ] },
    { id: 'eligibility', title: 'Eligibility', blocks: [
      { p: 'You must be old enough to form a binding contract in your jurisdiction to use FOS. You are responsible for complying with the laws that apply to your use.' },
    ] },
    { id: 'license', title: 'License and restrictions', blocks: [
      { p: 'Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to install and use the App on devices you own or control. You agree not to:' },
      { ul: ['copy, modify, or create derivative works of the App, except as permitted by law;', 'reverse engineer, decompile, or attempt to extract the source code, except where the law allows despite this restriction;', 'sell, rent, sublicense, or redistribute the App;', 'remove or alter proprietary notices;', 'use the App to violate any law or the rights of others.'] },
    ] },
    { id: 'your-files', title: 'Your files and responsibility', blocks: [
      { p: 'You keep all rights in your files. You are responsible for having the rights needed to process them with FOS.' },
      { p: 'Compression and conversion can be lossy and may reduce quality or change or remove metadata. Always keep a backup of your original files and review output settings before processing. We are not responsible for loss, corruption, or alteration of files.' },
    ] },
    { id: 'beta', title: 'Beta software', blocks: [
      { p: 'Beta features may contain bugs, may be changed or removed at any time, and are provided for evaluation. If you send us feedback, you allow us to use it to improve our services without obligation to you.' },
    ] },
    { id: 'acceptable-use', title: 'Acceptable use', blocks: [
      { p: 'Do not use FOS to process content you do not have the right to use, to distribute malware, to interfere with or disrupt our services, or to attempt to gain unauthorized access to any system or data.' },
    ] },
    { id: 'intellectual-property', title: 'Intellectual property', blocks: [
      { p: 'The App, website, name, logo, and related content are owned by FOS or its licensors and are protected by intellectual property laws. These Terms do not transfer any ownership to you. Third-party components included in the App remain subject to their own licenses.' },
    ] },
    { id: 'updates', title: 'Updates and availability', blocks: [
      { p: 'We may release updates that change or remove functionality. We do not guarantee that the website or the App will be available at all times or free of errors.' },
    ] },
    { id: 'warranties', title: 'Disclaimer of warranties', blocks: [
      { p: 'THE WEBSITE AND THE APP ARE PROVIDED "AS IS" AND "AS AVAILABLE", WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT, TO THE MAXIMUM EXTENT PERMITTED BY LAW.' },
    ] },
    { id: 'liability', title: 'Limitation of liability', blocks: [
      { p: 'TO THE MAXIMUM EXTENT PERMITTED BY LAW, FOS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOSS OF DATA, PROFITS, OR REVENUE, ARISING FROM YOUR USE OF THE WEBSITE OR THE APP. OUR TOTAL LIABILITY FOR ANY CLAIM WILL NOT EXCEED THE AMOUNT YOU PAID FOR THE APP IN THE TWELVE MONTHS BEFORE THE CLAIM, OR ZERO IF YOU PAID NOTHING.' },
    ] },
    { id: 'indemnification', title: 'Indemnification', blocks: [
      { p: 'You agree to defend and indemnify FOS against claims, damages, and expenses arising from your misuse of the App or your violation of these Terms or applicable law, to the extent permitted by law.' },
    ] },
    { id: 'termination', title: 'Termination', blocks: [
      { p: 'You may stop using FOS at any time by uninstalling the App. We may suspend or terminate your access if you violate these Terms or if we discontinue the service. Sections that by their nature should survive termination will remain in effect.' },
    ] },
    { id: 'governing-law', title: 'Governing law', blocks: [
      { p: 'These Terms are governed by the laws of Indonesia, without regard to conflict-of-law rules. Disputes will be handled by the competent courts in Indonesia, unless applicable law gives you the right to bring a claim elsewhere.' },
    ] },
    { id: 'changes', title: 'Changes to these terms', blocks: [
      { p: 'We may update these Terms from time to time. We will post the new version here and update the "Last updated" date. Continued use after changes take effect means you accept the updated Terms.' },
    ] },
    { id: 'contact', title: 'Contact us', blocks: [
      { p: 'Questions about these Terms? Email us at ' + mail + '.' },
    ] },
  ],
};
