# AuthApi

All URIs are relative to *http://localhost:8000*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**authControllerGetMyUserInfo**](#authcontrollergetmyuserinfo) | **GET** /api/auth/my-user-info | |
|[**authControllerSendOtpCode**](#authcontrollersendotpcode) | **POST** /api/auth/send-otp | |
|[**authControllerSignIn**](#authcontrollersignin) | **POST** /api/auth/sign-in | |
|[**authControllerSignOut**](#authcontrollersignout) | **POST** /api/auth/sign-out | |
|[**authControllerSignUp**](#authcontrollersignup) | **POST** /api/auth/sign-up | |

# **authControllerGetMyUserInfo**
> AuthUserModel authControllerGetMyUserInfo()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerGetMyUserInfo();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**AuthUserModel**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerSendOtpCode**
> authControllerSendOtpCode(sendOtpCodeReq)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    SendOtpCodeReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let sendOtpCodeReq: SendOtpCodeReq; //

const { status, data } = await apiInstance.authControllerSendOtpCode(
    sendOtpCodeReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sendOtpCodeReq** | **SendOtpCodeReq**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerSignIn**
> AuthUserModel authControllerSignIn(signInReq)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    SignInReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let signInReq: SignInReq; //

const { status, data } = await apiInstance.authControllerSignIn(
    signInReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **signInReq** | **SignInReq**|  | |


### Return type

**AuthUserModel**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerSignOut**
> authControllerSignOut()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerSignOut();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerSignUp**
> authControllerSignUp(signUpReq)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    SignUpReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let signUpReq: SignUpReq; //

const { status, data } = await apiInstance.authControllerSignUp(
    signUpReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **signUpReq** | **SignUpReq**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

