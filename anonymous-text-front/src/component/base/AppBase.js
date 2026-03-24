'use client';
import AppHeader from "@/component/base/AppHeader";
import AppFooter from "@/component/base/AddFooter";

const AppBase = (props) => {


    return (<main className={"flex self-center flex-col justify-center align-middle"}>
        <AppHeader/>
        <div className={" flex justify-center flex-row mx-auto"} style={{minHeight:'calc(100vh - 220px)'}}>
            <div className={"min-w-screen-lg"}>
            {props.children}
            </div>
        </div>
        <AppFooter/>
    </main>)
}
export default AppBase;