import { useState, useEffect } from "react";
import { Image, StyleSheet, View, Text, Pressable } from "react-native";
import { ActionButton } from "../components/FokusButton/ActionButton";
import { Timer } from "../components/FokusButton/Timer";
import { useRef } from "react";
import { FokusButton } from "../components/FokusButton";
import { IconPause, IconPlay } from "../components/Icons";


const pomodoro = [
  {
    id: 'focus',
    initialValue: 25 * 60,
    image: require("../assets/Imagens/Imagem foco.png"),
    display: 'Foco'
  },

  {
    id: 'short',
    initialValue: 5 * 60,
    image: require("../assets/Imagens/Imagem descanso curto.png"),
    display: 'Pausa Curta'
  },

  {
    id: 'long',
    initialValue: 15 * 60,
    image: require("../assets/Imagens/Imagem descanso longo.png"),
    display: 'Pausa Longa'
  }
]

export default function Index() {

  const [timerType, setTimerType] = useState(pomodoro[0]);
  const [timerRunning, setTimerRunning] = useState(false);
  const [seconds, setSeconds] = useState(pomodoro[0].initialValue);
  const timerRef = useRef(null);

  const clear = () => {
    if (timerRef.current!=null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setTimerRunning(false);
    }
  };

  const toggleTimerType = (newTimerType) => {
    setTimerType(newTimerType);
    setSeconds(newTimerType.initialValue);
    clear();
  };

  const toggleTimer = () => {
    if (timerRef.current) {
      clear();
      return;
    } 

    setTimerRunning(true);

    const id = setInterval(() => {
      setSeconds((oldState) => {
          if (oldState === 0) {
            clear();
            console.log("timer parado");
            return timerType.initialValue;
          }

        return oldState - 1;
      });

      console.log("timer rolando");
    }, 1000);
    timerRef.current = id;
  }

  return (

    <View
      style={styles.container}
    >
      <Image source={timerType.image} />

      <View style={styles.actions}>
        <View style={styles.context}>
          {pomodoro.map(p => (
            <ActionButton
              key={p.id}
              active={timerType.id === p.id}
              onPress={() => toggleTimerType(p)}
              display={p.display}
            />
          ))}
        </View>
        <Timer totalSeconds={seconds} />
        <FokusButton
          title = {timerRunning ? "Pausar" : "Começar"}
          icon = {timerRunning ? <IconPause /> : <IconPlay /> }
         onPress={toggleTimer} />
      </View>
      <View style={styles.footer} >
        <Text style={styles.footerText}>Projeto para estudo da ferramenta</Text>
        <Text style={styles.footerText}>Desenvolvido por Lilianne Maia</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#021123",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 40,
  },
  actions: {
    padding: 24,
    backgroundColor: "#14448080",
    width: "80%",
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#144480",
    gap: 32,
  },
  footer: {
    width: "80%",
  },

  footerText: {
    textAlign: "center",
    color: "#98A0A8",
    fontSize: 12.5,
  },

  context: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

});