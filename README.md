# KeySpark

A privacy-first mobile password and passphrase generator built with React Native and Expo.

## Features

- Generate passwords locally on the device
- Choose password length from 8 to 32 characters
- Include lowercase letters, uppercase letters, numbers, and symbols
- Option to exclude similar-looking characters
- Copy generated passwords to the clipboard
- Generate memorable passphrases with 3 to 6 words
- Choose a hyphen or space between passphrase words
- Built-in password safety tips

## Screenshots

| Password generator | Passphrase generator | Safety tips |
| --- | --- | --- |
|| <img src="./assets/images/screenshots/home.png.jpeg" width="230" alt="KeySpark password generator screen" /> | <img src="./assets/images/screenshots/passphrase.png.jpeg" width="230" alt="KeySpark passphrase generator screen" /> | <img src="./assets/images/screenshots/safety-tips.png.jpeg" width="230" alt="KeySpark safety tips screen" /> |
## Privacy

KeySpark does not create accounts, use a backend, or save generated passwords and passphrases. Generation happens locally on the device.

## Tech Stack

- React Native
- Expo
- TypeScript
- Expo Crypto
- Expo Clipboard
- Expo Router

## Run Locally

```bash
npm install
npx expo start