# Toxicity classification for offensive/bad words and slang

# Mild offensive words → small/moderate toxicity
MILD_TOXIC = [
    "dumb", "stupid", "idiot", "loser", "moron", "crap", "damn", "piss",
    "dang", "darn", "sucks", "lame", "weak", "trash", "garbage", "jerk",
    "fool", "dummy", "dimwit", "dork", "nerd", "geek", "weirdo", "freak",
    "silly", "pathetic", "useless", "worthless", "lousy", "crappy", "crummy",
    "sucky", "lamo", "noob", "scrub", "basic", "corny", "whack", "wack",
    "bootleg", "janky", "sus", "mid", "L", "ratio"
]

# Strong offensive words → high/moderate toxicity
STRONG_TOXIC = [
    "asshole", "bastard", "slut", "whore", "retard",
    "ass", "arse", "prick", "dick", "cock", "pussy", "twat",
    "douche", "douchebag", "jackass", "dipshit", "shithead",
    "motherfucker", "mofo", "sob", "son of a bitch", "bimbo",
    "hoe", "ho", "thot", "simp", "incel", "cuck", "beta",
    "karen", "boomer", "retarded", "spastic", "spaz", "gimp",
    "pissed", "pissing", "bloody", "bugger", "bollocks", "balls",
    "nuts", "screw", "screwed", "scumbag", "sleaze", "sleazeball"
]

# Extreme offensive words → always 100% toxicity
EXTREME_TOXIC = [
    "fuck", "fuk", "fkn", "f@ck", "fck", "fucker", "fucking", "fucked",
    "fking", "f***", "f**k", "phuck", "fuk", "fvck",
    "shit", "sh!t", "sht", "shite", "sh1t", "s**t", "shitty",
    "bitch", "biatch", "b!tch", "btch", "b***h", "bitchy", "bitches",
    "a$$hole", "a$$", "azz", "a**", "asshat",
    "cunt", "c**t", "cnt", "cvnt",
    "faggot", "fag", "f*g", "f@g", "faggy",
    "nigger", "nigga", "n***a", "n****r", "nig",
    "chink", "gook", "spic", "kike", "wetback",
    "rape", "rapist", "molest", "pedo", "pedophile",
    "goddamn", "goddam", "jesus christ", "christ",
    "cocksucker", "cumslut", "wanker", "tosser", "bellend"
]