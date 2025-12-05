import React, { useEffect, useState } from 'react';
import Newsitem from './Newsitem';
import Spinner from './Spinner1';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");   // 🔍 search text

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  // 🔗 yahi decide karega: normal category news ya search result
  const buildUrl = (pageNo = 1) => {
    const apiKey = "0a6189cd931547a4ac38d23c107b9ebe";

    // agar user ne kuch likha hai (search mode)
    if (searchTerm.trim() !== "") {
      return `https://newsapi.org/v2/everything?q=${encodeURIComponent(
        searchTerm
      )}&language=en&sortBy=publishedAt&page=${pageNo}&pageSize=${props.pageSize}&apiKey=${apiKey}`;
    }

    // normal mode (category wise top headlines)
    return `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&page=${pageNo}&pageSize=${props.pageSize}&apiKey=${apiKey}`;
  };

  const updateNews = async (pageNo = 1) => {
    if (props.setProgress) props.setProgress(10);

    const url = buildUrl(pageNo);

    setLoading(true);
    let data = await fetch(url);
    if (props.setProgress) props.setProgress(30);

    let parsedData = await data.json();
    if (props.setProgress) props.setProgress(70);

    setArticles(parsedData.articles || []);
    setTotalResults(parsedData.totalResults || 0);
    setPage(pageNo);
    setLoading(false);

    if (props.setProgress) props.setProgress(100);
  };

  // 🔍 search button / enter pe ye chalega
  const handleSearchSubmit = async (e) => {
    e.preventDefault();       // page refresh nahi hoga
    await updateNews(1);      // new search hamesha page 1 se
  };

  useEffect(() => {
    updateNews(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.country, props.category, props.pageSize]);

  // InfiniteScroll ke liye next data
  const fetchMoreData = async () => {
    const nextPage = page + 1;

    // 🔁 yaha bhi buildUrl use kar rahe hain
    const url = buildUrl(nextPage);

    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);

    setArticles((prevArticles) =>
      prevArticles.concat(parsedData.articles || [])
    );
    setTotalResults(parsedData.totalResults || totalResults);
    setPage(nextPage);
  };

  return (
    <>
      <h1 className="text-center" style={{ margin: '40px 0px', marginTop: '90px' }}>
        NewsNinja - Top {capitalizeFirstLetter(props.category)} Headlines
      </h1>

      {/* 🔍 SEARCH BAR */}
      <div className="container mb-3">
        <form className="d-flex" onSubmit={handleSearchSubmit}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search news (e.g. Apple, India, Cricket...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn btn-outline-success" type="submit">
            Search
          </button>
        </form>
        {searchTerm.trim() !== "" && (
          <small className="text-muted">
            Showing results for: <strong>{searchTerm}</strong>
          </small>
        )}
      </div>

      {/* initial load pe spinner (InfiniteScroll ke bahar) */}
      {loading && <Spinner />}

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResults}
        loader={<Spinner />}
      >
        <div className="container my-3">
          <div className="row">
            {articles.map((element) => {
              return (
                <div className="col-md-4" key={element.url}>
                  <Newsitem
                    title={element.title ? element.title : ''}
                    description={element.description ? element.description : ''}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source && element.source.name}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
};

News.defaultProps = {
  country: 'us',
  pageSize: 8,
  category: 'general',
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  setProgress: PropTypes.func,
};

export default News;
