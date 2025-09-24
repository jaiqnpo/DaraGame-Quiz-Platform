import axios from "axios";

export function httpErrorHandler(error: any) {
    if (error === null) throw new Error('Unrecoverable error!! Error is null!')
    if (axios.isAxiosError(error)) {
        const response = error?.response
        const request = error?.request
        const config = error?.config

        if (error.code === 'ERR_NETWORK') {
            console.log('connection problems..')
        } else if (error.code === 'ERR_CANCELED') {
            console.log('connection canceled..')
        }
        if (response) {
            const statusCode = response?.status
            const data = response?.data
            if (statusCode === 404) {
                console.log('The requested resource does not exist or has been deleted')
            } else if (statusCode === 401) {
                console.log('Please login to access this resource')
            }
        } else if (request) {
        }
    }
    console.log(error.message)
}
