'use strict';

/*!
 * jsep 1.6.0, @jsep-plugin/regex 1.1.0, and @jsep-plugin/assignment 1.4.0
 * rewritten as ES5 for Salesforce B2C Commerce Rhino.
 * Copyright (c) 2013 Stephen Oney. MIT licensed. See LICENSE.
 * https://ericsmekens.github.io/jsep/
 *
 * Loaded only when a filter or script expression needs the safe evaluator.
 */

/**
 * Parser helper.
 * @param {*} items - argument
 * @returns {*} result
 */
function createSet(items) {
    var set = {};
    var i;
    for (i = 0; i < items.length; i += 1) {
        set[items[i]] = true;
    }
    /**
     * Parser helper.
     * @param {*} item - argument
     * @returns {*} result
     */
    set.has = function (item) {
        return Object.prototype.hasOwnProperty.call(set, item);
    };
    /**
     * Parser helper.
     * @param {*} item - argument
     * @returns {*} result
     */
    set.add = function (item) {
        set[item] = true;
        return set;
    };
    /**
     * Parser helper.
     * @param {*} item - argument
     * @returns {void}
     */
    set.delete = function (item) {
        delete set[item];
    };
    return set;
}

/**
 * Parser helper.
 * @returns {void}
 */
function Hooks() {}

/**
 * Parser helper.
 * @param {*} name - argument
 * @param {*} callback - argument
 * @param {*} first - argument
 * @returns {void}
 */
Hooks.prototype.add = function (name, callback, first) {
    var hookMap;
    var hookNames;
    var hookIndex;
    var hookName;
    if (typeof arguments[0] !== 'string') {
        hookMap = arguments[0];
        hookNames = Object.keys(hookMap);
        for (hookIndex = 0; hookIndex < hookNames.length; hookIndex += 1) {
            hookName = hookNames[hookIndex];
            this.add(hookName, hookMap[hookName], arguments[1]);
        }
    } else {
        (Array.isArray(name) ? name : [name]).forEach(function (entryName) {
            this[entryName] = this[entryName] || [];

            if (callback) {
                this[entryName][first ? 'unshift' : 'push'](callback);
            }
        }, this);
    }
};

/**
 * Parser helper.
 * @param {*} name - argument
 * @param {*} env - argument
 * @returns {void}
 */
Hooks.prototype.run = function (name, env) {
    this[name] = this[name] || [];
    this[name].forEach(function (callback) {
        callback.call(env && env.context ? env.context : env, env);
    });
};

/**
 * Parser helper.
 * @param {*} jsep - argument
 * @returns {void}
 */
function Plugins(jsep) {
    this.jsep = jsep;
    this.registered = {};
}

/**
 * Parser helper.
 * @returns {void}
 */
Plugins.prototype.register = function () {
    var plugins = arguments;
    var pluginIndex;
    for (pluginIndex = 0; pluginIndex < plugins.length; pluginIndex += 1) {
        var plugin = plugins[pluginIndex];
        if (typeof plugin !== 'object' || !plugin.name || !plugin.init) {
            throw new Error('Invalid JSEP plugin format');
        }
        if (this.registered[plugin.name]) {
            // already registered. Ignore.
            return;
        }
        plugin.init(this.jsep);
        this.registered[plugin.name] = plugin;
    }
};

//     JavaScript Expression Parser (JSEP) 1.6.0
//     JSEP may be freely distributed under the MIT License
//     https://ericsmekens.github.io/jsep/

/**
 * Parser helper.
 * @param {*} expr - argument
 * @returns {void}
 */
