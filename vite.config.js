import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, 'index.html'),
                contact: resolve(__dirname, 'contact.html'),
                speeldata: resolve(__dirname, 'speeldata.html'),
                voorScholen: resolve(__dirname, 'voorScholen.html'),
                BenEnMoSurLeChariot: resolve(__dirname, 'BenEnMoSurLeChariot.html'),
                DeBombardonIsZoek: resolve(__dirname, 'DeBombardonIsZoek.html')
            }
        }
    }
});