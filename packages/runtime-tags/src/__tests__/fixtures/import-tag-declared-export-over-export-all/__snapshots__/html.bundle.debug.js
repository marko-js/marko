// tags/c.marko
var c_default = _template("__tests__/tags/c.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	_html(`<button>C ${_text_mark($scope0_id, "#text/1", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/c.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/tags/c.marko", 0, { count: "1:6" });
});

// tags/b.marko
var b_default = _template("__tests__/tags/b.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>B ${_text_mark($scope0_id, "#text/0", input.start, _write_guard($scope0_reason, 0) * 2)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/b.marko", 0);
});

// tags/more.marko
var more_default = _template("__tests__/tags/more.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
});

// tags/barrel.marko
const B = c_default;
var barrel_default = _template("__tests__/tags/barrel.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", B, { start: 1 }, 0, 0, 0);
}, 1);
