import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Carousel from "@/components/Carousel";

/** Local pictures, so next/image needs no remote configuration in the tests. */
const pictures = ["/photo-1.jpg", "/photo-2.jpg", "/photo-3.jpg"];

/** Returns the URL of the picture shown in the main frame of the carousel. */
function getMainPictureUrl() {
  const mainPicture = screen.getByRole("img", { name: /Appartement cosy - photo/ });
  // next/image serves the picture through its optimizer: /_next/image?url=%2Fphoto-1.jpg&...
  return decodeURIComponent(mainPicture.getAttribute("src") ?? "");
}

describe("Carousel", () => {
  // Removes the rendered component between two tests
  afterEach(() => {
    cleanup();
  });

  it("shows the first picture when it is displayed", () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    expect(screen.getByRole("img", { name: "Appartement cosy - photo 1 sur 3" })).toBeTruthy();
    expect(getMainPictureUrl()).toContain("/photo-1.jpg");
  });

  it("shows the next picture when the next arrow is clicked", () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    fireEvent.click(screen.getByRole("button", { name: "Photo suivante" }));

    expect(getMainPictureUrl()).toContain("/photo-2.jpg");
    expect(screen.getByText("Photo 2 sur 3")).toBeTruthy();
  });

  it("goes back to the first picture after the last one", () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);
    const nextButton = screen.getByRole("button", { name: "Photo suivante" });

    fireEvent.click(nextButton);
    fireEvent.click(nextButton);
    fireEvent.click(nextButton);

    expect(getMainPictureUrl()).toContain("/photo-1.jpg");
  });

  it("goes to the last picture when the previous arrow is clicked on the first one", () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    fireEvent.click(screen.getByRole("button", { name: "Photo précédente" }));

    expect(getMainPictureUrl()).toContain("/photo-3.jpg");
    expect(screen.getByText("Photo 3 sur 3")).toBeTruthy();
  });

  it("shows the picture of a thumbnail when it is clicked", () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);

    fireEvent.click(screen.getByRole("button", { name: "Afficher la photo 3 sur 3" }));

    expect(getMainPictureUrl()).toContain("/photo-3.jpg");
  });

  it("can be used with the keyboard arrows", () => {
    render(<Carousel pictures={pictures} title="Appartement cosy" />);
    const nextButton = screen.getByRole("button", { name: "Photo suivante" });

    fireEvent.keyDown(nextButton, { key: "ArrowRight" });
    expect(getMainPictureUrl()).toContain("/photo-2.jpg");

    fireEvent.keyDown(nextButton, { key: "ArrowLeft" });
    fireEvent.keyDown(nextButton, { key: "ArrowLeft" });
    expect(getMainPictureUrl()).toContain("/photo-3.jpg");
  });

  it("shows at most 4 thumbnails", () => {
    const sixPictures = ["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg", "/6.jpg"];
    render(<Carousel pictures={sixPictures} title="Appartement cosy" />);

    expect(screen.getAllByRole("button", { name: /Afficher la photo/ })).toHaveLength(4);
  });

  it("hides the arrows and the thumbnails when there is only one picture", () => {
    render(<Carousel pictures={["/photo-1.jpg"]} title="Appartement cosy" />);

    expect(screen.getByRole("img", { name: "Appartement cosy - photo 1 sur 1" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Photo suivante" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Photo précédente" })).toBeNull();
    expect(screen.queryAllByRole("button", { name: /Afficher la photo/ })).toHaveLength(0);
  });
});
