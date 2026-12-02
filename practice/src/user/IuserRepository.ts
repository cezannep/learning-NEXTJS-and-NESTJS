
export interface IUserRpository {
    create(data:string): Promise<string>
    findAll(): Promise<string[]>
    findOne(id: string): Promise<string>
    updateOne(id: string): Promise<string>
    deleteOne(id: string): Promise<string>
}