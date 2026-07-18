declare module "*.png" {
    const content: any;
    export default content;
}

declare module "*.jpg" {
    const content: any;
    export default content;
}

declare module "*.jpeg" {
    const content: any;
    export default content;
}

declare module "*.gif" {
    const content: any;
    export default content;
}

declare module "*.webp" {
    const content: any;
    export default content;
}

declare module "*.svg" {
    import { ImageSourcePropType } from "react-native";
    const content: ImageSourcePropType;
    export default content;
}