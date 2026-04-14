
import React from 'react';
import Carousel from 'react-bootstrap/Carousel';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import header from './images/header.png'
function CarouselComponent() {
  return (
    <Container fluid className='navbar-container' >
      <Row>
        <Col md={12}>
          <Carousel fade>
            <Carousel.Item>
              <img
                src={header}
                alt="First slide"
                // className="d-block w-100"
                className='sliderpics'
                style={{ height: '500px', objectFit: 'cover' }}
              />
              <Carousel.Caption>
                <div className='childdiv' >
                  <h4  >Kids Learning Center</h4>
                  <h1> New Approach <br /> To Kids <br /> Education</h1>
                  <p className='pargraph' >Sea ipsum kasd eirmod kasd magna, est sea et diam ipsum <br />
                    est amet sed sit. Ipsum dolor no justo dolor et,lorem ut <br />
                    dolor erat dolore sed ipsum at ipsum nonumy amet. Clita <br />
                    lorem dolore sed stet et est justo dolore.</p>
                  <button className='btnheader'>Learn More</button>

                </div>
              </Carousel.Caption>

            </Carousel.Item>
            <Carousel.Item>
              <img
                src={header}
                alt="Second slide"
                // className="d-block w-100"
                className='sliderpics'

                style={{ height: '500px', objectFit: 'cover' }}
              />
              <Carousel.Caption>
                <div className='childdiv' >
                  <h4  >Kids Learning Center</h4>
                  <h1> New Approach <br /> To Kids <br /> Education</h1>
                  <p className='pargraph'>Sea ipsum kasd eirmod kasd magna, est sea et diam ipsum <br />
                    est amet sed sit. Ipsum dolor no justo dolor et,lorem ut <br />
                    dolor erat dolore sed ipsum at ipsum nonumy amet. Clita <br />
                    lorem dolore sed stet et est justo dolore.</p>
                  <button className='btnheader'>Learn More</button>

                </div>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                src={header}
                alt="Third slide"
                // className="d-block w-100"
                className='sliderpics'

                style={{ height: '500px', objectFit: 'cover' }}
              />
              <Carousel.Caption>
                <div className='childdiv' >
                  <h4  >Kids Learning Center</h4>
                  <h1> New Approach <br /> To Kids <br /> Education</h1>
                  <p className='pargraph'>Sea ipsum kasd eirmod kasd magna, est sea et diam ipsum <br />
                    est amet sed sit. Ipsum dolor no justo dolor et,lorem ut <br />
                    dolor erat dolore sed ipsum at ipsum nonumy amet. Clita <br />
                    lorem dolore sed stet et est justo dolore.</p>
                  <button className='btnheader'>Learn More</button>

                </div>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Col>
      </Row>
    </Container>
  );
}

export default CarouselComponent;
