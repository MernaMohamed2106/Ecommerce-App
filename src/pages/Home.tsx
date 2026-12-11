import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import useCategories from "@hooks/useCategories";
import { Category } from "@components/eCommerce";
import { GridList, Heading } from "@components/common";
import { Loading } from "@components/feedback";
import { TCategory } from "@types";

const Home = () => {
  const { loading, error, records } = useCategories();

  return (
    <Container className="pb-5">
      {/* Hero Banner */}
      <div className="p-5 mb-5 bg-light rounded-3 border shadow-sm">
        <Row className="align-items-center">
          <Col md={8}>
            <span className="badge bg-info text-white mb-2 px-3 py-2">
              New Season Collection
            </span>
            <h1 className="display-5 fw-bold mb-3">
              Discover Style That Fits Your Everyday Life
            </h1>
            <p className="lead text-muted mb-4">
              Explore curated fashion for men, women, kids, baby, and sport with
              fast delivery and seamless shopping.
            </p>
            <div className="d-flex gap-3">
              <Link
                to="/categories"
                className="btn btn-info btn-lg text-white px-4"
              >
                Shop Categories
              </Link>
              <Link
                to="/about-us"
                className="btn btn-outline-secondary btn-lg px-4"
              >
                Learn More
              </Link>
            </div>
          </Col>
        </Row>
      </div>

      {/* Featured Categories */}
      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Heading title="Shop by Category" />
          <Link
            to="/categories"
            className="text-info text-decoration-none fw-semibold"
          >
            View All &rarr;
          </Link>
        </div>
        <Loading status={loading} error={error} type="category">
          <GridList<TCategory>
            emptyMessage="There are no categories available"
            records={records}
            renderItem={(record) => <Category {...record} />}
          />
        </Loading>
      </section>

      {/* Store Highlights */}
      <section className="pt-3">
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm bg-light text-center p-4">
              <Card.Body>
                <h5 className="fw-bold mb-2">Fast &amp; Reliable Shipping</h5>
                <p className="text-muted mb-0">
                  Quick doorstep delivery across all categories with real-time
                  order tracking.
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm bg-light text-center p-4">
              <Card.Body>
                <h5 className="fw-bold mb-2">Curated Quality</h5>
                <p className="text-muted mb-0">
                  Handpicked apparel and essentials crafted for comfort,
                  durability, and modern style.
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm bg-light text-center p-4">
              <Card.Body>
                <h5 className="fw-bold mb-2">Easy Wishlist &amp; Cart</h5>
                <p className="text-muted mb-0">
                  Save your favorite items anytime and checkout effortlessly
                  from any device.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </section>
    </Container>
  );
};

export default Home;
