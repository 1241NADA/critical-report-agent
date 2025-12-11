import { TestBed } from '@angular/core/testing';

import { SmartCityService } from './smart-city.service';

describe('SmartCityService', () => {
  let service: SmartCityService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmartCityService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
