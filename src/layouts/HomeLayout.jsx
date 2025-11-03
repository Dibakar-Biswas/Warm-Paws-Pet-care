import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import Home from '../pages/Home';
import HeroSlider from '../components/HeroSlider';

const HomeLayout = () => {
    return (
        <div>
            <header className='mx-auto sticky top-0 h-fit'>
                <Header></Header>
            </header>
            <main className='mx-auto my-3 lg:mt-1 md:mt-20 mt-25'>
                <HeroSlider></HeroSlider>
                <section className="main">
                    <Outlet></Outlet>
                </section>
            </main>
        </div>
    );
};

export default HomeLayout;