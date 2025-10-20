import { Injectable } from '@angular/core';

declare global {
  interface Window { __ENV__: any; }
}

@Injectable({ providedIn: 'root' })
export class RuntimeEnvService {
  getEnv(key: string, defaultValue: string = ''): string {
    return window.__ENV__ && window.__ENV__[key] ? window.__ENV__[key] : defaultValue;
  }
}

