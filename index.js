// Import stylesheets
import './style.css';

// 14.2. Is mobile ?

// Body element
const body = document.querySelector("#body");

// Environment elements
const os = document.querySelector("#os");
const appLanguage = document.querySelector("#appLanguage");
const sdkVersion = document.querySelector("#sdkVersion");
const lineVersion = document.querySelector("#lineVersion");
const isInClient = document.querySelector("#isInClient");
const isLoggedIn = document.querySelector("#isLoggedIn");
const type = document.querySelector("#type");

// Profile elements
const email = document.querySelector("#email");
const userId = document.querySelector("#userId");
const pictureUrl = document.querySelector("#pictureUrl");
const displayName = document.querySelector("#displayName");
const statusMessage = document.querySelector("#statusMessage");

// Message elements
const btnSend = document.querySelector("#btnSend");
const btnShare = document.querySelector("#btnShare");

// Window elements
const btnOpenWindow = document.querySelector("#btnOpenWindow");
const btnCloseWindow = document.querySelector("#btnCloseWindow");

// QR elements
const qrCode = document.querySelector("#qrCode");
const btnScanCode = document.querySelector("#btnScanCode");

// Shortcut element
const btnShortcut = document.querySelector("#btnShortcut");

// Friendship element
const friendship = document.querySelector("#friendship");

// Authentication elements
const accessToken = document.querySelector("#accessToken");
const idToken = document.querySelector("#idToken");
const btnLogIn = document.querySelector("#btnLogIn");
const btnLogOut = document.querySelector("#btnLogOut");

// Service Message elements
const serviceMessage = document.querySelector("#serviceMessage");
const btnServiceMessage = document.querySelector("#btnServiceMessage");

// 1.1. Specify your LIFF ID
const liffId = "LIFF-ID";

async function main() {
  // 1.2. Initialize LIFF SDK

  // 2.2. Call getEnviroment();
  
  // 2.3. Try a function

  // 3.2. Call getUserProfile();

  // 5. Is in client ?
}
main();

function getEnviroment() {
  // 2.1. Get environment info
}

async function getUserProfile() {
  // 3.1. Get basic profile

  // 4. Get email
}

function manageViewForLoggedInUser() {
  // 10.2. Display share messages button
  
  // 11.2. Display QR code button

  // 14.3. Display add shortcut button"

  // 17.2. Display service message button
}

btnLogIn.onclick = () => {
  // 7. Perform login
}

btnLogOut.onclick = () => {
  // 8. Perform logout
}

btnSend.onclick = async() => {
  // 9.1. Check context
}

btnShare.onclick = async() => {
  // 10.1. Share messages
}

btnScanCode.onclick = async() => {
  // 11.1. QR code reader
}

btnOpenWindow.onclick = () => {
  // 12.1. Open window
}

btnCloseWindow.onclick = () => {
  // 13.1. Close window
}

btnShortcut.onclick = async() => {
  // 14.1. Add shortcut (Verified MINI App)
}

async function getFriendship() {
  // 15.1. Get friendship
}

function getAuthentication() {
  // 16.1. Get authentication info
}

btnServiceMessage.onclick = async() => {
  // 17.1. Request Service Message API
}
