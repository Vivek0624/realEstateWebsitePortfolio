// Preloader with error handling
const loader = Utils.safeQuerySelector('#preloader');
if (loader) {
  window.addEventListener('load', function () {
    loader.style.display = 'none';
  });
}

// Firebase configuration - move to environment variables in production
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || 'AIzaSyBo-RIFxLVZe520iShTZjZNsiu30tSBL_Q',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'ck-photography-a5795.firebaseapp.com',
  databaseURL: process.env.FIREBASE_DATABASE_URL || 'https://ck-photography-a5795-default-rtdb.firebaseio.com',
  projectId: process.env.FIREBASE_PROJECT_ID || 'ck-photography-a5795',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'ck-photography-a5795.appspot.com',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '686211116138',
  appId: process.env.FIREBASE_APP_ID || '1:686211116138:web:7ed17574b2a225d530ae13',
};

// Initialize Firebase with error handling
let contactInfo;
try {
  firebase.initializeApp(firebaseConfig);
  contactInfo = firebase.database().ref('Information');
} catch (error) {
  console.error('Firebase initialization failed:', error);
}

// Form submission handler
const contactForm = Utils.safeQuerySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', submitForm);
}

function submitForm(e) {
  e.preventDefault();

  // Get input values with validation
  const nameEl = Utils.safeQuerySelector('#name');
  const phoneEl = Utils.safeQuerySelector('#phone');
  const eventNameEl = Utils.safeQuerySelector('#eventName');
  const daysEl = Utils.safeQuerySelector('#days');
  const messageEl = Utils.safeQuerySelector('#message');

  if (!nameEl || !phoneEl) {
    console.error('Required form elements not found');
    return;
  }

  const name = Utils.sanitizeInput(nameEl.value.trim());
  const phone = Utils.sanitizeInput(phoneEl.value.trim());
  const eventName = eventNameEl ? Utils.sanitizeInput(eventNameEl.value.trim()) : '';
  const days = daysEl ? Utils.sanitizeInput(daysEl.value.trim()) : '';
  const message = messageEl ? Utils.sanitizeInput(messageEl.value.trim()) : '';

  // Validate required fields
  if (!name || !phone) {
    showAlert('Please fill in all required fields', 'error');
    return;
  }

  // Save message
  saveContactInfo(name, phone, eventName, days, message);

  // Reset Form
  contactForm.reset();

  sendEmail(name, phone, eventName, days, message);

  // Show success alert
  showAlert('Your message has been sent successfully!', 'success');
}

// Save infos to Firebase with error handling
function saveContactInfo(name, phone, eventName, days, message) {
  if (!contactInfo) {
    console.error('Firebase not initialized');
    return;
  }

  const newContactInfo = contactInfo.push();
  newContactInfo.set({
    name: name,
    phone: phone,
    eventName: eventName,
    days: days,
    message: message,
    timestamp: firebase.database.ServerValue.TIMESTAMP
  }).catch(error => {
    console.error('Error saving contact info:', error);
    showAlert('Failed to save your message. Please try again.', 'error');
  });
}

// Retrieve Infos with error handling
function retrieveInfos() {
  if (!contactInfo) {
    console.error('Firebase not initialized');
    return;
  }

  const ref = firebase.database().ref('Information');
  ref.on('value', gotData, (error) => {
    console.error('Error retrieving data:', error);
  });
}

function gotData(data) {
  const info = data.val();
  if (!info) {
    console.log('No data available');
    return;
  }

  const keys = Object.keys(info);
  console.log(`Retrieved ${keys.length} contact entries`);
}

// Initialize data retrieval
if (typeof firebase !== 'undefined') {
  retrieveInfos();
}

// Sending Emails with environment variables
function sendEmail(name, phone, eventName, days, message) {
  const emailConfig = {
    Host: 'smtp.gmail.com',
    Username: process.env.EMAIL_USERNAME || 'your-email@gmail.com',
    Password: process.env.EMAIL_PASSWORD || 'your-app-password',
    To: process.env.EMAIL_TO || 'your-email@gmail.com',
    From: process.env.EMAIL_FROM || 'your-email@gmail.com',
    Subject: `New Contact Form Submission from ${name}`,
    Body: `
      <h3>New Contact Form Submission</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Event:</strong> ${eventName}</p>
      <p><strong>Days:</strong> ${days}</p>
      <p><strong>Message:</strong> ${message}</p>
      <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
    `,
  };

  if (typeof Email !== 'undefined') {
    Email.send(emailConfig)
      .then(() => {
        console.log('Email sent successfully');
      })
      .catch(error => {
        console.error('Email sending failed:', error);
      });
  } else {
    console.warn('Email service not available');
  }
}

// Alert system
function showAlert(message, type = 'success') {
  const alertEl = Utils.safeQuerySelector('.alert');
  if (!alertEl) return;

  alertEl.textContent = message;
  alertEl.className = `alert alert-${type}`;
  alertEl.style.display = 'block';

  setTimeout(() => {
    alertEl.style.display = 'none';
  }, 3000);
}

// Scrolling Animation with error handling
const btnScrollTo = Utils.safeQuerySelector('.btn--scroll-to');
const section1 = Utils.safeQuerySelector('#features');

if (btnScrollTo && section1) {
  btnScrollTo.addEventListener('click', function (e) {
    e.preventDefault();
    section1.scrollIntoView({ behavior: 'smooth' });
  });
}