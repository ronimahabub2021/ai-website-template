# Client Guide — আপনার ওয়েবসাইট গাইড / Your Website Guide

## বাংলা (সহজ ভাষায়)

### ওয়েবসাইটে কাস্টমার কীভাবে যোগাযোগ করবে?
- কাস্টমার ফর্ম পূরণ করে **WhatsApp** বা **Email** বাটনে চাপ দিলে আপনার
  নম্বর/ইমেইলে মেসেজ যাবে। কাস্টমার নিজে Send চাপবে — অটোমেটিক কিছু যায় না।
- পেজের নিচে WhatsApp বাটন সবসময় থাকে, মোবাইলে "Start a Project" বাটনও থাকে।

### লেখা / দাম / ফোন নম্বর বদলাবেন কীভাবে?
1. ব্রাউজারে `admin.html` খুলুন (যেমন `your-site.com/admin.html`)।
2. পাসওয়ার্ড দিয়ে Login করুন (হস্তান্তরের সময় পাসওয়ার্ড দেওয়া হবে)।
3. নাম, ফোন, WhatsApp, লেখা বদলে **Save** চাপুন → **Preview site** দেখুন।
4. ⚠️ এই Save শুধু **আপনার ব্রাউজারে** থাকে। সবার জন্য প্রকাশ করতে
   **Download config.js** করে ফাইলটি ডেভেলপারকে পাঠান বা হোস্টিংয়ে বদলান।
5. সার্ভিস/প্যাকেজ/ফিডব্যাক বদলাতে Admin-এর "Advanced JSON" অংশ ব্যবহার করুন,
   অথবা ডেভেলপারকে বলুন।

### ব্যাকআপ
- Admin → **Download backup JSON** মাঝে মাঝে সেভ করে রাখুন।
- সমস্যা হলে **Restore** দিয়ে ফিরিয়ে আনা যায়, **Reset** দিলে আসল অবস্থা ফিরে আসে।

### নিরাপত্তা
- Admin পাসওয়ার্ড কারো সাথে শেয়ার করবেন না।
- ডোমেইন ও হোস্টিং আপনার নিজের নামে রাখুন, লগইন নিজের কাছে রাখুন।
- কোনো API key / পাসওয়ার্ড ওয়েবসাইটের ফাইলে রাখবেন না।

### সাহায্য লাগলে
- সাপোর্ট সময়ের মধ্যে ফ্রি ফিক্স পাবেন (শর্ত: `SUPPORT-TERMS.md`)।
- নতুন ফিচার/পেজ আলাদা কোটেশনে হবে।

## English (short version)

- Customers contact you via the lead form → WhatsApp/Gmail (they press send).
- Edit text/prices/contact in `admin.html` → Save → Preview. That save is
  **this browser only**; download `config.js` and give it to your developer
  (or replace it in hosting) to publish for everyone.
- Download a backup JSON regularly. Reset restores the original `config.js`.
- Keep your domain, hosting and admin password in your own name. Never share
  passwords or put API keys in website files.
- Free fixes during the support period; new features are quoted separately.
