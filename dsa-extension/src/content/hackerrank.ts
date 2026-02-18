const observeHackerRank = () => {
    const observer = new MutationObserver(() => {
        // HackerRank success modal or banner
        const successSelectors = [
            '.congratulations-wrapper',
            '.submissions-details .status.accepted',
            '.run-details-status.accepted', // Sometimes in run details
            '.hr_tour-congratulations', // Tour popup
            'div[class*="success-modal"]'
        ];

        const isSuccess = successSelectors.some(selector => document.querySelector(selector));

        if (isSuccess) {
            console.log("DSA Tracker: Detected HackerRank Success");
            setTimeout(extractHackerRankData, 2000);
            observer.disconnect();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true
    });
};

function extractHackerRankData() {
    try {
        const title = document.querySelector('h1.ui-icon-label')?.textContent ||
            document.querySelector('.breadcrumb-item:last-child')?.textContent ||
            document.querySelector('.challenge-interface-header-title')?.textContent ||
            document.title;

        // Difficulty is often hard to find on submission page, defaulting to MEDIUM if not found
        // Sometimes visible in challenge header
        const difficultyText = document.querySelector('.difficulty-block')?.textContent ||
            document.querySelector('.challenge-interface-header-difficulty')?.textContent;

        const payload = {
            problemTitle: title?.trim() || 'Unknown Problem',
            problemLink: window.location.href,
            platform: 'HACKERRANK',
            difficulty: (difficultyText?.toUpperCase() as any) || 'MEDIUM',
            notes: 'Auto-synced from HackerRank',
            platformUser: extractHackerRankUsername()
        };

        chrome.runtime.sendMessage({ type: 'SUBMIT_PROBLEM', payload });
    } catch (e) {
        console.error('DSA Tracker: Extraction failed', e);
    }
}

function extractHackerRankUsername(): string | undefined {
    try {
        // Selectors for username in navbar
        const selectors = ['.username', '.user-name', '.nav-user-profile', 'span[class*="username"]'];
        for (const selector of selectors) {
            const el = document.querySelector(selector);
            if (el && el.textContent) return el.textContent.trim();
        }

        // Try getting it from the profile avatar alt text
        const avatar = document.querySelector('.avatar');
        if (avatar) {
            const altText = avatar.getAttribute('alt');
            if (altText) return altText;
        }

        return undefined;
    } catch (e) {
        return undefined;
    }
}

observeHackerRank();
