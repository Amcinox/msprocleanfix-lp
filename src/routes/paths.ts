const ROOTS = {
    AUTH: "/",
    ROOT: "/",
    DASHBOARD: "/dashboard",
};

const Paths = {
    home: {
        root: ROOTS.ROOT,
    },
    auth: {
        root: ROOTS.AUTH,
        login: `${ROOTS.AUTH}signin`,
        register: `${ROOTS.AUTH}signup`,
        forgot_password: `${ROOTS.AUTH}forgot-password`,
        reset_password: `${ROOTS.AUTH}reset-password`,
    },
    dashboard: {
        root: ROOTS.DASHBOARD,
        product: {
            root: `${ROOTS.DASHBOARD}/product`,
            view: ({ procudt_id }: { procudt_id: string }) =>
                `${ROOTS.DASHBOARD}/product/${procudt_id}`,
        },
        profile: {
            root: `${ROOTS.DASHBOARD}/profile`,
        },
        kanban: {
            root: `${ROOTS.DASHBOARD}/kanban`,
        },
    },
    landing: {
        root: ROOTS.ROOT,
        privacy: `${ROOTS.ROOT}privacy`,
        terms: `${ROOTS.ROOT}terms`,
    },
};

export { Paths, ROOTS };
