import { FC, PropsWithChildren, useEffect } from 'react';
import { createPortal } from 'react-dom';

import { DocumentMirror } from '../../services/windows/mirrorDocument';

type WindowPortalProps = PropsWithChildren<{
  target: Window;
}>;

export const WindowPortal: FC<WindowPortalProps> = ({ target, children }) => {
  useEffect(() => {
    const mirror = new DocumentMirror(document, target.document);
    mirror.start();
    return () => mirror.stop();
  }, [target]);

  return createPortal(children, target.document.body);
};
