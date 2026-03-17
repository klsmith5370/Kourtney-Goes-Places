import { Card, Button } from 'react-bootstrap';

const BlogPost = ({ title, excerpt, date }) => (
  <Card className="mb-4 shadow-sm">
    <Card.Body>
      <Card.Subtitle className="mb-2 text-muted">{date}</Card.Subtitle>
      <Card.Title>{title}</Card.Title>
      <Card.Text>{excerpt}</Card.Text>
      <Button variant="outline-primary">Read More →</Button>
    </Card.Body>
  </Card>
);

export default BlogPost;