export declare const swaggerSpec: {
    openapi: string;
    info: {
        title: string;
        version: string;
        description: string;
    };
    servers: {
        url: string;
        description: string;
    }[];
    tags: {
        name: string;
        description: string;
    }[];
    components: {
        securitySchemes: {
            bearerAuth: {
                type: string;
                scheme: string;
                bearerFormat: string;
            };
        };
    };
    paths: {
        "/users/create": {
            post: {
                tags: string[];
                summary: string;
                description: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                properties: Record<string, unknown>;
                                required?: string[];
                                type: string;
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/users/login": {
            post: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                properties: Record<string, unknown>;
                                required?: string[];
                                type: string;
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/users/profile": {
            get: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/users": {
            get: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/users/{id}": {
            get: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/users/update/{id}": {
            put: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                properties: Record<string, unknown>;
                                required?: string[];
                                type: string;
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/users/delete/{id}": {
            delete: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/products": {
            get: {
                tags: string[];
                summary: string;
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/products/{id}": {
            get: {
                tags: string[];
                summary: string;
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/products/create": {
            post: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                properties: Record<string, unknown>;
                                required?: string[];
                                type: string;
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/products/edit/{id}": {
            put: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                properties: Record<string, unknown>;
                                required?: string[];
                                type: string;
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/products/delete/{id}": {
            delete: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/categories": {
            get: {
                tags: string[];
                summary: string;
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/categories/create": {
            post: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                properties: Record<string, unknown>;
                                required?: string[];
                                type: string;
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/categories/edit/{id}": {
            put: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                properties: Record<string, unknown>;
                                required?: string[];
                                type: string;
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/categories/delete/{id}": {
            delete: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/favorites": {
            get: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/favorites/create/{productId}": {
            post: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/favorites/delete/{productId}": {
            delete: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/order": {
            get: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/order/{id}": {
            get: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/order/create": {
            post: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                type: string;
                                required: string[];
                                properties: {
                                    items: {
                                        type: string;
                                        items: {
                                            type: string;
                                            required: string[];
                                            properties: {
                                                productId: {
                                                    description?: string;
                                                    type: string;
                                                    example: number;
                                                };
                                                quantity: {
                                                    description?: string;
                                                    type: string;
                                                    example: number;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/payments/checkout/{orderId}": {
            post: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                        example: number;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
        "/payments/webhook": {
            post: {
                tags: string[];
                summary: string;
                description: string;
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                    };
                }[];
                responses: Record<string, {
                    description: string;
                }>;
            };
        };
    };
};
//# sourceMappingURL=swagger.d.ts.map