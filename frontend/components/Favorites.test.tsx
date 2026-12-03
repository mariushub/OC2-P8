import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { FAVORITES_STORAGE_KEY, FavoritesProvider } from "@/components/FavoritesProvider";
import FavoriteButton from "@/components/FavoriteButton";
import FavoriteList from "@/components/FavoriteList";
import type { Property } from "@/lib/types";

/** Builds a property for the tests (local cover, so next/image needs no config). */
function createProperty(id: string, title: string): Property {
  return {
    id,
    slug: title.toLowerCase().replaceAll(" ", "-"),
    title,
    description: null,
    cover: `/${id}.jpg`,
    location: "Ile de France - Paris 17e",
    price_per_night: 100,
    rating_avg: 4,
    ratings_count: 0,
    host: { id: 1, name: "Nathalie Jean", picture: null },
  };
}

/** Two properties used by the tests. */
const cosy = createProperty("c67ab8a7", "Appartement cosy");
const loft = createProperty("1e181317", "Loft de Luxe");

/** Renders the heart button of the "Appartement cosy" property inside the provider. */
function renderHeartButton() {
  render(
    <FavoritesProvider>
      <FavoriteButton propertyId={cosy.id} propertyTitle={cosy.title} />
    </FavoritesProvider>,
  );
  return screen.getByRole("button", { name: "Ajouter Appartement cosy aux favoris" });
}

/** Returns the favorite ids saved in localStorage. */
function getSavedFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]");
}

describe("Favorites", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it("shows a property as not favorite at first", () => {
    const heart = renderHeartButton();

    expect(heart.getAttribute("aria-pressed")).toBe("false");
  });

  it("adds the property to the favorites when the heart is clicked", () => {
    const heart = renderHeartButton();

    fireEvent.click(heart);

    expect(heart.getAttribute("aria-pressed")).toBe("true");
    expect(heart.className).toContain("bg-main-red");
  });

  it("removes the property from the favorites when the heart is clicked again", () => {
    const heart = renderHeartButton();

    fireEvent.click(heart);
    fireEvent.click(heart);

    expect(heart.getAttribute("aria-pressed")).toBe("false");
    expect(getSavedFavorites()).toEqual([]);
  });

  it("saves the favorites in localStorage", () => {
    const heart = renderHeartButton();

    fireEvent.click(heart);

    expect(getSavedFavorites()).toEqual([cosy.id]);
  });

  it("shows the saved favorites again when the user comes back later", () => {
    // A previous visit left this value in the browser
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([cosy.id]));

    const heart = renderHeartButton();

    expect(heart.getAttribute("aria-pressed")).toBe("true");
  });

  it("ignores invalid data saved in localStorage", () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, "not json");

    const heart = renderHeartButton();

    expect(heart.getAttribute("aria-pressed")).toBe("false");
  });

  it("only lists the favorite properties on the favorites page", () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([loft.id]));

    render(
      <FavoritesProvider>
        <FavoriteList properties={[cosy, loft]} />
      </FavoritesProvider>,
    );

    expect(screen.getByRole("link", { name: "Loft de Luxe" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Appartement cosy" })).toBeNull();
  });

  it("removes a property from the favorites page when its heart is clicked", () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([loft.id]));

    render(
      <FavoritesProvider>
        <FavoriteList properties={[cosy, loft]} />
      </FavoritesProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Ajouter Loft de Luxe aux favoris" }));

    expect(screen.queryByRole("link", { name: "Loft de Luxe" })).toBeNull();
    expect(screen.getByText(/Vous n’avez pas encore de favoris/)).toBeTruthy();
  });
});
