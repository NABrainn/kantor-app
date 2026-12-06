export const httpGet = async <Req, Res>(url: string, data?: Req) => {
    try {
        const method = "GET"
        const params = new URLSearchParams(JSON.stringify(data)).toString()
        const options: RequestInit = {
            method
        }
        const urlWithParams = new URL(url)
        urlWithParams.search = params
        const response = await fetch(urlWithParams, options);
        if (!response.ok) {
            throw new Error("Failed to get data");
        }
        const json = await response.json();
        try {
            return JSON.parse(json) as Res;
        } catch (e) {
            throw new Error("Failed to parse response json");
        }
    }
    catch (e) {
        throw new Error("Failed to parse request json");
    }
}

export const httpPost = async <Req, Res>(url: string, data: Req) => {
    try {
        const method = "POST"
        const body = JSON.stringify(data)
        const options: RequestInit = {
            body,
            method
        }
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error("Failed to get data");
        }
        const json = await response.json();
        try {
            return JSON.parse(json) as Res
        } catch (e) {
            throw new Error("Failed to parse response json");
        }
    }
    catch (e) {
        throw new Error("Failed to parse request json");
    }
}

export const httpPut = async <Req, Res>(url: string, data: Req) => {
    try {
        const method = "PUT"
        const body = JSON.stringify(data)
        const options: RequestInit = {
            body,
            method
        }
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error("Failed to get data");
        }
        const json = await response.json();
        try {
            return JSON.parse(json) as Res;
        } catch (e) {
            throw new Error("Failed to parse response json");
        }
    }
    catch (e) {
        throw new Error("Failed to parse request json");
    }
}

export const httpDelete = async <Req, Res>(url: string, data: Req) => {
    try {
        const method = "DELETE"
        const params = new URLSearchParams(JSON.stringify(data)).toString()
        const options: RequestInit = {
            method
        }
        const urlWithParams = new URL(url)
        urlWithParams.search = params
        const response = await fetch(urlWithParams, options);
        if (!response.ok) {
            throw new Error("Failed to get data");
        }
        const json = await response.json();
        try {
            return JSON.parse(json) as Res;
        } catch (e) {
            throw new Error("Failed to parse response json");
        }
    }
    catch (e) {
        throw new Error("Failed to parse request json");
    }
}
