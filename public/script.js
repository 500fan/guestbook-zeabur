// ========== 表情数据 ==========
const EMOJIS = {
  smileys: ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','😊','😇','🥰','😍','🤩',
            '😘','😗','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨',
            '😐','😑','😶','😏','😒','🙄','😬','😮‍💨','🤥','😌','😔','😪','🤤','😴',
            '😷','🤒','🤕','🤢','🤮','🥴','😵','🤯','🤠','🥳','🥸','😎','🤓','🧐'],
  gestures: ['👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞','🤟','🤘','🤙','👈',
             '👉','👆','🖕','👇','☝️','👍','👎','✊','👊','🤛','🤜','👏','🙌','👐',
             '🤲','🤝','🙏'],
  hearts: ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓',
            '💗','💖','💘','💝','💟','♥️','🫶'],
  animals: ['🐱','🐶','🐭','🐹','🐰','🦊','🐻','🐼','🐻‍❄️','🐨','🐯','🦁','🐮','🐷',
            '🐸','🐵','🙈','🙉','🙊','🐒','🐔','🐧','🐦','🐤','🐣','🐥','🦆','🦅',
            '🦉','🦇','🐺','🐗','🐴','🦄','🐝','🪱','🐛','🦋','🐌','🐞'],
  food: ['🍕','🍔','🍟','🌭','🍿','🧂','🥓','🥚','🍳','🧇','🥞','🧈','🍞','🥐',
         '🥖','🫓','🥨','🥯','🥝','🍇','🍈','🍉','🍊','🍋','🍌','🍍','🥭','🍎',
         '🍏','🍐','🍑','🍒','🍓','🫐','☕','🍵','🧃','🥤','🍺','🍻','🥂','🍷',
         '🍸','🍹'],
  objects: ['🎉','🎊','🎈','🎁','🎀','🏆','🥇','⚡','🔥','✨','🌟','💫','💥','💢',
            '💨','🕳️','💣','💬','👁️‍🗨️','🗨️','🗯️','💤','🎵','🎶','🎸','🎹','🥁',
            '🎷','🎺','🪗','🎮','🕹️','🎯','🎲','🧩','📱','💻','⌨️','🖥️','📷',
            '📸','🎬','🎤','🎧'],
};

let selectedEmoji = null;
let selectedImage = null;
let selectedAvatar = null;

const nicknameInput = document.getElementById('nickname');
const contentInput = document.getElementById('content');
const charCount = document.getElementById('charCount');
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
const emojiGrid = document.getElementById('emojiGrid');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeImg = document.getElementById('removeImg');
const submitBtn = document.getElementById('submitBtn');
const messagesDiv = document.getElementById('messages');
const avatarInput = document.getElementById('avatarInput');
const avatarPreview = document.getElementById('avatarPreview');
const avatarImg = document.getElementById('avatarImg');

// ========== 头像上传 ==========
avatarInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 512 * 1024) { alert('头像不能超过 512KB'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    avatarImg.src = reader.result;
    avatarImg.classList.remove('hidden');
    document.querySelector('.avatar-placeholder').classList.add('hidden');
    selectedAvatar = { filename: file.name, base64: reader.result.split(',')[1] };
  };
  reader.readAsDataURL(file);
});

// ========== 内容输入 ==========
contentInput.addEventListener('input', () => {
  charCount.textContent = `${contentInput.value.length}/500`;
});

// ========== 表情 ==========
emojiBtn.addEventListener('click', () => {
  emojiPicker.classList.toggle('hidden');
  if (!emojiPicker.classList.contains('hidden')) loadEmojis('smileys');
});

document.querySelectorAll('.emoji-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.emoji-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    loadEmojis(tab.dataset.cat);
  });
});

function loadEmojis(category) {
  const emojis = EMOJIS[category] || [];
  emojiGrid.innerHTML = emojis.map(e =>
    `<span class="emoji-item" data-emoji="${e}">${e}</span>`
  ).join('');
  emojiGrid.querySelectorAll('.emoji-item').forEach(item => {
    item.addEventListener('click', () => {
      selectedEmoji = item.dataset.emoji;
      contentInput.value += selectedEmoji;
      charCount.textContent = `${contentInput.value.length}/500`;
      emojiPicker.classList.add('hidden');
    });
  });
}

