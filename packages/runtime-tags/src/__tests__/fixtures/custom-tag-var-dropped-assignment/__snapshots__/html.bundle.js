// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return input.value;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	counter_default({});
}, 1);
