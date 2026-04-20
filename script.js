  const qoutes = [
{

   qoute: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde"
},
{
    qoute: "I'm selfish, impatient and a little insecure. I make mista'",
    author: "Marilyn Monroe"
},
{

    qoute: "So many books, so little time.",
    author: "Frank Zappa"
},
{
    qoute: "Two things are infinite: the universe and human stupid; and I'm not sure about the universe.",
    author: "Albert Einstein"
},
{
    qoute: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero"
},
{
   qoute:" Be who yoe are and say what you feel, because those wh",
   author: "Bernard M. Baruch"
},
]
function generate(){
    let radomindex = Math.floor(Math.random() * qoutes.length)

    document.getElementById("quote").innertext = qoutes(radomindex).qoute;
    document.getElementById("author").innertext = qoutes(radomindex).author;
}
