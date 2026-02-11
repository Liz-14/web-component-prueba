import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  HostListener,
  inject,
  OnInit,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { UtilityService } from '../../../core/service/utility.service';
import { urlPinSecurityModule } from '../../../../environments/environment';

@Component({
  selector: 'app-pin-security',
  standalone: true,
  imports: [],
  templateUrl: './pin-security.component.html',
  styleUrl: './pin-security.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PinSecurityComponent implements OnInit {
  pinSuccess: OutputEmitterRef<any> = output<any>();

  private readonly _utilityService = inject(UtilityService);

  async ngOnInit() {
    this._utilityService.loadStyle(urlPinSecurityModule.urlCss);
    await this._utilityService.loadScript(urlPinSecurityModule.urlJs);
  }

  @HostListener('document:pin-success', ['$event'])
  onPinSuccess(event: Event) {
    const detail = (event as CustomEvent).detail;
    this.pinSuccess.emit(detail);
  }
}
