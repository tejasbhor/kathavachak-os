// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import UserMenu from "./user-menu";

const mockPush = vi.hoisted(() => vi.fn());
const mockSignOut = vi.hoisted(() => vi.fn());
const mockUseSession = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    useSession: () => mockUseSession(),
    signOut: mockSignOut,
  },
}));

describe("UserMenu", () => {
  beforeEach(() => {
    mockPush.mockReset();
    mockSignOut.mockReset();
    mockUseSession.mockReset();
  });

  it("does not render a nested button inside the dropdown trigger", () => {
    mockUseSession.mockReturnValue({
      data: {
        user: {
          name: "Jane Doe",
          email: "jane@example.com",
        },
      },
      isPending: false,
    });

    const { container } = render(<UserMenu collapsed={false} />);

    expect(container.querySelector("button > button")).toBeNull();
  });
});
