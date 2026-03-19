using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Oven
    {
        private Oven() { }

        private static Oven _instance;

        public static Oven GetInstance()
        {
            if (_instance == null)
                _instance = new Oven(); 
            return _instance;
        }
        public IPizza CreatePizza(string type)
        {
           return type switch
           {
               "Margherita" => new Margherita(),
               "Pepperoni" => new Pepperoni(),
               "Hawaii" => new Hawaii(),
               "Jägare" => new Jagare(),
               "Vegopizza" => new Vegopizza(),
               "Kebabpizza" => new Kebabpizza(),
               "Quattro Stagioni" => new Quattro(),
               _ => throw new ArgumentException($"Unknown pizza type: {type}")
           };
        }
    }
}
