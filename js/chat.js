// =========================================================================
// 💬 Hundred Security — ৫-সেকেন্ড অটো-পপআপ চ্যাট উইন্ডো মডিউল
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {
  init5SecAutoChat();
});

function init5SecAutoChat() {
  const c = getActiveContent();
  const callBtn = document.getElementById('chatCallLink');
  const waBtn = document.getElementById('chatWaLink');
  const msBtn = document.getElementById('chatMsLink');

  if (callBtn) callBtn.href = `tel:+88${c.contact.phone}`;
  if (waBtn) waBtn.href = `https://wa.me/${c.contact.whatsapp}`;
  if (msBtn) msBtn.href = `https://m.me/${c.contact.messenger}`;

  const body = document.getElementById('chatBody');
  if (body && !document.getElementById('chatQuickReplies')) {
    body.insertAdjacentHTML('afterend', `
      <div class="chat-quick-replies" id="chatQuickReplies">
        <button type="button" onclick="quickChatReply('গার্ডের রেট জানতে চাই')">গার্ডের রেট</button>
        <button type="button" onclick="quickChatReply('মিল বা কারখানার নিরাপত্তা চাই')">কারখানার নিরাপত্তা</button>
        <button type="button" onclick="quickChatReply('বাসা বা হাউজিং সোসাইটির গার্ড চাই')">বাসা/সোসাইটি</button>
        <button type="button" onclick="quickChatReply('১২ ঘণ্টা ডিউটির সেবা চাই')">ডিউটি শিফট</button>
      </div>
    `);
  }

  // ভিজিটর ঢোকার ঠিক ৫ সেকেন্ড পর চ্যাট উইন্ডো ওপেন হবে
  setTimeout(() => {
    const win = document.getElementById('chat-window');
    if (win && win.classList.contains('hidden')) {
      win.classList.remove('hidden');
    }
  }, 5000);
}

function toggleChatWindow() {
  const win = document.getElementById('chat-window');
  if (win) win.classList.toggle('hidden');
}

function quickChatReply(text) {
  const inp = document.getElementById('chatInput');
  if (inp) {
    inp.value = text;
    sendChatMessage();
  }
}

function sendChatMessage() {
  const inp = document.getElementById('chatInput');
  const txt = inp ? inp.value.trim() : '';
  if (!txt) return;

  const body = document.getElementById('chatBody');
  body.innerHTML += `<div class="cmsg user">${txt}</div>`;
  inp.value = '';

  setTimeout(() => {
    body.innerHTML += `<div class="cmsg bot">ধন্যদান। Hundred Security-তে মিল, কারখানা, বাসা-বাড়ি, হাউজিং সোসাইটি, ব্যাংক, শোরুম, অফিস ও ইভেন্ট নিরাপত্তার জন্য গার্ড বুক করা যায়। সরাসরি কল: 01998972774 বা WhatsApp: 8801998972774।</div>`;
    body.scrollTop = body.scrollHeight;
  }, 600);
}