function Jsep(expr) {
    // 'index' stores the character number we are currently at
    // All of the gobbles below will modify 'index' as we move along
    this.expr = expr;
    this.index = 0;
}

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.getVersion = function () {
    // To be filled in by the template
    return '1.6.0';
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.toString = function () {
    return 'JavaScript Expression Parser (JSEP) v' + Jsep.version;
};

/**
 * Parser helper.
 * @param {*} opName - argument
 * @returns {*} result
 */
Jsep.addUnaryOp = function (opName) {
    Jsep.max_unop_len = Math.max(opName.length, Jsep.max_unop_len);
    Jsep.unary_ops[opName] = 1;
    return Jsep;
};

/**
 * Parser helper.
 * @param {*} opName - argument
 * @param {*} precedence - argument
 * @param {*} isRightAssociative - argument
 * @returns {*} result
 */
Jsep.addBinaryOp = function (opName, precedence, isRightAssociative) {
    Jsep.max_binop_len = Math.max(opName.length, Jsep.max_binop_len);
    Jsep.binary_ops[opName] = precedence;
    if (isRightAssociative) {
        Jsep.right_associative.add(opName);
    } else {
        Jsep.right_associative.delete(opName);
    }
    return Jsep;
};

/**
 * Parser helper.
 * @param {*} char - argument
 * @returns {*} result
 */
Jsep.addIdentifierChar = function (char) {
    Jsep.additional_identifier_chars.add(char);
    return Jsep;
};

/**
 * Parser helper.
 * @param {*} literalName - argument
 * @param {*} literalValue - argument
 * @returns {*} result
 */
Jsep.addLiteral = function (literalName, literalValue) {
    Jsep.literals[literalName] = literalValue;
    return Jsep;
};

/**
 * Parser helper.
 * @param {*} opName - argument
 * @returns {*} result
 */
Jsep.removeUnaryOp = function (opName) {
    delete Jsep.unary_ops[opName];
    if (opName.length === Jsep.max_unop_len) {
        Jsep.max_unop_len = Jsep.getMaxKeyLen(Jsep.unary_ops);
    }
    return Jsep;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.removeAllUnaryOps = function () {
    Jsep.unary_ops = {};
    Jsep.max_unop_len = 0;

    return Jsep;
};

/**
 * Parser helper.
 * @param {*} char - argument
 * @returns {*} result
 */
Jsep.removeIdentifierChar = function (char) {
    Jsep.additional_identifier_chars.delete(char);
    return Jsep;
};

/**
 * Parser helper.
 * @param {*} opName - argument
 * @returns {*} result
 */
Jsep.removeBinaryOp = function (opName) {
    delete Jsep.binary_ops[opName];

    if (opName.length === Jsep.max_binop_len) {
        Jsep.max_binop_len = Jsep.getMaxKeyLen(Jsep.binary_ops);
    }
    Jsep.right_associative.delete(opName);

    return Jsep;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.removeAllBinaryOps = function () {
    Jsep.binary_ops = {};
    Jsep.max_binop_len = 0;

    return Jsep;
};

/**
 * Parser helper.
 * @param {*} literalName - argument
 * @returns {*} result
 */
Jsep.removeLiteral = function (literalName) {
    delete Jsep.literals[literalName];
    return Jsep;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.removeAllLiterals = function () {
    Jsep.literals = {};

    return Jsep;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.getChar = function () {
    return this.expr.charAt(this.index);
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.getCode = function () {
    return this.expr.charCodeAt(this.index);
};

/**
 * Parser helper.
 * @param {*} expr - argument
 * @returns {*} result
 */
Jsep.parse = function (expr) {
    return (new Jsep(expr)).parse();
};

/**
 * Parser helper.
 * @param {*} obj - argument
 * @returns {*} result
 */
Jsep.getMaxKeyLen = function (obj) {
    var keys = Object.keys(obj);
    var max = 0;
    var i;
    for (i = 0; i < keys.length; i += 1) {
        if (keys[i].length > max) max = keys[i].length;
    }
    return max;
};

/**
 * Parser helper.
 * @param {*} ch - argument
 * @returns {*} result
 */
Jsep.isDecimalDigit = function (ch) {
    return (ch >= 48 && ch <= 57); // 0...9
};

/**
 * Parser helper.
 * @param {*} opVal - argument
 * @returns {*} result
 */
Jsep.binaryPrecedence = function (opVal) {
    return Jsep.binary_ops[opVal] || 0;
};

/**
 * Parser helper.
 * @param {*} ch - argument
 * @returns {*} result
 */
Jsep.isIdentifierStart = function (ch) {
    return (ch >= 65 && ch <= 90) // A...Z
            || (ch >= 97 && ch <= 122) // a...z
            || (ch >= 128 && !Jsep.binary_ops[String.fromCharCode(ch)]) // any non-ASCII that is not an operator
            || (Jsep.additional_identifier_chars.has(String.fromCharCode(ch))); // additional characters
};

/**
 * Parser helper.
 * @param {*} ch - argument
 * @returns {*} result
 */
Jsep.isIdentifierPart = function (ch) {
    return Jsep.isIdentifierStart(ch) || Jsep.isDecimalDigit(ch);
};

/**
 * Parser helper.
 * @param {*} message - argument
 * @returns {void}
 */
Jsep.prototype.throwError = function (message) {
    var error = new Error(message + ' at character ' + this.index);
    error.index = this.index;
    error.description = message;
    throw error;
};

/**
 * Parser helper.
 * @param {*} name - argument
 * @param {*} node - argument
 * @returns {*} result
 */
Jsep.prototype.runHook = function (name, node) {
    if (Jsep.hooks[name]) {
        var env = { context: this, node: node };
        Jsep.hooks.run(name, env);
        return env.node;
    }
    return node;
};

/**
 * Parser helper.
 * @param {*} name - argument
 * @returns {*} result
 */
Jsep.prototype.searchHook = function (name) {
    if (Jsep.hooks[name]) {
        var env = { context: this };
        var hookIndex;
        var hookList = Jsep.hooks[name];
        for (hookIndex = 0; hookIndex < hookList.length; hookIndex += 1) {
            hookList[hookIndex].call(env.context, env);
            if (env.node) break;
        }
        return env.node;
    }
    return undefined;
};

/**
 * Parser helper.
 * @returns {void}
 */
Jsep.prototype.gobbleSpaces = function () {
    var ch = this.getCode();
    // Whitespace
    while (ch === Jsep.SPACE_CODE
        || ch === Jsep.TAB_CODE
        || ch === Jsep.LF_CODE
        || ch === Jsep.CR_CODE) {
        ch = this.expr.charCodeAt(++this.index);
    }
    this.runHook('gobble-spaces');
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.parse = function () {
    this.runHook('before-all');
    var nodes = this.gobbleExpressions();

    // If there's only one expression just try returning the expression
    var node = nodes.length === 1
        ? nodes[0]
        : {
            type: Jsep.COMPOUND,
            body: nodes
        };
    return this.runHook('after-all', node);
};

/**
 * Parser helper.
 * @param {*} untilICode - argument
 * @returns {*} result
 */
Jsep.prototype.gobbleExpressions = function (untilICode) {
    var nodes = []; var chI; var
        node;

    while (this.index < this.expr.length) {
        chI = this.getCode();

        // Expressions can be separated by semicolons, commas, or just inferred without any
        // separators
        if (chI === Jsep.SEMCOL_CODE || chI === Jsep.COMMA_CODE) {
            this.index++; // ignore separators
        } else {
            // Try to gobble each expression individually
            node = this.gobbleExpression();
            if (node) {
                nodes.push(node);
                // If we weren't able to find a binary expression and are out of room, then
                // the expression passed in probably has too much
            } else if (this.index < this.expr.length) {
                if (chI === untilICode) {
                    break;
                }
                this.throwError('Unexpected "' + this.getChar() + '"');
            }
        }
    }

    return nodes;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleExpression = function () {
    var node = this.searchHook('gobble-expression') || this.gobbleBinaryExpression();
    this.gobbleSpaces();

    return this.runHook('after-expression', node);
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleBinaryOp = function () {
    this.gobbleSpaces();
    var toCheck = this.expr.substr(this.index, Jsep.max_binop_len);
    var tcLen = toCheck.length;

    while (tcLen > 0) {
        // Don't accept a binary op when it is an identifier.
        // Binary ops that start with a identifier-valid character must be followed
        // by a non identifier-part valid character
        if (Object.prototype.hasOwnProperty.call(Jsep.binary_ops, toCheck) && (
            !Jsep.isIdentifierStart(this.getCode())
                || (this.index + toCheck.length < this.expr.length && !Jsep.isIdentifierPart(this.expr.charCodeAt(this.index + toCheck.length)))
        )) {
            this.index += tcLen;
            return toCheck;
        }
        toCheck = toCheck.substr(0, --tcLen);
    }
    return false;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleBinaryExpression = function () {
    var node; var biop; var prec; var stack; var biopInfo; var left; var right; var i; var
        curBiop;

    // First, try to get the leftmost thing
    // Then, check to see if there's a binary operator operating on that leftmost thing
    // Don't gobbleBinaryOp without a left-hand-side
    left = this.gobbleToken();
    if (!left) {
        return left;
    }
    biop = this.gobbleBinaryOp();

    // If there wasn't a binary operator, just return the leftmost node
    if (!biop) {
        return left;
    }

    // Otherwise, we need to start a stack to properly place the binary operations in their
    // precedence structure
    biopInfo = { value: biop, prec: Jsep.binaryPrecedence(biop), right_a: Jsep.right_associative.has(biop) };

    right = this.gobbleToken();

    if (!right) {
        this.throwError('Expected expression after ' + biop);
    }

    stack = [left, biopInfo, right];

    // Properly deal with precedence using recursive descent.
    /**
     * Parser helper.
     * @param {*} prev - argument
     * @returns {*} result
     */
    function comparePrev(prev) {
        return biopInfo.right_a && prev.right_a
            ? prec > prev.prec
            : prec <= prev.prec;
    }
    biop = this.gobbleBinaryOp();
    while (biop) {
        prec = Jsep.binaryPrecedence(biop);

        if (prec === 0) {
            this.index -= biop.length;
            break;
        }

        biopInfo = { value: biop, prec: prec, right_a: Jsep.right_associative.has(biop) };

        curBiop = biop;
        while ((stack.length > 2) && comparePrev(stack[stack.length - 2])) {
            right = stack.pop();
            biop = stack.pop().value;
            left = stack.pop();
            node = {
                type: Jsep.BINARY_EXP,
                operator: biop,
                left: left,
                right: right
            };
            stack.push(node);
        }

        node = this.gobbleToken();

        if (!node) {
            this.throwError('Expected expression after ' + curBiop);
        }

        stack.push(biopInfo, node);
        biop = this.gobbleBinaryOp();
    }

    i = stack.length - 1;
    node = stack[i];

    while (i > 1) {
        node = {
            type: Jsep.BINARY_EXP,
            operator: stack[i - 1].value,
            left: stack[i - 2],
            right: node
        };
        i -= 2;
    }

    return node;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleToken = function () {
    var ch; var toCheck; var tcLen; var
        node;

    this.gobbleSpaces();
    node = this.searchHook('gobble-token');
    if (node) {
        return this.runHook('after-token', node);
    }

    ch = this.getCode();

    if (Jsep.isDecimalDigit(ch) || ch === Jsep.PERIOD_CODE) {
        // Char code 46 is a dot '.' which can start off a numeric literal
        return this.gobbleNumericLiteral();
    }

    if (ch === Jsep.SQUOTE_CODE || ch === Jsep.DQUOTE_CODE) {
        // Single or double quotes
        node = this.gobbleStringLiteral();
    } else if (ch === Jsep.OBRACK_CODE) {
        node = this.gobbleArray();
    } else {
        toCheck = this.expr.substr(this.index, Jsep.max_unop_len);
        tcLen = toCheck.length;

        while (tcLen > 0) {
            // Don't accept an unary op when it is an identifier.
            // Unary ops that start with a identifier-valid character must be followed
            // by a non identifier-part valid character
            if (Object.prototype.hasOwnProperty.call(Jsep.unary_ops, toCheck) && (
                !Jsep.isIdentifierStart(this.getCode())
                    || (this.index + toCheck.length < this.expr.length && !Jsep.isIdentifierPart(this.expr.charCodeAt(this.index + toCheck.length)))
            )) {
                this.index += tcLen;
                var argument = this.gobbleToken();
                if (!argument) {
                    this.throwError('missing unaryOp argument');
                }
                return this.runHook('after-token', {
                    type: Jsep.UNARY_EXP,
                    operator: toCheck,
                    argument: argument,
                    prefix: true
                });
            }

            toCheck = toCheck.substr(0, --tcLen);
        }

        if (Jsep.isIdentifierStart(ch)) {
            node = this.gobbleIdentifier();
            if (Object.prototype.hasOwnProperty.call(Jsep.literals, node.name)) {
                node = {
                    type: Jsep.LITERAL,
                    value: Jsep.literals[node.name],
                    raw: node.name
                };
            } else if (node.name === Jsep.this_str) {
                node = { type: Jsep.THIS_EXP };
            }
        } else if (ch === Jsep.OPAREN_CODE) { // open parenthesis
            node = this.gobbleGroup();
        }
    }

    if (!node) {
        return this.runHook('after-token', false);
    }

    node = this.gobbleTokenProperty(node);
    return this.runHook('after-token', node);
};

/**
 * Parser helper.
 * @param {*} node - argument
 * @returns {*} result
 */
Jsep.prototype.gobbleTokenProperty = function (node) {
    var current = node;
    this.gobbleSpaces();

    var ch = this.getCode();
    while (ch === Jsep.PERIOD_CODE || ch === Jsep.OBRACK_CODE || ch === Jsep.OPAREN_CODE || ch === Jsep.QUMARK_CODE) {
        var optional;
        if (ch === Jsep.QUMARK_CODE) {
            if (this.expr.charCodeAt(this.index + 1) !== Jsep.PERIOD_CODE) {
                break;
            }
            optional = true;
            this.index += 2;
            this.gobbleSpaces();
            ch = this.getCode();
        }
        this.index++;

        if (ch === Jsep.OBRACK_CODE) {
            current = {
                type: Jsep.MEMBER_EXP,
                computed: true,
                object: current,
                property: this.gobbleExpression()
            };
            if (!current.property) {
                this.throwError('Unexpected "' + this.getChar() + '"');
            }
            this.gobbleSpaces();
            ch = this.getCode();
            if (ch !== Jsep.CBRACK_CODE) {
                this.throwError('Unclosed [');
            }
            this.index++;
        } else if (ch === Jsep.OPAREN_CODE) {
            // A function call is being made; gobble all the arguments
            current = {
                type: Jsep.CALL_EXP,
                arguments: this.gobbleArguments(Jsep.CPAREN_CODE),
                callee: current
            };
        } else if (ch === Jsep.PERIOD_CODE || optional) {
            if (optional) {
                this.index--;
            }
            this.gobbleSpaces();
            current = {
                type: Jsep.MEMBER_EXP,
                computed: false,
                object: current,
                property: this.gobbleIdentifier()
            };
        }

        if (optional) {
            current.optional = true;
        } // else leave undefined for compatibility with esprima

        this.gobbleSpaces();
        ch = this.getCode();
    }

    return current;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleNumericLiteral = function () {
    var number = ''; var ch; var
        chCode;

    while (Jsep.isDecimalDigit(this.getCode())) {
        number += this.expr.charAt(this.index++);
    }

    if (this.getCode() === Jsep.PERIOD_CODE) { // can start with a decimal marker
        number += this.expr.charAt(this.index++);

        while (Jsep.isDecimalDigit(this.getCode())) {
            number += this.expr.charAt(this.index++);
        }
    }

    ch = this.getChar();

    if (ch === 'e' || ch === 'E') { // exponent marker
        number += this.expr.charAt(this.index++);
        ch = this.getChar();

        if (ch === '+' || ch === '-') { // exponent sign
            number += this.expr.charAt(this.index++);
        }

        while (Jsep.isDecimalDigit(this.getCode())) { // exponent itself
            number += this.expr.charAt(this.index++);
        }

        if (!Jsep.isDecimalDigit(this.expr.charCodeAt(this.index - 1))) {
            this.throwError('Expected exponent (' + number + this.getChar() + ')');
        }
    }

    chCode = this.getCode();

    // Check to make sure this isn't a variable name that start with a number (123abc)
    if (Jsep.isIdentifierStart(chCode)) {
        this.throwError('Variable names cannot start with a number ('
                + number + this.getChar() + ')');
    } else if (chCode === Jsep.PERIOD_CODE || (number.length === 1 && number.charCodeAt(0) === Jsep.PERIOD_CODE)) {
        this.throwError('Unexpected period');
    }

    return {
        type: Jsep.LITERAL,
        value: parseFloat(number),
        raw: number
    };
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleStringLiteral = function () {
    var str = '';
    var startIndex = this.index;
    var quote = this.expr.charAt(this.index++);
    var closed = false;

    while (this.index < this.expr.length) {
        var ch = this.expr.charAt(this.index++);

        if (ch === quote) {
            closed = true;
            break;
        } else if (ch === '\\') {
            // Check for all of the common escape codes
            ch = this.expr.charAt(this.index++);

            switch (ch) {
                case 'n': str += '\n'; break;
                case 'r': str += '\r'; break;
                case 't': str += '\t'; break;
                case 'b': str += '\b'; break;
                case 'f': str += '\f'; break;
                case 'v': str += '\x0B'; break;
                default: str += ch;
            }
        } else {
            str += ch;
        }
    }

    if (!closed) {
        this.throwError('Unclosed quote after "' + str + '"');
    }

    return {
        type: Jsep.LITERAL,
        value: str,
        raw: this.expr.substring(startIndex, this.index)
    };
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleIdentifier = function () {
    var ch = this.getCode(); var
        start = this.index;

    if (Jsep.isIdentifierStart(ch)) {
        this.index++;
    } else {
        this.throwError('Unexpected ' + this.getChar());
    }

    while (this.index < this.expr.length) {
        ch = this.getCode();

        if (Jsep.isIdentifierPart(ch)) {
            this.index++;
        } else {
            break;
        }
    }
    return {
        type: Jsep.IDENTIFIER,
        name: this.expr.slice(start, this.index)
    };
};

/**
 * Parser helper.
 * @param {*} termination - argument
 * @returns {*} result
 */
Jsep.prototype.gobbleArguments = function (termination) {
    var args = [];
    var closed = false;
    var separatorCount = 0;

    while (this.index < this.expr.length) {
        this.gobbleSpaces();
        var chI = this.getCode();

        if (chI === termination) { // done parsing
            closed = true;
            this.index++;

            if (termination === Jsep.CPAREN_CODE && separatorCount && separatorCount >= args.length) {
                this.throwError('Unexpected token ' + String.fromCharCode(termination));
            }

            break;
        } else if (chI === Jsep.COMMA_CODE) { // between expressions
            this.index++;
            separatorCount++;

            if (separatorCount !== args.length) { // missing argument
                if (termination === Jsep.CPAREN_CODE) {
                    this.throwError('Unexpected token ,');
                } else if (termination === Jsep.CBRACK_CODE) {
                    for (var arg = args.length; arg < separatorCount; arg++) {
                        args.push(null);
                    }
                }
            }
        } else if (args.length !== separatorCount && separatorCount !== 0) {
            // NOTE: '&& separatorCount !== 0' allows for either all commas, or all spaces as arguments
            this.throwError('Expected comma');
        } else {
            var node = this.gobbleExpression();

            if (!node || node.type === Jsep.COMPOUND) {
                this.throwError('Expected comma');
            }

            args.push(node);
        }
    }

    if (!closed) {
        this.throwError('Expected ' + String.fromCharCode(termination));
    }

    return args;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleGroup = function () {
    this.index++;
    var nodes = this.gobbleExpressions(Jsep.CPAREN_CODE);
    if (this.getCode() === Jsep.CPAREN_CODE) {
        this.index++;
        if (nodes.length === 1) {
            return nodes[0];
        }
        if (!nodes.length) {
            return false;
        }

        return {
            type: Jsep.SEQUENCE_EXP,
            expressions: nodes
        };
    }

    this.throwError('Unclosed (');
    return undefined;
};

/**
 * Parser helper.
 * @returns {*} result
 */
Jsep.prototype.gobbleArray = function () {
    this.index++;

    return {
        type: Jsep.ARRAY_EXP,
        elements: this.gobbleArguments(Jsep.CBRACK_CODE)
    };
};

// Static fields:
var hooks = new Hooks();
(function (target, source) {
    var keys = Object.keys(source);
    var keyIndex;
    var key;
    var dest = target;
    for (keyIndex = 0; keyIndex < keys.length; keyIndex += 1) {
        key = keys[keyIndex];
        dest[key] = source[key];
    }
    return dest;
}(Jsep, {
    hooks: hooks,
    plugins: new Plugins(Jsep),

    // Node Types
    // ----------
    // This is the full set of types that any JSEP node can be.
    // Store them here to save space when minified
    COMPOUND: 'Compound',
    SEQUENCE_EXP: 'SequenceExpression',
    IDENTIFIER: 'Identifier',
    MEMBER_EXP: 'MemberExpression',
    LITERAL: 'Literal',
    THIS_EXP: 'ThisExpression',
    CALL_EXP: 'CallExpression',
    UNARY_EXP: 'UnaryExpression',
    BINARY_EXP: 'BinaryExpression',
    ARRAY_EXP: 'ArrayExpression',

    TAB_CODE: 9,
    LF_CODE: 10,
    CR_CODE: 13,
    SPACE_CODE: 32,
    PERIOD_CODE: 46, // '.'
    COMMA_CODE: 44, // ','
    SQUOTE_CODE: 39, // single quote
    DQUOTE_CODE: 34, // double quotes
    OPAREN_CODE: 40, // (
    CPAREN_CODE: 41, // )
    OBRACK_CODE: 91, // [
    CBRACK_CODE: 93, // ]
    QUMARK_CODE: 63, // ?
    SEMCOL_CODE: 59, // ;
    COLON_CODE: 58, // :

    // Operations
    // ----------
    // Use a quickly-accessible map to store all of the unary operators
    // Values are set to '1' (it really doesn't matter)
    unary_ops: {
        '-': 1,
        '!': 1,
        '~': 1,
        '+': 1
    },

    // Also use a map for the binary operations but set their values to their
    // binary precedence for quick reference (higher number = higher precedence)
    // see [Order of operations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence)
    binary_ops: {
        '||': 1,
        '??': 1,
        '&&': 2,
        '|': 3,
        '^': 4,
        '&': 5,
        '==': 6,
        '!=': 6,
        '===': 6,
        '!==': 6,
        '<': 7,
        '>': 7,
        '<=': 7,
        '>=': 7,
        '<<': 8,
        '>>': 8,
        '>>>': 8,
        '+': 9,
        '-': 9,
        '*': 10,
        '/': 10,
        '%': 10,
        '**': 11
    },

    // sets specific binary_ops as right-associative
    right_associative: createSet(['**']),

    // Additional valid identifier chars, apart from a-z, A-Z and 0-9 (except on the starting char)
    additional_identifier_chars: createSet(['$', '_']),

    // Literals
    // ----------
    // Store the values to return for the various literals we may encounter
    literals: {
        true: true,
        false: false,
        null: null
    },

    // Except for 'this', which is special. This could be changed to something like '\'self\'' as well
    this_str: 'this'
}));
Jsep.max_unop_len = Jsep.getMaxKeyLen(Jsep.unary_ops);
Jsep.max_binop_len = Jsep.getMaxKeyLen(Jsep.binary_ops);

// Backward Compatibility:
var jsep = function (expr) { return (new Jsep(expr)).parse(); };
var jsepProps = Object.getOwnPropertyNames(Jsep);
var propIndex;
for (propIndex = 0; propIndex < jsepProps.length; propIndex += 1) {
    var propName = jsepProps[propIndex];
    if (jsep[propName] === undefined) {
        jsep[propName] = Jsep[propName];
    }
}
jsep.Jsep = Jsep; // allows for var { Jsep } = require('jsep');

var CONDITIONAL_EXP = 'ConditionalExpression';

var ternary = {
    name: 'ternary',

    init: function (parser) {
        // Ternary expression: test ? consequent : alternate
        parser.hooks.add('after-expression', function gobbleTernary(env) {
            var hookEnv = env;
            if (hookEnv.node && this.getCode() === parser.QUMARK_CODE) {
                this.index++;
                var test = hookEnv.node;
                var consequent = this.gobbleExpression();

                if (!consequent) {
                    this.throwError('Expected expression');
                }

                this.gobbleSpaces();

                if (this.getCode() === parser.COLON_CODE) {
                    this.index++;
                    var alternate = this.gobbleExpression();

                    if (!alternate) {
                        this.throwError('Expected expression');
                    }
                    hookEnv.node = {
                        type: CONDITIONAL_EXP,
                        test: test,
                        consequent: consequent,
                        alternate: alternate
                    };

                    // check for operators of higher priority than ternary (i.e. assignment)
                    // jsep sets || at 1, and assignment at 0.9, and conditional should be between them
                    if (test.operator && parser.binary_ops[test.operator] <= 0.9) {
                        var newTest = test;
                        while (newTest.right.operator && parser.binary_ops[newTest.right.operator] <= 0.9) {
                            newTest = newTest.right;
                        }
                        hookEnv.node.test = newTest.right;
                        newTest.right = hookEnv.node;
                        hookEnv.node = test;
                    }
                } else {
                    this.throwError('Expected :');
                }
            }
        });
    }
};

// Add default plugins:

jsep.plugins.register(ternary);

var FSLASH_CODE = 47;
var BSLASH_CODE = 92;

var jsepRegexPlugin = {
    name: 'regex',
    /**
     * Register regex-literal parsing.
     * @param {Object} parser - parser instance
     * @returns {void}
     */
    init: function (parser) {
        parser.hooks.add('gobble-token', function gobbleRegexLiteral(env) {
            var hookEnv = env;
            var patternIndex;
            var inCharSet = false;
            var pattern;
            var flags = '';
            var code;
            var value;
            if (this.getCode() === FSLASH_CODE) {
                patternIndex = this.index + 1;
                this.index += 1;
                while (this.index < this.expr.length) {
                    if (this.getCode() === FSLASH_CODE && !inCharSet) {
                        pattern = this.expr.slice(patternIndex, this.index);
                        flags = '';
                        this.index += 1;
                        while (this.index < this.expr.length) {
                            code = this.getCode();
                            if ((code >= 97 && code <= 122)
                                || (code >= 65 && code <= 90)
                                || (code >= 48 && code <= 57)) {
                                flags += this.getChar();
                                this.index += 1;
                            } else {
                                break;
                            }
                        }
                        try {
                            value = new RegExp(pattern, flags);
                        } catch (e) {
                            this.throwError(e.message);
                        }
                        hookEnv.node = {
                            type: parser.LITERAL,
                            value: value,
                            raw: this.expr.slice(patternIndex - 1, this.index)
                        };
                        hookEnv.node = this.gobbleTokenProperty(hookEnv.node);
                        return hookEnv.node;
                    }
                    if (this.getCode() === parser.OBRACK_CODE) {
                        inCharSet = true;
                    } else if (inCharSet && this.getCode() === parser.CBRACK_CODE) {
                        inCharSet = false;
                    }
                    this.index += this.getCode() === BSLASH_CODE ? 2 : 1;
                }
                this.throwError('Unclosed Regex');
            }
            return undefined;
        });
    }
};

var PLUS_CODE = 43;
var MINUS_CODE = 45;

var jsepAssignmentPlugin = {
    name: 'assignment',
    assignmentOperators: createSet([
        '=', '*=', '**=', '/=', '%=', '+=', '-=', '<<=', '>>=', '>>>=',
        '&=', '^=', '|=', '||=', '&&=', '??='
    ]),
    assignmentPrecedence: 0.9,
    /**
     * Register assignment and update expressions.
     * @param {Object} jsepParser - parser instance
     * @returns {void}
     */
    init: function (jsepParser) {
        var assignOps = ['=', '*=', '**=', '/=', '%=', '+=', '-=', '<<=', '>>=', '>>>=', '&=', '^=', '|=', '||=', '&&=', '??='];
        var assignIndex;
        var plugin = jsepAssignmentPlugin;
        for (assignIndex = 0; assignIndex < assignOps.length; assignIndex += 1) {
            jsepParser.addBinaryOp(assignOps[assignIndex], plugin.assignmentPrecedence, true);
        }

        jsepParser.hooks.add('gobble-token', function gobbleUpdatePrefix(env) {
            var hookEnv = env;
            var code = this.getCode();
            if ((code === PLUS_CODE || code === MINUS_CODE) && code === this.expr.charCodeAt(this.index + 1)) {
                this.index += 2;
                hookEnv.node = {
                    type: 'UpdateExpression',
                    operator: code === PLUS_CODE ? '++' : '--',
                    argument: this.gobbleTokenProperty(this.gobbleIdentifier()),
                    prefix: true
                };
                if (!hookEnv.node.argument || (hookEnv.node.argument.type !== jsepParser.IDENTIFIER && hookEnv.node.argument.type !== jsepParser.MEMBER_EXP)) {
                    this.throwError('Unexpected ' + hookEnv.node.operator);
                }
            }
        });

        jsepParser.hooks.add('after-token', function gobbleUpdatePostfix(env) {
            var hookEnv = env;
            var code;
            if (hookEnv.node) {
                code = this.getCode();
                if ((code === PLUS_CODE || code === MINUS_CODE) && code === this.expr.charCodeAt(this.index + 1)) {
                    if (hookEnv.node.type !== jsepParser.IDENTIFIER && hookEnv.node.type !== jsepParser.MEMBER_EXP) {
                        this.throwError('Unexpected ' + hookEnv.node.operator);
                    }
                    this.index += 2;
                    hookEnv.node = {
                        type: 'UpdateExpression',
                        operator: code === PLUS_CODE ? '++' : '--',
                        argument: hookEnv.node,
                        prefix: false
                    };
                }
            }
        });

        /**
         * Parser helper.
         * @param {*} node - argument
         * @returns {void}
         */
        function updateBinariesToAssignments(node) {
            var current = node;
            var nodeKeys;
            var nodeKeyIndex;
            var val;
            if (!current || typeof current !== 'object') {
                return;
            }
            if (plugin.assignmentOperators.has(current.operator)) {
                current.type = 'AssignmentExpression';
                updateBinariesToAssignments(current.left);
                updateBinariesToAssignments(current.right);
            } else if (!current.operator) {
                nodeKeys = Object.keys(current);
                for (nodeKeyIndex = 0; nodeKeyIndex < nodeKeys.length; nodeKeyIndex += 1) {
                    val = current[nodeKeys[nodeKeyIndex]];
                    if (val && typeof val === 'object') {
                        updateBinariesToAssignments(val);
                    }
                }
            }
        }

        jsepParser.hooks.add('after-expression', function gobbleAssignment(env) {
            if (env.node) {
                updateBinariesToAssignments(env.node);
            }
        });
    }
};

jsep.plugins.register(jsepRegexPlugin);
jsep.plugins.register(jsepAssignmentPlugin);
jsep.addUnaryOp('typeof');
jsep.addUnaryOp('void');
jsep.addLiteral('undefined', undefined);
Jsep.version = '1.6.0';

module.exports = jsep;
