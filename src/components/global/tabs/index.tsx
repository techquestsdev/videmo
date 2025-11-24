import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = {
  triggers: string[];
  children: React.ReactNode;
  defaultValue: string;
}

export default function TabMenu({ triggers, children, defaultValue }: Props) {

  return (
    <Tabs
      defaultValue={defaultValue}
      className="w-fill"
    >
      <TabsList className="flex justify-start bg-transparent">
        {triggers.map((trigger) => (
          <TabsTrigger
            key={trigger}
            value={trigger}
            className="capitalize text-base data-[state=active]:bg-[#1d1d1d]"
          >
            {trigger}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
}