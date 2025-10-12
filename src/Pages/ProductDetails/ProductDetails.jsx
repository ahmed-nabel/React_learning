import { useEffect } from "react";
import { Container } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import useFetching from "../../hooks/useFetching";

const URL = "https://fakestoreapi.com/products/";

export default function ProductDetails() {
  const { fetchProductDetails, isLoading, isError, data, id } =
    useFetching(URL);
  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  return (
    <div>
      <Container>
        {isLoading && <p>🔄 Loading product details...</p>}
        {isError && (
          <p>❌ Error loading product. Invalid ID or network issue.</p>
        )}
        {!isLoading && !isError && data && (
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src={data.image} />

            <Card.Body>
              <Card.Title>{data.title}</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
              <Button variant="primary">Go somewhere</Button>
            </Card.Body>
          </Card>
        )}
      </Container>
    </div>
  );
}
