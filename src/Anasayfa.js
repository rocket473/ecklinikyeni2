import React, { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import './Banner.css';
import yanok from './resimler/yanok.png';
import SEOMeta from './components/SEOMeta';

const Anasayfa = () => {
    const { t } = useTranslation();
    const [videoLoaded, setVideoLoaded] = useState(false);

    useEffect(() => {
        const onPlayerStateChange = (event) => {
            // event.data === 1 means playing
            if (event.data === 1) {
                setVideoLoaded(true);
            }
        };

        const onPlayerReady = (event) => {
            event.target.setPlaybackRate(2); // 2x hız
            event.target.playVideo();
        };

        const initPlayer = () => {
            if (window.YT && window.YT.Player) {
                new window.YT.Player('anasayfa-player', {
                    events: {
                        'onReady': onPlayerReady,
                        'onStateChange': onPlayerStateChange
                    }
                });
            }
        };

        if (!window.YT) {
            const tag = document.createElement('script');
            tag.src = "https://www.youtube.com/iframe_api";
            const firstScriptTag = document.getElementsByTagName('script')[0];
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
            window.onYouTubeIframeAPIReady = initPlayer;
        } else {
            initPlayer();
        }
    }, []);

    return (
        <div className="banner-container">
            <SEOMeta title={t('nav.home') === 'Home' ? 'Home' : 'Anasayfa'} description="EC Klinik Antalya - Profesyonel diş tedavileri, implant, zirkonyum ve daha fazlası." />
            <motion.div
                className="banner-wrapper"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ backgroundColor: '#000' }} // Başlangıçta siyah arka plan ama yumuşak geçişli
            >
                <div style={{
                    opacity: videoLoaded ? 1 : 0,
                    transition: 'opacity 1.5s ease-in-out',
                    width: '100%',
                    height: '100%'
                }}>
                    <iframe
                        id="anasayfa-player"
                        className="banner-image"
                        src="https://www.youtube.com/embed/qfaReGDgKko?autoplay=1&mute=1&loop=1&playlist=qfaReGDgKko&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
                        title="Anasayfa Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
                <div className="banner-text">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {t('home.bannerTitle')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        {t('home.bannerSubtitle')}
                    </motion.p>


                    <motion.a
                        href="/hizmetler"
                        className="banner-button"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '70px', alignItems: 'center' }}>
                            <button className='butonmoredetails'>
                                <span style={{ color: 'white' }}>{t('home.moreInfo')}</span>
                                <img style={{ height: '40px' }} src={yanok} alt="" />
                            </button>
                        </div>
                    </motion.a>


                </div>






            </motion.div>

        </div>
    );
};

export default Anasayfa;