import dotenv from 'dotenv';
import path from 'path';

// Step 1: Identify the environment
const environment = process.env.ENV || 'qa';

// Step 2: Validate environment
const allowedEnvironments = [
    'qa',
    'staging',
    'production'
];

if (!allowedEnvironments.includes(environment)) {
    throw new Error(`Invalid environment: ${environment}`);
}

// Step 3: Load the respective environment file
const envPath = path.resolve(
    process.cwd(),
    'config',
    `${environment}.env`
);

const result = dotenv.config({ path: envPath });

if (result.error) {
    throw new Error(`Unable to load environment file: ${envPath}`);
}

// Step 4: Validate required variables
function getRequiredEnv(key: string): string {
    const value = process.env[key];

    if (!value) {
        throw new Error(`Missing environment variable: ${key}`);
    }

    return value;
}

// Step 5: Export configuration
export const config = {
    environment,
    baseURL: getRequiredEnv('BASE_URL'),
    username: getRequiredEnv('TEST_USERNAME'),
    password: getRequiredEnv('TEST_PASSWORD')
};