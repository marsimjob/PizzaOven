using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Pepperoni : IPizza
    {
        public string Name { get; } = "Pepperoni";

        public string[] Ingredients { get; } = new string[] { "Tomatsås", "Mozarella", "Pepperoni" };
        public void Bake()
        {
            Console.WriteLine("A PEPPERONI hot and spicy!");
        }
    }
}
