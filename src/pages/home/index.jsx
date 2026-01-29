import NextSubject from "./subject";
import PendingTasks from "./pendingTask";
import TargetDocs from "./targetDocs";
import TargetCommunity from "./targetCommunity";

export default function Home() {
    return (
        <div className="pl-30 pr-15 pt-25 w-full h-full flex flex-col">
            <div className="flex flex-col items-start w-full mb-7">
                <h3 className="text-xl font-inter mb-2">Buenos dias jeferson, te has perdido de mucho</h3>
                <p className="text-md text-[#ffffff60] font-satoshi-mono text-center">Aqui te dejamos lo mas relevante ahora mismo</p>
            </div>

            <div className="flex w-full gap-6 justify-between">
                <div className="flex flex-col fit w-2/3 overflow-y-auto">
                    <NextSubject />
                    <PendingTasks />
                </div>
                <div className="sticky top-20 h-fit flex flex-col w-[30%] gap-6">
                    <TargetDocs />
                    <TargetCommunity />
                </div>
            </div>
        </div>
    );
}