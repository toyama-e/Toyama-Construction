import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import HeroOfficePhoto from "./HeroOfficePhoto";

describe("HeroOfficePhoto", () => {
  it("外観写真の読み込み成功後にだけ切り替えを有効にする", async () => {
    render(<HeroOfficePhoto />);
    const image = screen.getByRole("img", { name: "株式会社外山建設の会社外観" });
    const picture = image.closest("picture");

    expect(picture).toHaveAttribute("data-ready", "false");
    Object.defineProperty(image, "naturalWidth", { value: 960 });
    fireEvent.load(image);
    await waitFor(() => expect(picture).toHaveAttribute("data-ready", "true"));

    fireEvent.error(image);
    expect(picture).toHaveAttribute("data-ready", "false");
  });
});
