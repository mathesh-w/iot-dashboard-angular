import { Service, signal } from '@angular/core';

@Service()
export class LoaderService {

    private readonly pendingRequests = signal<number>(0);
    private readonly isLoading = signal<boolean>(false);

    public show (): void {
        this.pendingRequests.update(count => count + 1);
        this.isLoading.set(true);
    }

    public hide (): void {
        this.pendingRequests.update(count => Math.max(0, count - 1));
        this.isLoading.set(this.pendingRequests() > 0);
    }
 
}
