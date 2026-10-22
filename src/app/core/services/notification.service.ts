import { inject, Injectable } from '@angular/core';
import { ToastifyManager } from '@andreasnicolaou/toastify';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly notification = inject(ToastifyManager);

  public success (title: string, msg: string | any) {
    this.notification.success(title, msg)
  }

  public error (title: string, msg: string | any) {
    this.notification.error(title, msg)
  }
  
  public warning (title: string, msg: string | any) {
    this.notification.warning(title, msg)
  }
  
  public info (title: string, msg: string | any) {
    this.notification.info(title, msg)
  }
}
