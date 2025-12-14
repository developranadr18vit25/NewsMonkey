import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

const Navbar = () => {

    return (
        <div>
            <nav className="navbar navbar-expand-lg fixed-top navbar-light bg-light">
                <div className="container-fluid">
                    <a className="navbar-brand" href="/">NewsMonkey</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="/">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/about">About</a>
                            </li>
                        </ul>
                        <li className="nav-item active me-3" style={{ listStyle: 'none' }}>
                            <Link className="nav-link mr-5" to="/sports">Sports</Link>
                        </li>

                        <li className="nav-item active me-3" style={{ listStyle: 'none' }}>
                            <Link className="nav-link mr-5" to="/business">Business</Link>
                        </li>

                        <li className="nav-item active me-3" style={{ listStyle: 'none' }}>
                            <Link className="nav-link mr-5" to="/health">Health</Link>
                        </li>

                        <li className="nav-item active me-3" style={{ listStyle: 'none' }}>
                            <Link className="nav-link mr-5" to="/entertainment">Entertainment</Link>
                        </li>

                        <form className="d-flex">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div>
                </div>
            </nav>

        </div>
    )
}

export default Navbar
