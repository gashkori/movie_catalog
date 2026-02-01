import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieListing } from './movie-listing';

describe('MovieListing', () => {
  let component: MovieListing;
  let fixture: ComponentFixture<MovieListing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieListing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieListing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
