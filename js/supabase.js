// Public values only (project URL + anon/publishable key). NEVER put the service_role key here.
const SUPABASE_URL = 'https://rbydjvtloanljzbgiyqx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_cRYVO4vXaIS3BlUa0hG3XA_zUrkbVRm';
const configured = !SUPABASE_URL.startsWith('YOUR_');
const db = configured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
const WA_MSG = encodeURIComponent("Hello Anusha! I am interested in booking a tarot reading session. Could you please share the available timings and details?");
const WA = { us: 'https://wa.me/15854153851?text=' + WA_MSG, india: 'https://wa.me/919663376333?text=' + WA_MSG };
