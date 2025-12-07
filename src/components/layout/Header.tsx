import Navbar from './Navbar';

interface HeaderProps {
  showAuth?: boolean;
}

export default function Header({ showAuth = true }: HeaderProps) {
  return <Navbar showAuth={showAuth} />;
}
