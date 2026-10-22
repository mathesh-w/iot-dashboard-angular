import { Service } from '@angular/core';
import { environment } from '../../../environments/environment';

@Service()
export class LoggerService {
    
    public log (msg: any, data?: any) {
        
        if (!environment.production) {
            console.log(msg, data || '');
        }

    }

    public error (msg: any, data?: any) {
        
        if (!environment.production) {
            console.error(msg, data || '');
        }

    }

    public warn (msg: any, data?: any) {
        
        if (!environment.production) {
            console.warn(msg, data || '');
        }

    }
}
