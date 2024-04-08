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

const findRouteConfig = (currentPath = "") => {
  let target = RouterList.find((route) => {
    return route.path === currentPath ?? window.location.pathname;
  });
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
    // console.log(location);
    changeLayout(findRouteConfig(location.pathname)?.layout);
    changeNavType(findRouteConfig(location.pathname)?.navType);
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
      <Router>
        <LoginContextProvider>
          <RouterRenderWithRouter />
        </LoginContextProvider>
      </Router>
    </RouterContext.Provider>
  );
};

export default ProcessRouter;
