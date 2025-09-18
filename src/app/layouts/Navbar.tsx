"use client"

import { useMediaQuery, useTheme, Grid, Tab, Tabs, Typography } from '@mui/material'
import React from 'react'

const Navbar = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("xl"));

    return (
        <Grid container spacing={2}>
            <Grid sx={{width: '100%'}} size={12}>
                

                <Tabs
                    value={0}
                    aria-label="nav tabs example"
                    variant={isMobile ? "scrollable" : "fullWidth"}
                    scrollButtons
                    allowScrollButtonsMobile
                    centered={true}
                >
                    <Tab label="TechNova" href="/" />

                    <Tab label="Computers" href="/computers" />
                    <Tab label="Phones" href="/phones" />
                    <Tab label="Tablets" href="/tablets" />
                    <Tab label="Accessories" href="/accessories" />
                    <Tab label="Printers" href="/printers" />
                    <Tab label="Monitors" href="/monitors" />
                    <Tab label="Smart Home" href="/smarthome" />
                    <Tab label="Networking" href="/networking" />
                    <Tab label="Software" href="/software" />
                    <Tab label="Gaming" href="/gaming" />
                    <Tab label="About Us" href="/aboutus" />
                    <Tab label="Support" href="/support" />
                    <Tab label="Login" href="/login" />
                </Tabs>
            </Grid>
        </Grid>
    )
}

export default Navbar
