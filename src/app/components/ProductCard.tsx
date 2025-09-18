"use client"

import { Card, CardActions, CardContent, CardMedia, Typography, Link } from '@mui/material'
import React from 'react'

const ProductCard = ({name, description, imageUrl, price} : {name: string, description: string, imageUrl: string, price: number}) => {
    return (
        <Card sx={{ maxWidth: 300, margin: '20px auto' }} className='border'>
            <CardMedia
                component="img"
                height="140"
                image={imageUrl}
                alt={name}
            />

            <CardContent>
                <Typography variant='h5' component="div">
                    {name}
                </Typography>
                <Typography variant='body2' color="text.secondary">
                    {description}
                </Typography>
                <Typography variant='h6' color="text.primary">
                    ${price.toFixed(2)}
                </Typography>
            </CardContent>

            <CardActions>
                <Link href={`/products/${encodeURIComponent(name)}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <Typography variant='button' color="primary">
                        View Details
                    </Typography>
                </Link>
            </CardActions>
        </Card>
    )
}

export default ProductCard
