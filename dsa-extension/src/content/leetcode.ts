const observeLeetCode = () => {
    const observer = new MutationObserver(() => {
        const successParams = [
            'div[data-cy="submission-result-success"]', // New UI
            'div.success', // Old UI
            'span[data-e2e-locator="submission-result"]' // Another variant
        ];

        const isSuccess = successParams.some(selector => document.querySelector(selector));

        if (isSuccess) {
            // Wait briefly for DOM to settle
            setTimeout(extractAndSubmit, 2000);
            observer.disconnect(); // Avoid duplicate triggers
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
};

function extractAndSubmit() {
    try {
        const titleElement = document.querySelector('[data-cy="question-title"]') || document.title.split('-')[0];
        const difficultyElement = document.querySelector('div[class*="text-difficulty"]');

        const payload = {
            problemTitle: (titleElement as HTMLElement)?.innerText || document.title,
            problemLink: window.location.href,
            platform: 'LEETCODE',
            difficulty: (difficultyElement?.textContent?.toUpperCase() as any) || 'MEDIUM',
            notes: 'Auto-synced from LeetCode',
            platformUser: extractUsername()
        };

        chrome.runtime.sendMessage({ type: 'SUBMIT_PROBLEM', payload });
        console.log('DSA Tracker: Submitted', payload);
    } catch (e) {
        console.error('DSA Tracker: Extraction failed', e);
    }

    function extractUsername(): string | undefined {
        try {
            // Look for profile link in navbar
            const profileLink = document.querySelector('a[href^="/u/"]');
            if (profileLink) {
                const href = profileLink.getAttribute('href');
                if (href) {
                    return href.split('/u/')[1]?.split('/')[0];
                }
            }
            return undefined;
        } catch (e) {
            return undefined;
        }
    }
}

// Start observing when page loads
if (window.location.href.includes('problems')) {
    observeLeetCode();
}
