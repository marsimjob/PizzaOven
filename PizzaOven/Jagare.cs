using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Jagare : IPizza
    {
        public string Name { get; } = "Jägare";

        public string[] Ingredients { get; } = new string[] { "Tomatsås", "Mozarella", "Skinka", "Champinjoner" };
        public void Bake()
        {
            Console.WriteLine("A JÄGARE straight from the forest!");
        }
    }
}
