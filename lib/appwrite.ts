import {Account, Avatars, Client, Databases, ID, Query, Storage} from "react-native-appwrite";
import {CreateUserParams, GetMenuParams, SignInParams} from "@/type";

export const appwriteConfig = {
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
    platform: "com.anonymous.fastfoods",
    databaseId: "6a2566b8003242da4aad",
    userCollectionId: "6a2567310010294d10f6",
   /* bucketId: "6a19e02c00062a7ccabf",
    projectName: "NATH_Food_Ordering",
    categoriesCollectionId: "categories",
    menuCollectionId: "menu",
    customizationsCollectionId: "mamamia345pizza",
    menuCustomizationsCollectionId: "menUcusTomiZationS",*/
}

export const client = new Client();

client
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
const avatars = new Avatars(client);


export const createUser = async ({email, password, name}: CreateUserParams) => {

    // @ts-ignore
    try {
        const newAccount = await account.create(ID.unique(), email, password, name);
        if (!newAccount) throw Error("Account already exists");

        await signIn({email, password});

        const avatarUrl = avatars.getInitialsURL(name);

        // Create a new user in the database
        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            {email, name, accountId: newAccount.$id, avatar: avatarUrl}
        )
    } catch (e) {
        throw new Error(e as string);
    }
}

export const signIn = async ({email, password}: SignInParams) => {
    try {
        const session = await account.createEmailPasswordSession(email, password);
    } catch (e) {
        throw new Error(e as string);
    }

}

export const getCurrentUser = async () => {
    try {
        const currentAccount = await account.get();
        if (!currentAccount) throw Error("Account not found");

        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            [Query.equal('accountId', currentAccount.$id)]
        )

        if (!currentAccount) throw Error;
        return currentUser.documents[0];

    } catch (e) {
        throw new Error(e as string);
    }
}
/*
export const getMenu = async ({category, query}: GetMenuParams) => {

    try {
        const queries: string[] = [];

        if (category) queries.push(Query.equal('categories', category));
        if (query) queries.push(Query.search('name', query));

        const menus = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.menuCollectionId,
            queries
        )
        return menus.documents;
    } catch (e) {
        throw new Error(e as string);
    }
}

export const getCategories = async () => {
    try {
        const categories = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.categoriesCollectionId,
        )
        return categories.documents;
    } catch (e) {
        throw new Error(e as string);
    }
}
*/


