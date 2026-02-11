import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UtilityService {
  /**
   * @description Método que permite cargar un script externo dinámicamente en el DOM
   * @param url URL del script que se desea cargar
   * @returns Promise<void> Promesa que se resuelve cuando el script se ha cargado exitosamente o se rechaza si ocurre un error
   */
  loadScript(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${url}"]`)) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = url;
      script.type = 'text/javascript';
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(`Error al cargar el script: ${url}`);
      document.head.appendChild(script);
    });
  }

  /**
   * @description Método que permite cargar dinámicamente una hoja de estilos (CSS) en el DOM
   * @param url URL del archivo CSS que se desea cargar
   */
  loadStyle(url: string): void {
    if (document.querySelector(`link[href="${url}"]`)) {
      return;
    }

    const link = document.createElement('link');
    link.href = url;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
}
