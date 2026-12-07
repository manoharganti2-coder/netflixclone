import { TestBed } from '@angular/core/testing';

import { KDramasService } from './k-dramas.service';

describe('KDramasService', () => {
  let service: KDramasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KDramasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
