const observeCodeforces = () => {
    // Codeforces is server-side rendered mostly, but submission status updates might be dynamic or on a separate page
    // Strategy 1: If on a problem page and "Accepted" appears in the "Last submissions" sidebar
    // Strategy 2: If on a submission status page and row is green/Accepted

    if (window.location.href.includes('/problemset/problem/') || window.location.href.includes('/contest/')) {
        observeProblemPage();
    }
};

function observeProblemPage() {
    // Watch the sidebar for "Accepted" status in "Last submissions"
    // OR watch for a popup if they have one (Codeforces usually doesn't have a success popup like LeetCode)
    // Codeforces usually redirects to /status page or stays and you have to check sidebar.

    /* 
       On Codeforces problem page, there is often a "Last submissions" box on the right.
       We can check if the top verification is "Accepted".
    */

    const observer = new MutationObserver(() => {
        const sidebar = document.querySelector('.sidebar-menu');
        if (sidebar) {
            const verdict = sidebar.querySelector('.verdict-accepted');
            if (verdict) {
                // Found an accepted submission in sidebar!
                extractCodeforcesData();
                observer.disconnect();
            }
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

function extractCodeforcesData() {
    try {
        // Problem title is usually in .header .title
        const titleElement = document.querySelector('.header .title');
        const titleText = (titleElement as HTMLElement)?.innerText || document.title;

        // Difficulty is hidden in "tags" usually, like "800", "1500" etc. 
        // We can map rating to difficulty.
        const ratingElement = document.querySelector('span[title="Difficulty"]');
        let difficulty = 'MEDIUM';

        if (ratingElement) {
            const rating = parseInt(ratingElement.textContent?.trim() || '0');
            if (rating < 1200) difficulty = 'EASY';
            else if (rating < 1600) difficulty = 'MEDIUM';
            else difficulty = 'HARD';
        }

        const payload = {
            problemTitle: titleText,
            problemLink: window.location.href,
            platform: 'CODEFORCES',
            difficulty: difficulty as any,
            notes: 'Auto-synced from Codeforces',
            platformUser: extractCodeforcesUsername()
        };

        chrome.runtime.sendMessage({ type: 'SUBMIT_PROBLEM', payload });
        console.log('DSA Tracker: Submitted Codeforces', payload);
    } catch (e) {
        console.error('DSA Tracker: Codeforces Extraction failed', e);
    }
}

function extractCodeforcesUsername(): string | undefined {
    try {
        const userLink = document.querySelector('.lang-chooser a[href^="/profile/"]');
        if (userLink) {
            return userLink.textContent?.trim();
        }
        return undefined;
    } catch (e) {
        return undefined;
    }
}

observeCodeforces();
