import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Blog from "../pages/blog/page";
import FallLawnCareCharlotte from "../pages/blog/fall-lawn-care-charlotte/page";
import WhenToAerateOverseedCharlotte from "../pages/blog/when-to-aerate-overseed-charlotte/page";
import MulchVsPineStrawCharlotte from "../pages/blog/mulch-vs-pine-straw-charlotte/page";
import LawnCareCostCharlotte from "../pages/blog/lawn-care-cost-charlotte/page";
import LeafRemovalCharlotte from "../pages/blog/leaf-removal-charlotte/page";
import BestGrassTypesCharlotte from "../pages/blog/best-grass-types-charlotte-nc/page";
import HowOftenToMowLawnCharlotte from "../pages/blog/how-often-to-mow-lawn-charlotte/page";
import HowOftenToTrimShrubsHedgesNc from "../pages/blog/how-often-to-trim-shrubs-hedges-nc/page";
import BestTimeToMulchCharlotte from "../pages/blog/best-time-to-mulch-charlotte/page";
import WinterLawnCareCharlotte from "../pages/blog/winter-lawn-care-charlotte-nc/page";
import HowToChooseLawnCareCharlotteNc from "../pages/blog/how-to-choose-lawn-care-charlotte-nc/page";
import RedClaySoilCharlotte from "../pages/blog/red-clay-soil-charlotte-lawn/page";
import BagOrMulchGrassClippings from "../pages/blog/bag-or-mulch-grass-clippings/page";
import FlowerBedEdgingCharlotteNc from "../pages/blog/flower-bed-edging-charlotte-nc/page";
import WeedControlCharlotteNc from "../pages/blog/weed-control-charlotte-nc/page";
import Faq from "../pages/faq/page";
import LawnCare from "../pages/lawn-care/page";
import YardCleanup from "../pages/yard-cleanup/page";
import MulchInstallation from "../pages/mulch-installation/page";
import LandscapeTransformations from "../pages/landscape-transformations/page";
import Services from "../pages/services/page";
import Gallery from "../pages/gallery/page";
import Contact from "../pages/contact/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/gallery",
    element: <Gallery />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/faq",
    element: <Faq />,
  },
  {
    path: "/lawn-care",
    element: <LawnCare />,
  },
  {
    path: "/yard-cleanup",
    element: <YardCleanup />,
  },
  {
    path: "/mulch-installation",
    element: <MulchInstallation />,
  },
  {
    path: "/landscape-transformations",
    element: <LandscapeTransformations />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/fall-lawn-care-charlotte",
    element: <FallLawnCareCharlotte />,
  },
  {
    path: "/blog/when-to-aerate-overseed-charlotte",
    element: <WhenToAerateOverseedCharlotte />,
  },
  {
    path: "/blog/mulch-vs-pine-straw-charlotte",
    element: <MulchVsPineStrawCharlotte />,
  },
  {
    path: "/blog/lawn-care-cost-charlotte",
    element: <LawnCareCostCharlotte />,
  },
  {
    path: "/blog/leaf-removal-charlotte",
    element: <LeafRemovalCharlotte />,
  },
  {
    path: "/blog/best-grass-types-charlotte-nc",
    element: <BestGrassTypesCharlotte />,
  },
  {
    path: "/blog/how-often-to-mow-lawn-charlotte",
    element: <HowOftenToMowLawnCharlotte />,
  },
  {
    path: "/blog/how-often-to-trim-shrubs-hedges-nc",
    element: <HowOftenToTrimShrubsHedgesNc />,
  },
  {
    path: "/blog/best-time-to-mulch-charlotte",
    element: <BestTimeToMulchCharlotte />,
  },
  {
    path: "/blog/winter-lawn-care-charlotte-nc",
    element: <WinterLawnCareCharlotte />,
  },
  {
    path: "/blog/how-to-choose-lawn-care-charlotte-nc",
    element: <HowToChooseLawnCareCharlotteNc />,
  },
  {
    path: "/blog/red-clay-soil-charlotte-lawn",
    element: <RedClaySoilCharlotte />,
  },
  {
    path: "/blog/bag-or-mulch-grass-clippings",
    element: <BagOrMulchGrassClippings />,
  },
  {
    path: "/blog/flower-bed-edging-charlotte-nc",
    element: <FlowerBedEdgingCharlotteNc />,
  },
  {
    path: "/blog/weed-control-charlotte-nc",
    element: <WeedControlCharlotteNc />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;