// ========== 图片上传 ==========
imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 4 * 1024 * 1024) { alert('图片不能超过 4MB'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    previewImg.src = reader.result;
    imagePreview.classList.remove('hidden');
    selectedImage = { filename: file.name, base64: reader.result.split(',')[1] };
  };
  reader.readAsDataURL(file);
});

removeImg.addEventListener('click', () => {
  selectedImage = null;
  imageInput.value = '';
  imagePreview.classList.add('hidden');
});

// ========== 提交 ==========
submitBtn.addEventListener('click', submitMessage);
contentInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submitMessage();
});

async function uploadFile(fileData, endpoint) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fileData),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || '上传失败');
  }
  return res.json();
}

async function submitMessage() {
  const nickname = nicknameInput.value.trim();
  const content = contentInput.value.trim();
  if (!nickname) { alert('请输入昵称'); nicknameInput.focus(); return; }
  if (!content) { alert('请输入内容'); contentInput.focus(); return; }

  submitBtn.disabled = true;
  const originalText = submitBtn.textContent;

  try {
    let avatarUrl = null;
    let imageUrl = null;

    // 上传头像
    if (selectedAvatar) {
      submitBtn.textContent = '上传头像中...';
      const data = await uploadFile(selectedAvatar, '/api/upload');
      avatarUrl = data.url;
    }

    // 上传图片
    if (selectedImage) {
      submitBtn.textContent = '上传图片中...';
      const data = await uploadFile(selectedImage, '/api/upload');
      imageUrl = data.url;
    }

    // 发送留言
    submitBtn.textContent = '发送中...';
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname, content, emoji: selectedEmoji, imageUrl, avatarUrl }),
    });

    if (res.ok) {
      // 重置表单
      contentInput.value = '';
      charCount.textContent = '0/500';
      selectedEmoji = null;
      selectedImage = null;
      imageInput.value = '';
      imagePreview.classList.add('hidden');
      emojiPicker.classList.add('hidden');
      // 保留头像，方便下次使用
      loadMessages();
    } else {
      const err = await res.json();
      alert('发送失败: ' + err.error);
    }
  } catch (err) {
    alert('网络错误: ' + err.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
}

// ========== 加载留言 ==========
async function loadMessages() {
  try {
    const res = await fetch('/api/messages');
    if (!res.ok) throw new Error('加载失败');
    const messages = await res.json();

    if (messages.length === 0) {
      messagesDiv.innerHTML = '<div class="empty">还没有留言，来抢沙发吧~ 🛋️</div>';
      return;
    }

    messagesDiv.innerHTML = messages.map(m => {
      const initial = m.nickname.charAt(0).toUpperCase();
      const time = formatTime(m.createdAt);

      // 头像：优先用自定义头像，否则用首字母
      const avatarHtml = m.avatarUrl
        ? `<img src="${m.avatarUrl}" alt="${initial}">`
        : initial;
      // 图片直接显示
      const imgHtml = m.imageUrl
        ? `<div class="msg-image"><img src="${m.imageUrl}" alt="图片" loading="lazy" onclick="window.open(this.src)"></div>`
        : '';
      const emojiHtml = m.emoji ? `<div class="msg-emoji">${m.emoji}</div>` : '';

      return `
        <div class="msg-card">
          <div class="msg-header">
            <div class="msg-avatar">${avatarHtml}</div>
            <div class="msg-info">
              <div class="msg-nickname">${escapeHtml(m.nickname)}</div>
              <div class="msg-time">${time}</div>
            </div>
          </div>
          <div class="msg-content">${escapeHtml(m.content)}</div>
          ${emojiHtml}
          ${imgHtml}
          <div class="msg-id">#${m.id}</div>
        </div>
      `;
    }).join('');
  } catch (err) {
    messagesDiv.innerHTML = `<div class="empty">加载失败: ${err.message}</div>`;
  }
}

function formatTime(iso) {
  const d = new Date(iso);
  const now = new Date();
  const diff = now - d;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
  if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
  if (diff < 604800000) return Math.floor(diff / 86400000) + ' 天前';
  return d.toLocaleDateString('zh-CN');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

loadMessages();
setInterval(loadMessages, 30000);
