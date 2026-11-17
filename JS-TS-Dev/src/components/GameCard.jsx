
function GameCard({ game }) {
    return (
        <div className="bg-[#1b2838] rounded-lg p-5 hover:bg-[#2a475e] transition duration-300 cursor-pointer">

            <div className="h-36 bg-gradient-to-br from-[#2a475e] to-[#171a21] rounded mb-4 flex items-center justify-center">
                <span className="text-4xl">🎮</span>
            </div>

            <h3 className="font-bold text-lg mb-2">
                {game.name}
            </h3>

            <p className="text-gray-400 text-sm mb-3">
                {game.genre}
            </p>

            <p className="text-[#a4d007] font-semibold">
                {game.price}
            </p>

        </div>
    );
}

export default GameCard;
