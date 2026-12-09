
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Hero from "../home/Hero";

describe("Hero Component", () => {
    test("renders img for home_Hero", () => {
        render(
            <MemoryRouter>
                <Hero />
            </MemoryRouter>
        );

        const heroImage = screen.getByAltText("img for home_Hero");

        expect(heroImage).toBeInTheDocument();

        expect(heroImage).toHaveAttribute(
            "src",
            "media/images/homeHero.png"
        );
    });
});


    test("renders ", () => {
        render(
            <MemoryRouter>
                <Hero />
            </MemoryRouter>
        );

        const singupButton = screen.getByRole('button ' ,{name:'/singup now/i'});

        expect(heroImage).toBeInTheDocument();

        expect(heroImage).toHaveClass(
            "src",
            "btn btn-primary"
        );
    });

