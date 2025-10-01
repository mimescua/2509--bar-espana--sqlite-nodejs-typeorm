export const swaggerOptions = {
	swaggerDefinition: {
		openapi: '3.0.0',
		info: {
			title: 'Bar Espanya API',
			version: '1.0.0',
			description: 'API documentation using Swagger',
		},
		servers: [
			{
				url: `http://localhost:${process.env.APP_PORT}`,
			},
		],
		// components: {
		// 	securitySchemes: {
		// 		bearerAuth: {
		// 			type: 'http',
		// 			scheme: 'bearer',
		// 			bearerFormat: 'JWT',
		// 		},
		// 	},
		// },
	},
	apis: ['./src/routes/*.ts'],
};

export const isEmptyObject = (obj: Record<string, unknown>): boolean => {
	return JSON.stringify(obj) === '{}';
};

export const isEmptyArray = <T>(arr: T[]): boolean => {
	return JSON.stringify(arr) === '[]';
};
