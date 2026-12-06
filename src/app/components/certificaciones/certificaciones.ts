import { Component, HostListener } from '@angular/core';

import { LanguageService } from '../../services/language';

type CertificadoId = 'utn' | 'ibm' | 'ibmAdvanced';

// posición de la URL dentro de la imagen, en % del ancho/alto de la imagen
interface EnlaceCertificado {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface CertificadoVisor {
  src: string;
  alt: string;
  verificarUrl?: string;
  enlace?: EnlaceCertificado;
}

@Component({
  selector: 'app-certificaciones',
  imports: [],
  templateUrl: './certificaciones.html',
  styleUrl: './certificaciones.css',
})

export class Certificaciones {

  certificadoAbierto = false;
  certificadoId: CertificadoId = 'utn';

  certificados: Record<CertificadoId, CertificadoVisor> = {
    utn: {
      src: '/certificados/certificado-utn.png',
      alt: 'Certificado UTN'
    },
    ibm: {
      src: '/certificados/certificado-ibm-zxplore.png',
      alt: 'Certificado IBM Z Xplore - Concepts',
      verificarUrl: 'https://www.credly.com/badges/2a1bb7ac-571f-40e8-ad04-8499eb12996e',
      enlace: { left: 19.1, top: 85.8, width: 46.6, height: 4 }
    },
    ibmAdvanced: {
      src: '/certificados/certificado-ibm-advanced.png',
      alt: 'Certificado IBM Z Xplore - Advanced',
      verificarUrl: 'https://www.credly.com/badges/71099f1e-0928-4197-bae7-87006d18a9e4',
      enlace: { left: 18.6, top: 88.4, width: 47.2, height: 4.2 }
    }
  };

  constructor(public languageService: LanguageService) {}

  get textos() {
    return this.languageService.t('certificaciones');
  }

  // ==========================
  // DESCRIPCIONES DE IBM (ES / EN)
  // ==========================

  get descripciones() {

    const esEspanol = this.languageService.currentLanguage() === 'es';

    return {

      concepts: esEspanol
        ? 'Certificación oficial emitida por IBM tras completar los laboratorios prácticos fundamentales en entornos Mainframe IBM Z / z/OS. Valida el dominio en administración de Data Sets, ejecución de procesos batch con JCL, scripting en UNIX System Services (USS) con Bash y REXX, y automatización mediante Python y ZOAU.'
        : 'Official certification issued by IBM upon completing fundamental hands-on labs in IBM Z / z/OS Mainframe environments. Validates proficiency in Data Set administration, batch processing with JCL, UNIX System Services (USS) scripting with Bash and REXX, and automation using Python and ZOAU.',

      advanced: esEspanol
        ? 'Certificación oficial emitida por IBM tras completar desafíos prácticos avanzados en entornos Mainframe z/OS. Valida habilidades en desarrollo y depuración de código en COBOL, REXX y JCL, gestión de archivos VSAM, administración de bases de datos Db2 y automatización mediante Zowe.'
        : 'Official certification issued by IBM upon completing advanced hands-on challenges in z/OS Mainframe environments. Validates skills in coding and debugging COBOL, REXX, and JCL, VSAM file management, Db2 database administration, and Zowe automation.'

    };

  }

  get certificadoActual(): CertificadoVisor {
    return this.certificados[this.certificadoId];
  }

  abrirCertificado(id: CertificadoId): void {
    this.certificadoId = id;
    this.certificadoAbierto = true;
  }

  cerrarCertificado(): void {
    this.certificadoAbierto = false;
  }

  // ==========================
  // CERRAR CERTIFICADO CON ESC
  // ==========================

  @HostListener('document:keydown.escape')
  onEscape(): void {

    if (this.certificadoAbierto) {
      this.cerrarCertificado();
    }

  }

}