import { useState } from "react";
import { Row, Col, Form, Image, InputGroup, Button } from "react-bootstrap";
import styles from "./callback.module.css";

export default function CallbackComponent() {
  const [validated, setValidated] = useState(false);
  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }
    setValidated(true);
  };

  return (
    <div className="callback-form">
      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Form.Group className="mb-2" as={Col} md="4" controlId="nameControl">
            <Form.Control required type="text" placeholder="enter your name" />
            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-2" as={Col} md="4" controlId="phoneControl">
            <InputGroup hasValidation>
              <Form.Control
                type="tel"
                placeholder="Enter your phone number"
                required
              />
              <Button variant="btn btn-warning">Send</Button>
              <Form.Control.Feedback type="invalid">
                Please enter a valid phone number.
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>
          <Form.Group className="mb-2" as={Col} md="4" controlId="phoneOtp">
            <Form.Control required type="text" placeholder="enter otp" />
            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
          </Form.Group>
        </Row>
        <Button type="submit">Submit</Button>
      </Form>
    </div>
  );
}
