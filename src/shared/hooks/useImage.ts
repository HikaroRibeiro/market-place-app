import { useCamera } from "./useCamera";
import { useGallery } from "./useGallery";
import { useAppModals } from "./useAppModals";
import { ImagePickerOptions } from "expo-image-picker";
import { useModalStore } from "../store/modal-store";

export interface UseImageParams extends ImagePickerOptions {
    callback: (uri: string | null) => void
}

export const useImage = ({
    callback,
    ...pickerOptions
}: UseImageParams) => {

    const {openCamera, isLoading: cameraIsLoading} = useCamera(pickerOptions);
    const {openGallery, isLoading: galleryIsLoading} = useGallery(pickerOptions);

    const {close} = useModalStore();

    const handleCallback = (uri: string | null) => {
        close();
        callback(uri);
    }

    const modals = useAppModals();
    const handleSelectImage = () => {
        modals.showSelection({
            title: 'Selecione um avatar',
            message: 'Selecione um avatar para o seu perfil',
            options: [
                {
                    test: 'Galeria',
                    icon: 'images',
                    variant: 'primary',
                    onPress: async () => {
                        const imageUri = await openGallery();
                        handleCallback(imageUri);
                    },
                },
                {
                    test: 'Camera',
                    icon: 'camera',
                    variant: 'primary',
                    onPress: async () => {
                        const imageUri = await openCamera();
                        handleCallback(imageUri);
                    },
                }
            ]
        })
    }

    return {
        handleSelectImage,
        isLoading: cameraIsLoading || galleryIsLoading
    }
}