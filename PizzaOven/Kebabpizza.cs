using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public class Kebabpizza : IPizza
    {
        public string Name { get; } = "Kebabpizza";

        public string[] Ingredients { get; } = new string[] { "Tomatsås", "Mozarella", "Kebabkött", "Lök", "Kebabsås" };
        public void Bake()
        {
            Console.WriteLine("A KEBABPIZZA the Swedish classic!");
        }
    }
}
