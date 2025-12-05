import React  from 'react'

const Newsitem = (props) => {

    let { title, description, imageUrl, newsUrl, author, date, source } = props;
    return (
      <div className="my-3">
        <div className="card" style={{ position: "relative" }}>
          <img
            src={!imageUrl ? "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/QU3EC5TMFEHG2LI4BCQ3HFM3YY.jpg&w=1440" : imageUrl}
            className="card-img-top"
            alt="News"
          />

          {/* 🔴 Source Badge */}
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            position: 'absolute',
            right: '0',
            top: '0'
          }}>
            <span className="badge rounded-pill bg-danger">
              {source}
            </span>
          </div>

          <div className="card-body">
            <h5 className="card-title">
              {title} <span className="badge text-bg-danger">Live</span>
            </h5>

            <p className="card-text">{description}</p>
            <p className="card-text">
              <small className="text-body-secondary">
                By {!author ? "Unknown" : author} on {new Date(date).toGMTString()}
              </small>
            </p>

            <a
              rel="noreferrer"
              href={newsUrl}
              target="_blank"
              className="btn btn-sm btn-dark"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    )
  
}

export default Newsitem
