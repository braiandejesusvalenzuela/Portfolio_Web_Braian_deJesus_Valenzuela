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

      // IBM Z Xplore - Concepts
      concepts: esEspanol
        ? 'Certificación oficial emitida por <strong>IBM</strong> tras completar los laboratorios prácticos en entorno <strong>Mainframe IBM Z / z/OS</strong>, administración de <strong>Data Sets</strong>, procesamiento <strong>batch</strong> con <strong>JCL</strong>, scripting en <strong>UNIX System Services (USS)</strong> con <strong>Bash</strong>, <strong>REXX</strong>, <strong>Python</strong>/<strong>ZOAU</strong> y <strong>Zowe CLI</strong>.'
        : 'Official certification issued by <strong>IBM</strong> after completing hands-on labs in a <strong>Mainframe IBM Z / z/OS</strong> environment, <strong>Data Sets</strong> administration, <strong>batch</strong> processing with <strong>JCL</strong>, scripting in <strong>UNIX System Services (USS)</strong> with <strong>Bash</strong>, <strong>REXX</strong>, <strong>Python</strong>/<strong>ZOAU</strong> and <strong>Zowe CLI</strong>.',

      // IBM Z Xplore - Advanced
      advanced: esEspanol
        ? 'Certificación oficial emitida por <strong>IBM</strong> tras completar los desafíos prácticos avanzados en <strong>Mainframe z/OS</strong>: programación en <strong>COBOL</strong>, consultas <strong>SQL</strong> en <strong>Db2</strong>, procesamiento transaccional y uso de <strong>REXX</strong>, <strong>JCL</strong>, <strong>VSAM</strong> y <strong>Zowe</strong>.'
        : 'Official certification issued by <strong>IBM</strong> after completing advanced hands-on challenges on <strong>Mainframe z/OS</strong>: <strong>COBOL</strong> programming, <strong>Db2</strong> <strong>SQL</strong> queries, transactional processing, and the use of <strong>REXX</strong>, <strong>JCL</strong>, <strong>VSAM</strong> and <strong>Zowe</strong>.',

      // UTN - Office básico
      office: esEspanol
        ? 'Certificación obtenida mediante formación en herramientas básicas de <strong>Microsoft Office</strong>.'
        : 'Certification obtained through training in basic <strong>Microsoft Office</strong> tools.'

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