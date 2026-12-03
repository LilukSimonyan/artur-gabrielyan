// Page script for /contact.html, moved from the original inline <script>.
// Runs when the page mounts; listeners and timers are cleaned up on leave.
import { t } from '../i18n'

export default function (document, window, { setTimeout, setInterval, requestAnimationFrame }) {

    const contactForm = document.getElementById('contact-form');
    const formResult = document.getElementById('form-result');

    if (contactForm && formResult) {
        contactForm.addEventListener('submit', async function (event) {
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            event.preventDefault();

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                formResult.classList.remove('hidden');

                if (result.success) {
                    formResult.innerHTML =
                        '<span class="mr-2 text-[#6f806f]">✓</span> ' + t('contact.form_success');

                    contactForm.reset();
                } else {
                    formResult.textContent =
                        t('contact.form_error');
                }

            } catch (error) {
                formResult.classList.remove('hidden');

                formResult.textContent =
                    t('contact.form_error');
            }
        });
    }

}
