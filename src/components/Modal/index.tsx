import { ITransaction } from "@/types/transaction";

export type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    deleteTransaction: (id: string) => void; 
    transaction: ITransaction | null; 
}

export const Modal = ({ isOpen, onClose, deleteTransaction, transaction }: ModalProps) => {

    if (!isOpen || !transaction) return null;

    return (
        <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-gray-100 max-w-md w-full">
                
                <h2 className="text-xl font-bold mb-2 text-blue-900">
                    Confirmar Exclusão
                </h2>
                
                <p className="text-gray-600 mb-6">
                    Você tem certeza que deseja excluir a transação: <br/>
                    <span className="font-semibold text-blue-600">&quot;{transaction.title}&quot;</span>?
                </p>
                
                <div className="flex justify-end gap-3">
                    <button
                        className="px-5 py-2.5 text-gray-500 font-medium rounded-lg hover:bg-gray-50 transition-all"
                        onClick={onClose}
                    >
                        Cancelar
                    </button>

                    <button
                        className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
                        onClick={() => {
                            deleteTransaction(transaction.id);
                            onClose();
                        }}
                    >
                        Confirmar
                    </button>
                </div>
            </div>
        </div>
    )
}