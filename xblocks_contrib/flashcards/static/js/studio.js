function FlashCardsEditor(runtime, element, data) {
    (async () => {
        const { renderStudio } = await import(data.url);
        renderStudio(runtime, element, data);
    })();
}
