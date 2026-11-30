import { WindowTemplateWrapper } from './WindowTemplate.test-wrapper';

describe('Window template', () => {
  beforeEach(() => {
    WindowTemplateWrapper.reset();
  });

  it('shows the empty window template in a new window', async () => {
    await WindowTemplateWrapper.startWindow();

    expect(WindowTemplateWrapper.template).toBeEmptyDOMElement();
  });
});
