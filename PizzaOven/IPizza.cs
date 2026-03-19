using System;
using System.Collections.Generic;
using System.Text;

namespace PizzaOven
{
    public interface IPizza
    {
        string Name { get; }
        string[] Ingredients { get; }

        void Bake();
    }
}
