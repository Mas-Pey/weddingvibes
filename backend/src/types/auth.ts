export interface SignInRequest {
    email: string
}

export interface SignUpRequest {
    name: string
    email: string
    password: string
}

export interface UserResponse {
    name: string
    email: string
} 