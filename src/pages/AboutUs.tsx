import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Heading } from "@components/common";

const AboutUs = () => {
  return (
    <Container className="pb-5">
      <Heading title="About Us" />

      <Row className="g-4 align-items-center mb-5">
        <Col lg={7}>
          <h3 className="fw-bold mb-3">
            Modern Fashion &amp; Everyday Essentials Made Simple
          </h3>
          <p className="text-muted mb-3">
            We are an online fashion and lifestyle destination dedicated to
            bringing high-quality, comfortable, and stylish collections for the
            whole family—from men and women to kids, baby, and activewear.
          </p>
          <p className="text-muted mb-4">
            Our goal is to make online shopping fast, transparent, and
            enjoyable, giving you full control over your wishlist, cart, and
            orders in one clean experience.
          </p>
         <Link to="/categories" className="btn btn-info text-white px-4">
          Explore Our Collections
        </Link>
        </Col>

        <Col lg={5}>
          <Card className="border-0 bg-light shadow-sm p-4">
            <Card.Body>
              <h5 className="fw-bold mb-3">Why Shop With Us?</h5>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-2 text-muted">
                <li>&#10003; Wide variety across 5 core fashion categories</li>
                <li>&#10003; Transparent stock limits and instant cart updates</li>
                <li>&#10003; Personal wishlist synced to your account</li>
                <li>&#10003; Responsive support and hassle-free returns</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4 text-center">
        <Col md={4}>
          <Card className="h-100 border shadow-sm p-3">
            <Card.Body>
              <h2 className="fw-bold text-info mb-1">5+</h2>
              <p className="text-muted mb-0">Curated Categories</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 border shadow-sm p-3">
            <Card.Body>
              <h2 className="fw-bold text-info mb-1">100%</h2>
              <p className="text-muted mb-0">Quality Checked Items</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 border shadow-sm p-3">
            <Card.Body>
              <h2 className="fw-bold text-info mb-1">24/7</h2>
              <p className="text-muted mb-0">Customer Assistance</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUs;
