console.log("TrackYourCode background running");

browser.runtime.onMessage.addListener((activity) => {

    console.log("Received Activity");

    console.log(activity);

    /*
    fetch("http://localhost:8080/activity", {
        method: "POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(activity)
    });
    */

});