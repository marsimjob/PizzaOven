using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Margherita : IPizza
    {
        public string Name { get; } = "Margherita";

        public string[] Ingredients { get; } = new string[] { "Tomatsås", "Mozarella", "Basilika" };
        public void Bake()
        {
            Console.WriteLine("A MARGHERITA for senior or seniorita!");
        }
    }
}
