(async function deletePlaylistsSafely() {
    const delay = ms => new Promise(res => setTimeout(res, ms));
    
    while (true) {
     
        const dots = document.querySelector('button[aria-label="Action menu"], button[aria-label="قائمة الإجراءات"], ytd-playlist-thumbnail + #menu button, ytd-grid-playlist-renderer #menu button');
        
        if (!dots) {
      
            window.scrollBy(0, 500);
            await delay(2000);
            continue;
        }

        dots.click();     
        await delay(1200);  

      
        const menuItems = Array.from(document.querySelectorAll('ytd-menu-service-item-renderer, tp-yt-paper-item, ytd-menu-navigation-item-renderer'));
        const deleteBtn = menuItems.find(el => el.textContent.includes('حذف') || el.textContent.includes('Delete'));
        
        if (deleteBtn) {
            deleteBtn.click();
            await delay(1200);

 
            const popUpButtons = Array.from(document.querySelectorAll('yt-button-renderer button, tp-yt-paper-dialog button, ytd-button-renderer button, button'));
            const confirmBtn = popUpButtons.find(el => el.textContent.includes('حذف') || el.textContent.includes('Delete'));
            
            if (confirmBtn) {
                confirmBtn.click();
                
                await delay(3500);
            }
        } else {
            document.body.click();
            window.scrollBy(0, 300);
            await delay(1500);
        }
    }
})();
