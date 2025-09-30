"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { games } from "@/constants";
import { motion } from "framer-motion";
import { Gamepad2, Music2 } from "lucide-react";
import { useState } from "react";
import BreathingGame from "./breathing-game";
import OceanWaves from "./ocean-waves";
import ForestGame from "./forest-game";

interface AnxityGamesProps {
  onGamePlayed?: (gameName: string, description: string) => Promise<void>;
}

const AnxityGames = ({ onGamePlayed }: AnxityGamesProps) => {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [showGame, setShowGame] = useState(false);

  const handleGameStart = async (gameId: string) => {
    setSelectedGame(gameId);
    setShowGame(true);

    if (onGamePlayed) {
      try {
        await onGamePlayed(
          gameId,
          games.find((g) => g.id === gameId)?.description || ""
        );
      } catch (error) {
        console.error("Error logging game play:", error);
      }
    }
  };

  const renderGame = () => {
    switch (selectedGame) {
      case "breathing":
        return <BreathingGame />;
      case "garden":
        return <ForestGame />;
      case "forest":
        return <ForestGame />;
      case "waves":
        return <OceanWaves />;
      default:
        return null;
    }
  };

  return (
    <>
      <Card className="border-primary/10">
        <CardHeader>
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-primary" />
            خطوات عملية لتخفيف القلق
          </CardTitle>

          <CardDescription>
            استكشف الألعاب المصممة لمساعدتك في إدارة القلق وتحسين رفاهيتك.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {games.map((game, index) => {
              const isLast = index === games.length - 1; // هل اللعبة الأخيرة

              return (
                <motion.div
                  key={game.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={isLast ? "md:col-span-2" : ""} // آخر لعبة تاخد العرض كله
                >
                  <Card
                    className={`border-primary/10 hover:bg-primary/5 transition-colors cursor-pointer ${
                      selectedGame === game.id
                        ? "ring-2 bg-primary/5 ring-primary"
                        : ""
                    }`}
                    onClick={() => handleGameStart(game.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl ${game.bgColor} ${game.color}`}
                        >
                          <game.icon className="h-6 w-6" />
                        </div>

                        <div className="flex-1">
                          <h4 className="font-semibold">{game.title}</h4>

                          <p className="text-sm text-muted-foreground mt-1">
                            {game.description}
                          </p>

                          <div className="flex items-center gap-2 mt-3">
                            <Music2 className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {game.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showGame} onOpenChange={setShowGame}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {games.find((g) => g.id === selectedGame)?.title}
            </DialogTitle>
          </DialogHeader>
          {renderGame()}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AnxityGames;
