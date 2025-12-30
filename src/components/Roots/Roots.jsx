import React from 'react';
import Navbar from '../Layout/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Layout/Footer';

const Roots = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Roots;