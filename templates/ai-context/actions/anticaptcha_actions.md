# Anticaptcha Actions

## anticaptcha.recaptcha_v2

Solves ReCaptcha v2 found on the current page.

**Best practices:**
- **Always solve the captcha as the last step before submitting the form** - tokens expire in about 2 minutes
- Use immediately after solving, don't store the token for too long
- If the page validates via POST, it's not necessary to pass `callback_function`
- For pages with JavaScript validation, identify the callback function in HTML (data-callback) or code (grecaptcha.render)
- Always access the token using `$g_recaptcha_response` after execution
- Handle `CaptchaNotFound` exception if the captcha is not found on the page

## anticaptcha.hcaptcha

Solves hCaptcha found on the current page.

**Best practices:**
- **Always solve the captcha as the last step before submitting the form** - tokens expire in about 2 minutes
- Use immediately after solving, don't store the token for too long
- If the page validates via POST, it's not necessary to pass `callback_function`
- Pass `hcaptcha_key` explicitly when automatic detection fails
- Always access the token using `$h_recaptcha_response` after execution
- Handle `CaptchaNotFound` exception if the captcha is not found on the page

## anticaptcha.image_captcha

Solves an image captcha from a local file.

**Best practices:**
- Use for image captchas saved locally
- Make sure the image file exists and is accessible before calling the action
- Always access the result using `$captcha` after execution
- Handle `CaptchaNotFound` exception if the service cannot solve the captcha
- Validate the result before using in forms
