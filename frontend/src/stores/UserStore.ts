import { makeAutoObservable } from "mobx";

class UserStore {
    public userData: any;
    public accessToken: string = "";

    constructor() {
        makeAutoObservable(this);
    }


}