using PizzaOven;

Oven myOven = Oven.GetInstance();

string[] pizzaTypes = { "Margherita", "Pepperoni", "Hawaii", "Jägare", "Vegopizza", "Kebabpizza", "Quattro Stagioni" };

foreach (string type in pizzaTypes)
{
    IPizza pizza = myOven.CreatePizza(type);
    Console.WriteLine($"--- {pizza.Name} ---");
    Console.WriteLine($"Ingredienser: {string.Join(", ", pizza.Ingredients)}");
    pizza.Bake();
    Console.WriteLine();
}