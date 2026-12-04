import { Add } from '@openedx/paragon/icons';
import { render, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ShadowDropdown,
  ShadowDropdownDivider,
  ShadowDropdownItem,
} from './ShadowDropdown.tsx';

describe('ShadowDropdown inside Shadow DOM', () => {
  const hosts: HTMLElement[] = [];

  afterEach(() => {
    while (hosts.length > 0) {
      hosts.pop()?.remove();
    }
  });

  function renderInShadowDom(onItemClick = vi.fn()) {
    const host = document.createElement('div');
    document.body.appendChild(host);
    hosts.push(host);

    const shadowRoot = host.attachShadow({ mode: 'open' });
    const mountPoint = document.createElement('div');
    shadowRoot.appendChild(mountPoint);

    render(
      <ShadowDropdown
        toggleId="shadow-toggle"
        toggleSrc={Add}
        toggleAlt="Actions"
      >
        <ShadowDropdownItem onClick={onItemClick}>
          First action
        </ShadowDropdownItem>
        <ShadowDropdownDivider />
        <ShadowDropdownItem href="/download.png" target="_blank">
          Download
        </ShadowDropdownItem>
      </ShadowDropdown>,
      { container: mountPoint },
    );

    return { mountPoint, shadowRoot, onItemClick };
  }

  it('opens on toggle click inside Shadow DOM and stays open without window.event', async () => {
    const user = userEvent.setup();
    const { mountPoint } = renderInShadowDom();
    const view = within(mountPoint);

    expect((window as Window & { event?: Event }).event).toBeUndefined();

    const toggle = view.getByRole('button', { name: 'Actions' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(view.queryByRole('menu')).not.toBeInTheDocument();

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(view.getByRole('menu')).toBeInTheDocument();
    expect(
      view.getByRole('menuitem', { name: 'First action' }),
    ).toBeInTheDocument();
  });

  it('invokes item onClick and closes the menu', async () => {
    const user = userEvent.setup();
    const onItemClick = vi.fn();
    const { mountPoint } = renderInShadowDom(onItemClick);
    const view = within(mountPoint);

    await user.click(view.getByRole('button', { name: 'Actions' }));
    await user.click(view.getByRole('menuitem', { name: 'First action' }));

    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(view.queryByRole('menu')).not.toBeInTheDocument();
    expect(view.getByRole('button', { name: 'Actions' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('closes when clicking outside the Shadow DOM host', async () => {
    const user = userEvent.setup();
    const { mountPoint } = renderInShadowDom();
    const view = within(mountPoint);

    await user.click(view.getByRole('button', { name: 'Actions' }));
    expect(view.getByRole('menu')).toBeInTheDocument();

    await user.click(document.body);
    expect(view.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes on Escape and returns focus to the toggle inside Shadow DOM', async () => {
    const user = userEvent.setup();
    const { mountPoint, shadowRoot } = renderInShadowDom();
    const view = within(mountPoint);

    const toggle = view.getByRole('button', { name: 'Actions' });
    await user.click(toggle);
    expect(view.getByRole('menu')).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(view.queryByRole('menu')).not.toBeInTheDocument();
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(shadowRoot.activeElement).toBe(toggle);
  });
});
