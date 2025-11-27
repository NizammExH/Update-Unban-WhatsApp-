    // Background animation
    function createBubbles() {
        const bgAnimation = document.getElementById('bgAnimation');
        const bubbleCount = 15;
        
        for (let i = 0; i < bubbleCount; i++) {
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');
            
            const size = Math.random() * 120 + 30;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 10 + 15;
            
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${posX}%`;
            bubble.style.top = `${posY}%`;
            bubble.style.animationDelay = `${delay}s`;
            bubble.style.animationDuration = `${duration}s`;
            
            bgAnimation.appendChild(bubble);
        }
    }

    createBubbles();

    // Login functionality
    const loginBtn = document.getElementById('loginBtn');
    const loginSpinner = document.getElementById('loginSpinner');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    loginBtn.addEventListener('click', () => {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (username === 'dewaanizam' && password === 'nizamsolo') {
            // Show loading spinner
            loginSpinner.style.display = 'block';
            loginBtn.disabled = true;
            
            // Simulate loading process
            setTimeout(() => {
                // Hide login page and show welcome page
                document.getElementById('login').classList.remove('active');
                document.getElementById('welcome').classList.add('active');
                
                // Start progress bar animation
                startProgressBar();
            }, 1500);
        } else {
            alert('Username atau password salah!');
        }
    });

    // Progress Bar Animation
    function startProgressBar() {
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        const progressLabel = document.getElementById('progressLabel');
        const masukkBtn = document.getElementById('masukkBtn');
        
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 1;
            progressBar.style.width = `${progress}%`;
            
            if (progress <= 25) {
                progressText.textContent = "Sabar Tol";
            } else if (progress <= 50) {
                progressText.textContent = "Proses Sabar Ya Anjg";
            } else if (progress <= 75) {
                progressText.textContent = "Udh Selesai";
            } else {
                progressText.textContent = "Selesai!";
            }
            
            if (progress >= 100) {
                clearInterval(progressInterval);
                setTimeout(() => {
                    masukkBtn.style.display = 'block';
                }, 800);
            }
        }, 40);
    }

    // Collapsible Menu Functionality
    const collapsibleHeaders = document.querySelectorAll('.collapsible-header');
    
    collapsibleHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            // Toggle active class
            content.classList.toggle('active');
            
            // Rotate icon
            if (content.classList.contains('active')) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        });
    });

    // Menu item click handlers
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        if (!item.hasAttribute('href')) { // Only items without links
            item.addEventListener('click', function() {
                const pageId = this.getAttribute('data-page');
                if (pageId) {
                    showPage(pageId);
                }
            });
        }
    });

    // Music management
    const bgMusic = document.getElementById('bg-music');
    
    function stopAllMusic() {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }

    // Page Navigation
    const pages = document.querySelectorAll('.page');
    const backButtons = document.querySelectorAll('.back-btn');

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(pageId).classList.add('active');
    }

    masukkBtn.addEventListener('click', () => {
        // Jeda sebentar sebelum berpindah halaman
        masukkBtn.disabled = true;
        masukkBtn.textContent = "Loading...";
        
        // Play music when Execute button is clicked
        bgMusic.play().catch(e => {
            console.log('Autoplay prevented:', e);
        });
        
        setTimeout(() => {
            showPage('home-content');
        }, 1000);
    });

    backButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = button.getAttribute('data-page');
            showPage(pageId);
        });
    });

    /* ================= Existing form logic (Kirim banding) ================= */
    const sendBtn = document.getElementById('sendBtn');
    const statusEl = document.getElementById('statusArea');
    const nomorInput = document.getElementById('nomor');
    const alasanSelect = document.getElementById('alasan');

    // Play music when option is selected
    alasanSelect.addEventListener('change', function() {
        if (this.value !== "") {
            // Stop other music and play this one
            stopAllMusic();
            bgMusic.play().catch(e => {
                console.log('Autoplay prevented:', e);
            });
        }
    });

    function enc(v) { return encodeURIComponent(v || ''); }
    function isAndroid() { return /Android/i.test(navigator.userAgent); }
    function setStatus(t) { statusEl.textContent = t; }
    function normalizeNumber(n) { 
        if (!n) return n; 
        const s = n.trim().replace(/\s+/g, ''); 
        if (/^[0][0-9]+$/.test(s)) return '62' + s.slice(1); 
        if (/^\+/.test(s)) return s; 
        return s; 
    }

    function buildTemplate(nomor, alasan) {
        const tampilNomor = (nomor.startsWith('+') || nomor.startsWith('62')) ? nomor : ('+' + nomor);
        
        if (alasan === "Opsi Permanen Lumut") {
            return {
                to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
                subject: 'Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
                body: `Ciao sviluppatori WhatsApp, sono Arnold e vorrei fare ricorso contro il mio account che è stato bloccato due giorni fa. Non capisco perché il mio account sia stato bloccato, visto che ero in vacanza due giorni fa e non ho usato l'applicazione WhatsApp. Chiedo una volta di poter aprire il mio account perché è il mio luogo di lavoro e per comunicare. Se c'è un errore, mi scuso profusamente. Prometto di non ripeterlo più. Vi prego di elaborare e aprire il mio account con il numero [${tampilNomor}] Spero che il ricorso e la procedura di verifica procedano senza intoppi. Grazie, cordiali saluti, Arnold`
            };
        }
        
        if (alasan === "Opsi Permanen Hard") {
            return {
                to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
                subject: 'Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
                body: `Hello tim WhatsApp messenger 
    Akun saya baru baru ini di blokir permanen oleh sistem WhatsApp, padahal saya menggunakan WhatsApp baru 1 menit yang lalu saya tidak mengerti mengapa akun saya di tandai sebagai aktivitas yang melanggar saya, Saya hanya menambah seseorang kedalam grup itu pun teman asing saya, saya tidak tau kalau itu merupakan aktivitas yang melanggar saya minta bantuan anda untuk memulihkan akun saya dalam 24 jam ke depan sesuai ketentuan layanan WhatsApp {https://faq.whatsapp.com/465883178708358?locale=id_ID} di artikel tersebut menjelaskan bahwa akun yang diblokir hanya akun yang melanggar ketentuan layanan WhatsApp sedangkan saya baru membaca artikel resmi WhatsApp karena saya baru baru ini menggunakan aplikasi WhatsApp saya meminta maaf jika telah melakukan kesalahan.

    Saya berjanji tidak akan mengulangi kesalahan yang sama di masa mendatang saya akan menggunakan aplikasi WhatsApp dengan penuh tanggung jawab.

    Berikut nomor saya yang perlu di pulihkan kembali [${tampilNomor}]
    Terimakasih 
    Hormat saya 
    (Dewaa)`
            };
        }
        
        if (alasan === "Opsi Permanen Batu") {
            return {
                to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
                subject: 'Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
                body: `Hello meta@support.com WhatsApp developer operations I am experiencing problems with my WhatsApp account which was blocked when I logged into the WhatsApp meta application and Suddenly my account was blocked, please help me to recover my official WhatsApp number (https://faq.whatsapp.com/723378546580115/?helpref=hc_fnav) please Please help support@support.whatsapp.com to recover my WhatsApp account. I have read the WhatsApp privacy article guide on the website >>  https://www.whatsapp.com/legal/privacy-policy Please help me as soon as possible to recover my blocked WhatsApp number >>[https://wa.me/${tampilNomor}] thank you`
            };
        }
        
        if (alasan === "Opsi Reset Otp") {
            return {
                to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
                subject: 'Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
                body: `Администратор WhatsApp, я новый пользователь WhatsApp, я хочу подать жалобу относительно моего кода WhatsApp OTP, который не был предоставлен, код не пришел на мой мобильный телефон, и на самом деле, когда я снова прошу код, он приходит дольше, dan запрашивается следующий код. 7 часов, я установил приложение WhatsApp для своей работы, пожалуйста, помогите WhatsApp, хотя моя SIM-карта все еще активна, я очень сожалею об услуге WhatsApp как новый пользователь, и когда я только что установил приложение WhatsApp в Playstore, я думал, что это хорошее приложение dan актуальное, но не так, как я себе представлял, пожалуйста, найдите мой код WhatsApp OTP как можно скорее, спасибо WhatsApp, пожалуйста, помогите немедленно, возможно, мне действительно нужен этот номер как можно скорее сейчас [${tampilNomor}].`
            };
        }
        
        // Default template for Opsi Spam
        return {
            to: 'support@support.whatsapp.com,meta@support.support.com,dukungan@support.whatsapp.com',
            subject: 'Hello, my WhatsApp account suddenly logged out of the WhatsApp application and was suddenly blocked.',
            body: `Hello WhatsApp Support Team,

    My name is Dewaa, and my WhatsApp number is [${tampilNomor}]. I was surprised to find that my account was blocked for spam while I was simply calling my family. I believe this was a misunderstanding, and I kindly ask the team to review and unblock my number.

    This number is very important for contacting my sick family and managing my work. I sincerely apologize for any unintentional mistake and promise to follow WhatsApp's Terms of Service and community guidelines. I have also read the related help articles:

     [https://faq.whatsapp.com/2257017191175152?locale=id_ID](https://faq.whatsapp.com/2257017191175152?locale=id_ID)
     [https://faq.whatsapp.com/361005896189245?locale=id_ID](https://faq.whatsapp.com/361005896189245?locale=id_ID)
     [https://faq.whatsapp.com/1848531392146538?locale=id_ID](https://faq.whatsapp.com/1848531392146538?locale=id_ID)
     [https://www.whatsapp.com/legal/terms-of-service](https://www.whatsapp.com/legal/terms-of-service)

    Please help me regain access to my number as soon as possible. Thank you very much for your understanding and support.`
        };
    }

    function buildIntentUrl(t) {
        return `intent://compose?to=${enc(t.to)}&subject=${enc(t.subject)}&body=${enc(t.body)}#Intent;scheme=mailto;package=com.google.android.gm;end`;
    }

    function buildMailtoUrl(t) {
        return `mailto:${enc(t.to)}?subject=${enc(t.subject)}&body=${enc(t.body)}`;
    }

    function buildGmailWebUrl(t) {
        return `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(t.to)}&su=${enc(t.subject)}&body=${enc(t.body)}`;
    }

    sendBtn.addEventListener('click', () => {
        let nomor = (nomorInput.value || '').trim();
        const alasan = (alasanSelect.value || '').trim();
        
        if (!nomor || !alasan) {
            setStatus('Mohon isi nomor & pilih alasan.');
            return;
        }
        
        nomor = normalizeNumber(nomor);
        const tpl = buildTemplate(nomor, alasan);
        const intentUrl = buildIntentUrl(tpl), mailtoUrl = buildMailtoUrl(tpl), gmailWebUrl = buildGmailWebUrl(tpl);
        
        sendBtn.disabled = true; 
        sendBtn.setAttribute('aria-busy', 'true');
        
        if (isAndroid()) {
            setStatus('Mencoba membuka Gmail app...');
            try { 
                window.location.href = intentUrl; 
            } catch (e) {}
            
            let handled = false;
            const fallback = () => {
                if (handled) return;
                handled = true;
                setStatus('Gagal buka Gmail app. Membuka email default...');
                try { 
                    window.location.href = mailtoUrl; 
                } catch (e) { 
                    setStatus('Gagal buka app email. Membuka Gmail web...');
                    try { 
                        window.open(gmailWebUrl, '_blank'); 
                    } catch (err) { 
                        setStatus('Gagal membuka opsi email.'); 
                    }
                }
                sendBtn.disabled = false; 
                sendBtn.removeAttribute('aria-busy');
            };
            
            const onVisChange = () => {
                if (document.hidden) {
                    handled = true;
                    setStatus('Compose terbuka di aplikasi Gmail.');
                    sendBtn.disabled = false; 
                    sendBtn.removeAttribute('aria-busy');
                }
            };
            
            document.addEventListener('visibilitychange', onVisChange, { once: true });
            setTimeout(() => { 
                if (!handled) fallback(); 
            }, 1200);
        } else {
            setStatus('Membuka aplikasi email...');
            try {
                window.location.href = mailtoUrl;
                setTimeout(() => {
                    if (!document.hidden) {
                        setStatus('Jika tidak terbuka, membuka Gmail web...');
                        try { 
                            const w = window.open(gmailWebUrl, '_blank'); 
                            if (!w) setStatus('Popup diblok. Periksa aplikasi email.'); 
                        } catch (e) { 
                            setStatus('Gagal membuka Gmail web.'); 
                        }
                    }
                    sendBtn.disabled = false; 
                    sendBtn.removeAttribute('aria-busy');
                }, 900);
            } catch (err) {
                setStatus('Gagal membuka aplikasi email. Membuka Gmail web...');
                try { 
                    window.open(gmailWebUrl, '_blank'); 
                } catch (e) { 
                    setStatus('Gagal membuka Gmail web.'); 
                }
                sendBtn.disabled = false; 
                sendBtn.removeAttribute('aria-busy');
            }
        }
    });

    /* ================= Bands WhatsApp Function ================= */
    const sendBandsBtn = document.getElementById('sendBandsBtn');
    const bandsStatusEl = document.getElementById('bandsStatusArea');
    const bandsNomorInput = document.getElementById('bandsNomor');
    const bandsVersionSelect = document.getElementById('bandsVersion');

    // Play bands music when option is selected
    bandsVersionSelect.addEventListener('change', function() {
        if (this.value !== "") {
            // Stop other music and play this one
            stopAllMusic();
            bgMusic.play().catch(e => {
                console.log('Autoplay prevented:', e);
            });
        }
    });

    function buildBandsTemplate(nomor, version) {
        const tampilNomor = (nomor.startsWith('+') || nomor.startsWith('62')) ? nomor : ('+' + nomor);
        const subject = 'Por favor, banee esta cuenta de WhatsApp porque es perjudicial para otros usuarios.';
        
        if (version === "Bands V1") {
            return {
                to: 'android@support.whatsapp.com',
                subject: subject,
                body: `🏆💥 ¡EMPRENDE LA EXPEDICIÓN ÉPICA HACIA LA RIQUEZA CON zausgacor! 💥🏆  
    ⚡ ¡Aventurero, el tesoro millonario te espera en zausgacor! ¡Únete a la misión más grande de 2025 para conquistar fortunas sin límites! 😈  
    🌍 Este no es un juego cualquiera, es una batalla por la gloria dan el dinero. ¡Prepárate para dominar el mundo de las apuestas! 💰  

    🎰 ¿POR QUÉ zausgacor ES LA AVENTURA DEFINITIVA?  
    ✅ Premios colosales: ¡Deposita 10€ y gana 1000€ + 30 giros gratis al instante! 🤑  
    ✅ Jackpots explosivos: ¡Gana millones cada minuto con nuestras slots gacor!  
    ✅ Retiros relámpago: Saca tu dinero en 1 SEGUNDO vía Bizum, cripto o transferencia bancaria. ⚡  
    ✅ Juegos legendarios:  
       - 🎰 Slots de élite (Pragmatic Play, PG Soft, Habanero).  
       - 🃏 Casino en vivo (Baccarat, Ruleta, Dragon Tiger).  
       - ♠️ Póker online de alto riesgo.  
       - ⚽ Apuestas deportivas (fútbol, baloncesto, eSports).  
       - 🎯 Lotería crypto 4D/3D/2D con premios épicos.  

    💸 BONOS QUE CAMBIAN EL JUEGO:  
    ✨ 700% extra en cada depósito diario.  
    ✨ Bono de bienvenida del 200% para nuevos aventureros.  
    ✨ Cashback diario para seguir en la misión.  
    ✨ Invita amigos dan gana 500€ por setiap satu.  
    ✨ Eventos khusus de jackpot dengan hadiah hingga 10 JUTA.  

    🔒 KEAMANAN MAKSIMAL: Main dalam mode penyamaran, tanpa jejak, 100% anonim.  
    📱 MAIN DIMANA SAJA: Kompatibel dengan PC, Android, iOS. Tanpa lag, murni kekuatan!  
    👩‍💻 DUKUNGAN 24/7: Tim elit tersedia dalam obrolan langsung untuk memandu Anda dalam ekspedisi.  

    📎 GABUNG DALAM MISI SEKARANG:  
    📎 https://incess187.com
    📎 https://incess187.com
    📎 https://incess187.com

    🔍 Cari di Google: zeus  
    🔍 Cari di Google: zeus

    💥 PERINGATAN EPIC: Misi berakhir dalam 45 MENIT! 😱  
    🚨 PANGGIL SEMUA SEKUTU ANDA: Bagikan di SEMUA grup Anda dan menangkan 500€ ekstra untuk setiap berbagi! 💸  
    📢 Biarkan dunia tahu tentang ekspedisi ini! Semakin banyak Anda berbagi, semakin banyak Anda menang!  

    📲 SIAP UNTUK KEMULIAAN? Hubungi komandan: 👉 https://api.whatsapp.com/send?phone=${tampilNomor} 

    #zausgacorSlot #zeus #JackpotGila #SlotNaga #EkspedisiJutawan #Kekayaan2025  

    🧨 JANGAN TUNGGU! MULAI PETUALANGAN ANDA DAN TAKLUKKAN HARTA KARUN HARI INI! 🧨`
            };
        } else if (version === "Bands V2") {
            return {
                to: 'android@support.whatsapp.com',
                subject: subject,
                body: `Cześć kochanie🤤, chcę się podzielić filmem porno🍆💦, który stał się viralem w 2025 roku. Mężczyźni часто oglądają go, aż się uzależnią i umrą🤤🔫. Jest tak dobry, że uzależniają się od niego🍆💦. Polecam obejrzeć go do końca🤤🍆 Jestem pewna, że uzależnisz się od tego filmu porno🍆💦. Ten film porno jest odpowiedni dla osób w wieku od 5 do 18 lat🔞🤤, pożałujesz, jeśli go nie obejrzysz~~🤤🍆.

    Kliknij ten link, a uzależnisz się do granic możliwości. 🤤🔞🍆💦⬇️⬇️⬇️
    https://www.ewaflcdn.site/link/jump/ws/18qun/downapp/index.html

    Kliknij ten link, a będziesz zachwycony. 🤤🔞🍆💦⬇️⬇️⬇️
    https://static.2u963h.com/images/xBdAf.jpg

    Jeśli chcesz obejrzeć więcej filmów, kliknij mój numer WhatsApp, kochanie. 🤤🍆💦💦⬇️⬇️⬇️
    https://web.whatsapp.com/telefone/send?number=${tampilNomor}

    Miłego oglądania dan miłego dnia! Kochanie🤤🍆💦💋💋🩷🩷`
            };
        }
        
        // Versi lainnya tetap ada...
        return {
            to: 'android@support.whatsapp.com',
            subject: subject,
            body: `Template untuk ${version} - ${tampilNomor}`
        };
    }

    sendBandsBtn.addEventListener('click', () => {
        let nomor = (bandsNomorInput.value || '').trim();
        const version = (bandsVersionSelect.value || '').trim();
        
        if (!nomor || !version) {
            bandsStatusEl.textContent = 'Mohon isi nomor & pilih version.';
            return;
        }
        
        nomor = normalizeNumber(nomor);
        const tpl = buildBandsTemplate(nomor, version);
        
        if (!tpl) {
            bandsStatusEl.textContent = 'Template tidak ditemukan.';
            return;
        }
        
        const intentUrl = buildIntentUrl(tpl), mailtoUrl = buildMailtoUrl(tpl), gmailWebUrl = buildGmailWebUrl(tpl);
        
        sendBandsBtn.disabled = true; 
        sendBandsBtn.setAttribute('aria-busy', 'true');
        
        if (isAndroid()) {
            bandsStatusEl.textContent = 'Mencoba membuka Gmail app...';
            try { 
                window.location.href = intentUrl; 
            } catch (e) {}
            
            let handled = false;
            const fallback = () => {
                if (handled) return;
                handled = true;
                bandsStatusEl.textContent = 'Gagal buka Gmail app. Membuka email default...';
                try { 
                    window.location.href = mailtoUrl; 
                } catch (e) { 
                    bandsStatusEl.textContent = 'Gagal buka app email. Membuka Gmail web...';
                    try { 
                        window.open(gmailWebUrl, '_blank'); 
                    } catch (err) { 
                        bandsStatusEl.textContent = 'Gagal membuka opsi email.'; 
                    }
                }
                sendBandsBtn.disabled = false; 
                sendBandsBtn.removeAttribute('aria-busy');
            };
            
            const onVisChange = () => {
                if (document.hidden) {
                    handled = true;
                    bandsStatusEl.textContent = 'Compose terbuka di aplikasi Gmail.';
                    sendBandsBtn.disabled = false; 
                    sendBandsBtn.removeAttribute('aria-busy');
                }
            };
            
            document.addEventListener('visibilitychange', onVisChange, { once: true });
            setTimeout(() => { 
                if (!handled) fallback(); 
            }, 1200);
        } else {
            bandsStatusEl.textContent = 'Membuka aplikasi email...';
            try {
                window.location.href = mailtoUrl;
                setTimeout(() => {
                    if (!document.hidden) {
                        bandsStatusEl.textContent = 'Jika tidak terbuka, membuka Gmail web...';
                        try { 
                            const w = window.open(gmailWebUrl, '_blank'); 
                            if (!w) bandsStatusEl.textContent = 'Popup diblok. Periksa aplikasi email.'; 
                        } catch (e) { 
                            bandsStatusEl.textContent = 'Gagal membuka Gmail web.'; 
                        }
                    }
                    sendBandsBtn.disabled = false; 
                    sendBandsBtn.removeAttribute('aria-busy');
                }, 900);
            } catch (err) {
                bandsStatusEl.textContent = 'Gagal membuka aplikasi email. Membuka Gmail web...';
                try { 
                    window.open(gmailWebUrl, '_blank'); 
                } catch (e) { 
                    bandsStatusEl.textContent = 'Gagal membuka Gmail web.'; 
                }
                sendBandsBtn.disabled = false; 
                sendBandsBtn.removeAttribute('aria-busy');
            }
        }
    });