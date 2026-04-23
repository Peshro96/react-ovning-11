export interface Profile {
  id: string
  name: string
  age: number
  image: string
}

// Det här är svaret vi får tillbaka från servern
export interface ApiResponse {
  message?: string
}