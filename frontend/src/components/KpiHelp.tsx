import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Popover } from 'radix-ui';

export function KpiHelp({ label, icon, wide, children }: {
  label: string;
  icon: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const openedByHover = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const showOnHover = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    if (open) return;
    openedByHover.current = true;
    setOpen(true);
  };
  const queueHoverDismiss = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !openedByHover.current) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 160);
  };

  return <Popover.Root open={open} onOpenChange={next => {
    clearTimeout(closeTimer.current);
    if (next) openedByHover.current = false;
    setOpen(next);
  }}>
    <Popover.Trigger
      className="kpi-help"
      aria-label={label}
      onPointerEnter={showOnHover}
      onPointerLeave={queueHoverDismiss}
    >
      {icon}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Content
        className={wide ? 'kpi-help-panel kpi-help-panel-wide' : 'kpi-help-panel'}
        aria-label={label}
        align={wide ? 'start' : 'end'}
        sideOffset={4}
        collisionPadding={12}
        tabIndex={0}
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') clearTimeout(closeTimer.current);
        }}
        onPointerLeave={queueHoverDismiss}
        onOpenAutoFocus={event => {
          if (openedByHover.current) event.preventDefault();
        }}
        onCloseAutoFocus={event => {
          if (openedByHover.current) event.preventDefault();
        }}
      >
        {children}
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>;
}
