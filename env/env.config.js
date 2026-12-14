
import dotenv from 'dotenv'

const envName = process.env.TEST_ENV || 'qa';

dotenv.config({path : `./env/${envName}.env`, override:true});

export default {
    baseURL:process.env.BASE_URL,
    username:process.env.USERNAME,
    password:process.env.PASSWORD
}