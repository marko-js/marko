// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/tags/counter.marko", 0, { count: "1:6" });
});

// tags/barrel.marko
var barrel_default = _template("__tests__/tags/barrel.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>Barrel</p>");
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	barrel_default({});
	counter_default({ start: 1 });
}, 1);
