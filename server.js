const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Frontend ကနေ Data လှမ်းယူလို့ရအောင် ခွင့်ပြုပေးခြင်း
app.use(cors());

// Customer တွေရဲ့ Data အချက်အလက်များ (Database အစားထိုး)
const usersDB = {
    "FREE5": {
        dataUsage: 786.47,
        dataLimit: 1000,
        expiryDate: "2026-04-24",
        outlineKey: "ss://Y2hhY2hhMjAtaWV0Zi1wb2x5MTMwN...#Singapore-VIP-01",
        vlessKey: "vless://12345678-1234-1234-1234...#Singapore-VIP-01",
        username: "PREMIUM-VIP"
    },
    "USER2": {
        dataUsage: 120.50,
        dataLimit: 500,
        expiryDate: "2026-05-10",
        outlineKey: "ss://Y2hhY2hhMjAtaWV0Zi...#Singapore-VIP-02",
        vlessKey: "vless://87654321-4321...#Singapore-VIP-02",
        username: "GOLD-MEMBER"
    }
};

// Frontend ကနေ Username နဲ့ လှမ်းရှာရင် Data ပြန်ပို့ပေးမယ့် API
app.get('/api/user/:username', (req, res) => {
    const username = req.params.username;
    const user = usersDB[username];
    
    if (user) {
        res.json(user); // Data ရှိရင် အောင်မြင်ကြောင်း ပြန်ပို့မယ်
    } else {
        res.status(404).json({ error: "User not found" }); // မရှိရင် Error ပြမယ်
    }
});

// Server စတင်ခြင်း
app.listen(port, () => {
    console.log(`VPN Backend API is running on http://localhost:${port}`);
});