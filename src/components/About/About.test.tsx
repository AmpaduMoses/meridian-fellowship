import { render, screen, within, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { About } from './About';
import { aboutContent } from '../../content/about';

describe('About', () => {
  it('renders an <h2> heading (Req 5.5)', () => {
    render(<About />);
    const h2 = screen.getByRole('heading', { level: 2 });
    expect(h2).toHaveTextContent(aboutContent.heading);
  });

  it('renders the pastor name "Pastor Elias Wren" (Req 5.2)', () => {
    render(<About />);
    expect(screen.getByText('Pastor Elias Wren')).toBeInTheDocument();
  });

  it('leadership card has a descriptive aria-label (Req 5.3)', () => {
    render(<About />);
    const card = screen.getByRole('article', { name: /leadership/i });
    expect(card).toHaveAttribute('aria-label');
    expect(card.getAttribute('aria-label')?.trim().length).toBeGreaterThan(0);
  });

  it('renders the pastor image with the expected src and alt', () => {
    render(<About />);
    const img = screen.getByAltText(aboutContent.pastorAlt);
    expect(img).toHaveAttribute('src', '/images/pastor.webp');
    expect(aboutContent.pastorAlt).toMatch(/Pastor Elias Wren/);
  });

  it('renders the six team members with name, role, quoted bio and serving-since', () => {
    render(<About />);
    const section = screen.getByRole('region', { name: aboutContent.teamHeading });
    const items = within(section).getAllByRole('listitem');
    const expected = [
      ['Deacon Earl Whitlock', 'Pastoral Care', "Earl visits every new member at home, to make sure they're settling in.", 1981, 'team-whitlock.webp'],
      ['Brother Dmitri Volkov', 'Worship & Music', 'Dmitri leads our choir and the Friday Midnight Vigil.', 1994, 'team-volkov.webp'],
      ['Deacon Oluwatosin Akintola', 'Outreach & Missions', 'Tosin brings Meridian to those who need it most.', 1984, 'team-akintola.webp'],
      ['Brother Park Ji-hoon', 'Youth & Young Adults', 'Our twins make every young newcomer feel instantly at home.', 2020, 'team-park-jihoon.webp'],
      ['Brother Park Ji-hyun', 'Youth & Young Adults', 'Our twins make every young newcomer feel instantly at home.', 2020, 'team-park-jihyun.webp'],
      ['Sister Lucia Benedetti', 'Hospitality & Welcome', "Lucia is the first smile you'll see at Meridian.", 1998, 'team-benedetti.webp'],
    ] as const;
    expect(items).toHaveLength(6);
    expected.forEach(([name, role, bio, year, file], i) => {
      const item = items[i];
      expect(within(item).getByText(name)).toBeInTheDocument();
      expect(within(item).getByText(role)).toBeInTheDocument();
      expect(within(item).getByText('\u201C' + bio + '\u201D')).toBeInTheDocument();
      expect(within(item).getByText('Serving since ' + year)).toBeInTheDocument();
      const img = within(item).getByRole('img', { name: 'Portrait of ' + name });
      expect(img).toHaveAttribute('src', '/images/' + file);
      expect(img).toHaveAttribute('loading', 'lazy');
    });
  });

  it('does not display the "from" place for any member', () => {
    render(<About />);
    const text = document.body.textContent ?? '';
    aboutContent.team.forEach((m) => {
      expect(m.from.length).toBeGreaterThan(0);
      expect(text).not.toContain(m.from);
    });
  });

  it('shows the pastor bio and no serving-since line on the pastor card', () => {
    render(<About />);
    const card = screen.getByRole('article', { name: /leadership/i });
    expect(within(card).getByText('\u201C' + aboutContent.pastorBio + '\u201D')).toBeInTheDocument();
    expect(card.textContent).not.toMatch(/serving since/i);
    expect(document.querySelectorAll('.about__member-since')).toHaveLength(6);
  });

  it('never exposes any revealedRole in text, alt, aria-label or title', () => {
    const { container } = render(<About />);
    const haystack: string[] = [container.textContent ?? ''];
    container.querySelectorAll('*').forEach((el) => {
      for (const attr of ['alt', 'aria-label', 'title']) {
        const v = el.getAttribute(attr);
        if (v) haystack.push(v);
      }
    });
    const all = haystack.join('\n').toLowerCase();
    expect(aboutContent.team).toHaveLength(6);
    aboutContent.team.forEach((m) => {
      expect(m.revealedRole.length).toBeGreaterThan(0);
      expect(all).not.toContain(m.revealedRole.toLowerCase());
    });
  });

  it('shows no "From:" prefix', () => {
    render(<About />);
    expect(document.body.textContent).not.toContain('From:');
  });

  describe('lightbox', () => {
    const name = aboutContent.team[0].name;
    const open = (label: string): HTMLElement => {
      render(<About />);
      const btn = screen.getByRole('button', { name: label });
      btn.focus();
      fireEvent.click(btn);
      return btn;
    };

    it('opens with the full image and name, for team and pastor', () => {
      open('View full photo of ' + name);
      const dialog = screen.getByRole('dialog', { name });
      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(within(dialog).getByRole('img')).toHaveAttribute('src', aboutContent.team[0].image);
      expect(within(dialog).getByText(name)).toBeInTheDocument();
      expect(document.body.style.overflow).toBe('hidden');
    });

    it('opens for the pastor photo', () => {
      open('View full photo of ' + aboutContent.pastorName);
      const dialog = screen.getByRole('dialog', { name: aboutContent.pastorName });
      expect(within(dialog).getByRole('img')).toHaveAttribute('src', aboutContent.pastorImage);
    });

    it('moves focus to close button, closes on Escape, returns focus and restores scroll', () => {
      const btn = open('View full photo of ' + name);
      expect(screen.getByRole('button', { name: aboutContent.closeLightboxLabel })).toHaveFocus();
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(btn).toHaveFocus();
      expect(document.body.style.overflow).toBe('');
    });

    it('closes on overlay click and close button, but not on image click', () => {
      open('View full photo of ' + name);
      fireEvent.click(within(screen.getByRole('dialog')).getByRole('img'));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      fireEvent.click(screen.getByTestId('lightbox-overlay'));
      expect(screen.queryByRole('dialog')).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'View full photo of ' + name }));
      fireEvent.click(screen.getByRole('button', { name: aboutContent.closeLightboxLabel }));
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('never renders any revealedRole while open', () => {
      open('View full photo of ' + name);
      const all = (document.body.innerHTML + document.body.textContent).toLowerCase();
      aboutContent.team.forEach((m) => expect(all).not.toContain(m.revealedRole.toLowerCase()));
    });
  });
});
