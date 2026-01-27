import { useContext, useEffect, useState } from "react";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import { LoginContextProvider } from "../context";
import RouterContext from "./RouterContext";
import RouterList from "./router";

const getBasename = () => process.env.PUBLIC_URL || "/";

const normalizePathname = (pathname = "/") => {
  const base = getBasename();
  // CRA sets PUBLIC_URL like "/cardbuy" for GitHub Pages.
  if (base && base !== "/" && pathname.startsWith(base)) {
    const stripped = pathname.slice(base.length);
    return stripped === "" ? "/" : stripped;
  }
  return pathname || "/";
};

const findRouteConfig = (currentPath = "") => {
  const path = normalizePathname(currentPath || window.location.pathname);
  let target = RouterList.find((route) => route.path === path);
  if (!target) return "default";

  return !!target ? target : {}; //background
};

function withRouter(Component) {
  function ComponentWithRouterProp(props) {
    let location = useLocation();
    let navigate = useNavigate();
    let params = useParams();
    return <Component {...props} router={{ location, navigate, params }} />;
  }

  return ComponentWithRouterProp;
}

const RouterRender = ({ router, match, showTransform }) => {
  let { location } = router;
  const { changeLayout, changeNavType } = useContext(RouterContext);

  useEffect(() => {
    const normalized = normalizePathname(location.pathname);
    changeLayout(findRouteConfig(normalized)?.layout);
    changeNavType(findRouteConfig(normalized)?.navType);
  }, [location]);

  return (
    <TransitionGroup>
      <CSSTransition
        classNames={"fade"}
        in={match != null}
        timeout={0}
        key={location?.key}
        appear
      >
        <Routes>
          {RouterList.map((route, index) => {
            return (
              <Route
                key={index}
                path={route.path}
                element={<route.component {...route.props} />}
              />
            );
          })}
        </Routes>
      </CSSTransition>
    </TransitionGroup>
  );
};

const RouterRenderWithRouter = withRouter(RouterRender);

const ProcessRouter = () => {
  const [layout, setLayout] = useState(findRouteConfig()?.layout ?? "default");
  const [navType, setNavType] = useState("");
  const actions = {
    changeLayout: (layout = "default") => {
      setLayout(layout ?? "default");
    },
    changeNavType: (navType = {}) => {
      setNavType(navType ?? {});
    },
  };

  return (
    <RouterContext.Provider value={actions}>
      <Router basename={getBasename()}>
        <LoginContextProvider>
          <RouterRenderWithRouter />
        </LoginContextProvider>
      </Router>
    </RouterContext.Provider>
  );
};

export default ProcessRouter;
