import { useLayoutEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  const navType = useNavigationType();
  // 링크로 새 페이지에 가면 맨 위에서 시작한다. 뒤로·앞으로 가기는 브라우저가 위치를 되살리게 둔다
  useLayoutEffect(() => {
    if (navType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navType]);

  return (
    <div className="min-h-screen max-w-site lg:max-w-site-wide mx-auto px-6 pt-0 pb-10 flex flex-col max-sm:px-5 max-sm:pt-0 max-sm:pb-8">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
