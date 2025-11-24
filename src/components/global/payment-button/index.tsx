import { Button } from "@/components/ui/button";
import Loader from "../loader";
import useSubscription from "@/hooks/use-subscription";

export default function PaymentButton() {
  const { onSubscribe, isProcessing } = useSubscription()

  return (
    <Button
      className="text-sm w-full bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all"
      onClick={onSubscribe}
    >
      <Loader color="#fff" state={isProcessing}>
        Upgrade
      </Loader>
    </Button>
  )
}
