/**
 * IT Support Request Auto-Reply
 * Runs on every Google Form submission (installable trigger: From spreadsheet > On form submit).
 * Sends a confirmation email with a tip based on the selected issue type.
 */
function onFormSubmit(e) {
  // Normalize header names (collapse/trim spaces) so small differences don't break lookups
  const r = {};
  for (const key in e.namedValues) {
    r[key.replace(/\s+/g, ' ').trim()] = e.namedValues[key];
  }

  const email = r['Email Address'][0];
  const name = r['Full Name'][0];
  const issue = r['Issue Type'][0];

  // Default message, overridden by issue type
  let tip = 'Our team will get back to you shortly.';

  if (issue === 'Password / Account Access') {
    tip = 'In the meantime, try the self-service password reset link.';
  } else if (issue === 'Email Issue') {
    tip = 'In the meantime, try signing out and back in to your email.';
  } else if (issue === 'Software Installation') {
    tip = 'In the meantime, please note the software name and version you need.';
  } else if (issue === 'Hardware Problem') {
    tip = 'In the meantime, check that all cables are connected and restart the device.';
  } else if (issue === 'Printer / Scanner') {
    tip = 'In the meantime, check that the printer is on and connected.';
  }

  MailApp.sendEmail({
    to: email,
    subject: 'We received your request',
    body: 'Hi ' + name + ',\n\n' +
          'Thanks for your request about "' + issue + '".\n\n' +
          tip + '\n\n' +
          'This is an automated message.'
  });
}
