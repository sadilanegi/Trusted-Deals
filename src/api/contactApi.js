const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

export const submitContactForm = async (data) => {
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_WEBHOOK_URL_HERE') {
    throw new Error('Contact form integration is not configured. Please add the Google Script URL.');
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(data),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    // With mode: 'no-cors', the response is opaque. We cannot read the status or body.
    // If fetch didn't throw a network error, we can assume the request was successfully sent.
    return { status: 'success', message: 'Data sent successfully' };
  } catch (error) {
    console.error('Contact form API error:', error);
    
    if (error.name === 'AbortError') {
      throw new Error('The request timed out. Please try again.');
    }
    
    if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
      throw new Error('Network error. Please check your connection or CORS settings on the Google Script.');
    }


    throw new Error(error.message || 'An unexpected error occurred while sending your message.');
  }
};
