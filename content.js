{
    const processEditorContainer = (container) => {
        if (container.dataset.charCounterInitialized) {
            return;
        }
        const editArea = container.querySelector('.tox-edit-area');
        container.dataset.charCounterInitialized = "true";
        

        const counter = document.createElement("div");
        counter.style.textAlign = "right";
        counter.style.fontSize = "0.9em";
        counter.style.color = "#555";
        counter.style.marginTop = "5px";

        container.appendChild(counter);

        let intervalId;
        const getTextBox = () => {
            if(editArea.querySelector('iframe')){
                const richTextDiv = editArea.querySelector('iframe').contentDocument.querySelector('html body');
                const updateCounter = () => {
                    const count = richTextDiv.innerText.trim().replace(
                        /\n|\r/g,
                        "",
                    ).length;
                    counter.textContent = `現在の文字数: ${count}`;
                };
                richTextDiv.addEventListener("input", updateCounter);
                richTextDiv.addEventListener("keyup", updateCounter);
                updateCounter()
                clearInterval(intervalId);
            }
        }
        intervalId = setInterval(getTextBox,1000);
        
    };

    const observeEditors = () => {
        const processFoundContainers = () => {
            document.querySelectorAll('div[role="application"]').forEach((container) => {
                processEditorContainer(container);
            });
        };

        processFoundContainers();

        const observer = new MutationObserver(processFoundContainers);
        observer.observe(document.body, {childList: true, subtree: true});
    };
    observeEditors();
};
