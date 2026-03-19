using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Hawaii : IPizza
    {
        public string Name { get; } = "Hawaii";

        public string[] Ingredients { get; } = new string[] { "Tomatsås", "Mozarella", "Skinka", "Ananas" };
        public void Bake()
        {
            Console.WriteLine("A HAWAII with a tropical twist!");
        }
    }
}
