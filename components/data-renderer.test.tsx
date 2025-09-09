import { render, within } from "@testing-library/react";

import DataRenderer from "./data-renderer";

describe("<DataRenderer />", () => {
  const empty = {
    message: "Empty Message",
    button: {
      href: "/",
      label: "Clear button"
    }
  };

  it("should render data list", () => {
    const data = ["a", "b", "c"];

    const element = render(
      <DataRenderer
        empty={empty}
        data={data}
        render={(data) => (
          <ul>
            {data.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      />
    );

    const list = element.getByRole("list");
    const items = within(list).getAllByRole("listitem");
    const texts = items.map((x) => x.textContent);

    expect(list).toBeInTheDocument();
    expect(items).toHaveLength(data.length);
    expect(texts).toEqual(data);
  });

  it("should render not data found", () => {
    const data: string[] = [];
    const element = render(
      <DataRenderer
        empty={empty}
        data={data}
        render={(data) => (
          <ul>
            {data.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      />
    );

    expect(
      element.getByRole("heading", { level: 3, name: /no posts found/i })
    ).toBeInTheDocument();
    expect(element.getByText("Empty Message")).toBeInTheDocument();

    const link = element.getByRole("link", {
      name: empty.button.label
    });
    expect(link).toBeVisible();
    expect(link).toHaveAttribute("href", empty.button.href);
  });
});
