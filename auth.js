/**
 * Shared auth page behavior (e.g. social login, forgot password)
 * Form submit is handled inline in login.html / signup.html.
 * Backend integration: POST to your API, store uid/uname/password/email/phone
 * with password encoding (hashing) on the server.
 */

document.querySelectorAll('.social-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var label = this.getAttribute('aria-label') || '';
    if (label.includes('Google')) console.log('Google sign-in – connect your OAuth');
    if (label.includes('Apple')) console.log('Apple sign-in – connect your OAuth');
    if (label.includes('Facebook')) console.log('Facebook sign-in – connect your OAuth');
  });
});
