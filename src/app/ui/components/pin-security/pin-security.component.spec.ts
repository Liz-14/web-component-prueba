import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PinSecurityComponent } from './pin-security.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { UtilityService } from '@core/service/utility-service/utility.service';
import { GeneralStatesService } from '@core/service/general-states-service/general-states.service';
import { urlPinSecurityModule } from '@envs/environment';

describe('PinSecurityComponent', () => {
  let component: PinSecurityComponent;
  let fixture: ComponentFixture<PinSecurityComponent>;
  let mockUtilityService: jasmine.SpyObj<UtilityService>;
  let mockGeneralStatesService: jasmine.SpyObj<GeneralStatesService>;
  const FAKE_TOKEN = 'fake-token-123';

  beforeEach(async () => {
    mockUtilityService = jasmine.createSpyObj('UtilityService', [
      'loadStyle',
      'loadScript',
    ]);

    mockGeneralStatesService = jasmine.createSpyObj('GeneralStatesService', [
      'sToken',
    ]);
    mockGeneralStatesService.sToken.and.returnValue(FAKE_TOKEN);

    sessionStorage.clear();

    await TestBed.configureTestingModule({
      imports: [PinSecurityComponent],
      providers: [
        { provide: UtilityService, useValue: mockUtilityService },
        { provide: GeneralStatesService, useValue: mockGeneralStatesService },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(PinSecurityComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize and set sessionStorage and load scripts on ngOnInit', async () => {
    spyOn(sessionStorage, 'setItem');

    await component.ngOnInit();

    expect(mockUtilityService.loadStyle).toHaveBeenCalledWith(
      urlPinSecurityModule.urlCss
    );
    expect(mockUtilityService.loadScript).toHaveBeenCalledWith(
      urlPinSecurityModule.urlJs
    );

    expect(mockGeneralStatesService.sToken).toHaveBeenCalled();
    expect(sessionStorage.setItem).toHaveBeenCalledWith(
      'REQUEST_AUTHENTICATE',
      JSON.stringify({
        token: FAKE_TOKEN,
        ExperienceCall: 'Actualizacion de datos',
        returnError: '/wps/portal/clientes/dashboard',
      })
    );

    const storedData = (
      sessionStorage.setItem as jasmine.Spy
    ).calls.mostRecent().args[1];
    expect(storedData).toBeTruthy();
    const parsedData = JSON.parse(storedData!);
    expect(parsedData.token).toBe(FAKE_TOKEN);
  });

  it('should emit pinSuccess when pin-success event is dispatched on the document', () => {
    spyOn(component.pinSuccess, 'emit');
    const event = new CustomEvent('pin-success');
    document.dispatchEvent(event);

    expect(component.pinSuccess.emit).toHaveBeenCalled();
  });

  it('should emit pinError when pin-error event is dispatched on the document', () => {
    spyOn(component.pinError, 'emit');
    const event = new CustomEvent('pin-error');
    document.dispatchEvent(event);

    expect(component.pinError.emit).toHaveBeenCalled();
  });
});
