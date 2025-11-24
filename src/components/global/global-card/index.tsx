import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

type Props = {
  title: string
  description: string
  children?: React.ReactNode
  footer?: React.ReactNode
}

export default function GlobalCard({
  title,
  description,
  children,
  footer
}: Props
) {
  return (
    <Card className="bg-gradient-to-br from-[#7320DD]/5 to-[#9D5CFF]/5 border-[#7320DD]/30 backdrop-blur-sm mt-4 hover:shadow-lg hover:shadow-[#7320DD]/10 transition-all duration-300">
      <CardHeader className="p-4">
        <CardTitle className="text-md text-foreground font-semibold">
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <div className="pt-2">
        {children && <div className="p-4">{children}</div>}
        {footer && <CardFooter className="p-4 pt-0">{footer}</CardFooter>}
      </div>
    </Card>
  )
}