import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export default function TodoInput() {
  return (
    <Card className="max-w-sm w-full flex-1">
      <CardHeader>
        <CardTitle className="text-center">
          Add something you've procastinated for too long
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" type="text" placeholder="Study for 1 hour" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Make a summary for chapter 7"
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="flex-1">Submit</Button>
      </CardFooter>
    </Card>
  );
}
