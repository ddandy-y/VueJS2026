class XmlDataProvider {
    request(): string {
        return "file.xml";
  }
}

interface DataProvider {
  request(): string;
}

class XmlToPdfAdapter implements DataProvider {
  private adaptee: XmlDataProvider;

  constructor(adaptee: XmlDataProvider) {
    this.adaptee = adaptee;
  }

  request(): string {
    return this.adaptee.request().replace("xml", "pdf");
  }
}


interface Strategy {
  doAlgorithm(data: string[]): string[];
}

class SortingStrategy implements Strategy {
  doAlgorithm(data: string[]): string[] {
    return [...data].sort();
  }
}

class ReversingStrategy implements Strategy {
  doAlgorithm(data: string[]): string[] {
    return [...data].reverse();
  }
}

class Context {
  constructor(private strategy: Strategy) {}

  setStrategy(strategy: Strategy): void {
    this.strategy = strategy;
  }

  executeStrategy(data: string[]): string[] {
    return this.strategy.doAlgorithm(data);
  }
}


interface Observer {
  update(subject: Subject): void;
}

class Subject {
  private observers: Observer[] = [];
  private _state: number = 0;

  get state(): number {
    return this._state;
  }

  set state(value: number) {
    this._state = value;
    this.notify();
  }

  attach(observer: Observer): void {
    this.observers.push(observer);
  }

  detach(observer: Observer): void {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  private notify(): void {
    for (const observer of this.observers) {
      observer.update(this);
    }
  }

  someBusinessLogic(): void {
    this.state = 1;
  }
}

class ObserverA implements Observer {
  update(subject: Subject): void {
    if (subject.state === 1) {
      console.log("ObserverA: Event 1 triggered");
    }
  }
}

class ObserverB implements Observer {
  update(subject: Subject): void {
    if (subject.state === 1) {
      console.log("ObserverB: Event 1 triggered");
    }
  }
}
