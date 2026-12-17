var MyCircularDeque = function(k) {
    this.capacity = k;
    this.queue = new Array(k);
    this.front = 0;
    this.rear = -1;
    this.size = 0;
};

MyCircularDeque.prototype.insertFront = function(value) {
    if (this.isFull()) return false;

    this.front = (this.front - 1 + this.capacity) % this.capacity;

    if (this.size === 0) {
        this.rear = this.front;
    }

    this.queue[this.front] = value;
    this.size++;

    return true;
};

MyCircularDeque.prototype.insertLast = function(value) {
    if (this.isFull()) return false;

    this.rear = (this.rear + 1) % this.capacity;
    this.queue[this.rear] = value;
    this.size++;

    return true;
};

MyCircularDeque.prototype.deleteFront = function() {
    if (this.isEmpty()) return false;

    this.front = (this.front + 1) % this.capacity;
    this.size--;

    if (this.size === 0) {
        this.rear = -1;
        this.front = 0;
    }

    return true;
};

MyCircularDeque.prototype.deleteLast = function() {
    if (this.isEmpty()) return false;

    this.rear = (this.rear - 1 + this.capacity) % this.capacity;
    this.size--;

    if (this.size === 0) {
        this.rear = -1;
        this.front = 0;
    }

    return true;
};

MyCircularDeque.prototype.getFront = function() {
    if (this.isEmpty()) return -1;

    return this.queue[this.front];
};

MyCircularDeque.prototype.getRear = function() {
    if (this.isEmpty()) return -1;

    return this.queue[this.rear];
};

MyCircularDeque.prototype.isEmpty = function() {
    return this.size === 0;
};

MyCircularDeque.prototype.isFull = function() {
    return this.size === this.capacity;
};

