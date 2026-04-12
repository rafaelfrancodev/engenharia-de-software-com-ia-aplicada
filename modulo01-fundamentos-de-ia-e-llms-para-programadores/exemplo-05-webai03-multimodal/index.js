import { AIService } from './services/aiService.js';
import { TranslationService } from './services/translationService.js';
import { View } from './views/view.js';
import { FormController } from './controllers/formController.js';

(async function main() {
    // Initialize services and view
    const aiService = new AIService();
    const translationService = new TranslationService();
    const view = new View();
    
    // Set current year
    view.setYear();

    // Check requirements
    const errors = await aiService.checkRequirements();
    if (errors) {
        view.showError(errors);
        return;
    }

    // Check translation availability before initializing
    const { translatorAvailability, detectorAvailability } = await translationService.checkAvailability();
    const needsDownload = translatorAvailability === 'downloadable' || detectorAvailability === 'downloadable';

    if (needsDownload) {
        const msgs = ['⚠️ Os modelos de tradução precisam ser baixados.', 'Clique no botão abaixo para iniciar o download.'];
        view.showError(msgs);
        const downloadBtn = document.createElement('button');
        downloadBtn.textContent = 'Baixar Modelos de Tradução';
        downloadBtn.style.cssText = 'margin-top:10px;padding:8px 16px;cursor:pointer;';
        downloadBtn.addEventListener('click', async () => {
            downloadBtn.disabled = true;
            downloadBtn.textContent = 'Baixando...';
            try {
                await translationService.initialize();
                location.reload();
            } catch (error) {
                console.error('Error downloading translation models:', error);
                downloadBtn.textContent = 'Erro ao baixar. Tente novamente.';
                downloadBtn.disabled = false;
            }
        });
        view.elements.output.appendChild(downloadBtn);
        return;
    }

    // Initialize translation services
    try {
        await translationService.initialize();
    } catch (error) {
        console.error('Error initializing translation:', error);
        view.showError([error.message]);
        return;
    }

    // Get and initialize AI parameters
    const params = await aiService.getParams();
    view.initializeParameters(params);

    // Initialize controller and setup event listeners
    const controller = new FormController(aiService, translationService, view);
    controller.setupEventListeners();

    console.log('Application initialized successfully');
})();
