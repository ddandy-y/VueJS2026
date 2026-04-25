"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class XmlDataProvider {
    request() {
        return "file.xml";
    }
}
class XmlToPdfAdapter {
    adaptee;
    constructor(adaptee) {
        this.adaptee = adaptee;
    }
    request() {
        return this.adaptee.request().replace("xml", "pdf");
    }
}
class SortingStrategy {
    doAlgorithm(data) {
        return [...data].sort();
    }
}
class ReversingStrategy {
    doAlgorithm(data) {
        return [...data].reverse();
    }
}
class Context {
    strategy;
    constructor(strategy) {
        this.strategy = strategy;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    executeStrategy(data) {
        return this.strategy.doAlgorithm(data);
    }
}
class Subject {
    observers = [];
    _state = 0;
    get state() {
        return this._state;
    }
    set state(value) {
        this._state = value;
        this.notify();
    }
    attach(observer) {
        this.observers.push(observer);
    }
    detach(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }
    notify() {
        for (const observer of this.observers) {
            observer.update(this);
        }
    }
    someBusinessLogic() {
        this.state = 1;
    }
}
class ObserverA {
    update(subject) {
        if (subject.state === 1) {
            console.log("ObserverA: Event 1 triggered");
        }
    }
}
class ObserverB {
    update(subject) {
        if (subject.state === 1) {
            console.log("ObserverB: Event 1 triggered");
        }
    }
}
//# sourceMappingURL=patterns.js.map