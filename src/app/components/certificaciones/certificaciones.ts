import { Component, HostListener } from '@angular/core';

import { LanguageService } from '../../services/language';

type CertificadoId = 'utn' | 'ibm' | 'ibmAdvanced';

interface CertificadoVisor {
  src: string;
  alt: string;
  verificarUrl?: string;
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
      verificarUrl: 'https://www.credly.com/badges/2a1bb7ac-571f-40e8-ad04-8499eb12996e'
    },
    ibmAdvanced: {
      src: '/certificados/certificado-ibm-advanced.png',
      alt: 'Certificado IBM Z Xplore - Advanced',
      verificarUrl: 'https://www.credly.com/badges/71099f1e-0928-4197-bae7-87006d18a9e4'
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
        ? 'Certificación oficial emitida por IBM tras completar los laboratorios prácticos en entorno Mainframe z/OS, administración de Data Sets, JCL, scripting en USS, REXX, Python/ZOAU y Zowe CLI.'
        : 'Official certification issued by IBM after completing hands-on labs in a z/OS Mainframe environment, Data Set administration, JCL, USS scripting, REXX, Python/ZOAU and Zowe CLI.',

      advanced: esEspanol
        ? 'Certificación oficial emitida por IBM tras completar los desafíos prácticos avanzados de programación en COBOL, consultas SQL en Db2 y procesamiento transaccional en z/OS.'
        : 'Official certification issued by IBM after completing advanced hands-on challenges in COBOL programming, Db2 SQL queries and transactional processing on z/OS.'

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