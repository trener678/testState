import { useState } from "react";
import { services } from "./data/services";
import { Service } from "./types";
import "./index.css";

export default function App() {
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  const addService = (service: Service) => {
    setSelectedServices((prev) => [...prev, service]);
  };

  const totalPrice = selectedServices.reduce(
    (sum, service) => sum + service.price,
    0
  );

  return (
    <div className="container">
      <h1 className="title">Дополнительные услуги</h1>

      <ul className="serviceList">
        {services.map((service) => (
          <li key={service.id} className="serviceItem">
            <div>
              <div className="serviceTitle">{service.title}</div>
              <div className="servicePrice">{service.price} €</div>
            </div>

            <button className="addButton" onClick={() => addService(service)}>
              Добавить
            </button>
          </li>
        ))}
      </ul>

      <div className="summary">
        <h2>Итого</h2>

        {selectedServices.length === 0 && (
          <div className="empty">Услуги не выбраны</div>
        )}

        <ul className="summaryList">
          {selectedServices.map((service, index) => (
            <li key={index}>
              {service.title} — {service.price} €
            </li>
          ))}
        </ul>

        <div className="total">Сумма: {totalPrice} €</div>

        <button className="checkoutButton">Оформить заказ</button>
      </div>
    </div>
  );
}
