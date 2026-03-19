using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Vegopizza : IPizza
    {
        public string Name { get; } = "Vegopizza";

        public string[] Ingredients { get; } = new string[] { "Tomatsås", "Mozarella", "Paprika", "Lök", "Oliver", "Champinjoner" };
        public void Bake()
        {
            Console.WriteLine("A VEGOPIZZA fresh from the garden!");
        }
    }
}
