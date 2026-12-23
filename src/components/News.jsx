
import React, { useEffect, useState } from "react";
import Newsitem from "./Newsitem";
import Spinner from "./Spinner";
import InfiniteScroll from "react-infinite-scroll-component";
import PropTypes from "prop-types";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [fetchingMore, setFetchingMore] = useState(false);
  const [error, setError] = useState(null);

const capitalizeFirstLetter = (string) => {
  if (!string) return "General";

  return string.charAt(0).toUpperCase() + string.slice(1);
};
  const updateNews = async () => {
    props.setProgress(10);
    setLoading(true);
    setArticles([]);
    setError(null);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&pageSize=${props.pageSize}&page=1`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      props.setProgress(70);

      if (data.status === "ok") {
        setArticles(data.articles || []);
        setTotalResults(data.totalResults || 0);
        setPage(1);
      } else {
        setArticles([]);
        setError(data.message || "Failed to fetch news.");
      }
    } catch (error) {
      setArticles([]);
      setError("Unable to fetch news. Please check your internet connection.");
    } finally {
      setLoading(false);
      props.setProgress(100);
    }
  };

  useEffect(() => {
    updateNews();
  }, [props.country, props.category, props.apiKey, props.pageSize]);

  const fetchMoreData = async () => {
    if (fetchingMore || loading || articles.length >= totalResults) return;

    const nextPage = page + 1;
    setFetchingMore(true);
    setError(null);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&pageSize=${props.pageSize}&page=${nextPage}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === "ok") {
        setArticles((currentArticles) => [
          ...currentArticles,
          ...(data.articles || []),
        ]);
        setPage(nextPage);
        setTotalResults(data.totalResults || totalResults);
      } else {
        setError(data.message || "Failed to fetch more news.");
      }
    } catch (error) {
      setError("Unable to load more news. Please check your internet connection.");
    } finally {
      setFetchingMore(false);
    }
  };

  const hasMore = articles.length < totalResults;

  return (
    <div className="container my-3">
      <h1 style={{ marginTop: "90px" }} className="text-center">
        NewsMonkey - Latest News {capitalizeFirstLetter(props.category)} Category
      </h1>

      {loading && articles.length === 0 && <Spinner />}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={hasMore}
          loader={fetchingMore ? <Spinner /> : null}
          endMessage={
            articles.length > 0 ? (
              <p className="text-center my-3">
                <b>You have reached the end of the news!</b>
              </p>
            ) : null
          }
        >
          <div className="row">
            {articles.map((element, index) => (
              <div className="col-md-4 mb-3" key={element.url || index}>
                <Newsitem
                  title={element?.title?.slice(0, 57) || ""}
                  description={element?.description?.slice(0, 100) || ""}
                  imageUrl={
                    element?.urlToImage ||
                    "https://placehold.co/400x250?text=No+Image"
                  }
                  newsUrl={element?.url || "#"}
                  author={element?.author || "Unknown"}
                  source={element?.source?.name || "Unknown Source"}
                  date={element?.publishedAt || new Date().toISOString()}
                />
              </div>
            ))}
          </div>
        </InfiniteScroll>
      )}
    </div>
  );
};

News.defaultProps = {
  country: "us",
  category: "general",
  pageSize: 5,
};

News.propTypes = {
  country: PropTypes.string,
  category: PropTypes.string,
  pageSize: PropTypes.number,
  apiKey: PropTypes.string,
  setProgress: PropTypes.func,
};

export default News;