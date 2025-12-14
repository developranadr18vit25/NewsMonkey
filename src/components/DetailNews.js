import React, { Component } from 'react'

export class DetailNews extends Component {
    render() {
        return (
            <div className="container">
                <div className="card " style={{ width: "85vw", height:"80vh" }}>
                    <img src="..." className="card-img-top" alt="..." />
                    <div className="card-body">
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    </div>
                </div>

            </div>
        )
    }
}

export default DetailNews
