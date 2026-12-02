import { render, screen, within } from '@testing-library/react';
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
    expect(img).toHaveAttribute('src', '/images/pastor.png');
    expect(aboutContent.pastorAlt).toMatch(/Pastor Elias Wren/);
  });

  it('renders the six team members with exact name, role and From line', () => {
    render(<About />);
    const section = screen.getByRole('region', { name: aboutContent.teamHeading });
    const items = within(section).getAllByRole('listitem');
    const expected = [
      ['Deacon Earl Whitlock', 'Pastoral Care', 'Macon, Georgia', 'team-whitlock.png'],
      ['Brother Dmitri Volkov', 'Worship & Music', 'Ivanovo, Russia', 'team-volkov.png'],
      ['Deacon Oluwatosin Akintola', 'Outreach & Missions', 'Lagos, Nigeria', 'team-akintola.png'],
      ['Brother Park Ji-hoon', 'Youth & Young Adults', 'Busan, South Korea', 'team-park-jihoon.png'],
      ['Brother Park Ji-hyun', 'Youth & Young Adults', 'Busan, South Korea', 'team-park-jihyun.png'],
      ['Sister Lucia Benedetti', 'Hospitality & Welcome', 'Florence, Italy', 'team-benedetti.png'],
    ];
    expect(items).toHaveLength(6);
    expected.forEach(([name, role, from, file], i) => {
      const item = items[i];
      expect(within(item).getByText(name)).toBeInTheDocument();
      expect(within(item).getByText(role)).toBeInTheDocument();
      expect(within(item).getByText('From: ' + from)).toBeInTheDocument();
      const img = within(item).getByRole('img', { name: 'Portrait of ' + name });
      expect(img).toHaveAttribute('src', '/images/' + file);
      expect(img).toHaveAttribute('loading', 'lazy');
    });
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
});
