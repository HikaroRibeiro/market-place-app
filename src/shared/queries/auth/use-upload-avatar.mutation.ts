import { useMutation } from "@tanstack/react-query";
import { uploadAvatar } from "../../services/auth.service";
import { Toast } from "toastify-react-native";


export const useUploadAvatarMutation = () => {
    const mutation = useMutation({
        // mutationFn espera receber uma funcao que retorna uma promise
        mutationFn: uploadAvatar,
        onSuccess: (response) => {
            console.log(response);
        },
        onError: (error) => {
            console.log(error);
            Toast.error("Erro ao fazer upload da imagem", "top");
        }
    })
    return mutation
}