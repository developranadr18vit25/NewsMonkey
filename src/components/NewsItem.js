import React  from 'react'
import { Link } from 'react-router-dom';

const NewsItem=({title, description, imageurl, link, published , source})=> {

        return (
            <>
                <div className="my-3">
                    <div className="card" style={{ width: "18rem" }}>
                        <img src={imageurl} className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">{title}...</h5>
                            <p className="card-text">{description}...</p>
                            <a href={link} target="_blank" className="btn btn-sm btn-dark">Read More</a>
                            <p className="card-text"><small className="text-body-secondary">Published on {published}</small></p>
                            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                {source}
                            </span>
                        </div>
                    </div>
                </div>
            </>
        )
    
}

export default NewsItem
