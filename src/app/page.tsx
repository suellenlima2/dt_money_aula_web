'use client';
import { BodyContainer } from "@/components/BodyContainer";
import { CardContainer } from "@/components/CardContainer";
import { FormModal } from "@/components/FormModal";
import { Header } from "@/components/Header";
import { Table } from "@/components/Table";
import { ITransaction, TotalCard } from "@/types/transaction";
import { useMemo, useState } from "react";
import { Modal } from "@/components/Modal";
import { set } from "react-hook-form";

const transactions:ITransaction[] = [
  {
    id: "1",
    title: "Salário",
    price: 5000,
    category: "Trabalho",
    type: "INCOME",
    data: new Date("2024-06-01"),
  },
  {
    id: "2",
    title: "Aluguel",
    price: 1500,
    category: "Moradia",
    type: "OUTCOME",
    data: new Date("2024-06-05"),
  },
  {
    id: "3",
    title: "Supermercado",
    price: 300,
    category: "Alimentação",
    type: "OUTCOME",
    data: new Date("2024-06-10"),
  },
  {
    id: "4",
    title: "Freelance",
    price: 1200,
    category: "Trabalho",
    type: "INCOME",
    data: new Date("2024-06-15"),
  }
];

export default function Home() {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [transactionData, setTransactionData] = useState(transactions);
  const [transactionToEdit, setTransactionToEdit] = useState<ITransaction>();

  const handleActionTransactionCreate = (transaction: ITransaction) => {
    console.log(transaction);
    if(transactionToEdit) {
      setTransactionData((prevState) => prevState.map(item => item.id === transaction.id ? transaction : item));
      setTransactionToEdit(undefined);
      return;
    }
    setTransactionData( (prevState)=> [...prevState, transaction]);
    setTransactionToEdit(undefined);
  }

  const handleDeleteTransaction = (id: string) => {
    setTransactionData( (prevState) => prevState.filter(transaction => transaction.id !== id));
  }

  const handleUpdateTransaction = (transaction: ITransaction) => {
    setTransactionToEdit(transaction);
    setIsFormModalOpen(true);
  }

  const calculaTotal = useMemo(() => {
    const totals = transactionData.reduce<TotalCard>((acc, transaction) => {
      if (transaction.type === "INCOME") {
        acc.income += transaction.price;
        acc.total += transaction.price;
      } else {
        acc.outcome += transaction.price;
        acc.total -= transaction.price;
      }
      return acc;
    }, { total: 0, income: 0, outcome: 0 })

    return totals;
  }, [transactionData]);
  

  return (
    <div className="h-full min-h-screen">
      <Header handleOpenFormModal={() => setIsFormModalOpen(true)}/>
      <BodyContainer>
         <CardContainer totalValues={calculaTotal} />
         <Table onDeleteTransaction={handleDeleteTransaction} data={transactionData} 
         onUpdateTransaction={handleUpdateTransaction} />
      </BodyContainer>
      {isFormModalOpen && <FormModal 
          closeModal={() => {setIsFormModalOpen(false)
                            setTransactionToEdit(undefined)}
          } 
          title="Criar Transação" 
          addTransaction={handleActionTransactionCreate} 
          transaction={transactionToEdit}
          />
        }
    </div>
  );
}
