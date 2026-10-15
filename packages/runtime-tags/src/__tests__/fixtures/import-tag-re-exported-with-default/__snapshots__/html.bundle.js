// tags/counter.marko
var counter_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_scope($scope0_id, { f: count });
});

// tags/barrel.marko
var barrel_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>Barrel</p>");
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	barrel_default({});
	counter_default({ start: 1 });
}, 1);
