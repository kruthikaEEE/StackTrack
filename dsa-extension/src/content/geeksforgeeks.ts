const observeGeeksForGeeks = () => {
    // GFG often loads content dynamically, so we need a persistent observer or checking interval
    const observer = new MutationObserver(() => {
        // Look for success modal or toast on GFG
        // Common selectors for GFG success:
        // div.problems_content_pane__success__...
        // div.ui.positive.message
        // "Problem Solved Successfully" text

        const successParams = [
            '.problems_content_pane__success', // New UI often uses this class prefix
            '.ui.positive.message',
            '.modal-content .header.success' // Sometimes in modals
        ];

        let isSuccess = false;

        // Check by selector
        if (successParams.some(s => document.querySelector(s))) {
            isSuccess = true;
        }

        // Check by text content if selectors fail (fallback)
        if (!isSuccess) {
            const bodyText = document.body.innerText;
            if (bodyText.includes("Problem Solved Successfully") &&
                (document.querySelector('.output-container') || document.querySelector('.problem-statement'))) {
                // Ensure we are on a problem page
                isSuccess = true;
            }
        }

        if (isSuccess) {
            setTimeout(extractGFGData, 2000);
            observer.disconnect(); // Prevent multiple triggers
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true // watch for class changes too
    });
};

function extractGFGData() {
    try {
        const titleElement = document.querySelector('.problems_header_content__title') ||
            document.querySelector('.problem-statement h3') ||
            document.title;

        const difficultyElement = document.querySelector('.problems_header_content__difficulty') ||
            document.querySelector('.problem-header .label');

        const titleText = (titleElement as HTMLElement)?.innerText || document.title;
        const difficultyText = (difficultyElement as HTMLElement)?.innerText || 'MEDIUM';

        const payload = {
            problemTitle: titleText.replace('Problem Solved Successfully', '').trim(),
            problemLink: window.location.href,
            platform: 'GEEKSFORGEEKS',
            difficulty: (difficultyText?.toUpperCase() as any) || 'MEDIUM',
            notes: 'Auto-synced from GeeksForGeeks',
            platformUser: extractGFGUsername()
        };

        chrome.runtime.sendMessage({ type: 'SUBMIT_PROBLEM', payload });
        console.log('DSA Tracker: Submitted GFG', payload);
    } catch (e) {
        console.error('DSA Tracker: GFG Extraction failed', e);
    }
}

function extractGFGUsername(): string | undefined {
    try {
        // GFG usually has a profile icon or link in navbar
        const profileLink = document.querySelector('a[href*="auth/profile"]');
        if (profileLink) {
            // Often difficult to get username directly without visiting profile, 
            // but sometimes it's in the title attribute or text
            return profileLink.textContent?.trim(); // Might be "My Profile"
        }

        // Try to find username in valid user url if any present
        // Not reliable on GFG problem page usually.
        return undefined;
    } catch (e) {
        return undefined;
    }
}

observeGeeksForGeeks();
