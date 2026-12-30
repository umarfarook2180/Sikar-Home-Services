// =============================================
// Sikar Home Services — contact config + technician data
// Numbers badalne hon to yahan aur index.html ke tel:/wa.me links dono update karein
// =============================================

const CONTACT = {
    whatsapp: "917023245600",       // main: service + medical
    call1: "917023245600",
    call2: "919828766076",
    supportWhatsapp: "919521873011" // owner — sirf WhatsApp support, call nahi
};

const providers = {
    "ac-repair": {
        title: "AC Technician",
        icon: "fa-snowflake",
        list: [{
            name: "Farman", experience: "8 saal ka anubhav",
            tags: ["LG Trained", "All Brands", "Same Day"],
            speciality: "AC gas refilling, servicing, repair"
        }]
    },
    "electrician": {
        title: "Electrician",
        icon: "fa-bolt",
        list: [{
            name: "Imran", experience: "5 saal ka anubhav",
            tags: ["Wiring", "Fitting", "Emergency"],
            speciality: "Electrical wiring, fitting, repair"
        }]
    },
    "plumber": {
        title: "Plumber",
        icon: "fa-wrench",
        list: [{
            name: "Sikar Home Services Team", experience: "Experienced team",
            tags: ["Pipe", "Fitting", "Leakage"],
            speciality: "Pipe repair, fitting, water leakage"
        }]
    },
    "refrigerator": {
        title: "Refrigerator Repair",
        icon: "fa-temperature-low",
        list: [{
            name: "Sikar Home Services Team", experience: "Experienced team",
            tags: ["All Brands", "Cooling", "Compressor"],
            speciality: "Fridge cooling, compressor, gas refill"
        }]
    },
    "geyser": {
        title: "Geyser Repair",
        icon: "fa-fire-flame-curved",
        list: [{
            name: "Sonu", experience: "4 saal ka anubhav",
            tags: ["All Brands", "Gas", "Electric"],
            speciality: "Geyser repair, servicing, installation"
        }]
    },
    "washing-machine": {
        title: "Washing Machine Repair",
        icon: "fa-soap",
        list: [{
            name: "Tanuj Sharma", experience: "5 saal ka anubhav",
            tags: ["Front Load", "Top Load", "All Brands"],
            speciality: "Washing machine repair, servicing"
        }]
    },
    "ro-repair": {
        title: "RO Repair",
        icon: "fa-droplet",
        list: [{
            name: "Ganesh Naruka", experience: "4 saal ka anubhav",
            tags: ["All Brands", "Filter", "Installation"],
            speciality: "RO repair, filter change, installation"
        }]
    }
};
