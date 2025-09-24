const AppSection = () => {
  return (
    <section className="app-section">
      <div className="app-out-bg d-none d-md-block">
        <img src="assets/img/bg/spring-01.png" className="img-fluid" alt="bg" />
      </div>
      <div className="container">
        <div className="app-sec pb-lg-0">
          <div className="app-bg-1 d-none d-lg-block">
            <img
              src="/assets/img/bg/ellipse-01.png"
              className="img-fluid"
              alt="bg"
              loading="lazy"
            />
          </div>
          <div className="app-bg-2 d-none d-lg-block">
            <img
              src="/assets/img/bg/ellipse-02.png"
              className="img-fluid"
              alt="bg"
              loading="lazy"
            />
          </div>
          <div className="app-bg-3 d-none d-md-block">
            <img
              src="/assets/img/bg/dot-white.png"
              className="img-fluid"
              alt="bg"
              loading="lazy"
            />
          </div>
          <div className="row">
            <div className="col-lg-6 col-12">
              <div className="col-md-12">
                <div className="heading aos" data-aos="fade-up">
                  <h2>Download Our App</h2>
                  <p>
                    Whether youre looking to our app brings everything you need
                    right to your fingertips. Enjoy a smooth and intuitive
                    experience designed with you in mind.
                  </p>
                  <h6>Scan the QR code to get the app now</h6>
                  <div className="scan-img">
                    <img
                      src="/assets/img/scan-img.png"
                      className="img-fluid"
                      alt="img"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <div className="downlaod-btn aos" data-aos="fade-up">
                <a href={"#"}>
                  <img
                    src="/assets/img/icons/goolge-play.svg"
                    alt="img"
                    loading="lazy"
                  />
                </a>
                <a href={"#"}>
                  <img
                    src="/assets/img/icons/app-store.svg"
                    alt="img"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div
                className="appimg-set aos d-none d-lg-block"
                data-aos="fade-up"
              >
                <img
                  src="assets/img/bg/phone.png"
                  className="img-fluid"
                  alt="img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;
