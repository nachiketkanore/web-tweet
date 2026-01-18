// ==UserScript==
// @name         Tweet This Page
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Add a button to tweet the current page with title and link
// @author       You
// @match        *://*/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    // Create the tweet button
    const tweetButton = document.createElement('button');
    tweetButton.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
    `;

    // Style the button
    Object.assign(tweetButton.style, {
        position: 'fixed',
        top: '20px',
        left: '20px',
        zIndex: '999999',
        padding: '10px',
        backgroundColor: '#1DA1F2',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        fontSize: '14px',
        fontWeight: '600',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(29, 161, 242, 0.3)',
        display: 'flex',
        alignItems: 'center',
        transition: 'all 0.2s ease',
        textDecoration: 'none'
    });

    // Add hover effect
    tweetButton.addEventListener('mouseenter', function () {
        tweetButton.style.backgroundColor = '#1A8CD8';
        tweetButton.style.transform = 'scale(1.05)';
        tweetButton.style.boxShadow = '0 6px 16px rgba(29, 161, 242, 0.4)';
    });

    tweetButton.addEventListener('mouseleave', function () {
        tweetButton.style.backgroundColor = '#1DA1F2';
        tweetButton.style.transform = 'scale(1)';
        tweetButton.style.boxShadow = '0 4px 12px rgba(29, 161, 242, 0.3)';
    });

    // Add active/click effect
    tweetButton.addEventListener('mousedown', function () {
        tweetButton.style.transform = 'scale(0.95)';
    });

    tweetButton.addEventListener('mouseup', function () {
        tweetButton.style.transform = 'scale(1.05)';
    });

    // Tweet functionality
    tweetButton.addEventListener('click', function () {
        const pageTitle = document.title || 'Check this out';
        const pageUrl = window.location.href;

        const MAX_TWEET_LENGTH = 280;

        // Calculate the total tweet length using ACTUAL URL length
        // Format: [title]\n[full URL]
        const urlLength = pageUrl.length;
        const newlineLength = 1;

        // Maximum characters available for the title
        const maxTitleLength = MAX_TWEET_LENGTH - newlineLength - urlLength;

        // Trim title if necessary to fit with the full URL
        let trimmedTitle = pageTitle;
        if (trimmedTitle.length > maxTitleLength) {
            // Trim and add ellipsis (accounting for ellipsis character)
            trimmedTitle = trimmedTitle.substring(0, maxTitleLength - 1) + '…';
        }

        // Construct the tweet text with full URL
        const tweetText = `${trimmedTitle}\n${pageUrl}`;

        // Encode the text for URL
        const encodedTweet = encodeURIComponent(tweetText);

        // Open Twitter with pre-filled tweet
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedTweet}`;
        window.open(twitterUrl, '_blank', 'width=550,height=420');
    });

    // Add button to the page
    document.body.appendChild(tweetButton);

    // Optional: Add a slight delay to ensure the button appears on top of everything
    setTimeout(() => {
        tweetButton.style.opacity = '1';
    }, 100);
})();
