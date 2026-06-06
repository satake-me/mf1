import { TestBed } from '@angular/core/testing';
import { Mf1Component } from './app';

describe('Mf1Component', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mf1Component],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(Mf1Component);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render remote content', async () => {
    const fixture = TestBed.createComponent(Mf1Component);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Catalogo carregado via Federation',
    );
  });
});
