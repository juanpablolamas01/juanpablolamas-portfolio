'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import styles from './InfiniteCarousel.module.css'

const InfiniteCarousel = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000); // Change image every 3 seconds

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className={styles.carousel}>
            <div className={styles.track} style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {images.map((img, index) => (
                    <div key={index} className={styles.slide}>
                        <Image
                            width={1920}
                            height={1249}
                            sizes="(max-width: 1100px) 100vw, 1100px"
                            src={img.src}
                            alt={img.alt}
                        />
                    </div>
                ))}
            </div>
            <div className={styles.dots}>
                {images.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        className={styles.dot}
                        aria-label={`Show image ${index + 1}`}
                        aria-current={currentIndex === index}
                        onClick={() => setCurrentIndex(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default InfiniteCarousel;
