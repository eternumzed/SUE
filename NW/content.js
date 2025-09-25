const tabDiv = document.querySelector('.Cip1ht');

function handleMutations(mutationsList, observer) {
    for (const mutation of mutationsList) {
        if (mutation.type === 'childList') {
            for (const node of mutation.addedNodes) {
                if (node.nodeType === 1 && node.classList.contains('Cip2pk')) {
                    node.remove();
                }
            }
        }
    }
}

const observer = new MutationObserver(handleMutations);

if (tabDiv) {
    observer.observe(tabDiv, { childList: true, subtree: true });
}

document.querySelectorAll('.Cip2pk').forEach(element => {
    element.remove();
});