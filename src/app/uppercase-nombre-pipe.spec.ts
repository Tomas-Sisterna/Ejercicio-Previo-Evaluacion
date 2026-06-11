import { UppercaseNombrePipe } from './uppercase-nombre-pipe';

describe('UppercaseNombrePipe', () => {
  it('create an instance', () => {
    const pipe = new UppercaseNombrePipe();
    expect(pipe).toBeTruthy();
  });
});
