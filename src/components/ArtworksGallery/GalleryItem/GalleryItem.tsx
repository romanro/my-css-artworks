import { Artwork } from '@/models/artworks.models';
import React, { FC } from 'react';
import styles from './GalleryItem.module.scss';
import Image from 'next/image';
import Link from 'next/link';

type GalleryItemProps = {
    artwork: Artwork;
};

export const GalleryItem: FC<GalleryItemProps> = ({ artwork }) => {
    return (
        <li>
            <Link href={`/artworks/${artwork.id}`} className={styles.card}>
                <span className={styles.frame} data-artwork={artwork.id}>
                    {artwork.thumbnail && (
                        <Image
                            src={`/previews/${artwork.thumbnail}`}
                            alt=''
                            fill
                            sizes='(min-width: 768px) 20rem, 100vw'
                            className={styles.preview}
                        />
                    )}
                </span>
                <span className={styles.caption}>
                    {artwork.name}
                    <span aria-hidden='true'>↗</span>
                </span>
            </Link>
        </li>
    );
};
