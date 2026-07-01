import { useState, useEffect } from "react"
import { Client } from "@stomp/stompjs"
import SockJS from "sockjs-client"

function Dashboard() {
    const [activities, setActivities] = useState([])

    useEffect(() => {
        // Fetch existing activities
        fetch("http://localhost:8080/activity", {
            headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
        })
        .then(res => res.json())
        .then(data => setActivities(data))

        // Connect to WebSocket
        const client = new Client({
            webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
            onConnect: () => {
                client.subscribe("/topic/activities", (message) => {
                    const newActivity = JSON.parse(message.body)
                    setActivities(prev => [newActivity, ...prev])
                })
            }
        })
        client.activate()

        return () => client.deactivate()
    }, [])

    return (
        <div>
            <h1>CodeTrack Dashboard</h1>
            <h2>Activities</h2>
            {activities.map(activity => (
                <div key={activity.id}>
                    <p>{activity.platform} — {activity.status}</p>
                </div>
            ))}
        </div>
    )
}

export default Dashboard