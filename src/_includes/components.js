export default function(eleventyConfig) {

    /************************************************************************ CARD ************************************************************************/
    eleventyConfig.addPairedShortcode("box_1", function(content, title = "", boxClass = "", wrapperClass = "") {
        const titleHtml = title ? `<h2 class="absolute bottom-full mb-[1px] left-[-2px] w-fit text-[15px] pt-[2px] pb-[4px] px-[10px] bg-[#544b5c] rounded-t-full rounded-r-full">${title}</h2>` : '';
        return `
        <div class="relative box w-fit h-fit max-w-[calc(100vw_-_1.5rem)] sm:max-w-box-1 border border-[#78727e] rounded-b-md rounded-r-md bg-[#030303] ${boxClass}">
            ${titleHtml}
            <div class="markdown-wrapper overflow-y-auto p-3 text-[0.9375rem] ${wrapperClass}">
                ${content}
            </div>
        </div>`;
    });

    /************************************************************************ TITLE PAGE ************************************************************************/
    eleventyConfig.addShortcode("titlePage", function(title) {
        return `
        <h1 class="mb-[2rem]">${title}</h1>
        `;
    });

    /************************************************************************ BACK BUTTON ************************************************************************/
    eleventyConfig.addShortcode("backButton", function(url = "/", text = "< Back") {
        return `
        <a href="${url}" class="inline-block text-sm ">${text}</a>
        `;
    });

};