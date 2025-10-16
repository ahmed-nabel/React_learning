import { Container } from "react-bootstrap";
import classes from "./TheFooter.module.css";

function TheFooter() {
  return (
    <footer className={classes.footer}>
      <Container>
        <p className="text-center">react project copyrights;</p>
      </Container>
    </footer>
  );
}

export default TheFooter;
