using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Quattro : IPizza
    {
        public string Name { get; } = "Quattro Stagioni";

        public string[] Ingredients { get; } = new string[] { "Tomatsås", "Mozarella", "Skinka", "Kronärtskocka", "Champinjoner", "Oliver" };
        public void Bake()
        {
            Console.WriteLine("A QUATTRO STAGIONI four seasons of flavor!");
        }
    }
}
