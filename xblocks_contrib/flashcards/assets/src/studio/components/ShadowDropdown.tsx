import { Icon, IconButton } from '@openedx/paragon';
import type React from 'react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

interface ShadowDropdownContextValue {
  close: () => void;
}

const ShadowDropdownContext = createContext<ShadowDropdownContextValue>({
  close: () => {},
});

function isEventInside(event: Event, container: HTMLElement | null): boolean {
  if (!container) {
    return false;
  }
  if (typeof event.composedPath === 'function') {
    return event.composedPath().includes(container);
  }
  return event.target instanceof Node && container.contains(event.target);
}

interface ShadowDropdownProps {
  toggleId?: string;
  toggleSrc: React.ComponentType;
  toggleAlt: string;
  toggleStyle?: React.CSSProperties;
  menuClassName?: string;
  align?: 'left' | 'right';
  children: React.ReactNode;
}

/**
 * Shadow-DOM-safe accessible dropdown menu using Paragon IconButton and Bootstrap/Paragon classes.
 *
 * Avoids react-overlays `useRootClose`, which relies on `window.event` and `document.contains`
 * and fails when events originate inside a ShadowRoot.
 */
export function ShadowDropdown({
  toggleId,
  toggleSrc,
  toggleAlt,
  toggleStyle,
  menuClassName = '',
  align = 'right',
  children,
}: ShadowDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleOutsidePointer = (event: MouseEvent) => {
      if (!isEventInside(event, containerRef.current)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        setIsOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key === 'Tab') {
        setIsOpen(false);
        return;
      }

      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
        return;
      }

      const menu = menuRef.current;
      if (!menu) {
        return;
      }

      const items = Array.from(
        menu.querySelectorAll<HTMLElement>('[role="menuitem"]'),
      );
      if (items.length === 0) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const root = containerRef.current?.getRootNode() as
        | Document
        | ShadowRoot
        | undefined;
      const activeElement = root?.activeElement as HTMLElement | null;
      const currentIndex = activeElement ? items.indexOf(activeElement) : -1;

      let nextIndex: number;
      if (event.key === 'ArrowDown') {
        nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
      } else {
        nextIndex =
          currentIndex < 0
            ? items.length - 1
            : (currentIndex - 1 + items.length) % items.length;
      }

      items[nextIndex]?.focus();
    };

    document.addEventListener('mousedown', handleOutsidePointer);
    document.addEventListener('click', handleOutsidePointer);
    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('mousedown', handleOutsidePointer);
      document.removeEventListener('click', handleOutsidePointer);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen]);

  const handleToggleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  const handleToggleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (!isOpen && event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
    }
  };

  const menuClasses = [
    'dropdown-menu',
    'show',
    align === 'right' ? 'dropdown-menu-right' : '',
    menuClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <ShadowDropdownContext.Provider value={{ close }}>
      <div
        ref={containerRef}
        className={`pgn__dropdown pgn__dropdown-light dropdown${isOpen ? ' show' : ''}`}
      >
        <IconButton
          ref={toggleRef}
          id={toggleId}
          src={toggleSrc}
          iconAs={Icon}
          variant="primary"
          alt={toggleAlt}
          style={toggleStyle}
          className="pgn__dropdown-toggle-iconbutton"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={handleToggleClick}
          onKeyDown={handleToggleKeyDown}
        />
        {isOpen && (
          <div
            ref={menuRef}
            role="menu"
            aria-labelledby={toggleId}
            className={menuClasses}
          >
            {children}
          </div>
        )}
      </div>
    </ShadowDropdownContext.Provider>
  );
}

interface ShadowDropdownItemProps {
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  className?: string;
  children: React.ReactNode;
}

/** Accessible menu item inside a ShadowDropdown. */
export function ShadowDropdownItem({
  onClick,
  href,
  target,
  className = '',
  children,
}: ShadowDropdownItemProps) {
  const { close } = useContext(ShadowDropdownContext);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    onClick?.(event);
    close();
  };

  const itemClasses = ['pgn__dropdown-item', 'dropdown-item', className]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a
        role="menuitem"
        className={itemClasses}
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      role="menuitem"
      className={itemClasses}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

/** Horizontal separator between sections in a ShadowDropdown menu. */
export function ShadowDropdownDivider() {
  return <div role="separator" className="dropdown-divider" />;
}
