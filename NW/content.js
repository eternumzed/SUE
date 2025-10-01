const selectorsToRemove = ['.C8325s', '.D4f2ae', '.D7m4fk', '.Cip2pk', '#youtube-container', '#player', '.B3a4ku', 'D7m58l'];
const selectorsToUnblur = ['.uxw1uw', '.vgc1tt'];
const selectorsToSetZIndex = ['.uxw1uw', 'D7m58l', 'Egf6jc'];

function applyStyles() {
    selectorsToRemove.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.remove();
        });
    });

    selectorsToUnblur.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.style.backdropFilter = 'none';
            element.style.webkitBackdropFilter = 'none';
        });
    });

    selectorsToSetZIndex.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.style.zIndex = -1;
        });
    });
}

function handleMutations(mutationsList) {
    let newNodesAdded = false;
    for (const mutation of mutationsList) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
            newNodesAdded = true;
            break;
        }
    }

    if (newNodesAdded) {
        applyStyles();
    }
}
const observer = new MutationObserver(handleMutations);

const parentElementsToObserve = [
    document.querySelector('.Cip1ht'),
    document.querySelector('.uxw1uw'),
    document.querySelector('.C8325s')
];

parentElementsToObserve.forEach(element => {
    if (element) {
        observer.observe(element, {
            childList: true,
            subtree: true
        });
    }
});

applyStyles();