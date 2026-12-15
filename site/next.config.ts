import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // printout-cache-headers: the collection changes frequently during event production.
  async headers() {
    return [
      { source: "/event/2026november8/printout", headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }] },
      { source: "/event/2026november8/printout/", headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }] },
      { source: "/event/2026november8/printout/index.html", headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }] },
      { source: "/event/2026november8/printout/revision.json", headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }] },
      { source: "/event/2026november8/printout/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/marketing/mindsleap-founders-space-rollup.pdf", destination: "/marketing/ciie-2026-platform-partnership/deliverables/rollup/v13/print.pdf", permanent: true },
      { source: "/marketing/mindsleap-founders-space-rollup.jpg", destination: "/marketing/ciie-2026-platform-partnership/deliverables/rollup/v13/preview.jpg", permanent: true },
      {
        source: "/:locale/services/training",
        destination: "/:locale/services/ai-transformation",
        permanent: true,
      },
      {
        source: "/:locale/services/incubation",
        destination: "/:locale/services/accelerator",
        permanent: true,
      },
      {
        source: "/:locale/services/study-tours",
        destination: "/:locale/services/global-growth",
        permanent: true,
      },
      {
        source: "/services/training",
        destination: "/services/ai-transformation",
        permanent: true,
      },
      {
        source: "/services/incubation",
        destination: "/services/accelerator",
        permanent: true,
      },
      {
        source: "/services/study-tours",
        destination: "/services/global-growth",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/proposal/asahi-new-retail-study-tour", destination: "/proposal/asahi-new-retail-study-tour/index.html" },
        { source: "/proposal/asahi-new-retail-study-tour/", destination: "/proposal/asahi-new-retail-study-tour/index.html" },
        { source: "/event/2026december15", destination: "/event/2026december15/index.html" },
        { source: "/event/2026december15/", destination: "/event/2026december15/index.html" },
        { source: "/poster/future-founders-winter-camp", destination: "/poster/future-founders-winter-camp/index.html" },
        { source: "/poster/future-founders-winter-camp/", destination: "/poster/future-founders-winter-camp/index.html" },
        { source: "/poster/ai-native-organization-program", destination: "/poster/ai-native-organization-program/index.html" },
        { source: "/poster/ai-native-organization-program/", destination: "/poster/ai-native-organization-program/index.html" },
        { source: "/manuals/codex-installation", destination: "/manuals/codex-installation/index.html" },
        { source: "/manuals/codex-installation/", destination: "/manuals/codex-installation/index.html" },
        { source: "/codex-installation", destination: "/manuals/codex-installation/index.html" },
        { source: "/codex-installation/", destination: "/manuals/codex-installation/index.html" },
        { source: "/decks/Yusi/gaoge-agent-training-deck", destination: "/decks/Yusi/gaoge-agent-training-deck/index.html" },
        { source: "/decks/Yusi/gaoge-agent-training-deck/", destination: "/decks/Yusi/gaoge-agent-training-deck/index.html" },
        { source: "/decks/Yusi/entrepreneur-second-brain", destination: "/decks/Yusi/entrepreneur-second-brain/index.html" },
        { source: "/decks/Yusi/entrepreneur-second-brain/", destination: "/decks/Yusi/entrepreneur-second-brain/index.html" },
        { source: "/marketing", destination: "/marketing/index.html" },
        { source: "/marketing/", destination: "/marketing/index.html" },
        { source: "/marketing/:project([a-z0-9-]+)", destination: "/marketing/:project/index.html" },
        { source: "/marketing/:project([a-z0-9-]+)/", destination: "/marketing/:project/index.html" },
        { source: "/program", destination: "/program/index.html" },
        { source: "/program/", destination: "/program/index.html" },
        { source: "/program/ai-native-organization", destination: "/program/ai-native-organization/index.html" },
        { source: "/program/ai-native-organization/", destination: "/program/ai-native-organization/index.html" },
        { source: "/office", destination: "/office/index.html" },
        { source: "/office/", destination: "/office/index.html" },
        { source: "/design-system", destination: "/design-system/index.html" },
        { source: "/design-system/", destination: "/design-system/index.html" },
        { source: "/product", destination: "/product/index.html" },
        { source: "/product/", destination: "/product/index.html" },
        {
          source: "/product/ai-club",
          destination: "/product/ai-club/index.html",
        },
        {
          source: "/product/ai-club/",
          destination: "/product/ai-club/index.html",
        },
        {
          source: "/product/member-directory",
          destination: "/product/member-directory/index.html",
        },
        {
          source: "/product/member-directory/",
          destination: "/product/member-directory/index.html",
        },
        {
          source: "/product/enterprise-ai-growth-suite",
          destination: "/product/enterprise-ai-growth-suite/index.html",
        },
        {
          source: "/product/enterprise-ai-growth-suite/",
          destination: "/product/enterprise-ai-growth-suite/index.html",
        },
        {
          source: "/product/mindsleap-company-intro",
          destination: "/product/mindsleap-company-intro/index.html",
        },
        {
          source: "/product/mindsleap-company-intro/",
          destination: "/product/mindsleap-company-intro/index.html",
        },
        { source: "/proposal", destination: "/proposal/index.html" },
        { source: "/proposal/", destination: "/proposal/index.html" },
        {
          source: "/proposal/goger-ai-transformation-diagnostic",
          destination: "/proposal/goger-ai-transformation-diagnostic/index.html",
        },
        {
          source: "/proposal/goger-ai-transformation-diagnostic/",
          destination: "/proposal/goger-ai-transformation-diagnostic/index.html",
        },
        { source: "/poster", destination: "/poster/index.html" },
        { source: "/poster/", destination: "/poster/index.html" },
        { source: "/menu", destination: "/menu/index.html" },
        { source: "/menu/", destination: "/menu/index.html" },
        { source: "/manuals", destination: "/manuals/index.html" },
        { source: "/manuals/", destination: "/manuals/index.html" },
        {
          source: "/poster/ai-hermes-workshop",
          destination: "/poster/ai-hermes-workshop/index.html",
        },
        {
          source: "/poster/ai-hermes-workshop/",
          destination: "/poster/ai-hermes-workshop/index.html",
        },
        {
          source: "/poster/ai-club",
          destination: "/poster/ai-club/index.html",
        },
        {
          source: "/poster/ai-club/",
          destination: "/poster/ai-club/index.html",
        },
        {
          source: "/poster/ai-hermes-workshop-template",
          destination: "/poster/ai-hermes-workshop-template/index.html",
        },
        {
          source: "/poster/ai-hermes-workshop-template/",
          destination: "/poster/ai-hermes-workshop-template/index.html",
        },
        {
          source: "/poster/arctic-expedition",
          destination: "/poster/arctic-expedition/index.html",
        },
        {
          source: "/poster/arctic-expedition/",
          destination: "/poster/arctic-expedition/index.html",
        },
        {
          source: "/poster/hoffman-china-availability",
          destination: "/poster/hoffman-china-availability/index.html",
        },
        {
          source: "/poster/hoffman-china-availability/",
          destination: "/poster/hoffman-china-availability/index.html",
        },
        {
          source: "/poster/lobster-share-shanghai",
          destination: "/poster/lobster-share-shanghai/index.html",
        },
        {
          source: "/poster/lobster-share-shanghai/",
          destination: "/poster/lobster-share-shanghai/index.html",
        },
        {
          source: "/poster/member-directory",
          destination: "/poster/member-directory/index.html",
        },
        {
          source: "/poster/member-directory/",
          destination: "/poster/member-directory/index.html",
        },
        {
          source: "/poster/suzhou-ai-growth-salon",
          destination: "/poster/suzhou-ai-growth-salon/index.html",
        },
        {
          source: "/poster/suzhou-ai-growth-salon/",
          destination: "/poster/suzhou-ai-growth-salon/index.html",
        },
        {
          source: "/proposal/ENTERPRISE-AI-GROWTH-ACCELERATOR",
          destination: "/proposal/ENTERPRISE-AI-GROWTH-ACCELERATOR/index.html",
        },
        {
          source: "/proposal/ENTERPRISE-AI-GROWTH-ACCELERATOR/",
          destination: "/proposal/ENTERPRISE-AI-GROWTH-ACCELERATOR/index.html",
        },
        {
          source: "/proposal/client-full",
          destination: "/proposal/ENTERPRISE-AI-GROWTH-ACCELERATOR/index.html",
        },
        {
          source: "/proposal/client-full/",
          destination: "/proposal/ENTERPRISE-AI-GROWTH-ACCELERATOR/index.html",
        },
        {
          source: "/proposal/client-full/:path*",
          destination: "/proposal/ENTERPRISE-AI-GROWTH-ACCELERATOR/:path*",
        },
        {
          source: "/proposal/ai-fde-investor-bp",
          destination: "/proposal/ai-fde-investor-bp/index.html",
        },
        {
          source: "/proposal/ai-fde-investor-bp/",
          destination: "/proposal/ai-fde-investor-bp/index.html",
        },
        {
          source: "/proposal/university-ai-capability-proposal",
          destination: "/proposal/university-ai-capability-proposal/index.html",
        },
        {
          source: "/proposal/university-ai-capability-proposal/",
          destination: "/proposal/university-ai-capability-proposal/index.html",
        },
        {
          source: "/proposal/qingpu-mindsleap-ai-native-accelerator",
          destination: "/proposal/qingpu-mindsleap-ai-native-accelerator/index.html",
        },
        {
          source: "/proposal/qingpu-mindsleap-ai-native-accelerator/",
          destination: "/proposal/qingpu-mindsleap-ai-native-accelerator/index.html",
        },
        {
          source: "/proposal/mindsleap-fde-bp-v2",
          destination: "/proposal/mindsleap-fde-bp-v2/index.html",
        },
        {
          source: "/proposal/mindsleap-fde-bp-v2/",
          destination: "/proposal/mindsleap-fde-bp-v2/index.html",
        },
        {
          source: "/proposal/enterprise-ai-growth-light-consulting",
          destination: "/proposal/enterprise-ai-growth-light-consulting/index.html",
        },
        {
          source: "/proposal/enterprise-ai-growth-light-consulting/",
          destination: "/proposal/enterprise-ai-growth-light-consulting/index.html",
        },
        {
          source: "/proposal/enterprise-ai-growth-suite",
          destination: "/proposal/enterprise-ai-growth-suite/index.html",
        },
        {
          source: "/proposal/enterprise-ai-growth-suite/",
          destination: "/proposal/enterprise-ai-growth-suite/index.html",
        },
        {
          source: "/proposal/mindsleap-fde-bp",
          destination: "/proposal/mindsleap-fde-bp/index.html",
        },
        {
          source: "/proposal/mindsleap-fde-bp/",
          destination: "/proposal/mindsleap-fde-bp/index.html",
        },
        { source: "/decks", destination: "/decks/index.html" },
        { source: "/decks/", destination: "/decks/index.html" },
        { source: "/case-login", destination: "/case-login/index.html" },
        { source: "/case-login/", destination: "/case-login/index.html" },
        { source: "/case", destination: "/case/index.html" },
        { source: "/case/", destination: "/case/index.html" },
        {
          source: "/case/zhidu-brand-strategy",
          destination: "/case/zhidu-brand-strategy/index.html",
        },
        {
          source: "/case/zhidu-brand-strategy/",
          destination: "/case/zhidu-brand-strategy/index.html",
        },
        {
          source: "/case/fushanji-brand-strategy",
          destination: "/case/fushanji-brand-strategy/index.html",
        },
        {
          source: "/case/fushanji-brand-strategy/",
          destination: "/case/fushanji-brand-strategy/index.html",
        },
        {
          source: "/case/zhidu-brand-strategy/report",
          destination: "/case/zhidu-brand-strategy/report/index.html",
        },
        {
          source: "/case/zhidu-brand-strategy/report/",
          destination: "/case/zhidu-brand-strategy/report/index.html",
        },
        { source: "/decks/Lincoln", destination: "/decks/Lincoln/index.html" },
        { source: "/decks/Lincoln/", destination: "/decks/Lincoln/index.html" },
        { source: "/decks/Yusi", destination: "/decks/Yusi/index.html" },
        { source: "/decks/Yusi/", destination: "/decks/Yusi/index.html" },
        {
          source: "/decks/Lincoln/ai-native-enterprise-conference-lincoln-talk",
          destination: "/decks/Lincoln/ai-native-enterprise-conference-lincoln-talk/index.html",
        },
        {
          source: "/decks/Lincoln/ai-native-enterprise-conference-lincoln-talk/",
          destination: "/decks/Lincoln/ai-native-enterprise-conference-lincoln-talk/index.html",
        },
        {
          source: "/decks/Lincoln/ceibs-ai-agent-marketing-training",
          destination: "/decks/Lincoln/ceibs-ai-agent-marketing-training/index.html",
        },
        {
          source: "/decks/Lincoln/ceibs-ai-agent-marketing-training/",
          destination: "/decks/Lincoln/ceibs-ai-agent-marketing-training/index.html",
        },
        {
          source: "/decks/Lincoln/xiyouji-ai-agent-kickoff-training",
          destination: "/decks/Lincoln/xiyouji-ai-agent-kickoff-training/index.html",
        },
        {
          source: "/decks/Lincoln/xiyouji-ai-agent-kickoff-training/",
          destination: "/decks/Lincoln/xiyouji-ai-agent-kickoff-training/index.html",
        },
        {
          source: "/decks/Lincoln/yangmingyu-regional-brand-asset-training",
          destination: "/decks/Lincoln/yangmingyu-regional-brand-asset-training/index.html",
        },
        {
          source: "/decks/Lincoln/yangmingyu-regional-brand-asset-training/",
          destination: "/decks/Lincoln/yangmingyu-regional-brand-asset-training/index.html",
        },
        {
          source: "/decks/Lincoln/zhidu-ai-native-growth-plan",
          destination: "/decks/Lincoln/zhidu-ai-native-growth-plan/index.html",
        },
        {
          source: "/decks/Lincoln/zhidu-ai-native-growth-plan/",
          destination: "/decks/Lincoln/zhidu-ai-native-growth-plan/index.html",
        },
        {
          source: "/decks/Lincoln/opc-chongqing-10min",
          destination: "/decks/Lincoln/opc-chongqing-10min/index.html",
        },
        {
          source: "/decks/Lincoln/opc-chongqing-10min/",
          destination: "/decks/Lincoln/opc-chongqing-10min/index.html",
        },
        {
          source: "/decks/Lincoln/pudong-ecommerce-ai-native-enterprise",
          destination: "/decks/Lincoln/pudong-ecommerce-ai-native-enterprise/index.html",
        },
        {
          source: "/decks/Lincoln/pudong-ecommerce-ai-native-enterprise/",
          destination: "/decks/Lincoln/pudong-ecommerce-ai-native-enterprise/index.html",
        },
        {
          source: "/decks/Yusi/ai-education-teachers-deck",
          destination: "/decks/Yusi/ai-education-teachers-deck/index.html",
        },
        {
          source: "/decks/Yusi/ai-education-teachers-deck/",
          destination: "/decks/Yusi/ai-education-teachers-deck/index.html",
        },
        {
          source: "/decks/Yusi/ai-practice-training-deck",
          destination: "/decks/Yusi/ai-practice-training-deck/index.html",
        },
        {
          source: "/decks/Yusi/ai-practice-training-deck/",
          destination: "/decks/Yusi/ai-practice-training-deck/index.html",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default withNextIntl(nextConfig);
