// counter.marko
var counter_default = _template("__tests__/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button></button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/counter.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/counter.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	counter_default({});
	_html(`<div>${_unescaped(counter_default.render({ $global: { renderId: "_" } }).toString())}</div>`);
}, 1);
