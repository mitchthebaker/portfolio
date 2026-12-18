import { profile } from '../content.ts';

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <span>
        © {year} {profile.name}
      </span>
      <a href="https://github.com/mitchthebaker/portfolio">Source on GitHub</a>
    </footer>
  );
}
