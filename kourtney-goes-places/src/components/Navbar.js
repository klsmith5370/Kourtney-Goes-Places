import { Navbar, Container, Nav } from 'react-bootstrap';

const Navbar = () => (
  <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
    <Container>
      <Navbar.Brand href="#">DevJournal</Navbar.Brand>
      <Nav className="ms-auto">
        <Nav.Link href="#home">Home</Nav.Link>
        <Nav.Link href="#about">About</Nav.Link>
      </Nav>
    </Container>
  </Navbar>
);

export default Navbar;