import React, { useState, useEffect } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import InfiniteScroll from 'react-infinite-scroll-component';


const News = ({ newstype, generalProg, title }) => {

    const [data, setdata] = useState(null);
    const [page, setpage] = useState(1);
    const [pageSize, setpageSize] = useState(15);
    const [loading, setloading] = useState(false);

    document.title = `${title}- NewsMonkey`;


    const fetchApi = async () => {
        const response = await fetch(
            `https://saurav.tech/NewsAPI/top-headlines/category/${newstype}/in.json`
        );
        const data = await response.json();
        generalProg(60);
        generalProg(60);
        console.log(data);

        setdata(data);

    }

    useEffect(() => {
        fetchApi();
    }, [newstype]);



    // handleprev = () => {
    //     this.setState({ page: this.state.page - 1, loading: true });
    //     window.scrollTo(0, 0);

    //     setTimeout(() => {
    //         this.setState({ loading: false })
    //     }, 1000);
    // }

    // handlenext = () => {
    //     this.setState({ page: this.state.page + 1, loading: true });
    //     window.scrollTo(0, 0);

    //     setTimeout(() => {
    //         this.setState({ loading: false })
    //     }, 1000);
    // }

    const fetchMoreData = async () => {
        setpage(page + 1);
    };


    if (!data) {
        return <Spinner />;
    }

    return (
        <div className="container my-3">
            <h2 className="text-center">{`${title} - Top Headlines`}</h2>
            {/* {this.state.loading && <Spinner />} */}

            <InfiniteScroll
                dataLength={page * pageSize}
                next={fetchMoreData}
                hasMore={page * pageSize < data.articles.length}
                loader={<h4>Loading...</h4>}
            >
                <div className="row">
                    {data.articles.slice(0, page * pageSize).map((element, index) => (
                        <div className="col-md-4 my-2" key={index}>
                            <NewsItem
                                title={(element.title || "No Title").slice(0, 50)}
                                description={(element.description || "No Description").slice(0, 100)}
                                imageurl={element.urlToImage}
                                link={element.url}
                                published={new Date(element.publishedAt).toGMTString()}
                                source={element.source.name}
                            />
                        </div>
                    ))}
                </div>
            </InfiniteScroll>
            {/* <div className="container d-flex justify-content-between" >
                    <button type="button" disabled={this.state.page === 1} className="btn btn-dark" onClick={this.handleprev}> &larr;Previous</button>
                    <button type="button" disabled={end >= data.articles.length} className="btn btn-dark" onClick={this.handlenext}>Next&rarr;</button>

                </div> */}
        </div>
    );
}

export default News;